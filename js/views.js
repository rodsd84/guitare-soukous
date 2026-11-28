import { LEVELS, ALL_MODULES, getModule, getLevel, getLesson, plannedLabel, plannedMonth, MONTHS_FR } from './data/program.js';
import { getState, update, replaceState, todayISO, parseISO, weekMinutes, streak, totalMinutes, minutesByDay, monthMinutes, bestEval, isPassed, addSession } from './store.js';
import { CONFIG } from './config.js';
import { esc, renderContent, toast, fmtMin, fmtClock, fmtDate, bar, onLeave } from './ui.js';
import { metronomeWidget, tunerWidget, recorderWidget } from './tools.js';
import { beep } from './audio.js';
import { syncEnabled, onSyncStatus, signIn, signOut, signInPassword, setPassword } from './sync.js';
import { getReminder, reminderStatus } from './reminder.js';

// ---------- Utilitaires de progression ----------
export function currentModule() {
  return ALL_MODULES.find((m) => !isPassed(m.id)) || ALL_MODULES[ALL_MODULES.length - 1];
}
function moduleIndex(m) { return (m.level.num - 1) * 12 + (m.month - 1); }
function plannedIndexToday() {
  const s = parseISO(getState().startDate);
  const t = new Date();
  return (t.getFullYear() - s.getFullYear()) * 12 + (t.getMonth() - s.getMonth());
}
function lessonsDone(m) { return m.lessons.filter((l) => getState().lessons[l.id]).length; }

