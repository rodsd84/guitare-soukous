// Rappel quotidien : événement récurrent dans l'agenda (Google Agenda ou fichier .ics)
// + bandeau de rappel sur l'accueil quand l'heure est passée et que la séance n'est pas faite.
import { getState, update, todayISO, minutesByDay } from './store.js';
import { CONFIG } from './config.js';
import { esc, toast } from './ui.js';

export const DAYS = [
  ['MO', 'Lun'], ['TU', 'Mar'], ['WE', 'Mer'], ['TH', 'Jeu'], ['FR', 'Ven'], ['SA', 'Sam'], ['SU', 'Dim'],
];
const JS_DAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']; // Date.getDay() → code

export function getReminder() {
  return getState().reminder || null; // { time: '19:00', days: ['MO', …] }
}

const siteUrl = () => location.origin + location.pathname;
const z = (n) => String(n).padStart(2, '0');
const stamp = (d) => `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}T${z(d.getHours())}${z(d.getMinutes())}00`;

// Prochaine date correspondant à un jour choisi, à l'heure choisie
function firstOccurrence(r) {
  const [h, m] = r.time.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  for (let i = 0; i < 8; i++) {
    if (r.days.includes(JS_DAY[d.getDay()]) && d > new Date()) return d;
    d.setDate(d.getDate() + 1);
  }
  return d;
}

const rrule = (r) => (r.days.length === 7 ? 'RRULE:FREQ=DAILY' : `RRULE:FREQ=WEEKLY;BYDAY=${r.days.join(',')}`);
const TITLE = `🎸 Pratique guitare (${CONFIG.dailyGoalMin} min)`;
const desc = () => `C'est l'heure de ta séance du jour ! ${siteUrl()}#/seance`;

export function googleCalendarUrl(r) {
  const start = firstOccurrence(r);
  const end = new Date(start.getTime() + CONFIG.dailyGoalMin * 60000);
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: TITLE,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: desc(),
    recur: rrule(r),
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

export function icsContent(r) {
  const start = firstOccurrence(r);
  const now = new Date();
  const utc = `${now.getUTCFullYear()}${z(now.getUTCMonth() + 1)}${z(now.getUTCDate())}T${z(now.getUTCHours())}${z(now.getUTCMinutes())}00Z`;
  const escIcs = (s) => s.replace(/([,;\\])/g, '\\$1');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mon parcours guitare//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:rappel-guitare-${Date.now()}@guitare-soukous`,
    `DTSTAMP:${utc}`,
    `DTSTART:${stamp(start)}`,
    `DURATION:PT${CONFIG.dailyGoalMin}M`,
    rrule(r),
    `SUMMARY:${escIcs(TITLE)}`,
    `DESCRIPTION:${escIcs(desc())}`,
    `URL:${siteUrl()}#/seance`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:C\'est l\'heure de pratiquer la guitare !',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

// État du rappel pour aujourd'hui : null (rien à afficher), 'due' (heure passée, séance pas faite)
export function reminderStatus() {
  const r = getReminder();
  if (!r) return null;
  const now = new Date();
  if (!r.days.includes(JS_DAY[now.getDay()])) return null;
  const [h, m] = r.time.split(':').map(Number);
  if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return null;
  const done = minutesByDay()[todayISO()] || 0;
  return done >= CONFIG.dailyGoalMin ? null : { left: CONFIG.dailyGoalMin - done, started: done > 0 };
}

// =================================================== PAGE « RAPPEL »
export function viewReminder(el) {
  const r = getReminder() || { time: '19:00', days: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA'] };
  const saved = !!getReminder();
  el.innerHTML = `
    <div class="crumbs"><a href="#/progres">Progrès</a> › Rappel quotidien</div>
    <h1>Rappel quotidien</h1>
    <p class="muted">Choisis ton créneau fixe : la régularité est la clé. Le rappel est ajouté à l'agenda de ton téléphone, qui te préviendra à l'heure prévue, même si le site est fermé.</p>

    <section class="card">
      <h2>1. Ton créneau</h2>
      <form data-form class="stack">
        <div><label for="rt">Heure de la séance</label><input id="rt" type="time" name="time" value="${esc(r.time)}" required style="max-width:160px"></div>
        <div>
          <label>Jours de pratique</label>
          <div class="rating">${DAYS.map(([code, l]) => `<label><input type="checkbox" name="days" value="${code}" ${r.days.includes(code) ? 'checked' : ''}>${l}</label>`).join('')}</div>
          <p class="small muted" style="margin-top:6px">Conseil : 6 jours sur 7, avec un jour de repos (il ne casse pas ta série).</p>
        </div>
        <div><button class="btn primary" type="submit">Enregistrer</button></div>
      </form>
    </section>

    <section class="card ${saved ? '' : 'hidden'}" data-step2 style="margin-top:16px">
      <h2>2. Ajouter à ton agenda</h2>
      <p class="small muted">À faire <b>une seule fois sur ton téléphone</b> (l'agenda se synchronise ensuite avec tes autres appareils).</p>
      <div class="stack">
        <div>
          <a class="btn primary" data-google target="_blank" rel="noopener">📅 Google Agenda (Android)</a>
          <p class="small muted" style="margin-top:4px">Ouvre Google Agenda avec l'événement prérempli, répété chaque jour choisi. Vérifie la notification (« 0 minute avant » ou « 10 minutes avant »), puis clique sur <b>Enregistrer</b>.</p>
        </div>
        <div>
          <button class="btn" data-ics>🍎 Agenda Apple / Outlook (.ics)</button>
          <p class="small muted" style="margin-top:4px">Sur iPhone/iPad : télécharge le fichier, puis touche <b>Ajouter à Calendrier</b>. Une alerte est déjà incluse à l'heure de la séance.</p>
        </div>
      </div>
      <div class="tip">Si tu changes d'heure plus tard : supprime l'ancien événement de ton agenda, puis ajoute le nouveau ici.</div>
    </section>

    <section class="card" style="margin-top:16px">
      <h2>Et sur le site</h2>
      <p class="small muted">Une fois l'heure passée, si ta séance n'est pas encore faite, l'accueil affiche un bandeau de rappel avec le temps qu'il te reste à pratiquer.</p>
      ${saved ? '<button class="btn small ghost" data-off>Désactiver le rappel sur le site</button>' : ''}
    </section>`;

  const q = (s) => el.querySelector(s);
  const refreshLinks = () => {
    const cur = getReminder();
    if (!cur) return;
    q('[data-google]').href = googleCalendarUrl(cur);
  };
  refreshLinks();

  q('[data-form]').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const days = fd.getAll('days');
    if (!days.length) { toast('Choisis au moins un jour'); return; }
    update((st) => { st.reminder = { time: fd.get('time'), days }; }, { silent: true });
    q('[data-step2]').classList.remove('hidden');
    refreshLinks();
    toast('Rappel enregistré');
    q('[data-step2]').scrollIntoView({ behavior: 'smooth' });
  };
  q('[data-ics]').onclick = () => {
    const blob = new Blob([icsContent(getReminder())], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rappel-guitare.ics';
    a.click();
  };
  q('[data-off]')?.addEventListener('click', () => {
    update((st) => { delete st.reminder; }, { silent: true });
    toast('Rappel désactivé sur le site (pense à supprimer l\'événement de ton agenda)', 3500);
    viewReminder(el);
  });
}
