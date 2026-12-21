package com.enggbot;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.PrintStream;
import java.io.StringWriter;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.net.URI;
import java.nio.ByteBuffer;
import java.nio.CharBuffer;
import java.nio.charset.CharsetDecoder;
import java.nio.charset.CoderResult;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.FileObject;
import javax.tools.ForwardingJavaFileManager;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileManager;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

/**
 * Persistent in-memory Java compiler and runner designed for CheerpJ.
 *
 * Loaded once via cheerpjRunLibrary("/app/workers/java-runner.jar") so the
 * compiler classes stay warm in memory across runs, avoiding CLI javac startup
 * and virtual filesystem I/O.
 */
public final class InMemoryRunner {
    private static volatile JavaCompiler cachedCompiler;
    private static boolean compilerLookupDone = false;

    private static final Pattern PACKAGE_PATTERN =
            Pattern.compile("\\bpackage\\s+([A-Za-z_][A-Za-z0-9_.]*)\\s*;");
    private static final Pattern PUBLIC_CLASS_PATTERN =
            Pattern.compile("\\bpublic\\s+(?:final\\s+|abstract\\s+)?(?:class|record|enum)\\s+([A-Za-z_][A-Za-z0-9_]*)");
    private static final Pattern ANY_TYPE_PATTERN =
            Pattern.compile("\\b(?:class|interface|record|enum)\\s+([A-Za-z_][A-Za-z0-9_]*)");
    private static final Pattern IMPORT_LINE_PATTERN =
            Pattern.compile("^\\s*import\\s+(?:static\\s+)?[A-Za-z_][A-Za-z0-9_.*]*\\s*;\\s*$");

    private InMemoryRunner() {}

    /**
     * Compile Java source in memory and run its main method with live streaming
     * stdout/stderr and blocking interactive stdin (or pre-filled batch stdin).
     *
     * Returns a compact status payload using ASCII control separators so JS can
     * parse it reliably without a JSON library:
     *   Line 1: "OK\t<exitCode>\t<mainClass>" or "COMPILE_ERROR\t1"
     *   Line 2..N (for OK): "<className>:<base64Bytes>"
     *   Or (for COMPILE_ERROR): error text written live via Bridge.writeStderr()
     */
    public static String compileAndRun(String source, String prefilledStdin, boolean interactive) {
        String rawSource = source == null ? "" : source;
        if (rawSource.trim().isEmpty()) {
            safeWriteStderr("error: empty source file\n");
            return "COMPILE_ERROR\t1";
        }

        safeStatus("Compiling...");
        SourceSpec spec = prepareSource(rawSource);

        JavaCompiler compiler = getCompiler();
        if (compiler == null) {
            safeWriteStderr(
                    "error: Java compiler (jdk.compiler) is not available in this runtime.\n"
            );
            return "COMPILE_ERROR\t1";
        }

        DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<JavaFileObject>();
        Map<String, ByteArrayOutputStream> compiledOutputs = new LinkedHashMap<String, ByteArrayOutputStream>();
        StringWriter extraCompilerOut = new StringWriter();

        JavaFileObject srcObj = new StringSourceObject(spec.uriPath, spec.source);
        StandardJavaFileManager stdManager = compiler.getStandardFileManager(
                diagnostics, Locale.ENGLISH, StandardCharsets.UTF_8);

        boolean ok;
        try {
            JavaFileManager memManager = new InMemoryFileManager(stdManager, compiledOutputs);
            List<String> options = Arrays.asList("-proc:none", "-Xlint:none");
            JavaCompiler.CompilationTask task = compiler.getTask(
                    extraCompilerOut,
                    memManager,
                    diagnostics,
                    options,
                    null,
                    Collections.singletonList(srcObj)
            );
            ok = Boolean.TRUE.equals(task.call());
        } catch (Throwable t) {
            safeWriteStderr("Compiler internal error: " + t.toString() + "\n");
            return "COMPILE_ERROR\t1";
        } finally {
            try {
                stdManager.close();
            } catch (IOException ignored) {}
        }

        // Emit compiler warnings/errors in javac/OnlineGDB format
        String formattedDiags = formatDiagnostics(diagnostics.getDiagnostics(), spec);
        String extra = extraCompilerOut.toString();
        if (!ok) {
            if (!formattedDiags.isEmpty()) {
                safeWriteStderr(formattedDiags);
            }
            if (!extra.trim().isEmpty()) {
                safeWriteStderr(extra.endsWith("\n") ? extra : extra + "\n");
            }
            if (formattedDiags.isEmpty() && extra.trim().isEmpty()) {
                safeWriteStderr("Compilation failed.\n");
            }
            return "COMPILE_ERROR\t1";
        }

        // Non-fatal warnings (if any) are shown before running, like javac/OnlineGDB
        if (!formattedDiags.isEmpty()) {
            safeWriteStderr(formattedDiags);
        }

        Map<String, byte[]> classBytes = new LinkedHashMap<String, byte[]>();
        for (Map.Entry<String, ByteArrayOutputStream> entry : compiledOutputs.entrySet()) {
            classBytes.put(entry.getKey(), entry.getValue().toByteArray());
        }

        if (classBytes.isEmpty()) {
            safeWriteStderr("error: no class output was produced.\n");
            return "COMPILE_ERROR\t1";
        }

        // Choose entry class: prefer the detected public/primary class if it has main(),
        // otherwise scan all compiled classes for a public static void main(String[]).
        String mainClass = findMainClassName(classBytes, spec.qualifiedName);
        if (mainClass == null) {
            safeWriteStderr(
                    "Error: Main method not found in compiled classes. "
                            + "Please define:\n   public static void main(String[] args)\n"
            );
            return "RUNTIME_ERROR\t1";
        }

        int exitCode = executeBytes(mainClass, classBytes, prefilledStdin, interactive);

        StringBuilder result = new StringBuilder();
        result.append("OK\t").append(exitCode).append('\t').append(mainClass);
        Base64.Encoder encoder = Base64.getEncoder();
        for (Map.Entry<String, byte[]> entry : classBytes.entrySet()) {
            result.append('\n')
                    .append(entry.getKey())
                    .append(':')
                    .append(encoder.encodeToString(entry.getValue()));
        }
        return result.toString();
    }

