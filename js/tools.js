// Outils : métronome, accordeur (micro), notes de référence, enregistreur.
import { audioCtx, clickAt, playMidi, OPEN_STRINGS, midiToFreq } from './audio.js';
import { onLeave, esc } from './ui.js';

// =================== MÉTRONOME ===================
export class Metronome {
  constructor() { this.bpm = 60; this.beats = 4; this.running = false; this.onBeat = null; this.subdiv = 1; }
  start() {
    const c = audioCtx();
    this.running = true;
    this.next = c.currentTime + 0.08;
    this.count = 0;
    this.timer = setInterval(() => this.schedule(), 25);
  }
  stop() { this.running = false; clearInterval(this.timer); }
  toggle() { this.running ? this.stop() : this.start(); return this.running; }
  schedule() {
    const c = audioCtx();
    const step = 60 / this.bpm / this.subdiv;
    while (this.next < c.currentTime + 0.12) {
      const pulse = this.count % this.subdiv === 0;
      const beat = Math.floor(this.count / this.subdiv) % this.beats;
      if (pulse) clickAt(this.next, beat === 0);
      else clickAt(this.next, false);
      if (pulse && this.onBeat) {
        const delay = Math.max(0, (this.next - c.currentTime) * 1000);
        setTimeout(() => this.running && this.onBeat(beat), delay);
      }
      this.next += step;
      this.count++;
    }
  }
}

export function metronomeWidget(el, { bpm = 60 } = {}) {
  const m = new Metronome();
  m.bpm = bpm;
  el.innerHTML = `
    <div class="metro-display"><span data-bpm>${m.bpm}</span> <span class="small muted">BPM</span></div>
    <div class="beats" data-beats></div>
    <input type="range" min="30" max="220" value="${m.bpm}" data-range aria-label="Tempo">
    <div class="row" style="justify-content:center;margin-top:10px">
      <button class="btn small" data-d="-5">−5</button>
      <button class="btn small" data-d="-1">−1</button>
      <button class="btn primary" data-toggle style="min-width:110px">▶ Démarrer</button>
      <button class="btn small" data-d="1">+1</button>
      <button class="btn small" data-d="5">+5</button>
    </div>
    <div class="row" style="justify-content:center;margin-top:12px">
      <label class="small" style="margin:0">Temps par mesure
        <select data-beatsel style="width:auto;min-height:36px;margin-left:6px">
          <option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="6">6</option>
        </select>
      </label>
      <label class="small" style="margin:0">Subdivision
        <select data-sub style="width:auto;min-height:36px;margin-left:6px">
          <option value="1">Noires</option><option value="2">Croches</option><option value="3">Triolets</option>
        </select>
      </label>
      <button class="btn small ghost" data-tap>Tap tempo</button>
    </div>`;
  const q = (s) => el.querySelector(s);
  const drawBeats = () => { q('[data-beats]').innerHTML = Array.from({ length: m.beats }, (_, i) => `<i class="${i === 0 ? 'first' : ''}"></i>`).join(''); };
  drawBeats();
  const set = (v) => { m.bpm = Math.max(30, Math.min(220, Math.round(v))); q('[data-bpm]').textContent = m.bpm; q('[data-range]').value = m.bpm; };
  m.onBeat = (b) => {
    const dots = el.querySelectorAll('[data-beats] i');
    dots.forEach((d, i) => d.classList.toggle('on', i === b));
    setTimeout(() => dots[b] && dots[b].classList.remove('on'), 120);
  };
  q('[data-range]').oninput = (e) => set(+e.target.value);
  el.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => set(m.bpm + +b.dataset.d)));
  q('[data-toggle]').onclick = (e) => { const on = m.toggle(); e.target.textContent = on ? '■ Arrêter' : '▶ Démarrer'; };
  q('[data-beatsel]').onchange = (e) => { m.beats = +e.target.value; drawBeats(); };
  q('[data-sub]').onchange = (e) => { m.subdiv = +e.target.value; };
  let taps = [];
  q('[data-tap]').onclick = () => {
    const now = performance.now();
    taps = taps.filter((t) => now - t < 3000);
    taps.push(now);
    if (taps.length >= 3) {
      const iv = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
      set(60000 / iv);
    }
  };
  onLeave(() => m.stop());
  return m;
}

// =================== ACCORDEUR ===================
const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];

