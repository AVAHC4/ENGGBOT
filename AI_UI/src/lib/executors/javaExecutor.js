/**
 * Java Code Executor using CheerpJ 5.0 (OpenJDK 21) in a dedicated Web Worker
 * with a warm in-memory compiler (java-runner.jar), real-time streaming I/O,
 * blocking interactive stdin, and real IndexedDB bytecode caching.
 *
 * Zero API / zero server: everything compiles and runs client-side.
 */

const WORKER_URL = '/workers/javaWorker.js';
const CACHE_KEY_PREFIX = 'cheerpj5-jdk21-runner-v1\0';
const DB_NAME = 'JavaBytecodeCacheV2';
const STORE_NAME = 'bytecode';
const MAX_CACHE_ENTRIES = 50;

// Optional profiled resource map from cjGetRuntimeResources() for faster cold starts.
// Populated once profiled against CheerpJ 5.0; null falls back to on-demand range fetches.
const PRELOAD_RESOURCES = null;

let worker = null;
let isInitialized = false;
let initPromise = null;
let initStartTime = 0;

let runCounter = 0;
let activeRunId = null;
let currentResolve = null;
let currentMsgHandler = null;
let currentStdout = '';
let currentStderr = '';
let waitingForInput = false;

let onProgressCallback = null;

let dbPromise = null;

export function setProgressCallback(callback) {
  onProgressCallback = typeof callback === 'function' ? callback : null;
}

function notifyProgress(stage, progress) {
  if (typeof onProgressCallback === 'function') {
    try {
      onProgressCallback(stage, progress);
    } catch { }
  }
}

// ---------------------------------------------------------------------------
// IndexedDB Bytecode Cache (stores actual compiled .class byte arrays in Base64)
// ---------------------------------------------------------------------------

function openDB() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onerror = () => resolve(null);
      req.onsuccess = () => resolve(req.result);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function getCachedBytecode(key) {
  try {
    const db = await openDB();
    if (!db) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const val = req.result;
        if (val && typeof val.mainClass === 'string' && typeof val.classes === 'string' && val.classes.length > 0) {
          resolve(val);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function cacheBytecode(key, entry) {
  try {
    const db = await openDB();
    if (!db) return;
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(entry, key);

    // Lightweight eviction so IndexedDB never grows unbounded
    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result > MAX_CACHE_ENTRIES) {
        const allKeysReq = store.getAllKeys();
        allKeysReq.onsuccess = () => {
          const keys = allKeysReq.result || [];
          const records = [];
          let remaining = keys.length;
          if (remaining === 0) return;
          for (const k of keys) {
            const getReq = store.get(k);
            getReq.onsuccess = () => {
              records.push({ k, ts: getReq.result?.timestamp || 0 });
              remaining--;
              if (remaining === 0) {
                records.sort((a, b) => a.ts - b.ts);
                const toDelete = records.length - MAX_CACHE_ENTRIES;
                for (let i = 0; i < toDelete; i++) {
                  store.delete(records[i].k);
                }
              }
            };
            getReq.onerror = () => {
              remaining--;
            };
          }
        };
      }
    };
  } catch { }
}

async function sha256(text) {
  const enc = new TextEncoder();
  const data = enc.encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// ---------------------------------------------------------------------------
// Worker lifecycle
// ---------------------------------------------------------------------------

export async function init() {
  if (isInitialized && worker) return;
  if (initPromise) return initPromise;

  initStartTime = Date.now();
  notifyProgress('Starting Java runtime...', 5);

  initPromise = new Promise((resolve, reject) => {
    let settled = false;
    let initTimeout = null;

    const cleanupListeners = (onMessage, onError) => {
      if (initTimeout) {
        clearTimeout(initTimeout);
        initTimeout = null;
      }
      if (worker) {
        try { worker.removeEventListener('message', onMessage); } catch { }
        try { worker.removeEventListener('error', onError); } catch { }
      }
    };

    try {
      worker = new Worker(WORKER_URL, { type: 'classic' });
    } catch (err) {
      initPromise = null;
      reject(new Error(`Failed to create Java worker: ${err?.message || err}`));
      return;
    }

    const onMessage = (e) => {
      const msg = e.data || {};
      if (msg.type === 'BOOT') {
        notifyProgress('Loading Java 21 runtime...', 15);
        worker.postMessage({ type: 'INIT', preloadResources: PRELOAD_RESOURCES });
      } else if (msg.type === 'PROGRESS') {
        notifyProgress(msg.stage || 'Loading Java...', msg.progress || 0);
      } else if (msg.type === 'READY') {
        if (settled) return;
        settled = true;
        cleanupListeners(onMessage, onError);
        isInitialized = true;
        const loadTime = ((Date.now() - initStartTime) / 1000).toFixed(1);
        console.log(`[JavaExecutor] Ready (CheerpJ 5.0 / OpenJDK ${msg.version || 21}) in ${loadTime}s`);
        notifyProgress('Java ready!', 100);
        resolve();
      } else if (msg.type === 'ERROR') {
        if (settled) return;
        settled = true;
        cleanupListeners(onMessage, onError);
        try { worker.terminate(); } catch { }
        worker = null;
        isInitialized = false;
        initPromise = null;
        reject(new Error(msg.error || 'Java worker initialization error'));
      }
    };

    const onError = (ev) => {
      if (settled) return;
      settled = true;
      cleanupListeners(onMessage, onError);
      try { worker.terminate(); } catch { }
      worker = null;
      isInitialized = false;
      initPromise = null;
      reject(new Error(ev?.message || 'Java worker failed to load'));
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);

    initTimeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanupListeners(onMessage, onError);
      try { worker.terminate(); } catch { }
      worker = null;
      isInitialized = false;
      initPromise = null;
      reject(new Error('Java runtime initialization timed out'));
    }, 120000);
  });

  return initPromise;
}

