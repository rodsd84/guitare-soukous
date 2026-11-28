// Évaluation mensuelle : technique (30), répertoire (30), théorie (20), oreille (20).
import { getModule } from './data/program.js';
import { update, todayISO, getState } from './store.js';
import { CONFIG } from './config.js';
import { esc, toast, onLeave } from './ui.js';
import { metronomeWidget } from './tools.js';
import { playMidi, strumMidi } from './audio.js';

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- Génération des questions d'oreille ----------
function makeEarQuestion(type) {
  switch (type) {
    case 'highlow': {
      const a = rnd(50, 74);
      const d = pick([2, 3, 4, 5, 7, 9, 12]) * pick([1, -1]);
      return { type, label: 'La 2ᵉ note est-elle plus aiguë ou plus grave que la 1ʳᵉ ?', options: ['Plus aiguë', 'Plus grave'], answer: d > 0 ? 0 : 1,
        play: () => { playMidi(a, 0, 1.0); playMidi(a + d, 0.9, 1.2); } };
    }
    case 'samediff': {
      const a = rnd(52, 72);
      const same = Math.random() < 0.5;
      const b = same ? a : a + pick([1, 2, -1, -2]);
      return { type, label: 'Les deux notes sont-elles identiques ou différentes ?', options: ['Identiques', 'Différentes'], answer: same ? 0 : 1,
        play: () => { playMidi(a, 0, 1.0); playMidi(b, 1.0, 1.2); } };
    }
    case 'majmin': {
      const r = rnd(45, 57);
      const maj = Math.random() < 0.5;
      const notes = [r, r + 7, r + 12, r + (maj ? 16 : 15), r + 19];
      return { type, label: 'Cet accord est-il majeur ou mineur ?', options: ['Majeur', 'Mineur'], answer: maj ? 0 : 1,
        play: () => strumMidi(notes) };
    }
    case 'updown': {
      const scale = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
      const up = Math.random() < 0.5;
      const start = rnd(0, 5);
      const base = rnd(52, 62);
      let seq = [0, 1, 2, 3].map((i) => base + scale[start + i]);
      if (!up) seq = seq.reverse();
      return { type, label: 'Cette petite mélodie monte ou descend ?', options: ['Elle monte', 'Elle descend'], answer: up ? 0 : 1,
        play: () => seq.forEach((m, i) => playMidi(m, i * 0.45, 0.8)) };
    }
  }
}

function makeEarTest(cfg) {
  const qs = [];
  for (let i = 0; i < cfg.n; i++) qs.push(makeEarQuestion(cfg.types[i % cfg.types.length]));
  return qs.sort(() => Math.random() - 0.5);
}

const RATING = [
  ['0', 'Pas encore joué'],
  ['1', 'Beaucoup d\'arrêts'],
  ['2', 'Quelques erreurs'],
  ['3', 'Propre mais lent'],
  ['4', 'Propre, au tempo'],
];

