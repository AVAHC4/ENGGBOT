"use client";

export interface TinyAsrWord {
  text: string;
  start: number;
  end: number;
  join?: boolean;
}

export type TinyAsrEvent =
  | { type: "commit"; words: TinyAsrWord[] }
  | { type: "replace"; words: TinyAsrWord[] }
  | { type: "partial"; open: TinyAsrWord[]; tail: TinyAsrWord[] }
  | { type: "eou"; at: number; p: number };

export interface TinyAsrModelSpec {
  file: string;
  name: string;
  langs: readonly string[];
  mb: number;
}

export interface TinyAsrStatusUpdate {
  phase: "initializing" | "downloading" | "loading" | "ready";
  message: string;
  percent?: number;
}

export interface TinyAsrSessionHandlers {
  onStatus?: (status: TinyAsrStatusUpdate) => void;
  onEvents: (events: TinyAsrEvent[]) => void;
  onWarning?: (message: string) => void;
  onError?: (message: string) => void;
}

export interface TinyAsrActiveRecording {
  stop: () => Promise<void>;
  abort: () => void;
}

const WASM_BASE_URL = "/workers/tinyasr/";
const WORKER_URL = "/workers/tinyasr/tinyasr-worker.js";
const HELPER_URL = "/workers/tinyasr/tinyasr-helper.js";
const WORKLET_URL = "/workers/tinyasr/tinyasr-pcm-worklet.js";
const MODEL_CACHE_NAME = "tinyasr-models-v1";

const MODEL_BASE_URLS = [
  "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/",
  "https://dkaraush.github.io/tinyasr/models/",
] as const;

const SILERO_VAD_FILE = "silero_vad.onnx";
const SILERO_VAD_MB = 1.9;
const TINYPAR_FILE = "tinypar.tpar";
const TINYPAR_MB = 0.7;