export function preload() {
  if (!isInitialized && !initPromise) {
    init().catch((err) => {
      console.warn('[JavaExecutor] Preload failed:', err?.message || err);
    });
  }
}

/**
 * Execute Java code with live stdout/stderr streaming and interactive stdin.
 *
 * @param {string} code - Java source code (full class or snippet)
 * @param {string} stdin - Pre-filled Custom Input (if non-empty, runs in batch mode)
 * @param {Function} onInputRequest - Called when Scanner/BufferedReader/System.in waits for input.
 *                                    Should resolve to a string line, or null for EOF.
 * @param {string} _langId - Unused (kept for executor interface parity)
 * @param {Object} options - Optional streaming callbacks: { onStdout, onStderr, onStatus }
 */
export async function execute(code, stdin = '', onInputRequest, _langId = 'java', options = {}) {
  const onStdout = typeof options.onStdout === 'function' ? options.onStdout : null;
  const onStderr = typeof options.onStderr === 'function' ? options.onStderr : null;
  const onStatus = typeof options.onStatus === 'function' ? options.onStatus : null;

  if (!isInitialized || !worker) {
    if (onStatus) onStatus('Loading Java 21 runtime...');
    await init();
  }

  const runId = ++runCounter;
  activeRunId = runId;
  currentStdout = '';
  currentStderr = '';
  waitingForInput = false;

  const userSource = String(code ?? '');
  const prefilled = String(stdin ?? '');
  const interactive = prefilled.length === 0;

  let cacheKey = null;
  let cached = null;
  try {
    cacheKey = await sha256(CACHE_KEY_PREFIX + userSource);
    cached = await getCachedBytecode(cacheKey);
  } catch { }

  return new Promise((resolve) => {
    const finish = (result) => {
      if (currentMsgHandler && worker) {
        try { worker.removeEventListener('message', currentMsgHandler); } catch { }
      }
      if (activeRunId === runId) {
        activeRunId = null;
        currentMsgHandler = null;
        currentResolve = null;
        waitingForInput = false;
      }
      resolve(result);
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
        waitingForInput = true;
        if (onStatus) onStatus('Waiting for input...');

        let line = null;
        try {
          if (typeof onInputRequest === 'function') {
            const val = await onInputRequest('');
            line = val === null || val === undefined ? null : String(val);
          } else {
            const val = typeof window !== 'undefined' ? window.prompt('Program input:') : null;
            line = val === null ? null : String(val);
          }
        } catch {
          line = null;
        }

        // Ignore if run was cancelled while awaiting input
        if (activeRunId !== runId || !worker) return;
        waitingForInput = false;
        if (onStatus) onStatus('Running...');

        if (line === null) {
          worker.postMessage({ type: 'STDIN_EOF' });
        } else {
          worker.postMessage({ type: 'STDIN_INPUT', line });
        }
        return;
      }

      if (msg.type === 'EXECUTION_RESULT') {
        if (!msg.fromCache && msg.compiledMainClass && msg.compiledClasses && cacheKey) {
          cacheBytecode(cacheKey, {
            mainClass: msg.compiledMainClass,
            classes: msg.compiledClasses,
            timestamp: Date.now(),
          });
        }
        finish({
          output: currentStdout,
          error: currentStderr,
          exitCode: typeof msg.exitCode === 'number' ? msg.exitCode : (msg.ok ? 0 : 1),
          compileError: Boolean(msg.compileError),
          fromCache: Boolean(msg.fromCache),
          streamed: Boolean(onStdout || onStderr),
        });
      }
    };
    currentMsgHandler = handler;
    currentResolve = finish;
    worker.addEventListener('message', handler);

    worker.postMessage({
      type: 'EXECUTE',
      id: runId,
      code: userSource,
      stdin: prefilled,
      interactive,
      cachedMainClass: cached ? cached.mainClass : null,
      cachedClasses: cached ? cached.classes : null,
      preloadResources: PRELOAD_RESOURCES,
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
    name: 'Java Executor',
    runtime: 'CheerpJ 5.0 (OpenJDK 21 in Web Worker)',
    version: '5.0',
    ready: isInitialized,
  };
}

export async function getRuntimeResources() {
  if (!worker || !isInitialized) return null;
  const id = ++runCounter;
  return new Promise((resolve) => {
    const handler = (e) => {
      const msg = e.data || {};
      if (msg.type === 'RESOURCES' && msg.id === id) {
        worker?.removeEventListener('message', handler);
        resolve(msg.resources || null);
      }
    };
    worker.addEventListener('message', handler);
    worker.postMessage({ type: 'GET_RESOURCES', id });
  });
}

export async function cancel() {
  const resolvePending = currentResolve;
  const out = currentStdout;
  const err = currentStderr;

  if (worker) {
    if (currentMsgHandler) {
      try { worker.removeEventListener('message', currentMsgHandler); } catch { }
    }
    try { worker.terminate(); } catch { }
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
      cancelled: true,
      streamed: true,
    });
  }
}
