// =====================================================================
//  NIVEAU 1 — FONDATIONS (2027) — Guitare électro-acoustique
// =====================================================================
// Marqueurs utilisables dans le contenu des leçons :
//   [[chords:Em,Am]]      → diagrammes d'accords
//   [[yt:recherche]]      → lien de recherche vidéo YouTube
//   tab('...', '...')     → tablature générée (voir plus bas)
//   strum('↓ ↓ ↑', '1 2 +') → motif de grattage avec comptage
// Les cordes sont numérotées de 1 (mi aigu) à 6 (Mi grave).

// ---------- Aides à l'écriture de tablatures ----------
// Jetons : "corde:case" (ex. 2:1), plusieurs notes ensemble "6:0+5:2", "-" = silence/tenue, "|" = barre de mesure.
export function tab(spec, counts, title) {
  const toks = spec.trim().split(/\s+/);
  const cnt = counts ? counts.trim().split(/\s+/) : null;
  const names = ['e', 'B', 'G', 'D', 'A', 'E'];
  const lines = names.map((n) => n + '|');
  let countLine = cnt ? '  ' : null;
  let ci = 0;
  for (const t of toks) {
    if (t === '|') {
      for (let i = 0; i < 6; i++) lines[i] += '|';
      if (countLine !== null) countLine += '|';
      continue;
    }
    const notes = {};
    if (t !== '-') t.split('+').forEach((p) => { const [s, f] = p.split(':'); notes[+s] = f; });
    const len = Math.max(1, ...Object.values(notes).map((f) => f.length));
    const w = len + 2;
    for (let s = 1; s <= 6; s++) {
      const f = notes[s];
      lines[s - 1] += f ? ('-' + f).padEnd(w, '-') : '-'.repeat(w);
    }
    if (countLine !== null) countLine += (' ' + (cnt[ci++] || '')).padEnd(w, ' ');
  }
  const last = toks[toks.length - 1];
  if (last !== '|') for (let i = 0; i < 6; i++) lines[i] += '|';
  const head = title ? `<div class="small muted"><b>${title}</b></div>` : '';
  return `${head}<pre class="tab">${countLine !== null ? countLine + '\n' : ''}${lines.join('\n')}</pre>`;
}

export function strum(pattern, counts, title) {
  const p = pattern.trim().split(/\s+/);
  const c = counts.trim().split(/\s+/);
  let a = 'Compte : ', b = 'Main   : ';
  p.forEach((x, i) => { const w = Math.max(x.length, (c[i] || '').length) + 2; a += (c[i] || '').padEnd(w); b += x.padEnd(w); });
  const head = title ? `<div class="small muted"><b>${title}</b></div>` : '';
  return `${head}<pre class="tab">${a}\n${b}</pre>`;
}

const ex = (title, body) => `<div class="ex-box"><div class="ex-title">🎯 ${title}</div>${body}</div>`;