// Language packs published at TelegramMessenger/TinyASR (and mirrored on GitHub Pages).
export const TINYASR_MODELS: readonly TinyAsrModelSpec[] = [
  { file: "en-ru-uk.tzf", name: "English, Russian, Ukrainian", langs: ["en", "ru", "uk"], mb: 33.4 },
  { file: "en-es-it-pt.tzf", name: "Spanish, Italian, Portuguese", langs: ["es", "it", "pt"], mb: 32.2 },
  { file: "fr-de.tzf", name: "French, German", langs: ["fr", "de"], mb: 32.3 },
  { file: "ja.tzf", name: "Japanese", langs: ["ja", "ja-Hira", "ja-Kana"], mb: 37.0 },
  { file: "ko.tzf", name: "Korean", langs: ["ko"], mb: 36.0 },
  { file: "zh.tzf", name: "Chinese", langs: ["zh-Hans", "zh-Hant"], mb: 37.2 },
  { file: "hi-mr-ur.tzf", name: "Hindi, Marathi, Urdu", langs: ["hi", "hi-Deva", "mr", "mr-Deva", "ur"], mb: 31.8 },
  { file: "bn.tzf", name: "Bengali", langs: ["bn"], mb: 34.2 },
  { file: "ta-te-kn-ml.tzf", name: "Tamil, Telugu, Kannada, Malayalam", langs: ["ta", "te", "kn", "ml"], mb: 37.0 },
  { file: "gu-bn-pa-si-or-as.tzf", name: "Gujarati, Bengali, Punjabi, Sinhala, Odia, Assamese", langs: ["gu", "bn", "pa", "si", "or", "as"], mb: 36.5 },
  { file: "ar.tzf", name: "Arabic", langs: ["ar", "ar-EG", "ar-Levantine", "ar-Gulf", "ar-IQ", "ar-MA", "ar-DZ", "ar-TN", "ar-LY", "ar-SD", "ar-YE", "ar-MR"], mb: 31.3 },
  { file: "fa.tzf", name: "Persian", langs: ["fa"], mb: 35.8 },
  { file: "he.tzf", name: "Hebrew", langs: ["he"], mb: 36.1 },
  { file: "tr-az.tzf", name: "Turkish, Azerbaijani", langs: ["tr", "az"], mb: 31.3 },
  { file: "id-ms.tzf", name: "Indonesian, Malay", langs: ["id", "ms"], mb: 31.3 },
  { file: "vi.tzf", name: "Vietnamese", langs: ["vi"], mb: 35.1 },
  { file: "th-lo.tzf", name: "Thai, Lao", langs: ["th", "lo"], mb: 35.1 },
  { file: "pl-cs-sk.tzf", name: "Polish, Czech, Slovak", langs: ["pl", "cs", "sk"], mb: 31.8 },
  { file: "nl-sv-no-da-is-af.tzf", name: "Dutch, Swedish, Norwegian, Danish, Icelandic, Afrikaans", langs: ["nl", "sv", "no-Bokmål", "no-Nynorsk", "da", "is", "af"], mb: 36.5 },
  { file: "bg-sr-hr-bs-sl-mk.tzf", name: "Bulgarian, Serbian, Croatian, Bosnian, Slovenian, Macedonian", langs: ["bg", "sr", "sr_latn", "hr", "bs", "sl", "mk"], mb: 35.8 },
  { file: "hu-fi-et.tzf", name: "Hungarian, Finnish, Estonian", langs: ["hu", "fi", "et"], mb: 36.2 },
  { file: "ro-sq.tzf", name: "Romanian, Albanian", langs: ["ro", "sq"], mb: 35.1 },
  { file: "el.tzf", name: "Greek", langs: ["el"], mb: 34.2 },
  { file: "lt-lv.tzf", name: "Lithuanian, Latvian", langs: ["lt", "lv"], mb: 35.1 },
  { file: "ka-hy.tzf", name: "Georgian, Armenian", langs: ["ka", "hy"], mb: 35.1 },
  { file: "kk-ky.tzf", name: "Kazakh, Kyrgyz", langs: ["kk", "ky"], mb: 36.0 },
  { file: "uz.tzf", name: "Uzbek", langs: ["uz-Latn", "uz-Latin-Russian", "uz-Cyrl"], mb: 34.2 },
  { file: "ku.tzf", name: "Kurdish", langs: ["ku-Kurmanji", "ku-Sorani"], mb: 35.1 },
  { file: "tt-ba.tzf", name: "Tatar, Bashkir", langs: ["tt", "ba"], mb: 36.0 },
  { file: "mn.tzf", name: "Mongolian", langs: ["mn"], mb: 35.0 },
  { file: "tg.tzf", name: "Tajik", langs: ["tg"], mb: 35.0 },
  { file: "tk.tzf", name: "Turkmen", langs: ["tk"], mb: 35.0 },
  { file: "am.tzf", name: "Amharic", langs: ["am"], mb: 35.0 },
  { file: "be.tzf", name: "Belarusian", langs: ["be"], mb: 35.1 },
  { file: "my.tzf", name: "Burmese", langs: ["my"], mb: 34.2 },
  { file: "en-km.tzf", name: "Khmer", langs: ["km"], mb: 30.1 },
  { file: "yue.tzf", name: "Cantonese", langs: ["yue"], mb: 37.9 },
];

const DEFAULT_MODEL = TINYASR_MODELS[0];

const LANG_ALIASES: Record<string, string> = {
  zh: "zh-Hans",
  no: "no-Bokmål",
  nn: "no-Nynorsk",
  uz: "uz-Latn",
  kmr: "ku-Kurmanji",
  ckb: "ku-Sorani",
  ku: "ku-Kurmanji",
};

/**
 * Resolve an app/BCP-47 language tag (e.g. "en", "fr", "zh", "en-US") to the
 * matching TinyASR model pack and exact library language code.
 */
export function resolveTinyAsrTarget(langTag = "en"): {
  model: TinyAsrModelSpec;
  lang: string;
} {
  const normalized = (langTag || "en").trim();
  const lower = normalized.toLowerCase();
  const base = lower.split("-")[0];

  // Exact language code match first.
  for (const model of TINYASR_MODELS) {
    const exact = model.langs.find((code) => code.toLowerCase() === lower);
    if (exact) return { model, lang: exact };
  }

  // Known alias (e.g. "zh" -> "zh-Hans").
  const alias = LANG_ALIASES[base];
  if (alias) {
    for (const model of TINYASR_MODELS) {
      const match = model.langs.find((code) => code.toLowerCase() === alias.toLowerCase());
      if (match) return { model, lang: match };
    }
  }

  // Base language prefix match (e.g. "en-US" -> "en").
  for (const model of TINYASR_MODELS) {
    const match = model.langs.find((code) => code.toLowerCase().split("-")[0] === base);
    if (match) return { model, lang: match };
  }

  return { model: DEFAULT_MODEL, lang: "en" };
}

