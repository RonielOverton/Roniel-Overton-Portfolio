// Every sound is synthesized in the browser, so there are no audio files to load.
let ctx: AudioContext | undefined;
let out: AudioNode;
let noise: AudioBuffer;

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
    out = master;
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function envelope(ac: AudioContext, at: number, level: number, length: number) {
  const gain = ac.createGain();
  gain.gain.setValueAtTime(level, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  gain.connect(out);
  return gain;
}

function tone(type: OscillatorType, from: number, to: number, level: number, length: number, cutoff = 12000) {
  const ac = audio();
  const at = ac.currentTime;
  const osc = ac.createOscillator();
  const filter = ac.createBiquadFilter();
  filter.frequency.value = cutoff;
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, at + Math.min(length, 0.12));
  osc.connect(filter).connect(envelope(ac, at, level, length));
  osc.start(at);
  osc.stop(at + length);
}

function hiss(type: BiquadFilterType, cutoff: number, level: number, length: number, delay = 0) {
  const ac = audio();
  const at = ac.currentTime + delay;
  const source = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  source.buffer = noise;
  filter.type = type;
  filter.frequency.value = cutoff;
  source.connect(filter).connect(envelope(ac, at, level, length));
  source.start(at);
  source.stop(at + length);
}

const bass = (hz: number) => () => tone("triangle", hz, hz, 0.9, 0.7, 500);
const chord = (...notes: number[]) => () => notes.forEach((hz) => tone("sawtooth", hz, hz, 0.13, 1.1, 1400));

export type Pad = { id: string; name: string; play: () => void };

// Laid out like an MPC: A01 is bottom left, A16 is top right.
export const pads: Pad[] = [
  { id: "A13", name: "Cm7", play: chord(261.6, 311.1, 392, 466.2) },
  { id: "A14", name: "Fm7", play: chord(261.6, 311.1, 349.2, 415.3) },
  { id: "A15", name: "Abmaj7", play: chord(207.7, 261.6, 311.1, 392) },
  { id: "A16", name: "G7", play: chord(246.9, 293.7, 349.2, 392) },
  { id: "A09", name: "Bass C", play: bass(65.4) },
  { id: "A10", name: "Bass Eb", play: bass(77.8) },
  { id: "A11", name: "Bass F", play: bass(87.3) },
  { id: "A12", name: "Bass G", play: bass(98) },
  { id: "A05", name: "Rim", play: () => tone("square", 1700, 800, 0.35, 0.05) },
  { id: "A06", name: "Clap", play: () => [0, 0.012, 0.026].forEach((d) => hiss("bandpass", 1500, 0.9, d === 0.026 ? 0.2 : 0.03, d)) },
  { id: "A07", name: "Low tom", play: () => tone("sine", 160, 80, 0.9, 0.4) },
  { id: "A08", name: "High tom", play: () => tone("sine", 260, 140, 0.8, 0.3) },
  { id: "A01", name: "Kick", play: () => tone("sine", 150, 45, 1.2, 0.45) },
  { id: "A02", name: "Snare", play: () => { hiss("highpass", 1200, 0.6, 0.2); tone("triangle", 220, 140, 0.6, 0.14); } },
  { id: "A03", name: "Hat", play: () => hiss("highpass", 7500, 0.4, 0.06) },
  { id: "A04", name: "Open hat", play: () => hiss("highpass", 7000, 0.35, 0.35) },
];