// =================================================== ACCUEIL
export function viewHome(el) {
  const st = getState();
  const cur = currentModule();
  const start = parseISO(st.startDate);
  const today = new Date();
  const daysToStart = Math.ceil((start - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  const wk = weekMinutes();
  const todayMin = minutesByDay()[todayISO()] || 0;
  const strk = streak();
  const best = bestEval(cur.id);
  const planIdx = plannedIndexToday();
  const curIdx = moduleIndex(cur);
  let paceHtml = '';
  if (daysToStart > 0) paceHtml = `<span class="badge accent">Début dans ${daysToStart} jour${daysToStart > 1 ? 's' : ''}</span>`;
  else {
    const diff = curIdx - planIdx;
    paceHtml = diff === 0 ? '<span class="badge good">Dans les temps</span>'
      : diff > 0 ? `<span class="badge good">${diff} mois d'avance</span>`
      : `<span class="badge bad">${-diff} mois de retard</span>`;
  }

  const rem = reminderStatus();
  const reminderHtml = rem
    ? `<section class="card reminder-due">
        <div class="spread"><div><b>⏰ C'est l'heure de ta séance !</b><br><span class="small">${rem.started ? `Bien commencé : encore <b>${rem.left} min</b> pour atteindre ton objectif.` : `Ton créneau de ${getReminder().time} est passé : ${CONFIG.dailyGoalMin} min t'attendent.`}</span></div>
        <a class="btn primary" href="#/seance">▶ Y aller</a></div>
      </section>`
    : !getReminder()
      ? `<section class="card"><div class="spread"><span class="small">⏰ <b>Pas encore de rappel quotidien.</b> Choisis ton créneau fixe pour ne jamais oublier.</span><a class="btn small" href="#/rappel">Configurer</a></div></section>`
      : '';

  el.innerHTML = `
    ${reminderHtml ? `<div style="margin-bottom:16px">${reminderHtml}</div>` : ''}
    <section class="card hero">
      <div class="kicker">Niveau ${cur.level.num} · ${esc(cur.level.title)} · Mois ${cur.month}/12</div>
      <h1 style="margin-top:6px">${esc(cur.title)}</h1>
      <p class="muted">${esc(cur.subtitle)}</p>
      <div class="row" style="margin-bottom:12px">${paceHtml}<span class="badge">Prévu : ${plannedLabel(st.startDate, cur.level.num, cur.month)}</span>${best ? `<span class="badge ${best.passed ? 'good' : 'bad'}">Meilleur score : ${best.total}</span>` : ''}</div>
      <div class="row">
        <a class="btn primary big" href="#/seance">▶ Séance du jour</a>
        <a class="btn" href="#/module/${cur.id}">Voir le module</a>
      </div>
    </section>

    <div class="grid cols-3" style="margin-top:16px">
      <div class="card">
        <div class="small muted">Aujourd'hui</div>
        <div class="stat">${todayMin} <small>/ ${CONFIG.dailyGoalMin} min</small></div>
        ${bar(todayMin / CONFIG.dailyGoalMin * 100, todayMin >= CONFIG.dailyGoalMin ? 'good' : '')}
        <div class="small muted" style="margin-top:6px">${todayMin >= CONFIG.dailyGoalMin ? '✔ Objectif atteint !' : `Encore ${CONFIG.dailyGoalMin - todayMin} min`}</div>
      </div>
      <div class="card">
        <div class="small muted">Cette semaine</div>
        <div class="stat">${wk.total} <small>/ ${CONFIG.weeklyGoalMin} min</small></div>
        ${bar(wk.total / CONFIG.weeklyGoalMin * 100, wk.total >= CONFIG.weeklyGoalMin ? 'good' : '')}
        ${weekDots(wk.days)}
      </div>
      <div class="card">
        <div class="small muted">Série</div>
        <div class="stat">${strk} <small>jour${strk > 1 ? 's' : ''}</small></div>
        <div class="small muted">Jours à ${CONFIG.dailyGoalMin} min ou plus (1 jour de repos par semaine autorisé). Total : <b>${fmtMin(totalMinutes())}</b></div>
      </div>
    </div>

    <section class="card" style="margin-top:16px">
      <div class="spread"><h2 style="margin:0">Mon parcours : 84 mois</h2><span class="small muted">${ALL_MODULES.filter((m) => isPassed(m.id)).length} modules validés</span></div>
      <p class="small muted">Janvier ${start.getFullYear()} → décembre ${start.getFullYear() + 6}</p>
      ${timeline(cur)}
    </section>

    <section class="card" style="margin-top:16px">
      <h2>Écoute du mois</h2>
      <p><b>${esc(cur.listening.artist)}</b> · ${esc(cur.listening.track)}</p>
      <p class="muted">${esc(cur.listening.focus)}</p>
      <a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(cur.listening.artist + ' ' + cur.listening.track.replace(/\(.*\)/, ''))}">▶ Écouter sur YouTube</a>
    </section>`;
}

function weekDots(days) {
  const L = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const max = Math.max(CONFIG.dailyGoalMin, ...days.map((d) => d.minutes));
  return `<div style="display:flex;gap:4px;align-items:flex-end;height:44px;margin-top:10px">${days.map((d, i) => `
    <div style="flex:1;text-align:center">
      <div style="height:${Math.max(3, d.minutes / max * 30)}px;background:var(${d.minutes >= CONFIG.dailyGoalMin ? '--good' : d.minutes ? '--accent-2' : '--surface-2'});border-radius:3px"></div>
      <div class="small muted" style="font-size:.7rem">${L[i]}</div>
    </div>`).join('')}</div>`;
}

function timeline(cur) {
  const rows = LEVELS.map((l) => {
    const cells = Array.from({ length: 12 }, (_, i) => {
      const m = l.modules[i];
      let cls = '';
      if (m) {
        const evs = getState().evals[m.id] || [];
        if (isPassed(m.id)) cls = 'passed';
        else if (m.id === cur.id) cls = 'current';
        else if (evs.length) cls = 'failed';
        else cls = 'available';
      }
      const title = `Niveau ${l.num}, mois ${i + 1} (${MONTHS_FR[i]} ${l.year})${m ? ' : ' + m.title : ''}`;
      return m ? `<a class="tl-cell ${cls}" href="#/module/${m.id}" title="${esc(title)}" aria-label="${esc(title)}"></a>` : `<span class="tl-cell" title="${esc(title)}"></span>`;
    }).join('');
    return `<div class="tl-row"><span class="lvl">N${l.num}</span>${cells}</div>`;
  }).join('');
  return `<div class="timeline">${rows}</div>
    <div class="legend"><span><i style="background:var(--good)"></i>Validé</span><span><i style="background:var(--accent)"></i>En cours</span><span><i style="background:var(--bad-soft);border:1px solid var(--bad)"></i>À repasser</span><span><i style="background:var(--accent-soft)"></i>Disponible</span><span><i style="background:var(--surface-2);border:1px solid var(--border)"></i>À venir</span></div>`;
}

// =================================================== NIVEAUX
export function viewLevels(el) {
  const st = getState();
  el.innerHTML = `<h1>Le programme</h1>
    <p class="muted">7 niveaux, 1 par an, 12 modules mensuels chacun. Chaque mois se termine par une évaluation (validation à partir de ${CONFIG.passScore} %).</p>
    <div class="stack">${LEVELS.map((l) => `
      <section class="card">
        <div class="spread"><div><div class="kicker">Niveau ${l.num} · ${l.year}</div><h2 style="margin:4px 0">${esc(l.title)}</h2></div><span class="badge">${esc(l.guitar)}</span></div>
        <p class="muted">${esc(l.summary)}</p>
        ${l.modules.length ? `<ul class="list">${l.modules.map((m) => {
          const b = bestEval(m.id);
          const passed = isPassed(m.id);
          return `<li><a class="item" href="#/module/${m.id}">
            <span class="item-num ${passed ? 'done' : ''}">${passed ? '✔' : m.month}</span>
            <span class="item-body"><span class="item-title">${esc(m.title)}</span><br><span class="item-sub">${esc(m.subtitle)} · ${plannedLabel(st.startDate, l.num, m.month)}</span></span>
            ${b ? `<span class="badge ${b.passed ? 'good' : 'bad'}">${b.total}</span>` : ''}
          </a></li>`;
        }).join('')}</ul>` : `<p class="small"><span class="badge">Contenu détaillé rédigé avant décembre ${l.year - 1}</span></p>`}
      </section>`).join('')}</div>`;
}

// =================================================== MODULE
export function viewModule(el, id) {
  const m = getModule(id);
  if (!m) { el.innerHTML = '<p>Module introuvable.</p>'; return; }
  const st = getState();
  const evs = st.evals[m.id] || [];
  const best = bestEval(m.id);
  const total = m.session.reduce((a, s) => a + s.min, 0);
  const idx = ALL_MODULES.findIndex((x) => x.id === m.id);
  const prev = ALL_MODULES[idx - 1], next = ALL_MODULES[idx + 1];
  el.innerHTML = `
    <div class="crumbs"><a href="#/niveaux">Cours</a> › Niveau ${m.level.num} · ${esc(m.level.title)}</div>
    <div class="kicker">Mois ${m.month} · prévu en ${plannedLabel(st.startDate, m.level.num, m.month)}</div>
    <h1 style="margin-top:4px">${esc(m.title)}</h1>
    <p class="muted">${esc(m.subtitle)}</p>

    <div class="grid cols-2">
      <section class="card">
        <h2>Objectifs</h2>
        <ul>${m.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      </section>
      <section class="card">
        <h2>Évaluation</h2>
        ${best ? `<p>Meilleur score : <span class="badge ${best.passed ? 'good' : 'bad'}">${best.total} / 100</span> · ${evs.length} tentative${evs.length > 1 ? 's' : ''}</p>` : '<p class="muted">Pas encore passée.</p>'}
        <p class="small muted">À passer en fin de mois, quand tu te sens prêt(e). Validation à partir de ${CONFIG.passScore} %.</p>
        <a class="btn primary" href="#/eval/${m.id}">${m.exam ? 'Passer l\'examen' : 'Passer l\'évaluation'}</a>
      </section>
    </div>

    <section class="card" style="margin-top:16px">
      <div class="spread"><h2 style="margin:0">Leçons</h2><span class="small muted">${lessonsDone(m)} / ${m.lessons.length} terminées</span></div>
      <ul class="list" style="margin-top:8px">${m.lessons.map((l, i) => `
        <li><a class="item" href="#/lecon/${l.id}">
          <span class="item-num ${st.lessons[l.id] ? 'done' : ''}">${st.lessons[l.id] ? '✔' : i + 1}</span>
          <span class="item-body"><span class="item-title">${esc(l.title)}</span><br><span class="item-sub">≈ ${l.minutes} min de lecture et pratique</span></span>
        </a></li>`).join('')}</ul>
    </section>

    <section class="card" style="margin-top:16px">
      <div class="spread"><h2 style="margin:0">Séance type (${total} min)</h2><a class="btn primary small" href="#/seance/${m.id}">▶ Lancer</a></div>
      <ul class="steps" style="margin-top:8px">${m.session.map((s) => `<li><span class="min">${s.min} min</span><span><b>${esc(s.name)}</b><br><span class="small muted">${esc(s.desc)}</span></span></li>`).join('')}</ul>
      <p class="small muted">Fais d'abord les leçons (quelques séances), puis utilise cette séance type tous les jours du mois.</p>
    </section>

    <section class="card" style="margin-top:16px">
      <h2>Écoute du mois</h2>
      <p><b>${esc(m.listening.artist)}</b> · ${esc(m.listening.track)}</p>
      <p class="muted">${esc(m.listening.focus)}</p>
      <a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.listening.artist + ' ' + m.listening.track.replace(/\(.*\)/, ''))}">▶ Écouter sur YouTube</a>
    </section>

    <div class="spread" style="margin-top:16px">
      ${prev ? `<a class="btn ghost" href="#/module/${prev.id}">← Mois ${prev.month}</a>` : '<span></span>'}
      ${next ? `<a class="btn ghost" href="#/module/${next.id}">Mois ${next.month} →</a>` : ''}
    </div>`;
}

// =================================================== LEÇON
export function viewLesson(el, id) {
  const r = getLesson(id);
  if (!r) { el.innerHTML = '<p>Leçon introuvable.</p>'; return; }
  const { lesson, module: m, index } = r;
  const prev = m.lessons[index - 1], next = m.lessons[index + 1];
  const done = !!getState().lessons[lesson.id];
  el.innerHTML = `
    <div class="crumbs"><a href="#/niveaux">Cours</a> › <a href="#/module/${m.id}">Mois ${m.month} · ${esc(m.title)}</a> › Leçon ${index + 1}</div>
    <article class="card lesson">
      <div class="kicker">Leçon ${index + 1} / ${m.lessons.length} · ≈ ${lesson.minutes} min</div>
      <h1 style="margin-top:4px">${esc(lesson.title)}</h1>
      ${renderContent(lesson.body)}
    </article>
    <div class="row" style="margin-top:16px;justify-content:center">
      <button class="btn ${done ? '' : 'primary'}" data-done>${done ? '✔ Terminée (annuler)' : 'Marquer comme terminée'}</button>
      <details style="width:100%"><summary class="small muted" style="text-align:center;cursor:pointer">Ouvrir un métronome</summary><div class="card" style="margin-top:8px" data-metro></div></details>
    </div>
    <div class="spread" style="margin-top:16px">
      ${prev ? `<a class="btn ghost" href="#/lecon/${prev.id}">← ${esc(prev.title)}</a>` : `<a class="btn ghost" href="#/module/${m.id}">← Module</a>`}
      ${next ? `<a class="btn ghost" href="#/lecon/${next.id}">${esc(next.title)} →</a>` : `<a class="btn ghost" href="#/module/${m.id}">Module →</a>`}
    </div>`;
  metronomeWidget(el.querySelector('[data-metro]'));
  el.querySelector('[data-done]').onclick = () => {
    update((st) => { if (st.lessons[lesson.id]) delete st.lessons[lesson.id]; else st.lessons[lesson.id] = todayISO(); }, { silent: true });
    if (!done && next) location.hash = `#/lecon/${next.id}`;
    else viewLesson(el, id);
    if (!done) toast('Leçon terminée ✔');
  };
}

