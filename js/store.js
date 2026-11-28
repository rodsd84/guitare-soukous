// Stockage de la progression. Sauvegarde locale (localStorage) + synchronisation optionnelle (sync.js).
import { CONFIG } from './config.js';

const KEY = 'guitare-state-v1';
const listeners = new Set();

function defaults() {
  return {
    version: 1,
    startDate: CONFIG.startDate,
    sessions: [],   // { id, date: 'AAAA-MM-JJ', minutes, moduleId, note }
    evals: {},      // moduleId -> [ { date, scores: {tech, rep, theory, ear}, total, passed, details } ]
    lessons: {},    // lessonId -> date de fin
    updatedAt: 0,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaults(), ...JSON.parse(raw) };
  } catch (e) { /* stockage indisponible */ }
  return defaults();
}

let state = load();

export function getState() { return state; }

export function update(fn, { silent = false } = {}) {
  fn(state);
  state.updatedAt = Date.now();
  persist();
  if (!silent) listeners.forEach((l) => l(state));
}

export function replaceState(newState) {
  state = { ...defaults(), ...newState };
  persist();
  listeners.forEach((l) => l(state));
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* plein ou bloqué */ }
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

// ---------- Dates ----------
export function todayISO(d = new Date()) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
export function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
export function weekStart(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (x.getDay() + 6) % 7; // lundi = 0
  return addDays(x, -day);
}

// ---------- Calculs ----------
export function minutesByDay() {
  const map = {};
  for (const s of state.sessions) map[s.date] = (map[s.date] || 0) + s.minutes;
  return map;
}

export function weekMinutes(d = new Date()) {
  const map = minutesByDay();
  const start = weekStart(d);
  let total = 0;
  const days = [];
  for (let i = 0; i < 7; i++) {
    const iso = todayISO(addDays(start, i));
    const m = map[iso] || 0;
    total += m;
    days.push({ date: iso, minutes: m });
  }
  return { total, days };
}

// Série : jours consécutifs avec au moins l'objectif quotidien.
// Un jour manqué par semaine (lundi-dimanche) est toléré (jour de repos). Aujourd'hui ne casse pas la série.
export function streak() {
  const map = minutesByDay();
  const goal = CONFIG.dailyGoalMin;
  let count = 0;
  let d = new Date();
  if ((map[todayISO(d)] || 0) >= goal) count++;
  d = addDays(d, -1);
  const restUsed = {};
  for (let i = 0; i < 3000; i++) {
    const iso = todayISO(d);
    if ((map[iso] || 0) >= goal) count++;
    else {
      const wk = todayISO(weekStart(d));
      if (restUsed[wk] || !state.sessions.some((s) => s.date < iso)) break;
      restUsed[wk] = true;
    }
    d = addDays(d, -1);
  }
  return count;
}

export function totalMinutes() { return state.sessions.reduce((a, s) => a + s.minutes, 0); }

export function monthMinutes(year, month) {
  const p = `${year}-${String(month + 1).padStart(2, '0')}`;
  return state.sessions.filter((s) => s.date.startsWith(p)).reduce((a, s) => a + s.minutes, 0);
}

export function bestEval(moduleId) {
  const list = state.evals[moduleId] || [];
  return list.reduce((best, e) => (!best || e.total > best.total ? e : best), null);
}
export function isPassed(moduleId) { return (state.evals[moduleId] || []).some((e) => e.passed); }

export function addSession(s) {
  update((st) => st.sessions.push({ id: Date.now().toString(36), date: todayISO(), ...s }));
}
