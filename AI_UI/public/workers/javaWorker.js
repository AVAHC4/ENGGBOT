/* eslint-disable no-restricted-globals */
/**
 * Dedicated Web Worker hosting CheerpJ 5.0 (OpenJDK 21) + warm InMemoryRunner.
 *
 * Benefits:
 * - Zero API / zero server: compiles and executes entirely in the browser.
 * - Real-time line-by-line stdout/stderr streaming via async CheerpJ natives.
 * - True blocking interactive stdin (Scanner / BufferedReader / System.in.read)
 *   via a Promise-backed native method — pauses right on the reading line until
 *   the user submits input in the Console, no Atomics.wait() needed.
 * - Non-blocking UI + true Stop/cancel via worker.terminate().
 */

const CHEERPJ_LOADER_URL = 'https://cjrtnc.leaningtech.com/5.0/loader.js';
const RUNNER_JAR_PATH = '/app/workers/java-runner.jar';
const JAVA_VERSION = 21;

let initialized = false;
let initPromise = null;
let runnerClass = null;

let activeRunId = null;
let pendingStdinResolve = null;
let inputEofSent = false;

function postProgress(stage, progress) {
  self.postMessage({ type: 'PROGRESS', stage, progress });
}

function resolvePendingStdin(value) {
  if (pendingStdinResolve) {
    const fn = pendingStdinResolve;
    pendingStdinResolve = null;
    fn(value);
  }
}

const cheerpjNatives = {
  async Java_com_enggbot_Bridge_writeStdout(_lib, text) {
    if (text != null) {
      const s = String(text);
      if (s.length > 0) {
        self.postMessage({ type: 'STDOUT', id: activeRunId, chunk: s });
      }
    }
  },

  async Java_com_enggbot_Bridge_writeStderr(_lib, text) {
    if (text != null) {
      const s = String(text);
      if (s.length > 0) {
        self.postMessage({ type: 'STDERR', id: activeRunId, chunk: s });
      }
    }
  },

  async Java_com_enggbot_Bridge_readStdinLine(_lib) {
    if (inputEofSent) return null;
    return new Promise((resolve) => {
      pendingStdinResolve = resolve;
      self.postMessage({ type: 'REQUEST_INPUT', id: activeRunId });
    });
  },

  async Java_com_enggbot_Bridge_onStatus(_lib, status) {
    if (status != null) {
      self.postMessage({ type: 'STATUS', id: activeRunId, stage: String(status) });
    }
  },
};

function canUseWasmGC() {
  // CheerpJ 5.0's wasmGC engine is experimental and only supports very recent
  // browsers (Chrome/Edge 137+, Firefox 153+, Safari 27+). Keep false by default
  // for maximum compatibility with javac/reflection; flip on once verified.
  return false;
}

async function ensureInit(preloadResources) {
  if (initialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    postProgress('Loading Java 21 runtime...', 15);
    self.importScripts(CHEERPJ_LOADER_URL);

    if (typeof self.cheerpjInit !== 'function') {
      throw new Error('CheerpJ loader did not expose cheerpjInit');
    }

    postProgress('Initializing OpenJDK 21...', 45);
    const initOptions = {
      version: JAVA_VERSION,
      natives: cheerpjNatives,
    };
    if (canUseWasmGC()) {
      initOptions.wasmGC = true;
    }
    if (preloadResources && typeof preloadResources === 'object') {
      initOptions.preloadResources = preloadResources;
    }

    await self.cheerpjInit(initOptions);

    postProgress('Loading in-memory compiler...', 80);
    const lib = await self.cheerpjRunLibrary(RUNNER_JAR_PATH);
    runnerClass = await lib.com.enggbot.InMemoryRunner;

    if (!runnerClass) {
      throw new Error('Failed to load com.enggbot.InMemoryRunner from java-runner.jar');
    }

    initialized = true;
    postProgress('Java ready!', 100);
  })();

  try {
    await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
}

self.addEventListener('message', async (event) => {
  const msg = event.data || {};

  if (msg.type === 'INIT') {
    try {
      await ensureInit(msg.preloadResources);
      self.postMessage({ type: 'READY', version: JAVA_VERSION });
    } catch (err) {
      self.postMessage({
        type: 'ERROR',
        error: String((err && err.message) || err),
      });
    }
    return;
  }

  if (msg.type === 'STDIN_INPUT') {
    resolvePendingStdin(typeof msg.line === 'string' ? msg.line : '');
    return;
  }

  if (msg.type === 'STDIN_EOF') {
    inputEofSent = true;
    resolvePendingStdin(null);
    return;
  }

  if (msg.type === 'GET_RESOURCES') {
    try {
      const resources =
        typeof self.cjGetRuntimeResources === 'function'
          ? self.cjGetRuntimeResources()
          : '{}';
      self.postMessage({ type: 'RESOURCES', id: msg.id, resources });
    } catch (err) {
      self.postMessage({
        type: 'RESOURCES',
        id: msg.id,
        resources: '{}',
        error: String((err && err.message) || err),
      });
    }
    return;
  }

  if (msg.type === 'EXECUTE') {
    const {
      id,
      code = '',
      stdin = '',
      interactive = true,
      cachedMainClass = null,
      cachedClasses = null,
      preloadResources = null,
    } = msg;

    activeRunId = id;
    inputEofSent = false;
    pendingStdinResolve = null;

    try {
      if (!initialized) {
        await ensureInit(preloadResources);
      }

      if (cachedMainClass && cachedClasses) {
        self.postMessage({ type: 'STATUS', id, stage: 'Running (cached)...' });
        const exitCode = Number(
          await runnerClass.runCached(
            String(cachedMainClass),
            String(cachedClasses),
            String(stdin || ''),
            Boolean(interactive)
          )
        );
        self.postMessage({
          type: 'EXECUTION_RESULT',
          id,
          ok: exitCode === 0,
          exitCode: Number.isFinite(exitCode) ? exitCode : 1,
          fromCache: true,
        });
        return;
      }

      const raw = String(
        await runnerClass.compileAndRun(
          String(code || ''),
          String(stdin || ''),
          Boolean(interactive)
        )
      );

      const firstNl = raw.indexOf('\n');
      const header = firstNl === -1 ? raw : raw.slice(0, firstNl);
      const body = firstNl === -1 ? '' : raw.slice(firstNl + 1);
      const parts = header.split('\t');
      const status = parts[0];
      const exitCode = parseInt(parts[1] || '1', 10);

      if (status === 'OK') {
        const mainClass = parts[2] || 'Main';
        self.postMessage({
          type: 'EXECUTION_RESULT',
          id,
          ok: exitCode === 0,
          exitCode: Number.isFinite(exitCode) ? exitCode : 0,
          compiledMainClass: mainClass,
          compiledClasses: body,
          fromCache: false,
        });
      } else {
        self.postMessage({
          type: 'EXECUTION_RESULT',
          id,
          ok: false,
          exitCode: Number.isFinite(exitCode) ? exitCode : 1,
          compileError: status === 'COMPILE_ERROR',
          fromCache: false,
        });
      }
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
        fromCache: false,
      });
    } finally {
      activeRunId = null;
      resolvePendingStdin(null);
    }
  }
});

self.postMessage({ type: 'BOOT' });