// =================================================== SÉANCE GUIDÉE
export function viewSession(el, moduleId) {
  const m = moduleId ? getModule(moduleId) : currentModule();
  const steps = m.session.map((s) => ({ ...s }));
  let cur = 0, running = false, stepLeft = steps[0].min * 60, elapsed = 0, lastTick = 0, iv = 0, wake = null;

  el.innerHTML = `
    <div class="crumbs"><a href="#/module/${m.id}">Niveau ${m.level.num} · Mois ${m.month} · ${esc(m.title)}</a></div>
    <h1>Séance du jour</h1>
    <div class="grid cols-2">
      <section class="card">
        <div class="small muted" style="text-align:center" data-stepname></div>
        <div class="timer" data-timer></div>
        <div class="small muted" style="text-align:center;min-height:2.6em" data-stepdesc></div>
        <div class="row" style="justify-content:center;margin-top:10px">
          <button class="btn" data-prev>⏮</button>
          <button class="btn primary big" data-play style="min-width:140px">▶ Démarrer</button>
          <button class="btn" data-next>⏭</button>
        </div>
        <div style="margin-top:16px">
          <div class="spread small"><span>Temps total</span><b data-total>00:00</b></div>
          <div data-totalbar style="margin-top:6px"></div>
        </div>
        <div class="row" style="justify-content:center;margin-top:16px">
          <button class="btn" data-finish>✔ Terminer et enregistrer</button>
        </div>
      </section>
      <section class="card">
        <h2>Programme</h2>
        <ul class="steps" data-steps></ul>
        <p class="small"><a href="#/module/${m.id}">Revoir les leçons du module</a></p>
      </section>
    </div>
    <section class="card" style="margin-top:16px"><h2>Métronome</h2><div data-metro></div></section>`;
  const q = (s) => el.querySelector(s);
  metronomeWidget(q('[data-metro]'));

  const draw = () => {
    q('[data-stepname]').textContent = cur < steps.length ? `Étape ${cur + 1}/${steps.length} · ${steps[cur].name}` : 'Programme terminé, tu peux continuer librement';
    q('[data-stepdesc]').textContent = cur < steps.length ? steps[cur].desc : 'Bravo ! Enregistre ta séance.';
    q('[data-timer]').textContent = cur < steps.length ? fmtClock(stepLeft) : fmtClock(elapsed);
    q('[data-total]').textContent = fmtClock(elapsed);
    q('[data-totalbar]').innerHTML = bar(elapsed / 60 / CONFIG.dailyGoalMin * 100, elapsed / 60 >= CONFIG.dailyGoalMin ? 'good' : '');
    q('[data-steps]').innerHTML = steps.map((s, i) => `<li class="${i === cur ? 'now' : i < cur ? 'done' : ''}"><span class="min">${s.min} min</span><span><b>${esc(s.name)}</b><br><span class="small muted">${esc(s.desc)}</span></span></li>`).join('');
  };
  const tick = () => {
    const now = Date.now();
    const dt = (now - lastTick) / 1000;
    lastTick = now;
    elapsed += dt;
    if (cur < steps.length) {
      stepLeft -= dt;
      if (stepLeft <= 0) { beep(2); cur++; stepLeft = cur < steps.length ? steps[cur].min * 60 : 0; }
    }
    draw();
  };
  const setRunning = async (on) => {
    running = on;
    q('[data-play]').textContent = on ? '⏸ Pause' : '▶ Reprendre';
    clearInterval(iv);
    if (on) {
      lastTick = Date.now();
      iv = setInterval(tick, 500);
      try { wake = await navigator.wakeLock?.request('screen'); } catch (e) { /* */ }
    } else { try { wake?.release(); } catch (e) { /* */ } }
  };
  q('[data-play]').onclick = () => setRunning(!running);
  q('[data-next]').onclick = () => { if (cur < steps.length) { cur++; stepLeft = cur < steps.length ? steps[cur].min * 60 : 0; draw(); } };
  q('[data-prev]').onclick = () => { if (cur > 0) { cur--; stepLeft = steps[cur].min * 60; draw(); } };
  q('[data-finish]').onclick = () => {
    const minutes = Math.round(elapsed / 60);
    if (minutes < 1) { toast('Démarre le minuteur avant d\'enregistrer'); return; }
    setRunning(false);
    const note = prompt(`Séance de ${minutes} min. Une note pour ton journal ? (tempos atteints, difficultés…)`, '') ?? '';
    addSession({ minutes, moduleId: m.id, note });
    elapsed = 0;
    toast(`${minutes} min enregistrées ✔`);
    location.hash = '#/';
  };
  onLeave(() => { clearInterval(iv); try { wake?.release(); } catch (e) { /* */ } });
  draw();
}

