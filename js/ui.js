import { chordSVG } from './data/chords.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Transforme les marqueurs du contenu des leçons en HTML.
export function renderContent(html) {
  return html
    .replace(/\[\[chords:([^\]]+)\]\]/g, (_, list) => `<div class="chords">${list.split(',').map((n) => chordSVG(n.trim())).join('')}</div>`)
    .replace(/\[\[yt:([^\]]+)\]\]/g, (_, q) => `<p><a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">▶ Vidéos : « ${esc(q)} »</a></p>`);
}

export function toast(msg, ms = 2200) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

export function fmtMin(m) {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}

export function fmtClock(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

export function bar(pct, cls = '') {
  return `<div class="bar ${cls}"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>`;
}

// Petit gestionnaire de nettoyage pour les vues (arrêter métronome, micro, minuteries…)
let cleanups = [];
export function onLeave(fn) { cleanups.push(fn); }
export function runCleanups() { cleanups.forEach((f) => { try { f(); } catch (e) { /* */ } }); cleanups = []; }
