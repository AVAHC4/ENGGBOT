/* eslint-disable no-restricted-globals */
/**
 * Dedicated Web Worker hosting Pyodide v0.25.0 (Python 3.11) with:
 * - Fast startup: heavy packages (numpy, matplotlib, plotly) load lazily only
 *   when the user's code actually imports them.
 * - Real-time line-by-line stdout/stderr streaming via custom TextIOBase streams.
 * - True blocking interactive stdin for BOTH input() and sys.stdin using
 *   SharedArrayBuffer + Atomics.wait(), including proper Ctrl+D / EOF signaling.
 * - Clean isolated __main__ namespace per run (no state leaking across runs).
 * - Clean tracebacks (hiding internal runner frames) + real exit codes.
 */

const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/';
const PYODIDE_LOADER = `${PYODIDE_INDEX}pyodide.js`;

let pyodide = null;
let isReady = false;
let activeRunId = null;

const loadedExtras = new Set();

function postProgress(stage, progress) {
  self.postMessage({ type: 'PROGRESS', stage, progress });
}

function postStatus(id, stage) {
  if (stage) {
    self.postMessage({ type: 'STATUS', id, stage });
  }
}

async function ensureExtraPackages(code, runId) {
  // Parse imports via Python AST so comments/strings never trigger huge downloads.
  const detectJson = await pyodide.runPythonAsync(`
import ast, json
_src = ${JSON.stringify(String(code || ''))}
_mods = set()
try:
    _tree = ast.parse(_src)
    for _node in ast.walk(_tree):
        if isinstance(_node, ast.Import):
            for _alias in _node.names:
                _mods.add(_alias.name.split('.')[0])
        elif isinstance(_node, ast.ImportFrom) and _node.module:
            _mods.add(_node.module.split('.')[0])
except SyntaxError:
    pass
json.dumps(sorted(_mods))
`);

  let modules = [];
  try {
    modules = JSON.parse(detectJson);
  } catch {
    modules = [];
  }

  const modSet = new Set(modules);
  const needsNumpy = modSet.has('numpy') || modSet.has('matplotlib') || modSet.has('mpl_toolkits');
  const needsMatplotlib = modSet.has('matplotlib') || modSet.has('mpl_toolkits');
  const needsPlotly = modSet.has('plotly');

  if (needsNumpy && !loadedExtras.has('numpy')) {
    postStatus(runId, 'Loading numpy...');
    await pyodide.loadPackage(['numpy']);
    loadedExtras.add('numpy');
  }

  if (needsMatplotlib && !loadedExtras.has('matplotlib')) {
    postStatus(runId, 'Loading matplotlib...');
    await pyodide.loadPackage(['matplotlib']);
    await pyodide.runPythonAsync(`
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import io, base64

def _enggbot_show_hook(*args, **kwargs):
    buf = io.BytesIO()
    plt.savefig(buf, format='png')
    buf.seek(0)
    _enggbot_plots.append(base64.b64encode(buf.read()).decode('utf-8'))
    plt.close()

plt.show = _enggbot_show_hook
`);
    loadedExtras.add('matplotlib');
  }

  if (needsPlotly && !loadedExtras.has('plotly')) {
    postStatus(runId, 'Loading plotly...');
    if (!loadedExtras.has('micropip')) {
      await pyodide.loadPackage(['micropip']);
      loadedExtras.add('micropip');
    }
    const micropip = pyodide.pyimport('micropip');
    await micropip.install('plotly');
    loadedExtras.add('plotly');
  }
}