// =================================================== OUTILS
export function viewTools(el) {
  el.innerHTML = `<h1>Outils</h1>
    <div class="grid cols-2">
      <section class="card"><h2>Métronome</h2><div data-metro></div></section>
      <section class="card"><h2>Accordeur</h2><div data-tuner></div></section>
      <section class="card"><h2>Enregistreur</h2><div data-rec></div></section>
      <section class="card"><h2>Accords</h2><p class="small muted">Tous les accords du niveau 1.</p><div data-chords></div></section>
    </div>`;
  metronomeWidget(el.querySelector('[data-metro]'));
  tunerWidget(el.querySelector('[data-tuner]'));
  recorderWidget(el.querySelector('[data-rec]'));
  el.querySelector('[data-chords]').innerHTML = renderContent('[[chords:Em,Am,E,A,D,C,G,Dm,A7,D7,E7,B7,Fmaj7,F,E5,A5,G5]]');
}

// =================================================== JOURNAL
export function viewJournal(el) {
  const st = getState();
  const sessions = [...st.sessions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  el.innerHTML = `<h1>Journal de pratique</h1>
    <section class="card">
      <h2>Ajouter une séance</h2>
      <form data-add class="grid cols-3">
        <div><label for="jd">Date</label><input id="jd" type="date" name="date" value="${todayISO()}" required></div>
        <div><label for="jm">Minutes</label><input id="jm" type="number" inputmode="numeric" name="minutes" min="1" max="600" value="45" required></div>
        <div><label for="jmod">Module</label><select id="jmod" name="moduleId">${ALL_MODULES.map((m) => `<option value="${m.id}" ${m.id === currentModule().id ? 'selected' : ''}>N${m.level.num} · M${m.month} · ${esc(m.title)}</option>`).join('')}</select></div>
        <div style="grid-column:1/-1"><label for="jn">Note</label><textarea id="jn" name="note" placeholder="Tempos atteints, difficultés, ce que tu as travaillé…"></textarea></div>
        <div><button class="btn primary" type="submit">Ajouter</button></div>
      </form>
    </section>
    <section class="card" style="margin-top:16px">
      <div class="spread"><h2 style="margin:0">Historique</h2><span class="small muted">${sessions.length} séances · ${fmtMin(totalMinutes())}</span></div>
      ${sessions.length ? `<ul class="list" style="margin-top:8px">${sessions.map((s) => {
        const m = getModule(s.moduleId);
        return `<li style="padding:10px 0" class="spread">
          <div style="flex:1;min-width:0"><b>${fmtDate(s.date)}</b> · ${s.minutes} min ${m ? `<span class="small muted">· N${m.level.num} M${m.month}</span>` : ''}${s.note ? `<div class="small muted">${esc(s.note)}</div>` : ''}</div>
          <button class="btn small ghost" data-del="${s.id}" aria-label="Supprimer">✕</button></li>`;
      }).join('')}</ul>` : '<p class="muted">Aucune séance pour l\'instant. Lance ta première séance du jour !</p>'}
    </section>`;
  el.querySelector('[data-add]').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    update((st) => st.sessions.push({ id: Date.now().toString(36), date: fd.get('date'), minutes: Number(fd.get('minutes')), moduleId: fd.get('moduleId'), note: fd.get('note') || '' }));
    toast('Séance ajoutée');
    viewJournal(el);
  };
  el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => {
    if (!confirm('Supprimer cette séance du journal ?')) return;
    update((st) => { st.sessions = st.sessions.filter((s) => s.id !== b.dataset.del); });
    viewJournal(el);
  }));
}