    /**
     * Execute previously compiled bytecode (from IndexedDB cache) without running javac.
     *
     * @param mainClassName Fully qualified class containing main()
     * @param packedClasses Newline-delimited "<className>:<base64Bytes>" entries
     * @param prefilledStdin Batch stdin (used when Custom Input tab is non-empty)
     * @param interactive If true and prefilledStdin is empty, calls Bridge.readStdinLine()
     * @return process-style exit code (0 on success, 1 on uncaught exception/error)
     */
    public static int runCached(
            String mainClassName,
            String packedClasses,
            String prefilledStdin,
            boolean interactive
    ) {
        if (mainClassName == null || mainClassName.trim().isEmpty()
                || packedClasses == null || packedClasses.trim().isEmpty()) {
            safeWriteStderr("Error: cached bytecode is empty.\n");
            return 1;
        }

        Map<String, byte[]> classBytes = new LinkedHashMap<String, byte[]>();
        Base64.Decoder decoder = Base64.getDecoder();
        String[] lines = packedClasses.split("\n");
        for (int i = 0; i < lines.length; i++) {
            String line = lines[i].trim();
            if (line.isEmpty()) continue;
            int sep = line.indexOf(':');
            if (sep <= 0) continue;
            String name = line.substring(0, sep);
            String b64 = line.substring(sep + 1);
            classBytes.put(name, decoder.decode(b64));
        }

        if (classBytes.isEmpty()) {
            safeWriteStderr("Error: failed to decode cached bytecode.\n");
            return 1;
        }

        return executeBytes(mainClassName, classBytes, prefilledStdin, interactive);
    }

