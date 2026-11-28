// Audio : sons de guitare synthétiques (Karplus-Strong), clics de métronome, bips.
let ctx = null;
export function audioCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);
// Cordes à vide (MIDI) : corde 6 → 1
export const OPEN_STRINGS = [40, 45, 50, 55, 59, 64];

const cache = new Map();
function pluckBuffer(freq, dur) {
  const key = freq.toFixed(2) + ':' + dur;
  if (cache.has(key)) return cache.get(key);
  const c = audioCtx();
  const sr = c.sampleRate;
  const len = Math.floor(sr * dur);
  const buf = c.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const period = Math.max(2, Math.round(sr / freq));
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
  let idx = 0;
  const decay = 0.996;
  for (let i = 0; i < len; i++) {
    const next = (idx + 1) % period;
    const v = ring[idx];
    ring[idx] = decay * 0.5 * (v + ring[next]);
    out[i] = v;
    idx = next;
  }
  cache.set(key, buf);
  return buf;
}

export function pluck(freq, when = 0, dur = 1.6, gain = 0.35) {
  const c = audioCtx();
  const src = c.createBufferSource();
  src.buffer = pluckBuffer(freq, dur);
  const g = c.createGain();
  const t = c.currentTime + when;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 4000;
  src.connect(lp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur);
}

export function playMidi(m, when = 0, dur = 1.6) { pluck(midiToFreq(m), when, dur); }

// Accord « gratté » : liste de notes MIDI, de la plus grave à la plus aiguë
export function strumMidi(notes, when = 0, spread = 0.025) {
  notes.forEach((m, i) => pluck(midiToFreq(m), when + i * spread, 2.2, 0.22));
}

// Clic de métronome à un instant précis (temps audio absolu)
export function clickAt(time, accent = false) {
  const c = audioCtx();
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.value = accent ? 1600 : 1000;
  g.gain.setValueAtTime(0.0001, time);
  g.gain.exponentialRampToValueAtTime(accent ? 0.6 : 0.35, time + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
  o.connect(g).connect(c.destination);
  o.start(time);
  o.stop(time + 0.06);
}

export function beep(times = 2) {
  const c = audioCtx();
  for (let i = 0; i < times; i++) {
    const t = c.currentTime + i * 0.25;
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + 0.2);
  }
}