// =================================================== PROGRÈS
export function viewProgress(el) {
  const st = getState();
  const evaluated = ALL_MODULES.filter((m) => (st.evals[m.id] || []).length);
  const all = evaluated.flatMap((m) => st.evals[m.id].map((e) => ({ m, e }))).sort((a, b) => (a.e.date < b.e.date ? 1 : -1));
  const avg = (k, max) => {
    const bests = evaluated.map((m) => bestEval(m.id));
    return bests.length ? Math.round(bests.reduce((a, b) => a + b.scores[k] / max, 0) / bests.length * 100) : null;
  };
  const cats = [['Technique', avg('tech', 30)], ['Répertoire', avg('rep', 30)], ['Théorie', avg('theory', 20)], ['Oreille', avg('ear', 20)]];

  el.innerHTML = `<h1>Mes progrès</h1>
    <div class="grid cols-2">
      <section class="card">
        <h2>Scores des évaluations</h2>
        ${evaluated.length ? scoreChart() : '<p class="muted">Les scores apparaîtront ici après ta première évaluation.</p>'}
      </section>
      <section class="card">
        <h2>Points forts et faibles</h2>
        ${cats[0][1] == null ? '<p class="muted">Pas encore de données.</p>' : cats.map(([n, v]) => `<div style="margin-bottom:10px"><div class="spread small"><span>${n}</span><b>${v} %</b></div>${bar(v, v >= CONFIG.passScore ? 'good' : '')}</div>`).join('')}
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <h2>Minutes de pratique par mois</h2>
      ${minutesChart()}
    </section>
    <section class="card" style="margin-top:16px">
      <h2>Historique des évaluations</h2>
      ${all.length ? `<table class="scores"><tr><th>Date</th><th>Module</th><th class="num">Tech.</th><th class="num">Rép.</th><th class="num">Th.</th><th class="num">Or.</th><th class="num">Total</th></tr>
        ${all.map(({ m, e }) => `<tr><td>${e.date}</td><td>N${m.level.num} M${m.month}</td><td class="num">${e.scores.tech}</td><td class="num">${e.scores.rep}</td><td class="num">${e.scores.theory}</td><td class="num">${e.scores.ear}</td><td class="num"><span class="badge ${e.passed ? 'good' : 'bad'}">${e.total}</span></td></tr>`).join('')}</table>` : '<p class="muted">Aucune évaluation.</p>'}
    </section>
    <section class="card" style="margin-top:16px" data-settings></section>`;
  settings(el.querySelector('[data-settings]'));
}

