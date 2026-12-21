/**
 * Python Code Executor using Pyodide v0.25.0 in a dedicated Web Worker with:
 * - Lazy loading of numpy / matplotlib / plotly (fast initial boot).
 * - Live line-by-line stdout/stderr streaming.
 * - Blocking interactive input for input() and sys.stdin via SharedArrayBuffer,
 *   including proper EOF (Ctrl+D) signaling and bounds checking.
 * - True Stop/cancel via worker.terminate().
 */

const WORKER_URL = '/workers/pythonWorker.js';
const STDIN_BUFFER_BYTES = 256 * 1024; // 256 KB max single interactive line
const EXEC_TIMEOUT_MS = 60000;
const INPUT_WAIT_TIMEOUT_MS = 5 * 60 * 1000;

let worker = null;
let isInitialized = false;
let initPromise = null;
let initStartTime = 0;

let runCounter = 0;
let activeRunId = null;
let currentResolve = null;
let currentMsgHandler = null;
let currentExecTimeoutId = null;
let currentInputWaitTimeoutId = null;
let currentStdout = '';
let currentStderr = '';
let waitingForInput = false;

let onProgressCallback = null;

export function setProgressCallback(callback) {
  onProgressCallback = typeof callback === 'function' ? callback : null;
}

function notifyProgress(stage, progress) {
  if (typeof onProgressCallback === 'function') {
    try {
      onProgressCallback(stage, progress);
    } catch {}
  }
}

function clearTimers() {
  if (currentExecTimeoutId) {
    clearTimeout(currentExecTimeoutId);
    currentExecTimeoutId = null;
  }
  if (currentInputWaitTimeoutId) {
    clearTimeout(currentInputWaitTimeoutId);
    currentInputWaitTimeoutId = null;
  }
}

export async function init() {
  if (isInitialized && worker) return;
  if (initPromise) return initPromise;

  initStartTime = Date.now();
  notifyProgress('Starting Python runtime...', 5);

  initPromise = new Promise((resolve, reject) => {
    let settled = false;
    let initTimeout = null;

    const cleanupListeners = (onMessage, onError) => {
      if (initTimeout) {
        clearTimeout(initTimeout);
        initTimeout = null;
      }
      if (worker) {
        try { worker.removeEventListener('message', onMessage); } catch {}
        try { worker.removeEventListener('error', onError); } catch {}
      }
    };

    try {
      worker = new Worker(WORKER_URL, { type: 'classic' });
    } catch (err) {
      initPromise = null;
      reject(new Error(`Failed to create Python worker: ${err?.message || err}`));
      return;
    }

    const onMessage = (e) => {
      const msg = e.data || {};
      if (msg.type === 'BOOT') {
        notifyProgress('Loading Pyodide...', 15);
        worker.postMessage({ type: 'INIT' });
      } else if (msg.type === 'PROGRESS') {
        notifyProgress(msg.stage || 'Loading Python...', msg.progress || 0);
      } else if (msg.type === 'READY') {
        if (settled) return;
        settled = true;
        cleanupListeners(onMessage, onError);
        isInitialized = true;
        const loadTime = ((Date.now() - initStartTime) / 1000).toFixed(1);
        console.log(`[PythonExecutor] Ready (Pyodide v${msg.version || '0.25.0'}) in ${loadTime}s`);
        notifyProgress('Python ready!', 100);
        resolve();
      } else if (msg.type === 'ERROR') {
        if (settled) return;
        settled = true;
        cleanupListeners(onMessage, onError);
        try { worker.terminate(); } catch {}
        worker = null;
        isInitialized = false;
        initPromise = null;
        reject(new Error(msg.error || 'Python worker init error'));
      }
    };

    const onError = (ev) => {
      if (settled) return;
      settled = true;
      cleanupListeners(onMessage, onError);
      try { worker.terminate(); } catch {}
      worker = null;
      isInitialized = false;
      initPromise = null;
      reject(new Error(ev?.message || 'Python worker failed to start'));
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);

    initTimeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanupListeners(onMessage, onError);
      try { worker.terminate(); } catch {}
      worker = null;
      isInitialized = false;
      initPromise = null;
      reject(new Error('Python worker initialization timed out'));
    }, 90000);
  });

  return initPromise;
}