// ---------- Les 12 modules ----------
export const LEVEL1_MODULES = [
  // ===================================================== MOIS 1
  {
    id: 'n1-m01', month: 1,
    title: 'Découvrir la guitare',
    subtitle: 'Posture, accordage, tablature, premières notes',
    objectives: [
      'Connaître les parties de ta guitare électro-acoustique',
      'Tenir la guitare et le médiator correctement',
      'Accorder ta guitare seul en moins de 2 minutes',
      'Lire une tablature simple et compter jusqu\'à 4',
      'Jouer tes premières notes et ta première mélodie',
    ],
    listening: {
      artist: 'Grand Kallé & l\'African Jazz', track: 'Indépendance Cha Cha (1960)',
      focus: 'Écoute simplement. Repère la guitare qui joue des petites phrases aiguës et claires au-dessus du chant : c\'est l\'ancêtre de la guitare soukous.',
    },
    lessons: [
      { id: 'n1-m01-l1', title: 'Ta guitare électro-acoustique', minutes: 15, body: `
<p>Une guitare électro-acoustique est une guitare acoustique classique (caisse creuse, cordes en acier) équipée d'un <b>micro</b> et d'un <b>préampli</b>. Tu peux la jouer telle quelle, ou la brancher à un ampli ou une enceinte.</p>
<h3>Les parties à connaître</h3>
<ul>
  <li><b>La tête</b> et les <b>mécaniques</b> : elles servent à tendre ou détendre les cordes, donc à accorder.</li>
  <li><b>Le sillet</b> : la petite pièce blanche entre la tête et le manche.</li>
  <li><b>Le manche</b> et les <b>frettes</b> : les barrettes métalliques. L'espace entre deux frettes s'appelle une <b>case</b>.</li>
  <li><b>La caisse</b>, la <b>rosace</b> (le trou) et le <b>chevalet</b> où sont fixées les cordes.</li>
  <li><b>Le préampli</b> sur le côté : volume, égaliseur et souvent un accordeur intégré. Il fonctionne avec une <b>pile</b> (souvent 9 V), garde-en une de rechange.</li>
</ul>
<h3>Les 6 cordes</h3>
<p>De la plus grave (la plus épaisse, en haut quand tu tiens la guitare) à la plus aiguë :</p>
<pre class="tab">Corde 6 : Mi grave (E)
Corde 5 : La       (A)
Corde 4 : Ré       (D)
Corde 3 : Sol      (G)
Corde 2 : Si       (B)
Corde 1 : mi aigu  (e)</pre>
<p>Moyen mnémotechnique (notation anglaise E-A-D-G-B-E) : <b>« Elle Aime Dormir Grâce Base Exercice »</b>, ou invente le tien !</p>
<div class="tip">Les musiciens utilisent très souvent la notation anglaise : C = Do, D = Ré, E = Mi, F = Fa, G = Sol, A = La, B = Si. Apprends-la dès maintenant, toutes les grilles d'accords l'utilisent.</div>
<h3>Entretien</h3>
<ul>
  <li>Essuie les cordes avec un chiffon sec après chaque séance.</li>
  <li>Change les cordes tous les 2 à 3 mois (plus souvent si elles sonnent « mat »).</li>
  <li>Évite le soleil direct, le chauffage et l'humidité excessive.</li>
</ul>` },
      { id: 'n1-m01-l2', title: 'Posture et tenue du médiator', minutes: 15, body: `
<h3>Position assise</h3>
<ul>
  <li>Chaise sans accoudoirs, dos droit, pieds à plat.</li>
  <li>La caisse repose sur ta cuisse droite (si tu es droitier), le manche légèrement relevé.</li>
  <li>Ton avant-bras droit repose sur le bord de la caisse, près du chevalet.</li>
  <li><b>Épaules relâchées.</b> Si tu sens une tension, arrête-toi, secoue les mains et reprends.</li>
</ul>
<h3>La main gauche</h3>
<ul>
  <li>Le pouce se place derrière le manche, à peu près au milieu.</li>
  <li>Appuie avec le <b>bout des doigts</b>, juste derrière la frette (pas au milieu de la case).</li>
  <li>Ongles de la main gauche courts, sinon impossible d'appuyer correctement.</li>
  <li>Les doigts sont numérotés : <b>1</b> index, <b>2</b> majeur, <b>3</b> annulaire, <b>4</b> auriculaire.</li>
</ul>
<h3>Le médiator</h3>
<p>Tiens-le entre le pouce et le côté de l'index, pointe dépassant de 2-3 mm. Commence avec un médiator <b>medium (0,6 à 0,73 mm)</b>.</p>
<div class="soukous">En soukous, beaucoup de guitaristes jouent <b>aux doigts</b> (pouce et index) plutôt qu'au médiator. On apprendra les deux : le médiator au début pour la précision, puis la technique aux doigts à partir du mois 10.</div>
<div class="warn">Les premières semaines, le bout des doigts fait mal : c'est normal, la corne se forme en 2 à 4 semaines. Mieux vaut <b>plusieurs courtes séances</b> qu'une longue au début.</div>
[[yt:posture guitare acoustique débutant]]` },
      { id: 'n1-m01-l3', title: 'Accorder sa guitare', minutes: 20, body: `
<p>Une guitare désaccordée sonne faux même si tu joues parfaitement. <b>Accorde à chaque séance.</b></p>
<h3>Avec un accordeur</h3>
<ol>
  <li>Utilise l'accordeur de ton préampli, l'accordeur de ce site (menu <a href="#/outils">Outils</a>) ou un accordeur à pince.</li>
  <li>Joue une corde à vide, laisse-la sonner.</li>
  <li>Si la note est trop basse (aiguille à gauche), <b>tends</b> la corde. Si elle est trop haute, détends-la.</li>
  <li>Conseil : accorde toujours <b>en remontant</b> vers la note. Si tu dépasses, redescends un peu en dessous puis remonte : la corde tiendra mieux.</li>
</ol>
<h3>Accorder à l'oreille (méthode de la 5ᵉ case)</h3>
<p>Une fois la corde 6 juste :</p>
<ul>
  <li>Case 5 de la corde 6 = corde 5 à vide (La)</li>
  <li>Case 5 de la corde 5 = corde 4 à vide (Ré)</li>
  <li>Case 5 de la corde 4 = corde 3 à vide (Sol)</li>
  <li><b>Case 4</b> de la corde 3 = corde 2 à vide (Si) ⚠️ l'exception !</li>
  <li>Case 5 de la corde 2 = corde 1 à vide (mi)</li>
</ul>
<div class="tip">Les deux notes comparées « battent » (un effet wah-wah-wah) quand elles sont presque justes. Plus le battement ralentit, plus tu es proche. Quand il disparaît, c'est juste.</div>
${ex('Défi du mois', '<p>Désaccorde volontairement 2 ou 3 cordes, puis lance un chronomètre et réaccorde tout. Objectif : <b>moins de 2 minutes</b>.</p>')}
[[yt:accorder guitare débutant accordeur]]` },
      { id: 'n1-m01-l4', title: 'Lire une tablature et compter', minutes: 20, body: `
<p>La <b>tablature</b> (ou « tab ») représente les 6 cordes. La ligne du <b>haut</b> est la corde la plus <b>aiguë</b> (mi, corde 1). Les chiffres indiquent la <b>case</b> à appuyer. <b>0</b> = corde à vide.</p>
${tab('6:0 5:0 4:0 3:0 2:0 1:0', '1 2 3 4 1 2', 'Les 6 cordes à vide, de la plus grave à la plus aiguë')}
<h3>Le rythme : compter les temps</h3>
<p>La tablature ne montre pas la durée des notes. Dans ce cours, la ligne <b>« Compte »</b> au-dessus de la tab t'indique <b>sur quel temps</b> jouer chaque note.</p>
<ul>
  <li>La plupart des morceaux sont en <b>4 temps</b> : on compte <b>1 - 2 - 3 - 4</b>, puis on recommence. Ces 4 temps forment une <b>mesure</b>, séparée par une barre <b>|</b>.</li>
  <li>Une note par temps = une <b>noire</b>.</li>
  <li>Un tiret « - » signifie qu'on laisse sonner la note précédente.</li>
</ul>
<h3>Le métronome</h3>
<p>Le métronome donne un « clic » régulier. Le tempo se mesure en <b>BPM</b> (battements par minute). 60 BPM = 1 clic par seconde. Ouvre le <a href="#/outils">métronome</a> et compte « 1, 2, 3, 4 » à voix haute avec lui.</p>
<div class="soukous">Toute la musique congolaise repose sur un rythme d'une régularité absolue. Prendre l'habitude du métronome dès le premier jour est <b>la</b> meilleure chose que tu puisses faire pour ton objectif.</div>` },
      { id: 'n1-m01-l5', title: 'Premières notes : cordes à vide et exercice 1-2-3-4', minutes: 25, body: `
<h3>Exercice 1 : cordes à vide au médiator</h3>
<p>Joue chaque corde 4 fois en <b>coups vers le bas</b> (↓), une note par clic. Commence à 60 BPM.</p>
${tab('6:0 6:0 6:0 6:0 | 5:0 5:0 5:0 5:0 | 4:0 4:0 4:0 4:0 | 3:0 3:0 3:0 3:0 | 2:0 2:0 2:0 2:0 | 1:0 1:0 1:0 1:0 |', '1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4')}
<p>Puis recommence en <b>aller-retour</b> : bas ↓, haut ↑, bas ↓, haut ↑. C'est le <b>jeu alterné</b>, la technique de base du médiator.</p>
<h3>Exercice 2 : le « 1-2-3-4 » chromatique</h3>
<p>Sur chaque corde, case 1 avec le doigt 1, case 2 avec le doigt 2, case 3 avec le doigt 3, case 4 avec le doigt 4. Garde les doigts <b>près des cordes</b>.</p>
${tab('6:1 6:2 6:3 6:4 | 5:1 5:2 5:3 5:4 | 4:1 4:2 4:3 4:4 | 3:1 3:2 3:3 3:4 | 2:1 2:2 2:3 2:4 | 1:1 1:2 1:3 1:4 |', '1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4', 'Exercice chromatique, montée')}
<p>Redescends ensuite de la corde 1 à la corde 6. Objectif du mois : <b>60 BPM, une note par clic, sans arrêt ni grésillement</b>.</p>
<div class="tip">Si une note grésille, rapproche ton doigt de la frette et appuie juste assez. Pas besoin d'écraser la corde.</div>
<h3>Ta première mélodie : « Au clair de la lune »</h3>
<p>Sur les cordes 2 et 1 seulement. Doigt 1 pour la case 1, doigt 3 pour la case 3.</p>
${tab('2:1 2:1 2:1 2:3 | 1:0 - 2:3 - | 2:1 1:0 2:3 2:3 | 2:1 - - - |', '1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4', 'Au clair de la lune (traditionnel)')}` },
    ],
    session: [
      { name: 'Accordage', min: 5, desc: 'Accorde les 6 cordes (chronomètre-toi).' },
      { name: 'Cordes à vide', min: 10, desc: 'Exercice 1 au métronome (60 BPM), coups bas puis jeu alterné.' },
      { name: 'Chromatique 1-2-3-4', min: 15, desc: 'Exercice 2, montée et descente. Monte de 5 BPM quand c\'est propre.' },
      { name: 'Mélodie', min: 10, desc: '« Au clair de la lune » : lentement, puis au métronome.' },
      { name: 'Théorie / écoute', min: 5, desc: 'Révise le nom des cordes et écoute le morceau du mois.' },
    ],
    eval: {
      tech: [
        { label: 'Accorder les 6 cordes en moins de 2 minutes', type: 'check', points: 8 },
        { label: 'Exercice chromatique 1-2-3-4 (aller-retour), tempo propre', type: 'bpm', target: 60, points: 12 },
        { label: 'Cordes à vide en jeu alterné (croches), tempo propre', type: 'bpm', target: 60, points: 10 },
      ],
      rep: [
        { label: '« Au clair de la lune » sur les cordes 1 et 2', points: 30 },
      ],
      theory: [
        { q: 'Quelle est la corde n°6 ?', o: ['Le mi aigu', 'Le Mi grave', 'Le Si', 'Le La'], a: 1 },
        { q: 'Dans une tablature, la ligne du haut représente…', o: ['La corde la plus grave', 'La corde la plus aiguë', 'Le manche', 'Le rythme'], a: 1 },
        { q: 'Que signifie le chiffre « 0 » dans une tablature ?', o: ['Ne pas jouer', 'Corde à vide', 'Case 10', 'Silence'], a: 1 },
        { q: 'Comment s\'écrit « Sol » en notation anglaise ?', o: ['S', 'D', 'G', 'B'], a: 2 },
        { q: 'Pour accorder la corde 2 (Si) à l\'oreille, on joue la corde 3 à la case…', o: ['5', '4', '3', '7'], a: 1 },
        { q: '60 BPM correspond à…', o: ['1 clic par seconde', '60 clics par heure', '2 clics par seconde', '6 clics par seconde'], a: 0 },
        { q: 'Les cordes de la plus grave à la plus aiguë sont…', o: ['E A D G B E', 'E B G D A E', 'A D G C E A', 'C D E F G A'], a: 0 },
      ],
      ear: { types: ['highlow', 'samediff'], n: 8 },
    },
  },

  // ===================================================== MOIS 2
  {
    id: 'n1-m02', month: 2,
    title: 'Premiers accords',
    subtitle: 'Em, Am, E, A, D et le grattage en noires',
    objectives: [
      'Lire un diagramme d\'accord',
      'Jouer proprement Em, Am, E, A et D (toutes les cordes sonnent)',
      'Gratter 4 coups réguliers par mesure au métronome',
      'Entendre la différence entre un accord majeur et un accord mineur',
    ],
    listening: {
      artist: 'Franco & le TPOK Jazz', track: 'Mario (1985)',
      focus: 'Repère le moment où le chant s\'arrête et où les guitares prennent le relais avec une partie répétitive et dansante : c\'est le sebene.',
    },
    lessons: [
      { id: 'n1-m02-l1', title: 'Lire un diagramme d\'accord', minutes: 10, body: `
<p>Un <b>accord</b> = plusieurs notes jouées ensemble. Le <b>diagramme</b> représente le manche vu de face, debout :</p>
<ul>
  <li>Les lignes verticales sont les cordes : <b>corde 6 (Mi grave) à gauche</b>, corde 1 à droite.</li>
  <li>Les lignes horizontales sont les frettes, le trait épais en haut est le sillet.</li>
  <li>Les ronds pleins indiquent où appuyer, et le chiffre dedans indique le doigt.</li>
  <li><b>○</b> au-dessus = corde à vide jouée. <b>×</b> = corde à ne pas jouer.</li>
</ul>
[[chords:Em]]
<p>Em (Mi mineur) : doigt 2 sur la corde 5 case 2, doigt 3 sur la corde 4 case 2. Gratte les 6 cordes. C'est l'accord le plus facile de la guitare !</p>
<h3>Vérifier un accord</h3>
<p>Pose l'accord, puis joue <b>chaque corde une par une</b>. Si l'une grésille ou est étouffée, ajuste : doigt plus courbé, plus près de la frette, poignet légèrement avancé.</p>` },
      { id: 'n1-m02-l2', title: 'Em et Am, E et A', minutes: 25, body: `
<h3>Mineur et majeur</h3>
<p>Un accord <b>majeur</b> sonne plutôt joyeux et lumineux, un accord <b>mineur</b> plutôt triste ou mystérieux. En notation : « E » = Mi majeur, « Em » = Mi mineur.</p>
[[chords:Em,E,Am,A]]
<ul>
  <li><b>Em → E</b> : ajoute simplement le doigt 1 sur la corde 3 case 1. Une seule note change tout le caractère !</li>
  <li><b>Am</b> : même forme que E, décalée d'une corde vers le bas. Ne joue pas la corde 6 (×).</li>
  <li><b>A</b> : trois doigts serrés sur la case 2 (cordes 4, 3, 2). Astuce : fais-les tenir en biais si tes doigts sont larges.</li>
</ul>
${ex('Exercice', '<p>Joue Em puis E, Am puis A, en écoutant bien la différence majeur/mineur. Fais-le aussi les yeux fermés : c\'est l\'entraînement d\'oreille de ce mois.</p>')}
[[yt:accords Em Am E A débutant guitare]]` },
      { id: 'n1-m02-l3', title: 'L\'accord de D et le grattage en noires', minutes: 20, body: `
[[chords:D]]
<p>D (Ré majeur) : joue seulement les 4 cordes aiguës (cordes 6 et 5 : ×). Forme de petit triangle.</p>
<h3>Gratter en noires</h3>
<p>Un coup vers le bas (↓) sur chaque temps. Le mouvement vient du <b>poignet</b>, pas du bras entier. Le médiator traverse les cordes souplement.</p>
${strum('↓ ↓ ↓ ↓ | ↓ ↓ ↓ ↓', '1 2 3 4 | 1 2 3 4', '4 coups par mesure')}
<h3>Progression 1 : « l'espagnole »</h3>
<p>2 mesures d'Am, 2 mesures d'E, en boucle. Ça sonne flamenco !</p>
<pre class="tab">| Am  | Am  | E   | E   |</pre>
<h3>Progression 2 : « rock & folk »</h3>
<pre class="tab">| A   | A   | D   | D   | E   | E   | A   | A   |</pre>
<div class="tip">Ne t'arrête pas pour changer d'accord ! Si tu n'as pas encore le temps, joue seulement le temps 1 de chaque mesure, et laisse sonner.</div>` },
      { id: 'n1-m02-l4', title: 'La méthode « une minute »', minutes: 15, body: `
<p>La technique la plus efficace pour accélérer tes changements d'accords :</p>
<ol>
  <li>Choisis 2 accords (ex. Em et Am).</li>
  <li>Lance un minuteur d'<b>1 minute</b>.</li>
  <li>Passe de l'un à l'autre autant de fois que possible, en grattant une fois à chaque accord.</li>
  <li>Compte le nombre de changements et <b>note-le</b> dans ton journal.</li>
</ol>
<p>Fais-le chaque jour avec 2 ou 3 paires. Paires du mois : <b>Em↔Am</b>, <b>A↔D</b>, <b>E↔A</b>, <b>Am↔E</b>.</p>
<p>Objectif à la fin du mois : <b>20 changements par minute</b> sur chaque paire. Les guitaristes confirmés en font 60 et plus.</p>
<div class="soukous">Dans la rumba congolaise, l'accompagnement enchaîne très souvent seulement 2 ou 3 accords en boucle. Maîtriser les changements rapides et propres est donc directement utile.</div>` },
    ],
    session: [
      { name: 'Accordage + échauffement', min: 5, desc: 'Accorder, puis exercice chromatique 1-2-3-4 une fois.' },
      { name: 'Accords un par un', min: 10, desc: 'Poser chaque accord, vérifier chaque corde.' },
      { name: 'Une minute', min: 10, desc: '2 ou 3 paires d\'accords, note tes scores.' },
      { name: 'Progressions', min: 15, desc: 'L\'espagnole puis le rock & folk, au métronome à 60 BPM.' },
      { name: 'Oreille', min: 5, desc: 'Majeur ou mineur ? Les yeux fermés, puis l\'écoute du mois.' },
    ],
    eval: {
      tech: [
        { label: 'Em, Am, E, A, D : toutes les cordes sonnent clairement', type: 'check', points: 10 },
        { label: 'Méthode une minute Em↔Am (changements/minute)', type: 'count', target: 20, points: 10 },
        { label: 'Méthode une minute A↔D (changements/minute)', type: 'count', target: 20, points: 10 },
      ],
      rep: [
        { label: 'Progression « espagnole » Am-E, 4 coups par mesure à 60 BPM, sans arrêt (1 minute)', points: 15 },
        { label: 'Progression A-D-E-A, 4 coups par mesure à 60 BPM, sans arrêt (1 minute)', points: 15 },
      ],
      theory: [
        { q: 'Sur un diagramme d\'accord, le « × » au-dessus d\'une corde signifie…', o: ['Corde à vide', 'Ne pas jouer cette corde', 'Doigt 1', 'Barré'], a: 1 },
        { q: 'Quelle est la différence entre E et Em ?', o: ['Aucune', 'Une seule note (la tierce)', 'Tout l\'accord change', 'Em est plus aigu'], a: 1 },
        { q: '« Am » signifie…', o: ['La majeur', 'La mineur', 'La 7', 'Mi mineur'], a: 1 },
        { q: 'Combien de cordes joue-t-on sur l\'accord de D ?', o: ['6', '5', '4', '3'], a: 2 },
        { q: 'Sur un diagramme, la corde de gauche est…', o: ['La corde 1 (mi aigu)', 'La corde 6 (Mi grave)', 'La corde 3', 'Ça dépend'], a: 1 },
        { q: 'Le mouvement du grattage vient surtout…', o: ['De l\'épaule', 'Du poignet', 'Des doigts', 'Du coude bloqué'], a: 1 },
      ],
      ear: { types: ['majmin', 'samediff'], n: 8 },
    },
  },

  // ===================================================== MOIS 3
  {
    id: 'n1-m03', month: 3,
    title: 'Changer d\'accord en rythme',
    subtitle: 'Doigts pivots, métronome, blues en La',
    objectives: [
      'Changer d\'accord sans casser le rythme',
      'Utiliser les doigts pivots et les doigts guides',
      'Jouer un blues en 12 mesures avec A, D, E',
      'Accentuer les temps 2 et 4',
    ],
    listening: {
      artist: 'Tabu Ley Rochereau', track: 'Muzina',
      focus: 'Tape du pied sur chaque temps pendant tout le morceau. Remarque que le tempo ne bouge jamais.',
    },
    lessons: [
      { id: 'n1-m03-l1', title: 'Doigts pivots et doigts guides', minutes: 15, body: `
<p>Pour changer vite, il faut <b>bouger le moins possible</b>.</p>
<ul>
  <li><b>Doigt pivot</b> : un doigt qui reste à la même place entre deux accords. Ex. entre Am et E : la forme est la même, tu déplaces juste le bloc d'une corde.</li>
  <li><b>Doigt guide</b> : un doigt qui glisse sur la même corde sans la quitter. Ex. Am → E : le doigt 3 et le doigt 2 se déplacent ensemble.</li>
  <li><b>Visualise</b> l'accord suivant <b>avant</b> de bouger, puis pose tous les doigts en même temps (en « bloc »), pas un par un.</li>
</ul>
[[chords:Am,E,Em,A,D]]
${ex('Exercice : le changement en l\'air', '<p>Pose Em, décolle les doigts de 1 cm en gardant la forme, repose. 10 fois. Puis fais pareil avec E → Am en déplaçant le bloc.</p>')}` },
      { id: 'n1-m03-l2', title: 'Le « dernier temps libre »', minutes: 15, body: `
<p>Astuce de pro : sur le <b>dernier temps</b> de la mesure, gratte les cordes à vide pendant que ta main gauche part déjà vers l'accord suivant. L'oreille ne le remarque presque pas, et le rythme ne s'arrête jamais.</p>
${strum('↓ ↓ ↓ (↓) | ↓ ↓ ↓ (↓)', '1 2 3 4 | 1 2 3 4', '(↓) = coup « de transition » à vide')}
<p>Ensuite, quand tes changements deviennent rapides, garde l'accord jusqu'au bout.</p>
<div class="tip">La règle d'or : <b>le rythme est plus important que la propreté de l'accord</b>. Un accord un peu sale au bon moment vaut mieux qu'un accord parfait en retard.</div>` },
      { id: 'n1-m03-l3', title: 'Accentuer les temps 2 et 4', minutes: 15, body: `
<p>En musique populaire, les temps <b>2 et 4</b> sont souvent accentués (c'est là que tombe la caisse claire de la batterie).</p>
${strum('↓ ↓ ↓ ↓', '1 2 3 4', 'Accent sur 2 et 4 : joue-les plus fort')}
<p>Joue 1 et 3 doucement, 2 et 4 plus fort. Puis essaie l'inverse. Le « groove » vient de ces différences de volume !</p>
<div class="soukous">Dans la rumba et le soukous, la sensation rythmique vient d'un jeu subtil entre les différentes guitares, la basse et les percussions. Apprendre à contrôler le volume de chaque coup prépare ton oreille à ça.</div>` },
      { id: 'n1-m03-l4', title: 'Le blues en 12 mesures (en La)', minutes: 25, body: `
<p>Le <b>blues en 12 mesures</b> est la grille la plus jouée de la musique moderne. Avec seulement 3 accords :</p>
<pre class="tab">| A   | A   | A   | A   |
| D   | D   | A   | A   |
| E   | D   | A   | E   |</pre>
<p>Joue 4 coups par mesure. La dernière mesure (E) « relance » vers le début. Compte les mesures à voix haute au début !</p>
[[chords:A,D,E]]
${ex('Objectif du mois', '<p>3 tours complets (36 mesures) à <b>70 BPM</b> sans t\'arrêter.</p>')}
[[yt:12 bar blues A guitar beginner strumming]]` },
    ],
    session: [
      { name: 'Accordage + chromatique', min: 5, desc: 'Exercice 1-2-3-4, essaie +5 BPM.' },
      { name: 'Changements en l\'air', min: 5, desc: 'Em, Am→E, A→D en bloc.' },
      { name: 'Une minute', min: 10, desc: 'Em↔Am, A↔D, D↔E. Note tes scores.' },
      { name: 'Blues en La', min: 20, desc: 'Au métronome, avec accents sur 2 et 4.' },
      { name: 'Écoute', min: 5, desc: 'Tape le tempo du morceau du mois.' },
    ],
    eval: {
      tech: [
        { label: 'Méthode une minute Em↔Am', type: 'count', target: 30, points: 10 },
        { label: 'Méthode une minute D↔E', type: 'count', target: 25, points: 10 },
        { label: 'Accents audibles sur les temps 2 et 4', type: 'check', points: 10 },
      ],
      rep: [
        { label: 'Blues en La : 3 tours complets sans arrêt', points: 20, target: '70 BPM' },
        { label: 'Progression Em-Am-D-A (2 mesures chacun), en boucle 1 minute', points: 10, target: '70 BPM' },
      ],
      theory: [
        { q: 'Combien de mesures dans un blues classique ?', o: ['8', '12', '16', '4'], a: 1 },
        { q: 'Dans un blues en La, quels sont les 3 accords ?', o: ['A, D, E', 'A, C, G', 'Am, Dm, E', 'A, B, C'], a: 0 },
        { q: 'Un « doigt pivot » est un doigt qui…', o: ['Ne joue jamais', 'Reste en place entre deux accords', 'Fait un barré', 'Gratte les cordes'], a: 1 },
        { q: 'Sur quels temps tombe souvent la caisse claire ?', o: ['1 et 3', '2 et 4', 'Seulement le 1', 'Tous'], a: 1 },
        { q: 'Qu\'est-ce qui est le plus important en accompagnement ?', o: ['La propreté absolue', 'Le rythme régulier', 'La vitesse', 'Jouer fort'], a: 1 },
      ],
      ear: { types: ['majmin', 'highlow'], n: 8 },
    },
  },

  // ===================================================== MOIS 4
  {
    id: 'n1-m04', month: 4,
    title: 'Nouveaux accords et croches',
    subtitle: 'C, G, Dm, le grattage bas-haut',
    objectives: [
      'Jouer C, G et Dm',
      'Gratter en croches (bas-haut) régulièrement',
      'Jouer « Amazing Grace » en 3 temps',
      'Progression G-C-D à 70 BPM en croches',
    ],
    listening: {
      artist: 'Orchestra Super Mazembe', track: 'Shauri Yako',
      focus: 'Écoute les guitares qui jouent ensemble : l\'une plutôt grave et régulière, l\'autre aiguë et mélodique. Essaie de suivre l\'une, puis l\'autre.',
    },
    lessons: [
      { id: 'n1-m04-l1', title: 'C, G et Dm', minutes: 25, body: `
[[chords:C,G,Dm]]
<ul>
  <li><b>C (Do)</b> : forme en « escalier ». Le doigt 3 sur la corde 5 doit être bien courbé pour ne pas étouffer la corde 4. Ne joue pas la corde 6.</li>
  <li><b>G (Sol)</b> : écarte bien la main. Variante plus facile au début : seulement le doigt 3 sur la corde 1 case 3 avec les cordes 1 à 4 (« petit G »).</li>
  <li><b>Dm (Ré mineur)</b> : comme D, mais la corde 1 descend à la case 1.</li>
</ul>
<div class="tip">C est l'accord le plus difficile des débutants. Courbe le poignet vers l'avant et garde le pouce bas derrière le manche.</div>
<p>Paires « une minute » du mois : <b>C↔G</b>, <b>G↔D</b>, <b>C↔Am</b> (facile : doigts 1 et 2 ne bougent pas !), <b>Dm↔Am</b>.</p>
[[yt:accord C G Dm guitare débutant]]` },
      { id: 'n1-m04-l2', title: 'Le grattage en croches', minutes: 20, body: `
<p>Une <b>croche</b> = un demi-temps. On compte « <b>1 et 2 et 3 et 4 et</b> » (écrit « 1 + 2 + 3 + 4 + »).</p>
${strum('↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑', '1 + 2 + 3 + 4 +', 'Croches : bas sur les temps, haut sur les « et »')}
<ul>
  <li>La main droite fait un <b>mouvement de pendule permanent</b> : bas sur les chiffres, haut sur les « et ».</li>
  <li>Le coup vers le haut touche surtout les 3-4 cordes aiguës : c'est normal.</li>
  <li>Le pendule <b>ne s'arrête jamais</b>, même quand tu changes d'accord.</li>
</ul>
<div class="soukous">Ce pendule régulier de la main droite est le moteur de toute la guitare rythmique congolaise. Plus tard, tu joueras le même mouvement à 150 BPM !</div>` },
      { id: 'n1-m04-l3', title: 'G - C - D et « When the Saints »', minutes: 20, body: `
<h3>La progression G - C - D</h3>
<p>La progression la plus jouée au monde (I - IV - V en Sol) :</p>
<pre class="tab">| G   | G   | C   | C   | D   | D   | G   | G   |</pre>
<h3>« When the Saints Go Marching In » (traditionnel)</h3>
<pre class="tab">| G   | G   | G   | G   |
| G   | G   | D   | D   |
| G   | G   | C   | C   |
| G   | D   | G   | G   |</pre>
<p>Chante la mélodie (même faux !) en jouant : ça entraîne ta coordination et ta mémoire.</p>` },
      { id: 'n1-m04-l4', title: 'Les 3 temps : « Amazing Grace »', minutes: 15, body: `
<p>Certains morceaux sont en <b>3 temps</b> (valse) : on compte <b>1 - 2 - 3</b>, avec l'accent sur le 1.</p>
${strum('↓ ↓ ↓', '1 2 3', 'Mesure à 3 temps')}
<p>« Amazing Grace » (traditionnel), une mesure par case :</p>
<pre class="tab">| G   | G   | C   | G   |
| G   | G   | D   | D   |
| G   | G   | C   | G   |
| G   | D   | G   | G   |</pre>
[[chords:G,C,D]]` },
    ],
    session: [
      { name: 'Accordage + chromatique', min: 5, desc: 'Exercice 1-2-3-4.' },
      { name: 'Nouveaux accords', min: 10, desc: 'C, G, Dm un par un, vérifie chaque corde.' },
      { name: 'Une minute', min: 10, desc: 'C↔G, G↔D, C↔Am.' },
      { name: 'Croches', min: 10, desc: 'Pendule bas-haut sur un seul accord, puis G-C-D.' },
      { name: 'Morceaux', min: 10, desc: '« When the Saints » ou « Amazing Grace ».' },
    ],
    eval: {
      tech: [
        { label: 'C, G, Dm : toutes les cordes sonnent', type: 'check', points: 8 },
        { label: 'Méthode une minute C↔G', type: 'count', target: 25, points: 10 },
        { label: 'G-C-D en croches régulières, tempo propre', type: 'bpm', target: 70, points: 12 },
      ],
      rep: [
        { label: '« When the Saints » complet, sans arrêt', points: 15, target: '80 BPM' },
        { label: '« Amazing Grace » en 3 temps, sans arrêt', points: 15, target: '80 BPM' },
      ],
      theory: [
        { q: 'Combien de croches dans un temps ?', o: ['1', '2', '3', '4'], a: 1 },
        { q: 'En croches, le coup vers le haut tombe…', o: ['Sur les chiffres', 'Sur les « et »', 'Seulement au temps 4', 'Jamais'], a: 1 },
        { q: 'Une valse se compte…', o: ['En 4 temps', 'En 3 temps', 'En 2 temps', 'En 6 temps'], a: 1 },
        { q: 'Quels doigts restent en place entre C et Am ?', o: ['Aucun', 'Doigts 1 et 2', 'Doigt 3 seul', 'Doigts 3 et 4'], a: 1 },
        { q: 'Que fait la main droite pendant un changement d\'accord ?', o: ['Elle s\'arrête', 'Elle continue le pendule', 'Elle tape la caisse', 'Elle accorde'], a: 1 },
        { q: '« Dm » est…', o: ['Ré majeur', 'Ré mineur', 'Do mineur', 'Ré 7'], a: 1 },
      ],
      ear: { types: ['majmin', 'updown'], n: 8 },
    },
  },

  // ===================================================== MOIS 5
  {
    id: 'n1-m05', month: 5,
    title: 'Les notes sur le manche',
    subtitle: 'Notes naturelles, tons et demi-tons, cordes 6 et 5',
    objectives: [
      'Connaître les 7 notes et les altérations (♯, ♭)',
      'Comprendre ton et demi-ton',
      'Trouver n\'importe quelle note sur les cordes 6 et 5 (cases 0 à 12)',
      'Jouer « L\'Hymne à la joie » sur les cordes graves',
    ],
    listening: {
      artist: 'Franco & le TPOK Jazz', track: 'n\'importe quel morceau des années 70-80',
      focus: 'Concentre-toi sur la basse : elle joue des notes graves qui se répètent. Essaie de chanter (fredonner) la ligne de basse.',
    },
    lessons: [
      { id: 'n1-m05-l1', title: 'Les 12 notes de la musique', minutes: 20, body: `
<p>Il y a 7 notes naturelles : <b>Do Ré Mi Fa Sol La Si</b> (C D E F G A B). Entre elles, il y a des notes intermédiaires : les <b>dièses ♯</b> (plus haut) et les <b>bémols ♭</b> (plus bas). Au total : <b>12 notes</b>, puis ça recommence (une <b>octave</b> plus haut).</p>
<pre class="tab">C  C♯  D  D♯  E  F  F♯  G  G♯  A  A♯  B  | C
   D♭     E♭        G♭     A♭     B♭</pre>
<ul>
  <li>Sur la guitare, <b>1 case = 1 demi-ton</b>.</li>
  <li>2 cases = <b>1 ton</b>.</li>
  <li>⚠️ Il n'y a <b>pas de note</b> entre <b>Mi et Fa</b>, ni entre <b>Si et Do</b> (E-F et B-C : un demi-ton seulement).</li>
  <li>La case <b>12</b> = la même note qu'à vide, une octave plus haut (souvent marquée par deux points).</li>
</ul>
<div class="tip">C♯ et D♭ sont la même note sur la guitare, avec deux noms différents.</div>` },
      { id: 'n1-m05-l2', title: 'Les notes des cordes 6 et 5', minutes: 25, body: `
<pre class="tab">Case :    0   1   2   3   4   5   6   7   8   9   10  11  12
Corde 6:  E   F   F♯  G   G♯  A   A♯  B   C   C♯  D   D♯  E
Corde 5:  A   A♯  B   C   C♯  D   D♯  E   F   F♯  G   G♯  A</pre>
<p>Apprends d'abord les <b>notes naturelles</b> uniquement :</p>
<ul>
  <li>Corde 6 : E(0) F(1) G(3) A(5) B(7) C(8) D(10) E(12)</li>
  <li>Corde 5 : A(0) B(2) C(3) D(5) E(7) F(8) G(10) A(12)</li>
</ul>
<p>Repères visuels : les cases avec des points (3, 5, 7, 9, 12) aident beaucoup.</p>
${ex('Exercice quotidien (5 min)', '<p>Choisis une note (ex. C). Trouve-la sur la corde 6, puis sur la corde 5, en la disant à voix haute. Change de note. Utilise aussi le quiz d\'entraînement de ta séance.</p>')}
<div class="soukous">Connaître les notes des cordes 6 et 5 te permettra au niveau 2 de jouer les accords barrés n\'importe où, et plus tard de situer les lignes de basse et les phrases de sebene.</div>` },
      { id: 'n1-m05-l3', title: '« L\'Hymne à la joie » (Beethoven)', minutes: 25, body: `
<p>Mélodie en Sol, entièrement sur les cordes 5 et 6. Rythme légèrement simplifié.</p>
${tab('5:2 5:2 5:3 5:5 | 5:5 5:3 5:2 5:0 | 6:3 6:3 5:0 5:2 | 5:2 - 5:0 5:0 |', '1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4', 'Phrase 1')}
${tab('5:2 5:2 5:3 5:5 | 5:5 5:3 5:2 5:0 | 6:3 6:3 5:0 5:2 | 5:0 - 6:3 6:3 |', '1 2 3 4 1 2 3 4 1 2 3 4 1 2 3 4', 'Phrase 2')}
<p>Nomme les notes en jouant : B B C D | D C B A | G G A B | B A A…</p>
<p>Doigtés : case 2 = doigt 2, case 3 = doigt 3, case 5 = doigt 4 (ou glisse la main).</p>` },
    ],
    session: [
      { name: 'Accordage + chromatique', min: 5, desc: 'Vise 80 BPM.' },
      { name: 'Notes sur le manche', min: 10, desc: 'Trouve chaque note naturelle sur les cordes 6 et 5.' },
      { name: 'Mélodie', min: 10, desc: '« Hymne à la joie » en nommant les notes.' },
      { name: 'Accords + croches', min: 15, desc: 'Révision : blues en La, G-C-D, « When the Saints ».' },
      { name: 'Oreille', min: 5, desc: 'Chante la ligne de basse du morceau du mois.' },
    ],
    eval: {
      tech: [
        { label: 'Nommer 10 notes au hasard sur les cordes 6 et 5 (moins de 3 s chacune)', type: 'check', points: 10 },
        { label: 'Exercice chromatique, tempo propre', type: 'bpm', target: 80, points: 10 },
        { label: 'G-C-D en croches, tempo propre', type: 'bpm', target: 80, points: 10 },
      ],
      rep: [
        { label: '« L\'Hymne à la joie » (2 phrases) sans erreur', points: 20, target: '80 BPM' },
        { label: 'Révision : blues en La, 2 tours', points: 10, target: '80 BPM' },
      ],
      theory: [
        { q: 'Combien de notes différentes dans une octave ?', o: ['7', '8', '12', '10'], a: 2 },
        { q: 'Sur la guitare, 1 case représente…', o: ['Un ton', 'Un demi-ton', 'Une octave', 'Un temps'], a: 1 },
        { q: 'Entre quelles notes n\'y a-t-il qu\'un demi-ton ?', o: ['C-D et F-G', 'E-F et B-C', 'A-B et D-E', 'G-A et C-D'], a: 1 },
        { q: 'Quelle note à la case 3 de la corde 6 ?', o: ['F', 'G', 'A', 'F♯'], a: 1 },
        { q: 'Quelle note à la case 3 de la corde 5 ?', o: ['B', 'C', 'D', 'C♯'], a: 1 },
        { q: 'Quelle note à la case 5 de la corde 6 ?', o: ['A', 'G', 'B', 'D'], a: 0 },
        { q: 'C♯ et D♭ sont…', o: ['Deux notes différentes', 'La même note', 'Un accord', 'Séparées d\'un ton'], a: 1 },
        { q: 'La case 12 donne…', o: ['La même note qu\'à vide, une octave plus haut', 'Une quinte', 'Rien de spécial', 'Un demi-ton plus haut'], a: 0 },
      ],
      ear: { types: ['highlow', 'updown'], n: 8 },
    },
  },

  // ===================================================== MOIS 6
  {
    id: 'n1-m06', month: 6,
    title: 'Les rythmes de grattage',
    subtitle: 'Motifs, coups fantômes, étouffés, première syncope',
    objectives: [
      'Jouer 3 motifs de grattage différents',
      'Comprendre les « coups fantômes » (la main bouge sans toucher)',
      'Jouer un étouffé (« chuck ») pour faire percussion',
      'Ressentir une première syncope',
    ],
    listening: {
      artist: 'Tabu Ley Rochereau ou Franco', track: 'au choix',
      focus: 'Écoute la guitare d\'accompagnement : elle ne joue pas des accords « grattés » comme en folk, mais des petites notes répétées et rebondissantes. Ce sera ton travail des prochaines années !',
    },
    lessons: [
      { id: 'n1-m06-l1', title: 'Le motif universel', minutes: 20, body: `
<p>Le motif de grattage le plus utilisé en pop/folk. Le pendule continue en croches, mais certains coups <b>ne touchent pas</b> les cordes (coups fantômes).</p>
${strum('↓ · ↓ ↑ · ↑ ↓ ↑', '1 + 2 + 3 + 4 +', '· = la main passe sans toucher')}
<p>Dis à voix haute : « <b>Bas, bas-haut, haut-bas-haut</b> ».</p>
<ol>
  <li>Sur un seul accord (G) à 60 BPM pendant 2 minutes.</li>
  <li>Puis avec G - C - D - G.</li>
  <li>Puis Em - C - G - D (très utilisée).</li>
</ol>
[[yt:pattern grattage universel guitare D DU UDU]]` },
      { id: 'n1-m06-l2', title: 'L\'étouffé (chuck)', minutes: 20, body: `
<p>L'<b>étouffé</b> = frapper les cordes en posant le tranchant de la main droite dessus en même temps. Ça donne un son percussif « tchak », comme une caisse claire.</p>
${strum('↓ ↑ X ↑ ↓ ↑ X ↑', '1 + 2 + 3 + 4 +', 'X = étouffé sur 2 et 4')}
<p>Autre méthode : relâche légèrement la pression de la main gauche (sans quitter les cordes) au moment du coup.</p>
<div class="tip">Commence très lentement (50 BPM). L'étouffé doit tomber pile sur le clic.</div>` },
      { id: 'n1-m06-l3', title: 'Première syncope', minutes: 20, body: `
<p>Une <b>syncope</b>, c'est un accent sur un temps « faible » (un « et ») qui se prolonge sur le temps suivant. C'est ce qui donne envie de danser !</p>
${strum('↓ · ↓ ↑ · ↑ ↓ ·', '1 + 2 + 3 + 4 +', 'Le coup ↑ sur « 2+ » se prolonge sur le 3')}
<p>Le secret : ne pas jouer le temps 3. Le « et » d'avant semble « en avance ».</p>
<div class="soukous">Le rythme de la rumba congolaise est très syncopé. Il dérive en partie de la <b>clave</b> cubaine (la rumba congolaise est née de l\'influence des disques cubains dans les années 40-50). Tu peux déjà essayer de taper dans tes mains ce motif sur 2 mesures : la clave « son » 3-2 (3 coups dans la première mesure, 2 dans la seconde).</div>
${strum('X · · X · · X · | · · X · X · · ·', '1 + 2 + 3 + 4 + | 1 + 2 + 3 + 4 +', 'La clave son 3-2 (tape dans tes mains)')}` },
      { id: 'n1-m06-l4', title: '« Kumbaya » en Ré', minutes: 15, body: `
<p>Chanson traditionnelle, avec le motif universel.</p>
<pre class="tab">| D   | G   | D   | D   |
| D   | G   | A   | A   |
| D   | G   | D   | G   |
| D   | A   | D   | D   |</pre>
[[chords:D,G,A]]` },
    ],
    session: [
      { name: 'Échauffement', min: 5, desc: 'Chromatique + notes sur le manche.' },
      { name: 'Motif universel', min: 15, desc: 'Sur 1 accord, puis sur des progressions.' },
      { name: 'Étouffé + syncope', min: 10, desc: 'Très lentement, au métronome.' },
      { name: 'Morceau', min: 10, desc: '« Kumbaya » avec le motif universel.' },
      { name: 'Clave', min: 5, desc: 'Tape la clave dans tes mains sur la musique du mois.' },
    ],
    eval: {
      tech: [
        { label: 'Motif universel sur Em-C-G-D, tempo propre', type: 'bpm', target: 75, points: 12 },
        { label: 'Étouffés sur 2 et 4, réguliers, tempo propre', type: 'bpm', target: 70, points: 10 },
        { label: 'Taper la clave 3-2 en boucle pendant 1 minute', type: 'check', points: 8 },
      ],
      rep: [
        { label: '« Kumbaya » avec le motif universel, sans arrêt', points: 15, target: '75 BPM' },
        { label: 'Une progression au choix avec étouffés + syncope (1 minute)', points: 15 },
      ],
      theory: [
        { q: 'Un « coup fantôme » c\'est…', o: ['Un coup très fort', 'La main bouge sans toucher les cordes', 'Un accord muet', 'Un coup avec le pouce'], a: 1 },
        { q: 'Une syncope, c\'est…', o: ['Un accent sur un temps faible prolongé', 'Un silence de 4 temps', 'Un accord mineur', 'Jouer plus vite'], a: 0 },
        { q: 'L\'étouffé imite surtout…', o: ['La basse', 'Une caisse claire / percussion', 'Le chant', 'Le piano'], a: 1 },
        { q: 'La rumba congolaise est née notamment sous l\'influence de…', o: ['La musique cubaine', 'Le rock anglais', 'Le jazz manouche', 'La musique classique'], a: 0 },
        { q: 'Dans le motif universel ↓ · ↓ ↑ · ↑ ↓ ↑, sur quel compte la main ne touche-t-elle pas les cordes ?', o: ['1 et 2', '1+ et 3', '4 et 4+', '2+ et 4'], a: 1 },
      ],
      ear: { types: ['majmin', 'samediff', 'updown'], n: 9 },
    },
  },

  // ===================================================== MOIS 7
  {
    id: 'n1-m07', month: 7,
    title: 'Première gamme : la pentatonique',
    subtitle: 'Pentatonique de La mineur, jeu alterné, improvisation',
    objectives: [
      'Jouer la pentatonique de La mineur (position 1, case 5)',
      'Jeu alterné au médiator en croches',
      'Improviser 4 mesures sur une rythmique',
    ],
    listening: {
      artist: 'Docteur Nico & l\'African Fiesta', track: 'compilation au choix',
      focus: 'Docteur Nico est considéré comme le père de la guitare solo congolaise. Écoute ses phrases : courtes, chantantes, répétées avec de petites variations.',
    },
    lessons: [
      { id: 'n1-m07-l1', title: 'La gamme pentatonique mineure', minutes: 25, body: `
<p>Une <b>gamme</b> est une suite de notes qui « vont bien ensemble ». La <b>pentatonique</b> n'en a que 5 (« penta ») : c'est la plus facile et la plus utilisée pour improviser.</p>
<p>La mineur pentatonique : <b>A - C - D - E - G</b>.</p>
${tab('6:5 6:8 | 5:5 5:7 | 4:5 4:7 | 3:5 3:7 | 2:5 2:8 | 1:5 1:8 |', '1 2 3 4 1 2 3 4 1 2 3 4', 'Pentatonique de La mineur, montée (position 1, case 5)')}
${tab('1:8 1:5 | 2:8 2:5 | 3:7 3:5 | 4:7 4:5 | 5:7 5:5 | 6:8 6:5 |', '1 2 3 4 1 2 3 4 1 2 3 4', 'Descente')}
<ul>
  <li>Doigt 1 sur toutes les cases 5. Doigt 3 sur les cases 7, doigt 4 sur les cases 8.</li>
  <li>Les notes <b>La (A)</b> (6:5, 4:7, 1:5) sont les notes « maison » : c'est là que tes phrases se reposent.</li>
</ul>
[[yt:pentatonique la mineur position 1 guitare]]` },
      { id: 'n1-m07-l2', title: 'Le jeu alterné en croches', minutes: 15, body: `
<p>Joue la gamme en <b>2 notes par temps</b> (croches) avec <b>bas-haut</b> au médiator strictement alterné.</p>
${tab('6:5 6:8 5:5 5:7 | 4:5 4:7 3:5 3:7 | 2:5 2:8 1:5 1:8 |', '1 + 2 + 1 + 2 + 1 + 2 +')}
<p>Médiator : ↓ ↑ ↓ ↑… même quand tu changes de corde. Petits mouvements !</p>
${ex('Objectif', '<p>Croches propres à <b>80 BPM</b> en montée et descente.</p>')}` },
      { id: 'n1-m07-l3', title: 'Improviser : tes premières phrases', minutes: 25, body: `
<p>Improviser, c'est <b>parler</b> avec la guitare. On commence avec très peu de notes :</p>
<ol>
  <li>Utilise seulement les cordes 1, 2 et 3 de la gamme (6 notes).</li>
  <li>Joue une phrase courte (3-4 notes), puis <b>un silence</b>. Comme une question.</li>
  <li>Répète la même phrase en changeant la dernière note. Comme une réponse.</li>
  <li>Termine sur un La (corde 1 case 5, ou corde 4 case 7).</li>
</ol>
<p>Rythmique : enregistre-toi (outil <a href="#/outils">Enregistreur</a>) en jouant <b>Am - Dm - Am - E</b> en boucle, puis improvise par-dessus. Ou cherche un « backing track » :</p>
[[yt:backing track A minor slow 70 bpm]]
<div class="soukous">C'est exactement la logique des guitaristes de sebene : des phrases courtes, <b>répétées</b> et variées petit à petit, plutôt qu'un flot de notes. Ton oreille commence ici.</div>` },
    ],
    session: [
      { name: 'Échauffement', min: 5, desc: 'Chromatique à 80-90 BPM.' },
      { name: 'Gamme', min: 10, desc: 'Pentatonique en noires puis en croches.' },
      { name: 'Jeu alterné', min: 10, desc: 'Croches au métronome, monte de 5 BPM quand c\'est propre.' },
      { name: 'Improvisation', min: 15, desc: 'Sur backing track ou ton enregistrement.' },
      { name: 'Révision accords', min: 5, desc: 'Motif universel sur une progression.' },
    ],
    eval: {
      tech: [
        { label: 'Pentatonique de La mineur de mémoire, montée + descente', type: 'check', points: 8 },
        { label: 'Pentatonique en croches (jeu alterné), tempo propre', type: 'bpm', target: 80, points: 12 },
        { label: 'Chromatique 1-2-3-4 en croches, tempo propre', type: 'bpm', target: 70, points: 10 },
      ],
      rep: [
        { label: 'Improvisation de 8 mesures sur Am-Dm-Am-E (enregistrée)', points: 20 },
        { label: 'Révision « Kumbaya » ou « When the Saints »', points: 10 },
      ],
      theory: [
        { q: 'Combien de notes dans une gamme pentatonique ?', o: ['5', '7', '12', '6'], a: 0 },
        { q: 'Quelles sont les notes de La mineur pentatonique ?', o: ['A C D E G', 'A B C D E', 'A C E G B', 'A D E F G'], a: 0 },
        { q: 'La « note maison » (tonique) de cette gamme est…', o: ['C', 'E', 'A', 'G'], a: 2 },
        { q: 'Dans le jeu alterné, les coups de médiator sont…', o: ['Toujours vers le bas', 'Bas-haut alternés', 'Toujours vers le haut', 'Au hasard'], a: 1 },
        { q: 'Une bonne improvisation de débutant utilise…', o: ['Le plus de notes possible', 'Des phrases courtes avec des silences', 'Toujours la même note', 'Uniquement des accords'], a: 1 },
      ],
      ear: { types: ['updown', 'samediff', 'highlow'], n: 9 },
    },
  },

  // ===================================================== MOIS 8
  {
    id: 'n1-m08', month: 8,
    title: 'Power chords et palm mute',
    subtitle: 'Accords de quinte mobiles, étouffement de la paume',
    objectives: [
      'Jouer des power chords sur les cordes 6 et 5 n\'importe où',
      'Maîtriser le palm mute',
      'Jouer un riff en croches régulières',
    ],
    listening: {
      artist: 'Kanda Bongo Man', track: 'au choix (période 1980-90)',
      focus: 'Le soukous des années 80 à Paris : tempo plus rapide, guitares très claires. Compare avec la rumba de Franco : qu\'est-ce qui a changé ?',
    },
    lessons: [
      { id: 'n1-m08-l1', title: 'Le power chord', minutes: 20, body: `
<p>Le <b>power chord</b> (accord de quinte, noté « 5 ») n'a que 2 notes : la fondamentale et la quinte. Il n'est ni majeur ni mineur. C'est une <b>forme mobile</b> : tu la déplaces n'importe où sur le manche.</p>
[[chords:E5,A5,G5]]
<ul>
  <li><b>Sur la corde 6</b> : doigt 1 sur la corde 6, doigt 3 (ou 4) deux cases plus loin sur la corde 5. Le nom = la note de la corde 6 (merci le mois 5 !).</li>
  <li><b>Sur la corde 5</b> : même forme, une corde plus bas.</li>
  <li>Étouffe les autres cordes avec la paume droite et la chair des doigts gauches.</li>
</ul>
${tab('6:3+5:5 - 6:5+5:7 - | 5:3+4:5 - 5:5+4:7 - |', '1 2 3 4 1 2 3 4', 'G5, A5, C5, D5')}` },
      { id: 'n1-m08-l2', title: 'Le palm mute', minutes: 15, body: `
<p>Pose légèrement le <b>tranchant de la paume droite</b> sur les cordes, juste devant le chevalet. Le son devient court et sourd (« tchug »).</p>
<ul>
  <li>Trop en avant : le son est complètement étouffé.</li>
  <li>Trop en arrière (sur le chevalet) : pas d'effet.</li>
  <li>Cherche le point où on entend encore la note, mais courte.</li>
</ul>
<div class="soukous">Le palm mute léger est très utilisé par les guitaristes rythmiques congolais (le « mi-solo » et l\'accompagnement) pour obtenir des notes courtes et percussives qui laissent de la place aux autres guitares.</div>` },
      { id: 'n1-m08-l3', title: 'Un riff complet', minutes: 25, body: `
<p>Riff en croches, palm mute sur les notes de la corde 6 à vide (PM), power chords ouverts.</p>
${tab('6:0 6:0 6:3+5:5 - 6:0 6:0 6:5+5:7 - | 6:0 6:0 6:3+5:5 - 6:0 6:0 5:3+4:5 5:2+4:4 |', '1 + 2 + 3 + 4 + 1 + 2 + 3 + 4 +', 'Riff « Galop » (PM sur les 6:0)')}
<p>Commence à 60 BPM. Le médiator : uniquement vers le bas (↓) pour un son plus puissant.</p>
<p>Ensuite, invente ton propre riff de 2 mesures avec E5, G5, A5, C5, D5 et enregistre-le !</p>` },
    ],
    session: [
      { name: 'Échauffement', min: 5, desc: 'Pentatonique en croches.' },
      { name: 'Power chords', min: 10, desc: 'Déplace la forme : nomme chaque power chord.' },
      { name: 'Palm mute', min: 10, desc: 'Cordes à vide en croches, PM régulier.' },
      { name: 'Riff', min: 15, desc: 'Riff « Galop » puis ton propre riff.' },
      { name: 'Improvisation', min: 5, desc: 'Pentatonique sur un backing track.' },
    ],
    eval: {
      tech: [
        { label: 'Trouver et jouer 6 power chords demandés (ex. C5, F5, B♭5…) sur cordes 6 ou 5', type: 'check', points: 10 },
        { label: 'Palm mute régulier en croches, tempo propre', type: 'bpm', target: 90, points: 10 },
        { label: 'Pentatonique en croches, tempo propre', type: 'bpm', target: 90, points: 10 },
      ],
      rep: [
        { label: 'Riff « Galop » 8 fois de suite', points: 15, target: '80 BPM' },
        { label: 'Ton riff personnel (enregistré)', points: 15 },
      ],
      theory: [
        { q: 'Combien de notes différentes dans un power chord ?', o: ['1', '2', '3', '4'], a: 1 },
        { q: 'Un power chord est…', o: ['Majeur', 'Mineur', 'Ni majeur ni mineur', 'Toujours en Mi'], a: 2 },
        { q: 'Power chord avec le doigt 1 sur la corde 6 case 3 : son nom ?', o: ['A5', 'G5', 'F5', 'C5'], a: 1 },
        { q: 'Power chord avec le doigt 1 sur la corde 5 case 5 : son nom ?', o: ['D5', 'E5', 'C5', 'A5'], a: 0 },
        { q: 'Le palm mute se fait avec…', o: ['La main gauche', 'Le tranchant de la paume droite près du chevalet', 'Le pouce gauche', 'Le médiator'], a: 1 },
      ],
      ear: { types: ['majmin', 'updown', 'highlow'], n: 9 },
    },
  },

  // ===================================================== MOIS 9
  {
    id: 'n1-m09', month: 9,
    title: 'Accords de 7ᵉ, Fa et le blues shuffle',
    subtitle: 'A7, D7, E7, B7, Fmaj7, F, shuffle en Mi',
    objectives: [
      'Jouer A7, D7, E7, B7',
      'Jouer F (petit barré) et Fmaj7',
      'Jouer un blues shuffle en Mi',
      'Comprendre le rythme « ternaire » (swing)',
    ],
    listening: {
      artist: 'Pépé Kallé ou l\'Empire Bakuba', track: 'au choix',
      focus: 'Compte le tempo en BPM avec le métronome (cherche le tempo qui colle). Note-le dans ton journal : tu vois l\'écart avec tes exercices !',
    },
    lessons: [
      { id: 'n1-m09-l1', title: 'Les accords de 7ᵉ (dominante)', minutes: 20, body: `
<p>Un accord de <b>7</b> (septième de dominante) ajoute une note qui crée une tension et donne envie de « résoudre » vers un autre accord. Son typique du blues.</p>
[[chords:A7,D7,E7,B7]]
<p>Progressions à travailler :</p>
<pre class="tab">| E7  | A7  | E7  | B7  |   (blues en Mi)
| D7  | G   | A7  | D   |</pre>
<div class="soukous">L\'accord de 7 qui résout (ex. B7 → E, A7 → D) est partout dans la rumba congolaise classique, héritée de la musique cubaine et des orchestres des années 50.</div>` },
      { id: 'n1-m09-l2', title: 'L\'accord de Fa (F)', minutes: 20, body: `
<p>F est le premier accord avec un <b>barré</b> : le doigt 1 couche deux cordes en même temps (cordes 1 et 2, case 1).</p>
[[chords:Fmaj7,F]]
<ol>
  <li>Commence par <b>Fmaj7</b> (sans barré) : très joli son, et prépare les doigts.</li>
  <li>Puis F : le doigt 1 est à plat, légèrement sur le côté (côté pouce), près de la frette.</li>
</ol>
<p>Paires une minute : <b>C↔F</b>, <b>Am↔F</b>, <b>F↔G</b>.</p>
<div class="warn">Le barré demande de la force et du temps. Ne force pas jusqu\'à la douleur : courtes séries, repos, et ça viendra en quelques semaines.</div>
[[yt:accord fa F facile débutant guitare]]` },
      { id: 'n1-m09-l3', title: 'Le shuffle en Mi', minutes: 25, body: `
<p>Le <b>shuffle</b> est un rythme <b>ternaire</b> : chaque temps est divisé en 3, et on joue la 1ʳᵉ et la 3ᵉ partie (« <b>long</b>-court, <b>long</b>-court » : « tou-dou tou-dou »).</p>
${tab('6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4 6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4 |', '1 + 2 + 3 + 4 +', 'Shuffle en E (joue en swing : long-court)')}
${tab('5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 |', '1 + 2 + 3 + 4 +', 'Shuffle en A')}
${tab('5:2+4:4 5:2+4:4 5:2+4:6 5:2+4:6 5:2+4:4 5:2+4:4 5:2+4:6 5:2+4:6 |', '1 + 2 + 3 + 4 +', 'Shuffle en B')}
<p>Grille du blues en Mi (12 mesures) :</p>
<pre class="tab">| E | E | E | E |
| A | A | E | E |
| B | A | E | B |</pre>` },
    ],
    session: [
      { name: 'Échauffement', min: 5, desc: 'Chromatique ou pentatonique.' },
      { name: 'Accords de 7', min: 10, desc: 'Un par un, puis progressions.' },
      { name: 'F et Fmaj7', min: 10, desc: 'Courtes séries + une minute C↔F.' },
      { name: 'Shuffle', min: 15, desc: 'Blues shuffle en Mi complet au métronome.' },
      { name: 'Impro', min: 5, desc: 'Pentatonique de Mi mineur (même forme à la case 0/12) sur le shuffle.' },
    ],
    eval: {
      tech: [
        { label: 'F (petit barré) : les 4 cordes sonnent', type: 'check', points: 8 },
        { label: 'Méthode une minute C↔F', type: 'count', target: 20, points: 10 },
        { label: 'A7, D7, E7, B7 propres', type: 'check', points: 12 },
      ],
      rep: [
        { label: 'Blues shuffle en Mi : 2 tours complets', points: 20, target: '80 BPM' },
        { label: 'Progression C - Am - F - G en motif universel (1 minute)', points: 10, target: '80 BPM' },
      ],
      theory: [
        { q: 'Un accord de 7 (dominante) donne une sensation de…', o: ['Repos', 'Tension qui veut résoudre', 'Tristesse', 'Rien'], a: 1 },
        { q: 'B7 résout naturellement vers…', o: ['E', 'C', 'F', 'D'], a: 0 },
        { q: 'Un rythme ternaire divise chaque temps en…', o: ['2', '3', '4', '6'], a: 1 },
        { q: 'Un barré c\'est…', o: ['Un doigt qui appuie plusieurs cordes à la fois', 'Une corde cassée', 'Un accord de 7', 'Un étouffé'], a: 0 },
        { q: 'Dans le blues en Mi, les 3 accords sont…', o: ['E, A, B', 'E, G, D', 'E, F, G', 'Em, Am, B'], a: 0 },
      ],
      ear: { types: ['majmin', 'samediff', 'updown'], n: 9 },
    },
  },

  // ===================================================== MOIS 10
  {
    id: 'n1-m10', month: 10,
    title: 'Jouer aux doigts',
    subtitle: 'Arpèges, indépendance du pouce, technique pouce-index',
    objectives: [
      'Jouer des arpèges P-I-M-A',
      'Rendre le pouce indépendant (basse régulière)',
      'Technique pouce-index (base du jeu congolais)',
      '« House of the Rising Sun » arpégé',
    ],
    listening: {
      artist: 'Franco & le TPOK Jazz', track: 'rumbas lentes des années 70',
      focus: 'Franco jouait beaucoup avec le pouce et l\'index. Écoute comment les notes graves et aiguës s\'entrecroisent dans sa guitare.',
    },
    lessons: [
      { id: 'n1-m10-l1', title: 'Les doigts de la main droite', minutes: 15, body: `
<p>On note les doigts de la main droite : <b>P</b> pouce, <b>I</b> index, <b>M</b> majeur, <b>A</b> annulaire.</p>
<ul>
  <li><b>P</b> joue les cordes graves (6, 5, 4).</li>
  <li><b>I</b> la corde 3, <b>M</b> la corde 2, <b>A</b> la corde 1.</li>
  <li>Le poignet est légèrement arrondi, la main « flotte » au-dessus de la rosace.</li>
  <li>Le pouce joue vers le bas, les doigts tirent vers le haut (vers la paume).</li>
</ul>
${tab('5:0 3:2 2:1 1:0 2:1 3:2 5:0 3:2 |', '1 + 2 + 3 + 4 +', 'Arpège P-I-M-A-M-I sur Am (pose l\'accord Am)')}` },
      { id: 'n1-m10-l2', title: 'La technique pouce-index', minutes: 25, body: `
<p>La guitare congolaise se joue très souvent avec <b>seulement deux doigts : le pouce et l\'index</b>. Le pouce joue les notes graves (souvent sur les temps), l\'index les notes aiguës (souvent entre les temps). C\'est un dialogue.</p>
${tab('4:2 2:1 4:2 2:1 4:2 2:1 4:2 2:1 |', '1 + 2 + 3 + 4 +', 'Pouce (corde 4) - Index (corde 2) sur C')}
${tab('5:3 3:0 4:2 2:1 5:3 3:0 4:2 2:1 |', '1 + 2 + 3 + 4 +', 'Pouce alterne cordes 5 et 4, index cordes 3 et 2 (sur C)')}
<ol>
  <li>Commence à 60 BPM, puis monte doucement.</li>
  <li>Fais-le sur C, puis G (pouce cordes 6/4), puis Am, puis F.</li>
  <li>Puis change d\'accord toutes les 2 mesures sans arrêter le motif.</li>
</ol>
<div class="soukous">Cette technique sera la base de tout ce que tu joueras en rumba et soukous : l\'accompagnement, le mi-solo et une grande partie des solos de sebene. Ce mois est <b>fondamental</b>. Garde ce motif dans ton échauffement quotidien pour le reste de l\'année.</div>
[[yt:congolese guitar thumb and index finger technique lesson]]` },
      { id: 'n1-m10-l3', title: '« House of the Rising Sun » (traditionnel)', minutes: 25, body: `
<p>Mesure à <b>6 croches</b> (compte 1-2-3-4-5-6). Chaque accord est arpégé : pouce sur la basse, puis I-M-A-M-I.</p>
<pre class="tab">| Am  | C   | D   | F   |
| Am  | C   | E   | E   |
| Am  | C   | D   | F   |
| Am  | E   | Am  | Am  |</pre>
${tab('5:0 4:2 3:2 2:1 1:0 2:1 | 5:3 4:2 3:0 2:1 1:0 2:1 |', '1 2 3 4 5 6 1 2 3 4 5 6', 'Arpège sur Am puis C')}
${tab('4:0 3:2 2:3 1:2 2:3 3:2 | 4:3 3:2 2:1 1:1 2:1 3:2 |', '1 2 3 4 5 6 1 2 3 4 5 6', 'Arpège sur D puis F')}
${tab('6:0 4:2 3:1 2:0 1:0 2:0 |', '1 2 3 4 5 6', 'Arpège sur E')}
[[chords:Am,C,D,F,E]]` },
    ],
    session: [
      { name: 'Échauffement pouce-index', min: 10, desc: 'Motif pouce-index sur C puis G.' },
      { name: 'Arpèges', min: 10, desc: 'P-I-M-A sur Am, C, G, E.' },
      { name: 'Pouce-index + changements', min: 10, desc: 'C-Am-F-G, 2 mesures chacun.' },
      { name: 'Morceau', min: 10, desc: '« House of the Rising Sun ».' },
      { name: 'Écoute', min: 5, desc: 'Le morceau du mois : repère le pouce et l\'index.' },
    ],
    eval: {
      tech: [
        { label: 'Motif pouce-index sur C (régulier), tempo propre', type: 'bpm', target: 80, points: 12 },
        { label: 'Arpège P-I-M-A-M-I sur Am, tempo propre (croches)', type: 'bpm', target: 70, points: 8 },
        { label: 'Pouce-index en changeant C-Am-F-G sans arrêt', type: 'check', points: 10 },
      ],
      rep: [
        { label: '« House of the Rising Sun » arpégé, complet', points: 20, target: '70 BPM' },
        { label: 'Révision au choix (shuffle, riff ou morceau)', points: 10 },
      ],
      theory: [
        { q: 'Que signifie « P » en notation main droite ?', o: ['Petit doigt', 'Pouce', 'Paume', 'Pause'], a: 1 },
        { q: 'Quel doigt joue habituellement la corde 2 en arpège P-I-M-A ?', o: ['I', 'M', 'A', 'P'], a: 1 },
        { q: 'En technique congolaise, les deux doigts principaux sont…', o: ['Pouce et index', 'Index et majeur', 'Majeur et annulaire', 'Pouce et auriculaire'], a: 0 },
        { q: 'Dans « House of the Rising Sun », la mesure contient…', o: ['4 croches', '6 croches', '3 croches', '8 croches'], a: 1 },
        { q: 'Le pouce joue surtout…', o: ['Les cordes aiguës', 'Les cordes graves (basses)', 'Les étouffés', 'Rien'], a: 1 },
      ],
      ear: { types: ['majmin', 'updown', 'samediff', 'highlow'], n: 10 },
    },
  },

  // ===================================================== MOIS 11
  {
    id: 'n1-m11', month: 11,
    title: 'Répertoire et consolidation',
    subtitle: '5 morceaux, enregistrement, régularité',
    objectives: [
      'Jouer 5 morceaux complets de mémoire',
      'Enregistrer et s\'écouter de manière critique',
      'Enchaîner les morceaux sans pause',
      'Combler les points faibles de l\'année',
    ],
    listening: {
      artist: 'Koffi Olomide', track: 'Loi (1997)',
      focus: 'Écoute toute l\'évolution du morceau : intro, chant, puis le sebene. Combien de guitares entends-tu ? Note tes réponses dans le journal.',
    },
    lessons: [
      { id: 'n1-m11-l1', title: 'Choisir et préparer ton répertoire', minutes: 15, body: `
<p>Choisis <b>5 morceaux</b> parmi ce que tu as appris (ou ajoute des chansons que tu aimes, en cherchant leurs grilles d\'accords) :</p>
<ul>
  <li>1 morceau avec <b>croches</b> ou <b>motif universel</b> (ex. « Kumbaya », « When the Saints »)</li>
  <li>1 morceau en <b>3 temps</b> (« Amazing Grace »)</li>
  <li>1 <b>blues</b> (La ou Mi shuffle)</li>
  <li>1 morceau <b>aux doigts</b> (« House of the Rising Sun »)</li>
  <li>1 <b>mélodie</b> ou riff (« Hymne à la joie », riff « Galop » ou ton riff)</li>
</ul>
<p>Pour chacun, note dans ton journal : tempo actuel, passages difficiles.</p>
<div class="tip">Travaille les passages difficiles <b>isolément</b> : 2 mesures en boucle, lentement, 10 fois propres d\'affilée. Puis remets-les dans le morceau.</div>` },
      { id: 'n1-m11-l2', title: 'S\'enregistrer et s\'écouter', minutes: 20, body: `
<p>On ne s\'entend pas bien en jouant. L\'enregistrement est ton <b>professeur</b>.</p>
<ol>
  <li>Utilise l\'<a href="#/outils">enregistreur</a> du site ou ton téléphone.</li>
  <li>Joue le morceau entier sans t\'arrêter, même en cas d\'erreur.</li>
  <li>Écoute <b>le lendemain</b> avec cette grille :
    <ul>
      <li>Le rythme est-il régulier ? (accélérations, hésitations aux changements ?)</li>
      <li>Les accords sont-ils propres ?</li>
      <li>Les nuances (fort/doux) sont-elles présentes ?</li>
    </ul>
  </li>
  <li>Garde tes enregistrements : dans 1 an, tu les réécouteras avec plaisir !</li>
</ol>` },
      { id: 'n1-m11-l3', title: 'Bilan de l\'année : forces et faiblesses', minutes: 15, body: `
<p>Va dans <a href="#/progres">Progrès</a> et regarde tes 10 évaluations. Repère les 2 catégories les plus faibles (technique, répertoire, théorie, oreille).</p>
<p>Ce mois, consacre <b>10 minutes par séance</b> en plus à ces points faibles. Refais les évaluations des mois concernés si besoin (tu peux les repasser autant que tu veux).</p>
<div class="soukous">Le niveau 2 (2028) va introduire les accords barrés complets, la théorie des tonalités, et les premiers motifs de <b>rumba congolaise</b> à la guitare d\'accompagnement. Des bases solides maintenant = un niveau 2 plus agréable.</div>` },
    ],
    session: [
      { name: 'Échauffement pouce-index', min: 5, desc: 'Motif pouce-index.' },
      { name: 'Passages difficiles', min: 15, desc: '2 mesures en boucle, lentement.' },
      { name: 'Répertoire', min: 15, desc: '2 ou 3 morceaux complets.' },
      { name: 'Points faibles', min: 10, desc: 'Selon ton bilan dans Progrès.' },
    ],
    eval: {
      tech: [
        { label: 'Enchaîner 3 morceaux sans pause entre eux', type: 'check', points: 10 },
        { label: 'Motif pouce-index, tempo propre', type: 'bpm', target: 90, points: 10 },
        { label: 'Méthode une minute C↔F', type: 'count', target: 30, points: 10 },
      ],
      rep: [
        { label: 'Morceau 1 (croches / motif universel)', points: 6 },
        { label: 'Morceau 2 (3 temps)', points: 6 },
        { label: 'Morceau 3 (blues)', points: 6 },
        { label: 'Morceau 4 (aux doigts)', points: 6 },
        { label: 'Morceau 5 (mélodie / riff)', points: 6 },
      ],
      theory: [
        { q: 'Comment travailler un passage difficile ?', o: ['Le jouer vite en boucle', 'L\'isoler et le jouer lentement, propre, plusieurs fois', 'L\'ignorer', 'Changer de morceau'], a: 1 },
        { q: 'Quand s\'écouter après un enregistrement ?', o: ['Jamais', 'Idéalement le lendemain, avec une grille', 'Pendant qu\'on joue', 'Seulement si c\'est parfait'], a: 1 },
        { q: 'Quelle note à la case 8 de la corde 6 ?', o: ['C', 'B', 'D', 'A'], a: 0 },
        { q: 'Les notes de La mineur pentatonique sont…', o: ['A C D E G', 'A B C D E', 'A C E G', 'A D E G B'], a: 0 },
        { q: 'Combien de temps dans une mesure de « Amazing Grace » ?', o: ['2', '3', '4', '6'], a: 1 },
        { q: 'Quel accord contient un petit barré sur les cordes 1 et 2 ?', o: ['C', 'F', 'G', 'E7'], a: 1 },
      ],
      ear: { types: ['majmin', 'updown', 'samediff', 'highlow'], n: 10 },
    },
  },

  // ===================================================== MOIS 12
  {
    id: 'n1-m12', month: 12,
    title: 'Examen du niveau 1',
    subtitle: 'Révision générale et examen de fin d\'année',
    exam: true,
    objectives: [
      'Réviser toutes les compétences de l\'année',
      'Passer l\'examen de fin de niveau (au moins 70 % pour valider le niveau 1)',
      'Faire ton enregistrement « fin d\'année 1 »',
    ],
    listening: {
      artist: 'Awilo Longomba', track: 'Coupé Bibamba',
      focus: 'Un soukous rapide et festif. Essaie de compter le tempo, puis de taper le motif de la guitare d\'accompagnement. Dans 4 ans, tu le joueras !',
    },
    lessons: [
      { id: 'n1-m12-l1', title: 'Programme de révision (3 semaines)', minutes: 10, body: `
<h3>Semaine 1 : technique</h3>
<ul><li>Chromatique, pentatonique, pouce-index : vise tes meilleurs tempos.</li><li>Une minute sur toutes les paires d\'accords.</li></ul>
<h3>Semaine 2 : théorie et oreille</h3>
<ul><li>Refais les quiz des mois 1 à 11 (tu peux les repasser autant que tu veux).</li><li>Notes sur les cordes 6 et 5.</li></ul>
<h3>Semaine 3 : répertoire</h3>
<ul><li>Tes 3 meilleurs morceaux pour l\'examen, enregistrés chaque jour.</li></ul>
<h3>Semaine 4 : examen</h3>
<p>Passe l\'examen. Fais-le dans les conditions d\'un concert : une seule prise par morceau !</p>` },
      { id: 'n1-m12-l2', title: 'Ton enregistrement de fin d\'année', minutes: 15, body: `
<p>Enregistre une <b>vidéo</b> de toi jouant ton meilleur morceau (et pourquoi pas une petite improvisation pentatonique). Garde-la précieusement : c\'est le point de comparaison pour les 6 prochaines années.</p>
<p>Compare aussi avec ton enregistrement du mois 1 si tu en as fait un. Mesure le chemin parcouru !</p>
<div class="soukous">Félicitations : tu as les fondations. Au niveau 2, on entre dans le monde de la rumba : barrés, tonalités, oreille, et tes premiers motifs d\'accompagnement congolais.</div>` },
    ],
    session: [
      { name: 'Échauffement complet', min: 10, desc: 'Chromatique, pentatonique, pouce-index.' },
      { name: 'Révision de la semaine', min: 25, desc: 'Selon le programme de révision.' },
      { name: 'Morceaux de l\'examen', min: 10, desc: 'Prise unique, comme en concert.' },
    ],
    eval: {
      tech: [
        { label: 'Accorder les 6 cordes à l\'oreille (méthode 5ᵉ case), vérifié à l\'accordeur', type: 'check', points: 5 },
        { label: 'Pentatonique en croches, tempo propre', type: 'bpm', target: 100, points: 7 },
        { label: 'Motif pouce-index, tempo propre', type: 'bpm', target: 90, points: 7 },
        { label: 'Méthode une minute G↔C', type: 'count', target: 35, points: 6 },
        { label: 'Les accords Em Am E A D C G Dm A7 D7 E7 B7 F, tous propres', type: 'check', points: 5 },
      ],
      rep: [
        { label: 'Morceau 1 au choix (accords + rythme)', points: 10 },
        { label: 'Morceau 2 au choix (aux doigts)', points: 10 },
        { label: 'Blues 12 mesures + 12 mesures d\'improvisation', points: 10 },
      ],
      theory: [
        { q: 'Les cordes de la 6 à la 1 :', o: ['E A D G B E', 'E B G D A E', 'A D G B E A', 'D G B E A D'], a: 0 },
        { q: 'Combien de demi-tons dans un ton ?', o: ['1', '2', '3', '12'], a: 1 },
        { q: 'Quelle note à la case 7 de la corde 5 ?', o: ['D', 'E', 'F', 'G'], a: 1 },
        { q: 'Un accord mineur sonne généralement…', o: ['Plus joyeux', 'Plus triste/sombre', 'Plus fort', 'Plus aigu'], a: 1 },
        { q: 'Les accords d\'un blues en La :', o: ['A D E', 'A C G', 'A B C', 'Am Dm Em'], a: 0 },
        { q: 'Une syncope accentue…', o: ['Un temps fort', 'Un temps faible (contretemps)', 'Le silence', 'La fin du morceau'], a: 1 },
        { q: 'Power chord, doigt 1 corde 6 case 8 :', o: ['B5', 'C5', 'D5', 'A5'], a: 1 },
        { q: 'Le shuffle est un rythme…', o: ['Binaire', 'Ternaire', 'À 3 temps', 'Sans temps'], a: 1 },
        { q: 'En technique congolaise, le pouce joue surtout…', o: ['Les basses, souvent sur les temps', 'Les aigus entre les temps', 'Les étouffés', 'Les barrés'], a: 0 },
        { q: 'La rumba congolaise doit beaucoup à…', o: ['La musique cubaine', 'La country', 'La musique baroque', 'Le reggae'], a: 0 },
      ],
      ear: { types: ['majmin', 'updown', 'samediff', 'highlow'], n: 12 },
    },
  },
];