function scoreChart() {
  const mods = ALL_MODULES.slice(0, Math.max(12, ALL_MODULES.length));
  const W = 600, H = 200, pl = 28, pb = 22, bw = (W - pl) / mods.length;
  const y = (v) => H - pb - v / 100 * (H - pb - 10);
  let s = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Scores par module">`;
  [0, 50, 100].forEach((v) => (s += `<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--border)"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end">${v}</text>`));
  s += `<line x1="${pl}" x2="${W}" y1="${y(CONFIG.passScore)}" y2="${y(CONFIG.passScore)}" stroke="var(--good)" stroke-dasharray="4 4"/>`;
  mods.forEach((m, i) => {
    const b = bestEval(m.id);
    const x = pl + i * bw + bw * 0.18;
    if (b) s += `<rect x="${x}" y="${y(b.total)}" width="${bw * 0.64}" height="${y(0) - y(b.total)}" rx="3" fill="var(${b.passed ? '--good' : '--accent'})"><title>Mois ${m.month} : ${b.total}</title></rect>`;
    s += `<text x="${x + bw * 0.32}" y="${H - 6}" text-anchor="middle">${m.month}</text>`;
  });
  return s + `</svg></div><p class="small muted">Meilleur score par mois · ligne verte = ${CONFIG.passScore} %</p>`;
}