    private static int executeBytes(
            String mainClassName,
            Map<String, byte[]> classBytes,
            String prefilledStdin,
            boolean interactive
    ) {
        safeStatus("Running...");

        InputStream origIn = System.in;
        PrintStream origOut = System.out;
        PrintStream origErr = System.err;
        ClassLoader origTCCL = Thread.currentThread().getContextClassLoader();

        BridgeOutputStream stdoutRaw = new BridgeOutputStream(false);
        BridgeOutputStream stderrRaw = new BridgeOutputStream(true);
        PrintStream outStream;
        PrintStream errStream;
        try {
            outStream = new PrintStream(stdoutRaw, true, "UTF-8");
            errStream = new PrintStream(stderrRaw, true, "UTF-8");
        } catch (IOException e) {
            outStream = new PrintStream(stdoutRaw, true);
            errStream = new PrintStream(stderrRaw, true);
        }

        String batch = prefilledStdin == null ? "" : prefilledStdin;
        boolean useInteractive = interactive && batch.isEmpty();
        BridgeInputStream inStream = new BridgeInputStream(
                batch,
                useInteractive,
                outStream,
                errStream
        );

        int exitCode = 0;
        try {
            ByteArrayClassLoader loader = new ByteArrayClassLoader(
                    InMemoryRunner.class.getClassLoader(),
                    classBytes
            );
            Thread.currentThread().setContextClassLoader(loader);
            System.setIn(inStream);
            System.setOut(outStream);
            System.setErr(errStream);

            Class<?> cls = loader.loadClass(mainClassName);
            Method mainMethod = findMainMethod(cls);
            if (mainMethod == null) {
                errStream.println(
                        "Error: Main method not found in class " + mainClassName
                                + ", please define the main method as:\n"
                                + "   public static void main(String[] args)"
                );
                exitCode = 1;
            } else {
                mainMethod.setAccessible(true);
                if (mainMethod.getParameterTypes().length == 1) {
                    mainMethod.invoke(null, (Object) new String[0]);
                } else {
                    mainMethod.invoke(null);
                }
            }
        } catch (InvocationTargetException ite) {
            Throwable cause = ite.getCause() != null ? ite.getCause() : ite;
            printCleanStackTrace(cause, errStream);
            exitCode = 1;
        } catch (Throwable t) {
            printCleanStackTrace(t, errStream);
            exitCode = 1;
        } finally {
            try {
                outStream.flush();
                stdoutRaw.flush();
            } catch (Throwable ignored) {}
            try {
                errStream.flush();
                stderrRaw.flush();
            } catch (Throwable ignored) {}
            System.setIn(origIn);
            System.setOut(origOut);
            System.setErr(origErr);
            Thread.currentThread().setContextClassLoader(origTCCL);
        }
        return exitCode;
    }

    private static JavaCompiler getCompiler() {
        JavaCompiler c = cachedCompiler;
        if (c != null) return c;
        synchronized (InMemoryRunner.class) {
            if (cachedCompiler != null) return cachedCompiler;
            if (compilerLookupDone) return null;
            compilerLookupDone = true;
            try {
                c = ToolProvider.getSystemJavaCompiler();
            } catch (Throwable ignored) {
                c = null;
            }
            if (c == null) {
                try {
                    Class<?> javacTool = Class.forName("com.sun.tools.javac.api.JavacTool");
                    c = (JavaCompiler) javacTool.getDeclaredConstructor().newInstance();
                } catch (Throwable ignored) {
                    c = null;
                }
            }
            cachedCompiler = c;
            return c;
        }
    }

    private static SourceSpec prepareSource(String rawSource) {
        String stripped = stripCommentsAndLiterals(rawSource);

        String pkg = "";
        Matcher pkgMatcher = PACKAGE_PATTERN.matcher(stripped);
        if (pkgMatcher.find()) {
            pkg = pkgMatcher.group(1);
        }

        Matcher pubMatcher = PUBLIC_CLASS_PATTERN.matcher(stripped);
        if (pubMatcher.find()) {
            String name = pubMatcher.group(1);
            return new SourceSpec(pkg, name, rawSource, false);
        }

        Matcher anyMatcher = ANY_TYPE_PATTERN.matcher(stripped);
        if (anyMatcher.find()) {
            String name = anyMatcher.group(1);
            return new SourceSpec(pkg, name, rawSource, false);
        }

        // Snippet mode: wrap bare statements inside public class Main { main(...) }
        // while keeping any top-level import lines above the class declaration.
        String[] lines = rawSource.replace("\r\n", "\n").split("\n", -1);
        StringBuilder imports = new StringBuilder();
        StringBuilder body = new StringBuilder();
        for (int i = 0; i < lines.length; i++) {
            String line = lines[i];
            if (IMPORT_LINE_PATTERN.matcher(line).matches()) {
                imports.append(line).append('\n');
            } else {
                body.append("        ").append(line).append('\n');
            }
        }
        String wrapped = imports.toString()
                + "public class Main {\n"
                + "    public static void main(String[] args) throws Exception {\n"
                + body.toString()
                + "    }\n"
                + "}\n";
        return new SourceSpec("", "Main", wrapped, true);
    }