/**
 * Format TinyASR word tokens into readable text, respecting `join` flags and newlines.
 */
export function formatTinyAsrWords(words: readonly TinyAsrWord[]): string {
  let result = "";
  for (const word of words) {
    if (!word || typeof word.text !== "string") continue;
    if (word.text === "\n" || word.text === "\n\n") {
      result += word.text;
      continue;
    }
    const needsSpace =
      result.length > 0 && !word.join && !result.endsWith("\n") && !result.endsWith(" ");
    result += (needsSpace ? " " : "") + word.text;
  }
  return result;
}

type WorkerPending = {
  resolve: (value: any) => void;
  reject: (err: Error) => void;
};

let worker: Worker | null = null;
let initPromise: Promise<void> | null = null;
const loadedModels = new Set<string>();
const modelPromises = new Map<string, Promise<void>>();
let pendingReady: WorkerPending | null = null;
let pendingModel = new Map<string, WorkerPending>();
let pendingStart: WorkerPending | null = null;
let pendingStop: WorkerPending | null = null;
let activeEventHandler: ((events: TinyAsrEvent[]) => void) | null = null;
let activeErrorHandler: ((message: string) => void) | null = null;

function isGzipped(buf: ArrayBuffer): boolean {
  if (buf.byteLength < 2) return false;
  const header = new Uint8Array(buf, 0, 2);
  return header[0] === 0x1f && header[1] === 0x8b;
}

async function gunzipIfNeeded(buf: ArrayBuffer): Promise<ArrayBuffer> {
  if (!isGzipped(buf)) return buf;
  if (typeof DecompressionStream === "undefined") {
    throw new Error("Your browser does not support DecompressionStream required for TinyASR models.");
  }
  const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).arrayBuffer();
}

async function fetchBinary(url: string): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${url}: HTTP ${res.status}`);
  }
  return res.arrayBuffer();
}

/**
 * Pick the relaxed-SIMD WASM build if supported by the browser, else standard SIMD128.
 */
async function pickWasm(baseName: "tinyasr" | "tinyasr-mt"): Promise<ArrayBuffer> {
  try {
    const relaxed = await fetchBinary(`${WASM_BASE_URL}${baseName}-relaxed.wasm`);
    if (WebAssembly.validate(relaxed)) {
      return relaxed;
    }
  } catch {
    // Fall back to standard SIMD128 build.
  }
  return fetchBinary(`${WASM_BASE_URL}${baseName}.wasm`);
}

async function fetchModelBytes(
  file: string,
  approxMb: number,
  onProgress?: (percent: number, loadedBytes: number, totalBytes: number) => void
): Promise<ArrayBuffer> {
  const gzFile = `${file}.gz`;
  const primaryUrl = `${MODEL_BASE_URLS[0]}${gzFile}`;

  // Try Cache API first so models only download once per browser.
  if (typeof caches !== "undefined") {
    try {
      const cache = await caches.open(MODEL_CACHE_NAME);
      const cached = await cache.match(primaryUrl);
      if (cached && cached.ok) {
        const raw = await cached.arrayBuffer();
        if (raw.byteLength >= 1024) {
          onProgress?.(100, raw.byteLength, raw.byteLength);
          return gunzipIfNeeded(raw);
        }
      }
    } catch {
      // Cache API may be unavailable in restricted contexts; proceed with network fetch.
    }
  }

  let lastError: Error | null = null;
  for (const baseUrl of MODEL_BASE_URLS) {
    const url = `${baseUrl}${gzFile}`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`);
      }

      const contentLength = Number(res.headers.get("content-length")) || 0;
      const total = contentLength > 0 ? contentLength : Math.round(approxMb * 1e6);

      let rawBuffer: ArrayBuffer;
      let rawBytes: Uint8Array;
      if (res.body && typeof res.body.getReader === "function") {
        const reader = res.body.getReader();
        const chunks: Uint8Array[] = [];
        let got = 0;

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value && value.byteLength > 0) {
            chunks.push(value);
            got += value.byteLength;
            const percent = Math.min(99, Math.round((got / total) * 100));
            onProgress?.(percent, got, total);
          }
        }

        rawBuffer = new ArrayBuffer(got);
        rawBytes = new Uint8Array(rawBuffer);
        let offset = 0;
        for (const chunk of chunks) {
          rawBytes.set(chunk, offset);
          offset += chunk.byteLength;
        }
      } else {
        rawBuffer = await res.arrayBuffer();
        rawBytes = new Uint8Array(rawBuffer);
      }

      if (rawBytes.byteLength < 1024) {
        throw new Error(`Downloaded file for ${file} is unexpectedly small`);
      }

      onProgress?.(100, rawBytes.byteLength, rawBytes.byteLength);

      // Persist compressed bytes in Cache API (best effort).
      if (typeof caches !== "undefined") {
        try {
          const cache = await caches.open(MODEL_CACHE_NAME);
          const copy = rawBytes.slice();
          await cache.put(
            primaryUrl,
            new Response(copy, {
              headers: { "Content-Type": "application/gzip" },
            })
          );
        } catch {
          // Ignore cache quota or privacy-mode errors.
        }
      }

      return gunzipIfNeeded(rawBuffer);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      console.warn(`TinyASR: failed fetching ${url}:`, lastError.message);
    }
  }

  throw lastError || new Error(`Failed to download TinyASR asset ${file}`);
}