function minutesChart() {
  const st = getState();
  const start = parseISO(st.startDate);
  const now = new Date();
  // Affiche 12 mois : depuis le début (ou depuis la 1ʳᵉ séance si plus tôt), jusqu'au mois courant
  const first = st.sessions.length ? parseISO(st.sessions.map((s) => s.date).sort()[0]) : start;
  let from = first < start ? first : start;
  const months = [];
  let d = new Date(from.getFullYear(), from.getMonth(), 1);
  const end = new Date(Math.max(now, start));
  while (d <= end || months.length < 12) { months.push({ y: d.getFullYear(), m: d.getMonth() }); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); if (months.length > 84) break; }
  const shown = months.slice(-12);
  const vals = shown.map((x) => monthMinutes(x.y, x.m));
  const goal = CONFIG.dailyGoalMin * 26; // ~26 jours par mois
  const max = Math.max(goal, ...vals);
  const W = 600, H = 180, pb = 22, bw = W / shown.length;
  const y = (v) => H - pb - v / max * (H - pb - 10);
  let s = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minutes par mois">`;
  s += `<line x1="0" x2="${W}" y1="${y(goal)}" y2="${y(goal)}" stroke="var(--good)" stroke-dasharray="4 4"/>`;
  shown.forEach((x, i) => {
    const v = vals[i];
    const bx = i * bw + bw * 0.18;
    if (v) s += `<rect x="${bx}" y="${y(v)}" width="${bw * 0.64}" height="${y(0) - y(v)}" rx="3" fill="var(${v >= goal ? '--good' : '--accent-2'})"><title>${MONTHS_FR[x.m]} ${x.y} : ${fmtMin(v)}</title></rect>`;
    s += `<text x="${bx + bw * 0.32}" y="${H - 6}" text-anchor="middle">${MONTHS_FR[x.m].slice(0, 3)}</text>`;
  });
  return s + `</svg></div><p class="small muted">Ligne verte = ${fmtMin(goal)} (≈ 26 jours × ${CONFIG.dailyGoalMin} min)</p>`;
}