    private static String findMainClassName(Map<String, byte[]> classBytes, String preferred) {
        ByteArrayClassLoader probe = new ByteArrayClassLoader(
                InMemoryRunner.class.getClassLoader(),
                classBytes
        );
        if (preferred != null && classBytes.containsKey(preferred)) {
            try {
                Class<?> c = probe.loadClass(preferred);
                if (findMainMethod(c) != null) {
                    return preferred;
                }
            } catch (Throwable ignored) {}
        }
        for (String name : classBytes.keySet()) {
            if (name.indexOf('$') >= 0) continue;
            try {
                Class<?> c = probe.loadClass(name);
                if (findMainMethod(c) != null) {
                    return name;
                }
            } catch (Throwable ignored) {}
        }
        for (String name : classBytes.keySet()) {
            try {
                Class<?> c = probe.loadClass(name);
                if (findMainMethod(c) != null) {
                    return name;
                }
            } catch (Throwable ignored) {}
        }
        return null;
    }

    private static Method findMainMethod(Class<?> cls) {
        try {
            Method m = cls.getDeclaredMethod("main", String[].class);
            int mods = m.getModifiers();
            if (Modifier.isStatic(mods) && m.getReturnType() == Void.TYPE) {
                if (Modifier.isPublic(mods)) return m;
            }
        } catch (NoSuchMethodException ignored) {}
        // Java 21+ preview-friendly fallback for static void main()
        try {
            Method m = cls.getDeclaredMethod("main");
            int mods = m.getModifiers();
            if (Modifier.isStatic(mods) && m.getReturnType() == Void.TYPE && !Modifier.isPrivate(mods)) {
                return m;
            }
        } catch (NoSuchMethodException ignored) {}
        return null;
    }

    private static String formatDiagnostics(
            List<Diagnostic<? extends JavaFileObject>> diagnostics,
            SourceSpec spec
    ) {
        if (diagnostics == null || diagnostics.isEmpty()) return "";
        String[] sourceLines = spec.source.replace("\r\n", "\n").split("\n", -1);
        StringBuilder sb = new StringBuilder();
        int errorCount = 0;

        for (int i = 0; i < diagnostics.size(); i++) {
            Diagnostic<? extends JavaFileObject> d = diagnostics.get(i);
            Diagnostic.Kind kind = d.getKind();
            String kindLabel;
            if (kind == Diagnostic.Kind.ERROR) {
                kindLabel = "error";
                errorCount++;
            } else if (kind == Diagnostic.Kind.WARNING || kind == Diagnostic.Kind.MANDATORY_WARNING) {
                kindLabel = "warning";
            } else if (kind == Diagnostic.Kind.NOTE) {
                kindLabel = "note";
            } else {
                kindLabel = kind.name().toLowerCase(Locale.ENGLISH);
            }

            long lineNo = d.getLineNumber();
            long colNo = d.getColumnNumber();
            String fileName = spec.simpleName + ".java";
            if (lineNo > 0) {
                sb.append(fileName).append(':').append(lineNo).append(": ");
            } else {
                sb.append(fileName).append(": ");
            }
            sb.append(kindLabel).append(": ").append(d.getMessage(Locale.ENGLISH)).append('\n');

            if (lineNo >= 1 && lineNo <= sourceLines.length) {
                String codeLine = sourceLines[(int) lineNo - 1];
                sb.append(codeLine).append('\n');
                if (colNo >= 1) {
                    int pad = (int) Math.min(colNo - 1, Math.max(codeLine.length(), 0));
                    for (int p = 0; p < pad; p++) {
                        char ch = p < codeLine.length() ? codeLine.charAt(p) : ' ';
                        sb.append(ch == '\t' ? '\t' : ' ');
                    }
                    sb.append("^\n");
                }
            }
        }

        if (errorCount > 0) {
            sb.append(errorCount).append(errorCount == 1 ? " error" : " errors").append('\n');
        }
        return sb.toString();
    }