export function renderEval(el, moduleId) {
  const m = getModule(moduleId);
  if (!m) { el.innerHTML = '<p>Module introuvable.</p>'; return; }
  const ev = m.eval;
  const ear = makeEarTest(ev.ear);
  const attempts = (getState().evals[m.id] || []).length;

  el.innerHTML = `
    <div class="crumbs"><a href="#/niveaux">Cours</a> › <a href="#/module/${m.id}">Mois ${m.month} · ${esc(m.title)}</a> › Évaluation</div>
    <h1>${m.exam ? 'Examen de fin de niveau' : 'Évaluation du mois'} ${m.month}</h1>
    <p class="muted">${esc(m.title)} · Score minimal pour valider : <b>${CONFIG.passScore} %</b>${attempts ? ` · Tentative n° ${attempts + 1}` : ''}</p>
    <div class="tip">Sois honnête avec toi-même : cette évaluation sert à savoir où tu en es, pas à « réussir ». Prends ton temps, elle peut se faire sur plusieurs jours (les réponses restent tant que tu ne quittes pas la page).</div>

    <form data-form class="stack">
      <section class="card">
        <h2>1. Technique <span class="badge">30 pts</span></h2>
        <p class="small muted">Pour les tempos : utilise le métronome ci-dessous et indique le tempo <b>le plus rapide</b> auquel tu joues <b>proprement, 3 fois de suite</b>.</p>
        <details class="card" style="box-shadow:none;margin-bottom:10px"><summary><b>Métronome</b></summary><div data-metro style="margin-top:10px"></div></details>
        ${ev.tech.map((t, i) => techItem(t, i)).join('')}
      </section>

      <section class="card">
        <h2>2. Répertoire <span class="badge">30 pts</span></h2>
        <p class="small muted">Joue chaque morceau en entier, idéalement en t'enregistrant, puis évalue-toi.</p>
        ${ev.rep.map((r, i) => `
          <div class="q">
            <div class="q-title">${esc(r.label)} ${r.target ? `<span class="badge accent">${esc(r.target)}</span>` : ''}</div>
            <div class="rating">${RATING.map(([v, l]) => `<label title="${esc(l)}"><input type="radio" name="rep${i}" value="${v}" required>${v}<div class="small" style="font-weight:400">${esc(l)}</div></label>`).join('')}</div>
          </div>`).join('')}
      </section>

      <section class="card">
        <h2>3. Théorie <span class="badge">20 pts</span></h2>
        ${ev.theory.map((q, i) => `
          <div class="q" data-q="${i}">
            <div class="q-title">${i + 1}. ${esc(q.q)}</div>
            <div class="opts">${q.o.map((o, j) => `<label class="opt"><input type="radio" name="th${i}" value="${j}">${esc(o)}</label>`).join('')}</div>
          </div>`).join('')}
      </section>

      <section class="card">
        <h2>4. Oreille <span class="badge">20 pts</span></h2>
        <p class="small muted">Monte le son. Tu peux réécouter autant de fois que nécessaire.</p>
        ${ear.map((q, i) => `
          <div class="q" data-e="${i}">
            <div class="q-title row"><button type="button" class="btn small" data-play="${i}">▶ Écouter</button> ${i + 1}. ${esc(q.label)}</div>
            <div class="opts">${q.options.map((o, j) => `<label class="opt"><input type="radio" name="ear${i}" value="${j}">${esc(o)}</label>`).join('')}</div>
          </div>`).join('')}
      </section>

      <section class="card">
        <h2>Notes personnelles</h2>
        <textarea name="notes" placeholder="Ce qui a bien marché, ce qui reste difficile, tempo des morceaux…"></textarea>
        <label class="opt" style="margin-top:10px"><input type="checkbox" name="recorded"> J'ai fait mon enregistrement du mois</label>
      </section>

      <button class="btn primary big" type="submit">Calculer mon score</button>
    </form>
    <div data-result></div>`;

  metronomeWidget(el.querySelector('[data-metro]'), { bpm: ev.tech.find((t) => t.type === 'bpm')?.target || 60 });
  el.querySelectorAll('[data-play]').forEach((b) => (b.onclick = () => ear[+b.dataset.play].play()));

  const form = el.querySelector('[data-form]');
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);

    // Technique
    let techGot = 0, techMax = 0;
    const techDetails = ev.tech.map((t, i) => {
      techMax += t.points;
      let ratio = 0, value = null;
      if (t.type === 'check') { value = fd.get('tech' + i); ratio = value === 'yes' ? 1 : value === 'almost' ? 0.5 : 0; }
      else { value = Number(fd.get('tech' + i)) || 0; ratio = Math.min(1, value / t.target); }
      const pts = ratio * t.points;
      techGot += pts;
      return { label: t.label, value, pts: +pts.toFixed(1), max: t.points };
    });

    // Répertoire
    let repGot = 0, repMax = 0;
    const repDetails = ev.rep.map((r, i) => {
      repMax += r.points;
      const v = Number(fd.get('rep' + i) || 0);
      const pts = (v / 4) * r.points;
      repGot += pts;
      return { label: r.label, value: v, pts: +pts.toFixed(1), max: r.points };
    });

    // Théorie
    let thOk = 0;
    ev.theory.forEach((q, i) => {
      const v = fd.get('th' + i);
      const box = el.querySelector(`[data-q="${i}"]`);
      box.querySelectorAll('.opt').forEach((o, j) => { o.classList.toggle('correct', j === q.a); o.classList.toggle('wrong', String(j) === v && j !== q.a); });
      if (Number(v) === q.a && v !== null) thOk++;
    });

    // Oreille
    let earOk = 0;
    ear.forEach((q, i) => {
      const v = fd.get('ear' + i);
      const box = el.querySelector(`[data-e="${i}"]`);
      box.querySelectorAll('.opt').forEach((o, j) => { o.classList.toggle('correct', j === q.answer); o.classList.toggle('wrong', String(j) === v && j !== q.answer); });
      if (v !== null && Number(v) === q.answer) earOk++;
    });

    const scores = {
      tech: +(techGot / techMax * 30).toFixed(1),
      rep: +(repGot / repMax * 30).toFixed(1),
      theory: +(thOk / ev.theory.length * 20).toFixed(1),
      ear: +(earOk / ear.length * 20).toFixed(1),
    };
    const total = Math.round(scores.tech + scores.rep + scores.theory + scores.ear);
    const passed = total >= CONFIG.passScore;
    const attempt = {
      date: todayISO(), scores, total, passed,
      notes: fd.get('notes') || '', recorded: !!fd.get('recorded'),
      details: { tech: techDetails, rep: repDetails, theory: `${thOk}/${ev.theory.length}`, ear: `${earOk}/${ear.length}` },
    };
    update((st) => { (st.evals[m.id] ||= []).push(attempt); });
    window.removeEventListener('beforeunload', warn);

    const weakest = Object.entries({ Technique: scores.tech / 30, Répertoire: scores.rep / 30, Théorie: scores.theory / 20, Oreille: scores.ear / 20 }).sort((a, b) => a[1] - b[1])[0][0];
    const res = el.querySelector('[data-result]');
    res.innerHTML = `
      <div class="card" style="margin-top:16px">
        <div class="score-big" style="color:var(${passed ? '--good' : '--bad'})">${total} / 100</div>
        <p style="text-align:center"><span class="badge ${passed ? 'good' : 'bad'}">${passed ? '✔ Module validé !' : 'Pas encore validé'}</span></p>
        <table class="scores">
          <tr><th>Catégorie</th><th class="num">Score</th></tr>
          <tr><td>Technique</td><td class="num">${scores.tech} / 30</td></tr>
          <tr><td>Répertoire</td><td class="num">${scores.rep} / 30</td></tr>
          <tr><td>Théorie</td><td class="num">${scores.theory} / 20 (${thOk}/${ev.theory.length})</td></tr>
          <tr><td>Oreille</td><td class="num">${scores.ear} / 20 (${earOk}/${ear.length})</td></tr>
        </table>
        <p style="margin-top:12px">${passed
          ? `Bravo ! Passe au mois suivant. Point à continuer de travailler : <b>${weakest}</b>.`
          : `Pas de souci : c'est le principe. Prends <b>2 à 4 semaines de consolidation</b>, surtout sur : <b>${weakest}</b>, puis repasse l'évaluation.`}</p>
        <p class="small muted">Les corrections de théorie et d'oreille sont affichées dans le formulaire ci-dessus (en vert les bonnes réponses).</p>
        <div class="row"><a class="btn primary" href="#/module/${m.id}">Retour au module</a><a class="btn" href="#/progres">Voir mes progrès</a></div>
      </div>`;
    form.querySelector('[type=submit]').disabled = true;
    res.scrollIntoView({ behavior: 'smooth' });
    toast('Évaluation enregistrée');
  };

  // Avertissement si on quitte en cours de route
  const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
  window.addEventListener('beforeunload', warn);
  onLeave(() => window.removeEventListener('beforeunload', warn));
}

function techItem(t, i) {
  if (t.type === 'check') {
    return `<div class="q"><div class="q-title">${esc(t.label)}</div>
      <div class="opts" style="grid-template-columns:repeat(3,1fr)">
        <label class="opt"><input type="radio" name="tech${i}" value="no" required>Non</label>
        <label class="opt"><input type="radio" name="tech${i}" value="almost">Presque</label>
        <label class="opt"><input type="radio" name="tech${i}" value="yes">Oui</label>
      </div></div>`;
  }
  const unit = t.type === 'bpm' ? 'BPM' : 'changements / min';
  return `<div class="q"><div class="q-title">${esc(t.label)} <span class="badge accent">objectif ${t.target} ${unit}</span></div>
    <div class="row"><input type="number" inputmode="numeric" min="0" max="400" name="tech${i}" required style="max-width:140px" placeholder="${t.target}"> <span class="muted">${unit}</span></div></div>`;
}