function autoCorrelate(buf, sr) {
  let size = buf.length, rms = 0;
  for (let i = 0; i < size; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.01) return -1;
  let r1 = 0, r2 = size - 1;
  const thr = 0.2;
  for (let i = 0; i < size / 2; i++) if (Math.abs(buf[i]) < thr) { r1 = i; break; }
  for (let i = 1; i < size / 2; i++) if (Math.abs(buf[size - i]) < thr) { r2 = size - i; break; }
  buf = buf.slice(r1, r2);
  size = buf.length;
  const c = new Array(size).fill(0);
  for (let i = 0; i < size; i++) for (let j = 0; j < size - i; j++) c[i] += buf[j] * buf[j + i];
  let d = 0;
  while (d < size - 1 && c[d] > c[d + 1]) d++;
  let maxval = -1, maxpos = -1;
  for (let i = d; i < size; i++) if (c[i] > maxval) { maxval = c[i]; maxpos = i; }
  let T0 = maxpos;
  const x1 = c[T0 - 1], x2 = c[T0], x3 = c[T0 + 1];
  const a = (x1 + x3 - 2 * x2) / 2, b = (x3 - x1) / 2;
  if (a) T0 = T0 - b / (2 * a);
  return sr / T0;
}

export function tunerWidget(el) {
  el.innerHTML = `
    <div class="tuner-note" data-note>–</div>
    <div class="center small muted" style="text-align:center" data-freq>Active le micro et joue une corde</div>
    <div class="tuner-meter" data-meter><div class="center"></div><div class="needle" data-needle></div></div>
    <div class="spread small muted"><span>♭ trop bas</span><span data-cents></span><span>trop haut ♯</span></div>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-mic>🎤 Activer le micro</button></div>
    <h3>Notes de référence (accordage à l'oreille)</h3>
    <div class="strings">${['E', 'A', 'D', 'G', 'B', 'e'].map((n, i) => `<button class="btn" data-ref="${i}">${6 - i} · ${n}</button>`).join('')}</div>`;
  let stream = null, raf = 0;
  const q = (s) => el.querySelector(s);
  el.querySelectorAll('[data-ref]').forEach((b) => (b.onclick = () => playMidi(OPEN_STRINGS[+b.dataset.ref], 0, 2.5)));
  const stop = () => { cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  q('[data-mic]').onclick = async (e) => {
    if (stream) { stop(); e.target.textContent = '🎤 Activer le micro'; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (err) { q('[data-freq]').textContent = 'Micro refusé ou indisponible.'; return; }
    e.target.textContent = '■ Couper le micro';
    const c = audioCtx();
    const src = c.createMediaStreamSource(stream);
    const an = c.createAnalyser();
    an.fftSize = 2048;
    src.connect(an);
    const buf = new Float32Array(an.fftSize);
    let smooth = null;
    const loop = () => {
      an.getFloatTimeDomainData(buf);
      const f = autoCorrelate(buf, c.sampleRate);
      if (f > 60 && f < 1200) {
        const midi = 69 + 12 * Math.log2(f / 440);
        smooth = smooth == null ? midi : smooth * 0.7 + midi * 0.3;
        const n = Math.round(smooth);
        const cents = Math.round((smooth - n) * 100);
        q('[data-note]').textContent = NOTE_NAMES[((n % 12) + 12) % 12];
        q('[data-freq]').textContent = `${f.toFixed(1)} Hz (cible ${midiToFreq(n).toFixed(1)} Hz)`;
        q('[data-cents]').textContent = (cents > 0 ? '+' : '') + cents + ' cents';
        q('[data-needle]').style.left = 50 + Math.max(-50, Math.min(50, cents)) + '%';
        q('[data-meter]').classList.toggle('ok', Math.abs(cents) <= 5);
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
  };
  onLeave(stop);
}

// =================== ENREGISTREUR ===================
export function recorderWidget(el) {
  el.innerHTML = `
    <p class="small muted">Enregistre-toi pour t'écouter (et garder une trace de ta progression). L'enregistrement reste sur ton appareil : pense à le télécharger.</p>
    <div class="row"><button class="btn primary" data-rec>● Enregistrer</button><span class="muted" data-t></span></div>
    <div data-list class="stack" style="margin-top:12px"></div>`;
  const q = (s) => el.querySelector(s);
  let rec = null, chunks = [], t0 = 0, iv = 0, stream = null;
  q('[data-rec]').onclick = async (e) => {
    if (rec) { rec.stop(); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (err) { q('[data-t]').textContent = 'Micro refusé ou indisponible.'; return; }
    chunks = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (ev) => chunks.push(ev.data);
    rec.onstop = () => {
      clearInterval(iv);
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      const url = URL.createObjectURL(blob);
      const ext = (rec.mimeType || '').includes('mp4') ? 'm4a' : 'webm';
      const name = `guitare-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.${ext}`;
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `<div class="small muted">${esc(name)}</div><audio controls src="${url}" style="width:100%;margin:6px 0"></audio><a class="btn small" download="${name}" href="${url}">⬇ Télécharger</a>`;
      q('[data-list]').prepend(div);
      rec = null;
      e.target.textContent = '● Enregistrer';
      q('[data-t]').textContent = '';
    };
    rec.start();
    t0 = Date.now();
    e.target.textContent = '■ Arrêter';
    iv = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); q('[data-t]').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 250);
  };
  onLeave(() => { if (rec) rec.stop(); });
}