// =================================================== RÉGLAGES (dans Progrès)
function settings(el) {
  const st = getState();
  const rem = getReminder();
  el.innerHTML = `
    <h2>Rappel quotidien</h2>
    <div class="spread"><span class="small">${rem ? `⏰ Chaque ${rem.days.length === 7 ? 'jour' : 'jour choisi'} à <b>${esc(rem.time)}</b>` : '<span class="muted">Aucun rappel configuré.</span>'}</span><a class="btn small" href="#/rappel">${rem ? 'Modifier' : 'Configurer'}</a></div>
    <h2>Sauvegarde et synchronisation</h2>
    <div data-sync class="stack"></div>
    <h3>Sauvegarde manuelle</h3>
    <p class="small muted">Exporte régulièrement ta progression dans un fichier (par exemple une fois par mois), par sécurité.</p>
    <div class="row">
      <button class="btn" data-export>⬇ Exporter (JSON)</button>
      <label class="btn" style="margin:0">⬆ Importer<input type="file" accept="application/json,.json" data-import hidden></label>
    </div>
    <h3>Date de début du programme</h3>
    <div class="row"><input type="date" data-start value="${st.startDate}" style="max-width:200px"><button class="btn small" data-savestart>Enregistrer</button></div>`;

  const syncEl = el.querySelector('[data-sync]');
  if (!syncEnabled()) {
    syncEl.innerHTML = `<p class="small"><span class="badge">Synchronisation non activée</span> Ta progression est enregistrée sur cet appareil uniquement. Pour la synchroniser entre ordinateur, tablette et téléphone, il faut configurer Supabase (voir README.md).</p>`;
  } else {
    onSyncStatus((status, user) => {
      const label = { 'signed-out': 'Non connecté', syncing: 'Synchronisation…', ok: 'Synchronisé', error: 'Erreur de synchronisation', off: 'Désactivée' }[status];
      // Même utilisateur : on met juste à jour le badge (pour ne pas effacer un mot de passe en cours de saisie)
      const key = user ? user.id : 'out';
      if (syncEl.dataset.key === key && syncEl.firstElementChild) {
        const b = syncEl.querySelector('.badge');
        if (b) { b.textContent = label; b.className = 'badge ' + (status === 'error' ? 'bad' : 'good'); }
        return;
      }
      syncEl.dataset.key = key;
      syncEl.innerHTML = user
        ? `<p><span class="badge ${status === 'error' ? 'bad' : 'good'}">${label}</span> Connecté : <b>${esc(user.email)}</b></p>
           <form class="stack" data-setpw style="margin:12px 0">
             <input type="text" name="username" autocomplete="username" value="${esc(user.email)}" hidden>
             <div><label for="npw">Mot de passe (pour te connecter sur iPhone/iPad)</label>
             <div class="row"><input id="npw" type="password" name="password" autocomplete="new-password" minlength="8" placeholder="8 caractères minimum" style="max-width:240px" required><button class="btn">Enregistrer</button></div></div>
           </form>
           <button class="btn small ghost" data-out>Se déconnecter</button>`
        : `<p class="small">Connecte-toi avec la même adresse e-mail sur tous tes appareils.</p>
           <form class="stack" data-pwlogin>
             <div><label for="lem">E-mail</label><input id="lem" type="text" inputmode="email" autocomplete="username" name="email" placeholder="ton@email.com" style="max-width:300px" required></div>
             <div><label for="lpw">Mot de passe</label><input id="lpw" type="password" autocomplete="current-password" name="password" style="max-width:300px" required></div>
             <div class="row"><button class="btn primary">Se connecter</button><button type="button" class="btn ghost small" data-link>Pas encore de mot de passe ? Recevoir un lien</button></div>
           </form>
           <p class="small muted">Première fois : connecte-toi sur ton <b>ordinateur</b> avec le lien reçu par e-mail, puis crée ton mot de passe ici. Ensuite, sur iPhone/iPad, utilise l'e-mail et le mot de passe : tout se passe dans l'appli.</p>`;
      syncEl.querySelector('[data-out]')?.addEventListener('click', () => signOut());
      syncEl.querySelector('[data-setpw]')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        try { await setPassword(String(new FormData(e.target).get('password'))); e.target.reset(); toast('Mot de passe enregistré ✔', 3000); }
        catch (err) { toast('Erreur : ' + err.message, 4000); }
      });
      syncEl.querySelector('[data-pwlogin]')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try { await signInPassword(String(fd.get('email')).trim(), String(fd.get('password'))); toast('Connecté ✔'); }
        catch (err) { toast('E-mail ou mot de passe incorrect.', 4000); }
      });
      syncEl.querySelector('[data-link]')?.addEventListener('click', async () => {
        const email = String(syncEl.querySelector('[name=email]').value).trim();
        if (!email) { toast('Entre d\'abord ton e-mail'); return; }
        try { await signIn(email); toast('Lien envoyé : ouvre-le sur cet appareil', 3500); }
        catch (err) { toast('Erreur : ' + err.message, 4000); }
      });
    });
  }

  el.querySelector('[data-export]').onclick = () => {
    const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `guitare-progression-${todayISO()}.json`;
    a.click();
  };
  el.querySelector('[data-import]').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data.sessions || !data.evals) throw new Error('format');
      if (!confirm('Remplacer ta progression actuelle par celle du fichier ?')) return;
      replaceState({ ...data, updatedAt: Date.now() });
      toast('Progression importée');
    } catch (err) { toast('Fichier invalide', 3000); }
  };
  el.querySelector('[data-savestart]').onclick = () => {
    const v = el.querySelector('[data-start]').value;
    if (!v) return;
    update((s) => { s.startDate = v; });
    toast('Date enregistrée');
  };
}