function handleWorkerMessage(ev: MessageEvent) {
  const msg = ev.data;
  if (!msg || typeof msg !== "object") return;

  if (msg.type === "ready") {
    pendingReady?.resolve(msg.threads);
    pendingReady = null;
  } else if (msg.type === "loaded") {
    loadedModels.add(msg.file);
    const pending = pendingModel.get(msg.file);
    pending?.resolve(undefined);
    pendingModel.delete(msg.file);
  } else if (msg.type === "started") {
    pendingStart?.resolve(undefined);
    pendingStart = null;
  } else if (msg.type === "stopped") {
    pendingStop?.resolve(undefined);
    pendingStop = null;
  } else if (msg.type === "events") {
    if (Array.isArray(msg.ev) && msg.ev.length > 0) {
      activeEventHandler?.(msg.ev as TinyAsrEvent[]);
    }
  } else if (msg.type === "error") {
    const err = new Error(msg.text || "TinyASR worker error");
    if (msg.op === "init" && pendingReady) {
      pendingReady.reject(err);
      pendingReady = null;
    } else if (msg.op === "model" && msg.file && pendingModel.has(msg.file)) {
      pendingModel.get(msg.file)?.reject(err);
      pendingModel.delete(msg.file);
    } else if (msg.op === "start" && pendingStart) {
      pendingStart.reject(err);
      pendingStart = null;
    } else if ((msg.op === "stop" || msg.op === "abort") && pendingStop) {
      pendingStop.reject(err);
      pendingStop = null;
    } else {
      activeErrorHandler?.(err.message);
    }
  }
}

function resetWorker() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
  initPromise = null;
  loadedModels.clear();
  modelPromises.clear();
  pendingReady?.reject(new Error("TinyASR worker reset"));
  pendingReady = null;
  pendingModel.forEach((p) => p.reject(new Error("TinyASR worker reset")));
  pendingModel.clear();
  pendingStart?.reject(new Error("TinyASR worker reset"));
  pendingStart = null;
  pendingStop?.reject(new Error("TinyASR worker reset"));
  pendingStop = null;
}

