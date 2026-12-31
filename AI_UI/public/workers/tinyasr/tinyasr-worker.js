// Recognition worker for Telegram's TinyASR (WebAssembly).
// Holds one tinyasr_models handle per downloaded model and one active tinyasr_session.
const BEAM = 1; // Greedy full-context pass (fastest in WASM; beam 4 is ~20% slower).
const SPIN = 2000;
const decoder = new TextDecoder();
const encoder = new TextEncoder();

let MEM = null;
let H = 0;
let ctl = null;
let runTask = null;
let x = null;
let vad = null;
let para = null;
let S = 0;
let M = 0;
const models = Object.create(null);

const mem = () => new Uint8Array(MEM.buffer);

function readCStr(ptr) {
  if (!ptr) return null;
  const bytes = mem();
  let end = ptr;
  while (bytes[end]) end++;
  // slice() copies out of SharedArrayBuffer when multi-threaded WASM is active;
  // TextDecoder.decode() throws on views backed by a SharedArrayBuffer.
  return decoder.decode(bytes.slice(ptr, end));
}

function parallelFor(n, task, ctx) {
  ctl[1] = n;
  ctl[4] = task;
  ctl[5] = ctx;
  Atomics.store(ctl, 2, 0);
  Atomics.store(ctl, 3, 0);
  Atomics.add(ctl, 0, 1);
  Atomics.notify(ctl, 0);

  for (;;) {
    const i = Atomics.add(ctl, 2, 1);
    if (i >= n) break;
    runTask(task, ctx, i);
  }

  for (let k = 0, done; (done = Atomics.load(ctl, 3)) < H; k++) {
    if (k > SPIN) Atomics.wait(ctl, 3, done, 1);
  }
}