    private static void printCleanStackTrace(Throwable t, PrintStream err) {
        err.println("Exception in thread \"main\" " + t.toString());
        StackTraceElement[] trace = t.getStackTrace();
        for (int i = 0; i < trace.length; i++) {
            StackTraceElement el = trace[i];
            String cls = el.getClassName();
            if ("com.enggbot.InMemoryRunner".equals(cls)
                    || cls.startsWith("java.lang.reflect.")
                    || cls.startsWith("jdk.internal.reflect.")
                    || cls.startsWith("sun.reflect.")) {
                break;
            }
            err.println("\tat " + el.toString());
        }
        Throwable cause = t.getCause();
        while (cause != null) {
            err.println("Caused by: " + cause.toString());
            StackTraceElement[] cTrace = cause.getStackTrace();
            int limit = Math.min(cTrace.length, 20);
            for (int i = 0; i < limit; i++) {
                err.println("\tat " + cTrace[i].toString());
            }
            if (cTrace.length > limit) {
                err.println("\t... " + (cTrace.length - limit) + " more");
            }
            cause = cause.getCause();
        }
    }

    /**
     * Strip comments and string/char literals while preserving whitespace so
     * regex detection of package/class declarations never matches commented text.
     */
    private static String stripCommentsAndLiterals(String src) {
        int n = src.length();
        StringBuilder out = new StringBuilder(n);
        int i = 0;
        while (i < n) {
            char c = src.charAt(i);
            char next = i + 1 < n ? src.charAt(i + 1) : '\0';
            if (c == '/' && next == '/') {
                i += 2;
                while (i < n && src.charAt(i) != '\n') i++;
                if (i < n) {
                    out.append('\n');
                    i++;
                }
            } else if (c == '/' && next == '*') {
                i += 2;
                while (i + 1 < n && !(src.charAt(i) == '*' && src.charAt(i + 1) == '/')) {
                    if (src.charAt(i) == '\n') out.append('\n');
                    i++;
                }
                i = Math.min(i + 2, n);
                out.append(' ');
            } else if (c == '"' && next == '"' && i + 2 < n && src.charAt(i + 2) == '"') {
                // Text block """ ... """
                i += 3;
                while (i < n) {
                    if (src.charAt(i) == '\\' && i + 1 < n) {
                        i += 2;
                    } else if (src.charAt(i) == '"' && i + 2 < n
                            && src.charAt(i + 1) == '"' && src.charAt(i + 2) == '"') {
                        i += 3;
                        break;
                    } else {
                        if (src.charAt(i) == '\n') out.append('\n');
                        i++;
                    }
                }
                out.append(' ');
            } else if (c == '"' || c == '\'') {
                char quote = c;
                i++;
                while (i < n) {
                    char ch = src.charAt(i);
                    if (ch == '\\' && i + 1 < n) {
                        i += 2;
                    } else if (ch == quote) {
                        i++;
                        break;
                    } else {
                        if (ch == '\n') out.append('\n');
                        i++;
                    }
                }
                out.append(' ');
            } else {
                out.append(c);
                i++;
            }
        }
        return out.toString();
    }

    private static void safeWriteStdout(String text) {
        if (text == null || text.isEmpty()) return;
        try {
            Bridge.writeStdout(text);
        } catch (Throwable ignored) {}
    }

    private static void safeWriteStderr(String text) {
        if (text == null || text.isEmpty()) return;
        try {
            Bridge.writeStderr(text);
        } catch (Throwable ignored) {}
    }

