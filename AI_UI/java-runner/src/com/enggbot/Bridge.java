package com.enggbot;

/**
 * Native bridge implemented in JavaScript inside javaWorker.js via CheerpJ's
 * `natives` option in cheerpjInit().
 *
 * Each method maps to `Java_com_enggbot_Bridge_<methodName>(lib, ...args)`.
 * Because CheerpJ native implementations are async JS functions returning a
 * Promise, readStdinLine() suspends Java execution right at the Scanner /
 * BufferedReader / System.in.read() call until the user presses Enter.
 */
public final class Bridge {
    private Bridge() {}

    public static native void writeStdout(String text);

    public static native void writeStderr(String text);

    public static native String readStdinLine();

    public static native void onStatus(String status);
}
