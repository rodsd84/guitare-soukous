import { viewHome, viewLevels, viewModule, viewLesson, viewSession, viewTools, viewJournal, viewProgress } from './views.js';
import { renderEval } from './eval.js';
import { viewReminder } from './reminder.js';
import { runCleanups } from './ui.js';
import { onChange } from './store.js';
import { initSync } from './sync.js';

const app = document.getElementById('app');

const routes = [
  [/^\/$/, 'home', () => viewHome(app)],
  [/^\/niveaux$/, 'niveaux', () => viewLevels(app)],
  [/^\/module\/([\w-]+)$/, 'niveaux', (id) => viewModule(app, id)],
  [/^\/lecon\/([\w-]+)$/, 'niveaux', (id) => viewLesson(app, id)],
  [/^\/eval\/([\w-]+)$/, 'niveaux', (id) => renderEval(app, id)],
  [/^\/seance(?:\/([\w-]+))?$/, 'seance', (id) => viewSession(app, id)],
  [/^\/outils$/, 'outils', () => viewTools(app)],
  [/^\/journal$/, 'journal', () => viewJournal(app)],
  [/^\/progres$/, 'progres', () => viewProgress(app)],
  [/^\/rappel$/, 'progres', () => viewReminder(app)],
];

// Vues qui se mettent à jour automatiquement si les données changent (ex. synchronisation)
const LIVE = new Set(['home', 'niveaux-list', 'journal', 'progres']);
let currentKey = '';

function render() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  runCleanups();
  // Retour du lien de connexion par e-mail : le jeton est dans l'URL, Supabase le lit puis le retire.
  if (/access_token=|error_description=/.test(path)) { viewHome(app); return; }
  for (const [re, nav, fn] of routes) {
    const m = path.match(re);
    if (m) {
      currentKey = nav === 'niveaux' && path === '/niveaux' ? 'niveaux-list' : nav;
      document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
      fn(m[1]);
      window.scrollTo(0, 0);
      return;
    }
  }
  location.hash = '#/';
}

window.addEventListener('hashchange', render);
onChange(() => { if (LIVE.has(currentKey)) { const y = window.scrollY; render(); window.scrollTo(0, y); } });
render();
initSync();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