export function preload() {
  if (!isInitialized && !initPromise) {
    init().catch(() => {});
  }
}

/**
 * Execute Python code with live stdout/stderr streaming and blocking stdin.
 *
 * @param {string} code - Python source code
 * @param {string} stdin - Pre-filled Custom Input (if non-empty, runs in batch mode)
 * @param {Function} onInputRequest - Called when input() or sys.stdin blocks.
 *                                    Should resolve to a string line, or null for EOF.
 * @param {string} _langId - Unused (kept for executor interface parity)
 * @param {Object} options - Optional streaming callbacks: { onStdout, onStderr, onStatus }
 */
export async function execute(code, stdin = '', onInputRequest, _langId = 'python', options = {}) {
  const onStdout = typeof options.onStdout === 'function' ? options.onStdout : null;
  const onStderr = typeof options.onStderr === 'function' ? options.onStderr : null;
  const onStatus = typeof options.onStatus === 'function' ? options.onStatus : null;

  if (!isInitialized || !worker) {
    if (onStatus) onStatus('Loading Python runtime...');
    await init();
  }

  const runId = ++runCounter;
  activeRunId = runId;
  currentStdout = '';
  currentStderr = '';
  waitingForInput = false;

  const prefilled = String(stdin ?? '');
  const coi = typeof crossOriginIsolated !== 'undefined' && crossOriginIsolated === true;
  const interactive = prefilled.length === 0 && coi;

  const sabSignal = interactive ? new SharedArrayBuffer(8) : null;
  const signal = sabSignal ? new Int32Array(sabSignal) : null;
  const sabBuffer = interactive ? new SharedArrayBuffer(STDIN_BUFFER_BYTES) : null;
  const bufView = sabBuffer ? new Uint8Array(sabBuffer) : null;

  return new Promise((resolve) => {
    const finish = (result) => {
      clearTimers();
      if (currentMsgHandler && worker) {
        try { worker.removeEventListener('message', currentMsgHandler); } catch {}
      }
      if (activeRunId === runId) {
        activeRunId = null;
        currentMsgHandler = null;
        currentResolve = null;
        waitingForInput = false;
      }
      resolve(result);
    };

    const killForTimeout = (message) => {
      const out = currentStdout;
      const err = currentStderr;
      if (worker) {
        if (currentMsgHandler) {
          try { worker.removeEventListener('message', currentMsgHandler); } catch {}
        }
        try { worker.terminate(); } catch {}
      }
      worker = null;
      isInitialized = false;
      initPromise = null;
      if (onStderr) onStderr(`${message}\n`);
      finish({
        output: out,
        error: err ? `${err}\n${message}` : message,
        exitCode: 124,
        plots: [],
        plotly: [],
        streamed: Boolean(onStdout || onStderr),
      });
    };

    const armExecTimer = () => {
      if (currentExecTimeoutId) clearTimeout(currentExecTimeoutId);
      currentExecTimeoutId = setTimeout(() => {
        killForTimeout('Execution timeout: Code took too long to execute');
      }, EXEC_TIMEOUT_MS);
    };

    const armInputWaitTimer = () => {
      if (currentInputWaitTimeoutId) clearTimeout(currentInputWaitTimeoutId);
      currentInputWaitTimeoutId = setTimeout(() => {
        killForTimeout('Input timeout: no input received');
      }, INPUT_WAIT_TIMEOUT_MS);
    };

    const handler = async (e) => {
      const msg = e.data || {};
      if (msg.id !== undefined && msg.id !== runId) return;

      if (msg.type === 'STATUS') {
        if (onStatus && msg.stage) onStatus(msg.stage);
        return;
      }

      if (msg.type === 'STDOUT') {
        const chunk = String(msg.chunk ?? '');
        if (chunk) {
          currentStdout += chunk;
          if (onStdout) onStdout(chunk);
        }
        return;
      }

      if (msg.type === 'STDERR') {
        const chunk = String(msg.chunk ?? '');
        if (chunk) {
          currentStderr += chunk;
          if (onStderr) onStderr(chunk);
        }
        return;
      }

      if (msg.type === 'REQUEST_INPUT') {
        if (currentExecTimeoutId) {
          clearTimeout(currentExecTimeoutId);
          currentExecTimeoutId = null;
        }
        waitingForInput = true;
        if (onStatus) onStatus('Waiting for input...');
        armInputWaitTimer();

        let answer = null;
        try {
          if (typeof onInputRequest === 'function') {
            const val = await onInputRequest(String(msg.prompt || ''));
            answer = val === null || val === undefined ? null : String(val);
          } else {
            const val = typeof window !== 'undefined' ? window.prompt(String(msg.prompt || 'Program input:')) : null;
            answer = val === null ? null : String(val);
          }
        } catch {
          answer = null;
        }

        // Ignore if run was cancelled or timed out while waiting for input
        if (activeRunId !== runId || !worker) return;

        if (currentInputWaitTimeoutId) {
          clearTimeout(currentInputWaitTimeoutId);
          currentInputWaitTimeoutId = null;
        }
        waitingForInput = false;
        if (onStatus) onStatus('Running...');
        armExecTimer();

        if (signal && bufView) {
          if (answer === null) {
            // Signal EOF (Ctrl+D)
            Atomics.store(signal, 1, 0);
            Atomics.store(signal, 0, 2);
            Atomics.notify(signal, 0);
          } else {
            let bytes = new TextEncoder().encode(answer);
            if (bytes.length > bufView.length) {
              bytes = bytes.slice(0, bufView.length);
            }
            bufView.set(bytes, 0);
            Atomics.store(signal, 1, bytes.length);
            Atomics.store(signal, 0, 1);
            Atomics.notify(signal, 0);
          }
        }
        return;
      }

      if (msg.type === 'EXECUTION_RESULT') {
        finish({
          output: currentStdout,
          error: currentStderr,
          exitCode: typeof msg.exitCode === 'number' ? msg.exitCode : (msg.ok ? 0 : 1),
          plots: Array.isArray(msg.plots) ? msg.plots : [],
          plotly: Array.isArray(msg.plotly) ? msg.plotly : [],
          streamed: Boolean(onStdout || onStderr),
        });
      }
    };

    currentMsgHandler = handler;
    currentResolve = finish;
    worker.addEventListener('message', handler);

    armExecTimer();
    worker.postMessage({
      type: 'EXECUTE',
      id: runId,
      code: String(code ?? ''),
      stdin: prefilled,
      interactive,
      crossOriginIsolated: coi,
      sabSignal,
      sabBuffer,
    });
  });
}

export function isReady() {
  return isInitialized;
}

export function isWaitingForInput() {
  return waitingForInput;
}

export function getInfo() {
  return {
    name: 'Python Executor',
    runtime: 'Pyodide (Web Worker)',
    version: 'v0.25.0',
    ready: isInitialized,
  };
}

export async function cancel() {
  const resolvePending = currentResolve;
  const out = currentStdout;
  const err = currentStderr;

  clearTimers();
  if (worker) {
    if (currentMsgHandler) {
      try { worker.removeEventListener('message', currentMsgHandler); } catch {}
    }
    try { worker.terminate(); } catch {}
  }

  worker = null;
  isInitialized = false;
  initPromise = null;
  activeRunId = null;
  currentMsgHandler = null;
  currentResolve = null;
  waitingForInput = false;

  if (resolvePending) {
    resolvePending({
      output: out,
      error: err,
      exitCode: 130,
      plots: [],
      plotly: [],
      cancelled: true,
      streamed: true,
    });
  }
}
