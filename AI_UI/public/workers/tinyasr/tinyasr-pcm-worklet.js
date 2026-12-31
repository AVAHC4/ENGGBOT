// AudioWorkletProcessor that captures microphone audio at the device's native sample rate
// and resamples to 16 kHz mono Float32 PCM in 40 ms (640-sample) chunks for TinyASR.
class TinyAsrPcmProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.ratio = sampleRate / 16000;
    this.pos = 0;
    this.prevRaw = 0;
    this.prevFiltered = 0;
    this.out = [];
  }

  process(inputs) {
    const channel = inputs[0]?.[0];
    if (!channel || channel.length === 0) return true;

    const ratio = this.ratio;
    const len = channel.length;
    const filtered = new Float32Array(len);

    for (let j = 0; j < len; j++) {
      const a = j > 0 ? channel[j - 1] : this.prevRaw;
      const b = channel[j];
      const d = j + 1 < len ? channel[j + 1] : channel[j];
      filtered[j] = ratio >= 2 ? (a + b + d) / 3 : b;
    }

    let t = this.pos;
    while (t < len - 1) {
      const k = Math.floor(t);
      const frac = t - k;
      const sampleA = k < 0 ? this.prevFiltered : filtered[k];
      this.out.push(sampleA + (filtered[k + 1] - sampleA) * frac);
      t += ratio;
    }

    this.pos = t - len;
    this.prevRaw = channel[len - 1];
    this.prevFiltered = filtered[len - 1];

    while (this.out.length >= 640) {
      const chunk = Float32Array.from(this.out.slice(0, 640));
      this.out = this.out.slice(640);
      this.port.postMessage(chunk, [chunk.buffer]);
    }

    return true;
  }
}

registerProcessor("tinyasr-pcm-processor", TinyAsrPcmProcessor);