async function instantiate(msg) {
  const now = () => performance.now() / 1000;
  const canThread =
    msg.mt &&
    msg.threads > 1 &&
    self.crossOriginIsolated &&
    typeof SharedArrayBuffer === "function";

  if (canThread) {
    const helpers = [];
    let timeoutId = null;
    try {
      MEM = new WebAssembly.Memory({ initial: 1024, maximum: 16384, shared: true });
      ctl = new Int32Array(new SharedArrayBuffer(64));
      const mod = new WebAssembly.Module(msg.mt);
      const ex = new WebAssembly.Instance(mod, {
        env: { memory: MEM, now, parallel_for: parallelFor },
      }).exports;

      runTask = ex.tinyasr_web_task;
      if (!runTask) throw new Error("WASM binary is not a threaded build");

      const STACK = 1 << 20;
      const alloc = ex.tinyasr_alloc;

      await new Promise((resolve, reject) => {
        let up = 0;
        timeoutId = setTimeout(
          () => reject(new Error("TinyASR helper worker startup timed out")),
          10000
        );

        for (let k = 1; k < msg.threads; k++) {
          const w = new Worker(msg.helperUrl);
          helpers.push(w);
          w.onerror = w.onmessageerror = (err) => {
            err.preventDefault?.();
            reject(err.message || err);
          };
          w.onmessage = () => {
            if (++up === msg.threads - 1) resolve();
          };
          w.postMessage({
            mod,
            name: "tinyasr",
            memory: MEM,
            ctl,
            top: alloc(STACK) + STACK,
            tls: alloc(ex.__tls_size.value),
            spin: SPIN,
          });
        }
      });

      H = helpers.length;
      for (const w of helpers) {
        w.onerror = null;
        w.onmessageerror = null;
        w.onmessage = null;
      }
      return ex;
    } catch (err) {
      helpers.forEach((w) => w.terminate());
      runTask = null;
      H = 0;
      console.warn("TinyASR: falling back to single thread:", err);
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
  }

  const ex = new WebAssembly.Instance(new WebAssembly.Module(msg.wasm), {
    env: { now },
  }).exports;
  MEM = ex.memory;
  return ex;
}

function putBytes(bytes) {
  const ptr = x.tinyasr_alloc(bytes.length);
  mem().set(bytes, ptr);
  return [ptr, bytes.length];
}

function putCStr(str) {
  return putBytes(encoder.encode(str + "\0"));
}

function freeBuf([ptr, len]) {
  x.tinyasr_dealloc(ptr, len);
}

function withPcm(samples, fn) {
  const byteLen = samples.length * 4;
  const ptr = x.tinyasr_alloc(byteLen);
  new Float32Array(MEM.buffer, ptr, samples.length).set(samples);
  try {
    return fn(ptr);
  } finally {
    x.tinyasr_dealloc(ptr, byteLen);
  }
}

function loadModel(file, buf) {
  if (models[file]) return;

  const asrBuf = putBytes(new Uint8Array(buf));
  const vadBuf = putBytes(vad);
  const errPtr = x.tinyasr_alloc(512);
  mem()[errPtr] = 0;

  const m = x.tinyasr_load(asrBuf[0], asrBuf[1], vadBuf[0], vadBuf[1], errPtr, 512);
  freeBuf(asrBuf);
  freeBuf(vadBuf);
  const errText = readCStr(errPtr);
  x.tinyasr_dealloc(errPtr, 512);

  if (!m) {
    throw new Error(errText || `Could not load model ${file}`);
  }

  if (para) {
    const paraBuf = putBytes(para);
    const pErrPtr = x.tinyasr_alloc(256);
    mem()[pErrPtr] = 0;
    const ok = x.tinyasr_set_para(m, paraBuf[0], paraBuf[1], pErrPtr, 256);
    const pErrText = readCStr(pErrPtr);
    freeBuf(paraBuf);
    x.tinyasr_dealloc(pErrPtr, 256);
    if (!ok) {
      console.warn("TinyASR: paragraph model disabled:", pErrText);
    }
  }

  if (H > 0) {
    x.tinyasr_set_parallel_for(m, x.tinyasr_web_parallel_for(), 0, H + 1);
  }

  models[file] = m;
}

function createSession(file, lang) {
  const modelPtr = models[file];
  if (!modelPtr) {
    throw new Error(`TinyASR model ${file} is not loaded`);
  }
  const langBuf = putCStr(lang || "");
  const errPtr = x.tinyasr_alloc(512);
  mem()[errPtr] = 0;

  const ptr = x.tinyasr_session_new(modelPtr, langBuf[0], x.tinyasr_clock(), BEAM, 0, errPtr, 512);
  const errText = readCStr(errPtr);
  freeBuf(langBuf);
  x.tinyasr_dealloc(errPtr, 512);

  if (!ptr) {
    throw new Error(errText || `Could not start TinyASR session for "${lang}"`);
  }
  return ptr;
}

function finishSession() {
  if (!S) return;
  const json = readCStr(x.tinyasr_session_finish(S));
  x.tinyasr_session_free(S);
  S = 0;
  if (json) {
    self.postMessage({ type: "events", ev: JSON.parse(json) });
  }
}

self.onmessage = async (ev) => {
  const msg = ev.data;
  try {
    if (msg.type === "init") {
      vad = new Uint8Array(msg.vad);
      para = msg.para ? new Uint8Array(msg.para) : null;
      x = await instantiate(msg);
      self.postMessage({ type: "ready", threads: H + 1 });
    } else if (msg.type === "model") {
      const t0 = performance.now();
      loadModel(msg.file, msg.buf);
      self.postMessage({
        type: "loaded",
        file: msg.file,
        ms: Math.round(performance.now() - t0),
      });
    } else if (msg.type === "start") {
      finishSession();
      M = models[msg.file];
      S = createSession(msg.file, msg.lang);
      self.postMessage({ type: "started", file: msg.file, lang: msg.lang });
    } else if (msg.type === "audio") {
      if (S) {
        const json = readCStr(withPcm(msg.x, (ptr) => x.tinyasr_session_push(S, ptr, msg.x.length)));
        if (json) {
          self.postMessage({ type: "events", ev: JSON.parse(json) });
        }
      }
    } else if (msg.type === "stop") {
      finishSession();
      self.postMessage({ type: "stopped" });
    } else if (msg.type === "abort") {
      if (S) {
        x.tinyasr_session_free(S);
        S = 0;
      }
    }
  } catch (err) {
    self.postMessage({
      type: "error",
      op: msg.type,
      file: msg.file,
      text: err instanceof Error ? err.message : String(err),
    });
  }
};