async function ensureWorker(onStatus?: (status: TinyAsrStatusUpdate) => void): Promise<Worker> {
  if (typeof window === "undefined") {
    throw new Error("TinyASR can only run in the browser.");
  }
  if (worker && initPromise) {
    await initPromise;
    return worker;
  }

  onStatus?.({
    phase: "initializing",
    message: "Loading TinyASR runtime...",
  });

  const threads =
    self.crossOriginIsolated && typeof SharedArrayBuffer === "function"
      ? Math.min(4, navigator.hardwareConcurrency || 1)
      : 1;

  initPromise = (async () => {
    try {
      const [wasm, vad, para, mt] = await Promise.all([
        pickWasm("tinyasr"),
        fetchModelBytes(SILERO_VAD_FILE, SILERO_VAD_MB),
        fetchModelBytes(TINYPAR_FILE, TINYPAR_MB).catch((err) => {
          console.warn("TinyASR: optional paragraph model unavailable:", err);
          return null;
        }),
        threads > 1 ? pickWasm("tinyasr-mt").catch(() => null) : Promise.resolve(null),
      ]);

      const instance = new Worker(WORKER_URL);
      worker = instance;
      instance.onmessage = handleWorkerMessage;
      instance.onerror = (event) => {
        const message = event.message || "TinyASR worker crashed";
        activeErrorHandler?.(message);
        resetWorker();
      };

      const readyPromise = new Promise<void>((resolve, reject) => {
        pendingReady = { resolve: () => resolve(), reject };
      });

      const transfer: Transferable[] = [wasm, vad];
      if (para) transfer.push(para);
      if (mt) transfer.push(mt);

      instance.postMessage(
        {
          type: "init",
          wasm,
          vad,
          para,
          mt,
          threads,
          helperUrl: HELPER_URL,
        },
        transfer
      );

      await readyPromise;
    } catch (err) {
      resetWorker();
      throw err;
    }
  })();

  await initPromise;
  if (!worker) {
    throw new Error("Failed to initialize TinyASR worker.");
  }
  return worker;
}

async function ensureModel(
  model: TinyAsrModelSpec,
  onStatus?: (status: TinyAsrStatusUpdate) => void
): Promise<Worker> {
  const w = await ensureWorker(onStatus);
  if (loadedModels.has(model.file)) return w;
  const existing = modelPromises.get(model.file);
  if (existing) {
    await existing;
    return w;
  }

  const promise = (async () => {
    try {
      const buf = await fetchModelBytes(model.file, model.mb, (percent) => {
        onStatus?.({
          phase: "downloading",
          percent,
          message: `Downloading TinyASR (${model.name})… ${percent}%`,
        });
      });

      onStatus?.({
        phase: "loading",
        message: `Loading TinyASR (${model.name})…`,
      });

      const loadDone = new Promise<void>((resolve, reject) => {
        pendingModel.set(model.file, { resolve: () => resolve(), reject });
      });

      w.postMessage({ type: "model", file: model.file, buf }, [buf]);
      await loadDone;
      onStatus?.({ phase: "ready", message: "TinyASR ready" });
    } catch (err) {
      pendingModel.delete(model.file);
      throw err;
    } finally {
      modelPromises.delete(model.file);
    }
  })();

  modelPromises.set(model.file, promise);
  await promise;
  return w;
}

async function openMicStream(
  raw: boolean,
  onChunk: (chunk: Float32Array) => void
): Promise<{ stream: MediaStream; ctx: AudioContext }> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: raw
      ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      : true,
  });

  const ctx = new AudioContext();
  try {
    await ctx.audioWorklet.addModule(WORKLET_URL);
    const source = ctx.createMediaStreamSource(stream);
    const node = new AudioWorkletNode(ctx, "tinyasr-pcm-processor");
    node.port.onmessage = (ev: MessageEvent<Float32Array>) => {
      onChunk(ev.data);
    };
    source.connect(node);
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    return { stream, ctx };
  } catch (err) {
    stream.getTracks().forEach((track) => track.stop());
    await ctx.close().catch(() => {});
    throw err;
  }
}

function closeMicStream(mic: { stream: MediaStream; ctx: AudioContext } | null) {
  if (!mic) return;
  mic.stream.getTracks().forEach((track) => track.stop());
  mic.ctx.close().catch(() => {});
}

export function isTinyAsrModelLoaded(langTag = "en"): boolean {
  const { model } = resolveTinyAsrTarget(langTag);
  return loadedModels.has(model.file);
}