    private static void safeStatus(String status) {
        try {
            Bridge.onStatus(status);
        } catch (Throwable ignored) {}
    }

    private static final class SourceSpec {
        final String packageName;
        final String simpleName;
        final String qualifiedName;
        final String uriPath;
        final String source;
        final boolean wrapped;

        SourceSpec(String packageName, String simpleName, String source, boolean wrapped) {
            this.packageName = packageName == null ? "" : packageName;
            this.simpleName = simpleName;
            this.qualifiedName = this.packageName.isEmpty()
                    ? simpleName
                    : this.packageName + "." + simpleName;
            this.uriPath = (this.packageName.isEmpty()
                    ? ""
                    : this.packageName.replace('.', '/') + "/")
                    + simpleName + ".java";
            this.source = source;
            this.wrapped = wrapped;
        }
    }

    private static final class StringSourceObject extends SimpleJavaFileObject {
        private final String code;

        StringSourceObject(String path, String code) {
            super(URI.create("string:///" + path), Kind.SOURCE);
            this.code = code;
        }

        @Override
        public CharSequence getCharContent(boolean ignoreEncodingErrors) {
            return code;
        }
    }

    private static final class ByteArrayOutputObject extends SimpleJavaFileObject {
        private final ByteArrayOutputStream baos;

        ByteArrayOutputObject(String className, Kind kind, ByteArrayOutputStream baos) {
            super(URI.create("mem:///" + className.replace('.', '/') + kind.extension), kind);
            this.baos = baos;
        }

        @Override
        public OutputStream openOutputStream() {
            return baos;
        }
    }

    private static final class InMemoryFileManager
            extends ForwardingJavaFileManager<StandardJavaFileManager> {
        private final Map<String, ByteArrayOutputStream> outputs;

        InMemoryFileManager(
                StandardJavaFileManager fileManager,
                Map<String, ByteArrayOutputStream> outputs
        ) {
            super(fileManager);
            this.outputs = outputs;
        }

        @Override
        public JavaFileObject getJavaFileForOutput(
                Location location,
                String className,
                JavaFileObject.Kind kind,
                FileObject sibling
        ) {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            outputs.put(className, baos);
            return new ByteArrayOutputObject(className, kind, baos);
        }
    }

    private static final class ByteArrayClassLoader extends ClassLoader {
        private final Map<String, byte[]> classes;

        ByteArrayClassLoader(ClassLoader parent, Map<String, byte[]> classes) {
            super(parent);
            this.classes = classes;
        }

        @Override
        protected Class<?> findClass(String name) throws ClassNotFoundException {
            byte[] bytes = classes.get(name);
            if (bytes == null) {
                throw new ClassNotFoundException(name);
            }
            return defineClass(name, bytes, 0, bytes.length);
        }
    }

    /**
     * UTF-8-safe streaming OutputStream that pushes chunks immediately to JS
     * without waiting for main() to exit or corrupting multi-byte characters.
     */
    private static final class BridgeOutputStream extends OutputStream {
        private final boolean isErr;
        private final CharsetDecoder decoder;
        private byte[] pending = new byte[0];

        BridgeOutputStream(boolean isErr) {
            this.isErr = isErr;
            this.decoder = StandardCharsets.UTF_8.newDecoder()
                    .onMalformedInput(CodingErrorAction.REPLACE)
                    .onUnmappableCharacter(CodingErrorAction.REPLACE);
        }

        @Override
        public synchronized void write(int b) {
            emitBytes(new byte[] { (byte) b }, 0, 1);
        }

        @Override
        public synchronized void write(byte[] b, int off, int len) {
            if (len <= 0) return;
            emitBytes(b, off, len);
        }