self.onmessage = async (e) => {
  const data = e.data || {};

  if (data.type === 'INIT') {
    try {
      postProgress('Loading Python runtime...', 15);
      self.importScripts(PYODIDE_LOADER);

      postProgress('Initializing Python...', 55);
      pyodide = await self.loadPyodide({ indexURL: PYODIDE_INDEX });

      postProgress('Preparing I/O bridge...', 90);
      self.emitStdout = (chunk) => {
        if (chunk != null) {
          const text = String(chunk);
          if (text.length > 0) {
            self.postMessage({ type: 'STDOUT', id: activeRunId, chunk: text });
          }
        }
      };
      self.emitStderr = (chunk) => {
        if (chunk != null) {
          const text = String(chunk);
          if (text.length > 0) {
            self.postMessage({ type: 'STDERR', id: activeRunId, chunk: text });
          }
        }
      };

      await pyodide.runPythonAsync(`
import builtins, io, sys, traceback

_enggbot_plots = []
_enggbot_plotly = []

def _enggbot_clear_media():
    _enggbot_plots.clear()
    _enggbot_plotly.clear()

def show_plotly(fig):
    """Capture a Plotly figure JSON string for frontend rendering."""
    try:
        _enggbot_plotly.append(fig.to_json())
    except Exception:
        traceback.print_exc()

builtins.show_plotly = show_plotly

class _EnggbotStreamWriter(io.TextIOBase):
    def __init__(self, emit_fn):
        self._emit = emit_fn
    def writable(self):
        return True
    def write(self, s):
        if s is None:
            return 0
        text = str(s)
        if text:
            self._emit(text)
        return len(text)
    def flush(self):
        pass

class _EnggbotInteractiveStdin(io.TextIOBase):
    def __init__(self, get_line_fn):
        self._get_line = get_line_fn
        self._buf = ''
        self._eof = False

    def readable(self):
        return True

    def _fill(self):
        if self._buf:
            return True
        if self._eof:
            return False
        val = self._get_line()
        if val is None:
            self._eof = True
            return False
        s = str(val)
        self._buf = s if s.endswith('\\n') else s + '\\n'
        return True

    def readline(self, size=-1):
        if not self._fill():
            return ''
        if size is not None and size >= 0:
            out = self._buf[:size]
            self._buf = self._buf[size:]
            return out
        nl = self._buf.find('\\n')
        if nl >= 0:
            out = self._buf[:nl + 1]
            self._buf = self._buf[nl + 1:]
            return out
        out = self._buf
        self._buf = ''
        return out

    def read(self, size=-1):
        chunks = []
        remaining = -1 if (size is None or size < 0) else size
        while remaining != 0:
            if not self._fill():
                break
            if remaining < 0:
                chunks.append(self._buf)
                self._buf = ''
            else:
                part = self._buf[:remaining]
                self._buf = self._buf[remaining:]
                chunks.append(part)
                remaining -= len(part)
        return ''.join(chunks)

    def readlines(self, hint=-1):
        lines = []
        total = 0
        while True:
            line = self.readline()
            if line == '':
                break
            lines.append(line)
            total += len(line)
            if hint is not None and hint > 0 and total >= hint:
                break
        return lines

    def __iter__(self):
        return self

    def __next__(self):
        line = self.readline()
        if line == '':
            raise StopIteration
        return line
`);

      isReady = true;
      postProgress('Python ready!', 100);
      self.postMessage({ type: 'READY', version: '0.25.0' });
    } catch (err) {
      self.postMessage({
        type: 'ERROR',
        error: String((err && err.message) || err),
      });
    }
    return;
  }

  if (data.type === 'EXECUTE') {
    const {
      id,
      code = '',
      stdin = '',
      interactive = false,
      crossOriginIsolated: coiFlag = false,
      sabSignal = null,
      sabBuffer = null,
    } = data;

    if (!isReady || !pyodide) {
      self.postMessage({
        type: 'STDERR',
        id,
        chunk: 'Python runtime is not initialized.\n',
      });
      self.postMessage({
        type: 'EXECUTION_RESULT',
        id,
        ok: false,
        exitCode: 1,
        plots: [],
        plotly: [],
      });
      return;
    }

    activeRunId = id;
    try {
      await ensureExtraPackages(code, id);
      postStatus(id, 'Running...');

      if (interactive && sabSignal && sabBuffer) {
        const signal = new Int32Array(sabSignal);
        const sharedBuf = sabBuffer;
        // Signal states: 0 = waiting, 1 = line ready, 2 = EOF (Ctrl+D / cancel)
        self.getInputSync = () => {
          Atomics.store(signal, 0, 0);
          self.postMessage({ type: 'REQUEST_INPUT', id: activeRunId, prompt: '' });
          let state = Atomics.load(signal, 0);
          while (state === 0) {
            Atomics.wait(signal, 0, 0);
            state = Atomics.load(signal, 0);
          }
          if (state === 2) {
            return null;
          }
          const len = Atomics.load(signal, 1);
          const view = new Uint8Array(sharedBuf, 0, len);
          const copy = new Uint8Array(len);
          copy.set(view);
          return new TextDecoder('utf-8').decode(copy);
        };
      } else {
        self.getInputSync = null;
      }

      const pyCodeLiteral = JSON.stringify(String(code || ''));
      const pyStdinLiteral = JSON.stringify(String(stdin || ''));
      const useInteractive = Boolean(interactive && sabSignal && sabBuffer);
      const warnNoInteractive = Boolean(!stdin && !useInteractive && !coiFlag);

      const runnerScript = `
import builtins, io, json, sys, traceback
from js import emitStdout as _js_stdout, emitStderr as _js_stderr

_enggbot_clear_media()

_user_code = ${pyCodeLiteral}
_prefilled_stdin = ${pyStdinLiteral}
_use_interactive = ${useInteractive ? 'True' : 'False'}
_warn_no_interactive = ${warnNoInteractive ? 'True' : 'False'}

_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
_orig_stdin = sys.stdin
_orig_input = builtins.input

_stdout_writer = _EnggbotStreamWriter(_js_stdout)
_stderr_writer = _EnggbotStreamWriter(_js_stderr)
_exit_code = 0

try:
    sys.stdout = _stdout_writer
    sys.stderr = _stderr_writer

    if _prefilled_stdin:
        sys.stdin = io.StringIO(_prefilled_stdin)
    elif _use_interactive:
        from js import getInputSync as _get_input_sync
        sys.stdin = _EnggbotInteractiveStdin(_get_input_sync)
    else:
        sys.stdin = io.StringIO('')

    def _enggbot_input(prompt=''):
        if prompt:
            sys.stdout.write(str(prompt))
            sys.stdout.flush()
        if _warn_no_interactive:
            sys.stderr.write(
                'Interactive input is unavailable in this browser context. '
                'Please use the Custom Input tab.\\n'
            )
            sys.stderr.flush()
            raise EOFError('EOF when reading a line')
        line = sys.stdin.readline()
        if line == '':
            raise EOFError('EOF when reading a line')
        if line.endswith('\\n'):
            return line[:-1]
        return line

    builtins.input = _enggbot_input

    _ns = {'__name__': '__main__', '__builtins__': builtins}
    _compiled = compile(_user_code, '<main.py>', 'exec')
    exec(_compiled, _ns, _ns)
except SystemExit as _se:
    if _se.code is None:
        _exit_code = 0
    elif isinstance(_se.code, bool):
        _exit_code = int(_se.code)
    elif isinstance(_se.code, int):
        _exit_code = _se.code
    else:
        sys.stderr.write(str(_se.code) + '\\n')
        _exit_code = 1
except SyntaxError as _syn:
    _exit_code = 1
    sys.stderr.write(''.join(traceback.format_exception(type(_syn), _syn, _syn.__traceback__)))
except BaseException as _exc:
    _exit_code = 1
    _tb = _exc.__traceback__
    # Skip our internal exec() frame so tracebacks start directly at <main.py>
    if _tb is not None and _tb.tb_next is not None:
        _tb = _tb.tb_next
    sys.stderr.write(''.join(traceback.format_exception(type(_exc), _exc, _tb)))
finally:
    try:
        sys.stdout.flush()
    except Exception:
        pass
    try:
        sys.stderr.flush()
    except Exception:
        pass
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr
    sys.stdin = _orig_stdin
    builtins.input = _orig_input

json.dumps({
    'exitCode': _exit_code,
    'plots': list(_enggbot_plots),
    'plotly': list(_enggbot_plotly),
})
`;

      const jsonResult = await pyodide.runPythonAsync(runnerScript);
      let exitCode = 0;
      let plots = [];
      let plotly = [];
      try {
        const parsed = JSON.parse(jsonResult);
        exitCode = typeof parsed.exitCode === 'number' ? parsed.exitCode : 0;
        plots = Array.isArray(parsed.plots) ? parsed.plots : [];
        plotly = Array.isArray(parsed.plotly) ? parsed.plotly : [];
      } catch (parseErr) {
        self.postMessage({
          type: 'STDERR',
          id,
          chunk: `Failed to parse Python result: ${parseErr?.message || parseErr}\n`,
        });
        exitCode = 1;
      }

      self.postMessage({
        type: 'EXECUTION_RESULT',
        id,
        ok: exitCode === 0,
        exitCode,
        plots,
        plotly,
      });
    } catch (err) {
      self.postMessage({
        type: 'STDERR',
        id,
        chunk: `${String((err && err.message) || err)}\n`,
      });
      self.postMessage({
        type: 'EXECUTION_RESULT',
        id,
        ok: false,
        exitCode: 1,
        plots: [],
        plotly: [],
      });
    } finally {
      activeRunId = null;
      self.getInputSync = null;
    }
  }
};

self.postMessage({ type: 'BOOT' });
