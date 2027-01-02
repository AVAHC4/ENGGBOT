# 12 · Voice Recognition, WebAssembly and Browser Internals

[All volumes](../../TABLE_OF_CONTENTS.md)

## 12.01 Processes, threads and workers

Prior study — 11.20. Specification lines 1152–1159.

Browser main thread · Background threads · Processes · Concurrency · Parallelism · Web Workers · Service Workers

## 12.02 Messages, races and atomics

Prior study — 12.01. Specification lines 1160–1165.

Message passing · Transferable objects · Shared memory · Race conditions · Synchronization · Atomics

## 12.03 Typed memory and isolation

Prior study — 12.02. Specification lines 1166–1171.

Typed arrays · ArrayBuffer · SharedArrayBuffer · Cross-origin isolation · COOP · COEP

## 12.04 Caches and partial downloads

Prior study — 12.03. Specification lines 1172–1180.

Browser caching · IndexedDB · Cache API · HTTP Range requests

## 12.05 WebAssembly formats and linear memory

Prior study — 12.04. Specification lines 1181–1186.

Why WebAssembly exists · Binary execution formats · JavaScript versus WebAssembly · Linear memory · Imports and exports · Memory pointers

## 12.06 Allocation, SIMD and thread storage

Prior study — 12.05. Specification lines 1187–1198.

Memory allocation · SIMD · Relaxed SIMD · Multithreading · Stack memory · Thread-local storage · JavaScript-WebAssembly interoperability

## 12.07 Waves and samples

Prior study — 12.06. Specification lines 1199–1205.

What sound is · Sound waves · Frequency · Amplitude · Digital audio · Sampling · Sample rates

## 12.08 Frames, conversion and filtering

Prior study — 12.07. Specification lines 1206–1211.

PCM · Mono and stereo · Audio frames · Resampling · Interpolation · Anti-aliasing concepts

## 12.09 Detection and recognition

Prior study — 12.08. Specification lines 1212–1220.

Voice activity detection · Speech recognition · Acoustic and language models at an appropriate conceptual level · On-device inference versus cloud inference

## 12.10 TinyASR builds and workers

Prior study — 12.09. Specification lines 1221–1225.

`AI_UI/src/lib/tinyasr.ts` · `tinyasr-worker.js` · `tinyasr-helper.js` · `tinyasr-pcm-worklet.js` · All four TinyASR WASM builds

## 12.11 Models, language packs and caching

Prior study — 12.10. Specification lines 1226–1231.

Model downloading · Decompression · Language packs · Silero VAD · Paragraph model · Browser caching

## 12.12 Initialization and shared memory

Prior study — 12.11. Specification lines 1232–1235.

Hardware capability detection · Worker initialization · WASM memory · Thread coordination

## 12.13 Frames to final text

Prior study — 12.12. Specification lines 1236–1242.

Atomics synchronization · Audio frame processing · Partial transcripts · Committed transcripts · End-of-utterance handling · Chat input integration

## 12.14 Dictation trace and older providers

Prior study — 12.13. Specification lines 1243–1252.

Dictation trace and older providers

End with revision, practical project, oral exam, written assessment, checklist and targeted review.