        private void emitBytes(byte[] b, int off, int len) {
            byte[] combined;
            if (pending.length == 0) {
                combined = Arrays.copyOfRange(b, off, off + len);
            } else {
                combined = new byte[pending.length + len];
                System.arraycopy(pending, 0, combined, 0, pending.length);
                System.arraycopy(b, off, combined, pending.length, len);
            }

            ByteBuffer inBuf = ByteBuffer.wrap(combined);
            CharBuffer outBuf = CharBuffer.allocate(combined.length + 4);
            CoderResult res = decoder.decode(inBuf, outBuf, false);
            outBuf.flip();

            if (outBuf.length() > 0) {
                String text = outBuf.toString();
                if (isErr) {
                    safeWriteStderr(text);
                } else {
                    safeWriteStdout(text);
                }
            }

            int remaining = inBuf.remaining();
            if (remaining > 0) {
                pending = new byte[remaining];
                inBuf.get(pending);
            } else {
                pending = new byte[0];
            }
            if (res.isError()) {
                // Replacement already written; keep going cleanly
                decoder.reset();
            }
        }

        @Override
        public synchronized void flush() {
            if (pending.length > 0) {
                ByteBuffer inBuf = ByteBuffer.wrap(pending);
                CharBuffer outBuf = CharBuffer.allocate(pending.length + 4);
                decoder.decode(inBuf, outBuf, true);
                decoder.flush(outBuf);
                outBuf.flip();
                if (outBuf.length() > 0) {
                    String text = outBuf.toString();
                    if (isErr) {
                        safeWriteStderr(text);
                    } else {
                        safeWriteStdout(text);
                    }
                }
                pending = new byte[0];
                decoder.reset();
            }
        }
    }

    /**
     * Blocking interactive / batch InputStream that behaves like a real terminal:
     * - If Custom Input (prefilled) is provided, drains it and returns EOF (-1).
     * - Otherwise, flushes stdout/stderr and suspends via Bridge.readStdinLine()
     *   until the user types a line in the Console and presses Enter.
     * - Returns immediately after delivering available bytes from the current line
     *   so Scanner and BufferedReader never stall waiting to fill an 8KB buffer.
     */
    private static final class BridgeInputStream extends InputStream {
        private final boolean interactive;
        private final PrintStream outToFlush;
        private final PrintStream errToFlush;
        private byte[] buf;
        private int pos = 0;
        private boolean eof = false;

        BridgeInputStream(
                String prefilled,
                boolean interactive,
                PrintStream outToFlush,
                PrintStream errToFlush
        ) {
            this.interactive = interactive;
            this.outToFlush = outToFlush;
            this.errToFlush = errToFlush;
            if (prefilled != null && !prefilled.isEmpty()) {
                this.buf = prefilled.getBytes(StandardCharsets.UTF_8);
            } else {
                this.buf = null;
                if (!interactive) {
                    this.eof = true;
                }
            }
        }

        private boolean ensureData() {
            if (buf != null && pos < buf.length) {
                return true;
            }
            if (eof || !interactive) {
                eof = true;
                return false;
            }
            // Ensure any prompt written via print() without newline is visible first
            try { outToFlush.flush(); } catch (Throwable ignored) {}
            try { errToFlush.flush(); } catch (Throwable ignored) {}

            String line;
            try {
                line = Bridge.readStdinLine();
            } catch (Throwable t) {
                eof = true;
                return false;
            }
            if (line == null) {
                eof = true;
                return false;
            }
            // Append newline so Scanner.nextLine() and BufferedReader.readLine() complete
            String withNewline = line.endsWith("\n") ? line : line + "\n";
            buf = withNewline.getBytes(StandardCharsets.UTF_8);
            pos = 0;
            return buf.length > 0;
        }

        @Override
        public synchronized int read() {
            if (!ensureData()) return -1;
            return buf[pos++] & 0xFF;
        }

        @Override
        public synchronized int read(byte[] b, int off, int len) {
            if (b == null) throw new NullPointerException();
            if (off < 0 || len < 0 || len > b.length - off) {
                throw new IndexOutOfBoundsException();
            }
            if (len == 0) return 0;
            if (!ensureData()) return -1;
            int available = buf.length - pos;
            int toCopy = Math.min(len, available);
            System.arraycopy(buf, pos, b, off, toCopy);
            pos += toCopy;
            return toCopy;
        }

        @Override
        public synchronized int available() {
            if (buf == null) return 0;
            return Math.max(0, buf.length - pos);
        }

        @Override
        public synchronized void close() {
            eof = true;
        }
    }
}