/**
 * Starts a live on-device TinyASR microphone transcription session.
 * Downloads the runtime/model on first use (cached in browser Cache API).
 */
export async function startTinyAsrRecording(
  langTag: string,
  handlers: TinyAsrSessionHandlers,
  options?: { signal?: AbortSignal }
): Promise<TinyAsrActiveRecording> {
  if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("Microphone recording is not supported in this browser.");
  }

  const throwIfAborted = () => {
    if (options?.signal?.aborted) {
      throw new DOMException("Voice input cancelled", "AbortError");
    }
  };

  throwIfAborted();
  const { model, lang } = resolveTinyAsrTarget(langTag);
  const w = await ensureModel(model, handlers.onStatus);
  throwIfAborted();

  let closed = false;
  let peak = 0;
  let heard = 0;
  let usingRaw = true;
  let mic: { stream: MediaStream; ctx: AudioContext } | null = null;

  const onChunk = (chunk: Float32Array) => {
    if (closed) return;

    for (let i = 0; i < chunk.length; i++) {
      const abs = Math.abs(chunk[i]);
      if (abs > peak) peak = abs;
    }
    heard += chunk.length;

    // Some microphones emit silence with raw capture; retry with browser processing once.
    if (heard >= 2 * 16000 && peak < 0.001) {
      if (usingRaw) {
        usingRaw = false;
        heard = 0;
        const previousMic = mic;
        mic = null;
        closeMicStream(previousMic);
        openMicStream(false, onChunk)
          .then((nextMic) => {
            if (closed) {
              closeMicStream(nextMic);
              return;
            }
            mic = nextMic;
          })
          .catch((err) => {
            if (!closed) {
              handlers.onError?.(
                err instanceof Error ? err.message : "Could not reopen microphone."
              );
            }
          });
      } else if (heard < 2 * 16000 + chunk.length) {
        const label = mic?.stream.getAudioTracks()[0]?.label || "default";
        handlers.onWarning?.(
          `No sound detected from "${label}". Check if your microphone is muted.`
        );
      }
    }

    w.postMessage({ type: "audio", x: chunk }, [chunk.buffer]);
  };

  mic = await openMicStream(true, onChunk);
  if (options?.signal?.aborted) {
    closed = true;
    closeMicStream(mic);
    mic = null;
    throw new DOMException("Voice input cancelled", "AbortError");
  }

  activeEventHandler = handlers.onEvents;
  activeErrorHandler = handlers.onError || null;

  try {
    const startDone = new Promise<void>((resolve, reject) => {
      pendingStart = { resolve: () => resolve(), reject };
    });
    w.postMessage({ type: "start", file: model.file, lang });
    await startDone;
  } catch (err) {
    closed = true;
    closeMicStream(mic);
    mic = null;
    if (activeEventHandler === handlers.onEvents) activeEventHandler = null;
    if (activeErrorHandler === handlers.onError) activeErrorHandler = null;
    throw err;
  }

  return {
    stop: async () => {
      if (closed) return;
      closed = true;
      closeMicStream(mic);
      mic = null;

      if (!worker || w !== worker) {
        if (activeEventHandler === handlers.onEvents) activeEventHandler = null;
        if (activeErrorHandler === handlers.onError) activeErrorHandler = null;
        return;
      }

      try {
        const stopDone = new Promise<void>((resolve, reject) => {
          pendingStop = { resolve: () => resolve(), reject };
        });
        w.postMessage({ type: "stop" });
        await stopDone;
      } finally {
        if (activeEventHandler === handlers.onEvents) activeEventHandler = null;
        if (activeErrorHandler === handlers.onError) activeErrorHandler = null;
      }
    },
    abort: () => {
      if (closed) return;
      closed = true;
      closeMicStream(mic);
      mic = null;
      if (activeEventHandler === handlers.onEvents) activeEventHandler = null;
      if (activeErrorHandler === handlers.onError) activeErrorHandler = null;
      try {
        w.postMessage({ type: "abort" });
      } catch {
        // Ignore if worker already terminated.
      }
    },
  };
}
