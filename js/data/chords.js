// Bibliothèque d'accords.
// frets : de la corde 6 (Mi grave) à la corde 1 (mi aigu). 'x' = corde non jouée, 0 = corde à vide.
// fingers : doigt de la main gauche (1 index, 2 majeur, 3 annulaire, 4 auriculaire).
export const CHORDS = {
  Em:    { frets: '022000', fingers: '023000' },
  Am:    { frets: 'x02210', fingers: 'x02310' },
  E:     { frets: '022100', fingers: '023100' },
  A:     { frets: 'x02220', fingers: 'x01230' },
  D:     { frets: 'xx0232', fingers: 'xx0132' },
  C:     { frets: 'x32010', fingers: 'x32010' },
  G:     { frets: '320003', fingers: '210003' },
  Dm:    { frets: 'xx0231', fingers: 'xx0231' },
  A7:    { frets: 'x02020', fingers: 'x02030' },
  D7:    { frets: 'xx0212', fingers: 'xx0213' },
  E7:    { frets: '020100', fingers: '020100' },
  B7:    { frets: 'x21202', fingers: 'x21304' },
  Fmaj7: { frets: 'xx3210', fingers: 'xx3210' },
  F:     { frets: 'xx3211', fingers: 'xx3211', barre: { fret: 1, from: 2, to: 1 } },
  Em7:   { frets: '022030', fingers: '012030' },
  Cadd9: { frets: 'x32033', fingers: 'x21034' },
  E5:    { frets: '022xxx', fingers: '011xxx' },
  A5:    { frets: 'x022xx', fingers: 'x011xx' },
  G5:    { frets: '355xxx', fingers: '134xxx' },
};

// Dessine un diagramme d'accord en SVG (manche vertical, corde 6 à gauche).
export function chordSVG(name) {
  const c = CHORDS[name];
  if (!c) return `<div class="chord"><div class="chord-name">${name}</div><div class="muted small">?</div></div>`;
  const frets = c.frets.split('');
  const fingers = (c.fingers || '').split('');
  const nums = frets.filter((f) => f !== 'x' && f !== '0').map(Number);
  const maxF = Math.max(0, ...nums);
  const minF = nums.length ? Math.min(...nums) : 1;
  const base = maxF > 4 ? minF : 1;           // première case affichée
  const W = 104, H = 130, left = 16, top = 26, sx = 14.4, sy = 20, rows = 5;
  const x = (i) => left + i * sx;
  const y = (r) => top + r * sy;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Accord ${name}">`;
  // sillet ou numéro de case
  if (base === 1) s += `<rect x="${x(0) - 1}" y="${top - 4}" width="${sx * 5 + 2}" height="4" fill="currentColor"/>`;
  else s += `<text x="${x(5) + 6}" y="${y(0) + 14}" font-size="11" fill="currentColor">${base}</text>`;
  for (let r = 0; r <= rows - 1; r++) s += `<line x1="${x(0)}" y1="${y(r)}" x2="${x(5)}" y2="${y(r)}" stroke="currentColor" stroke-opacity=".45"/>`;
  for (let i = 0; i < 6; i++) s += `<line x1="${x(i)}" y1="${y(0)}" x2="${x(i)}" y2="${y(rows - 1)}" stroke="currentColor" stroke-opacity=".7"/>`;
  if (c.barre) {
    const r = c.barre.fret - base;
    const i1 = 6 - c.barre.from, i2 = 6 - c.barre.to;
    s += `<rect x="${x(i1) - 6}" y="${y(r) + sy / 2 - 6}" width="${x(i2) - x(i1) + 12}" height="12" rx="6" fill="var(--accent)"/>`;
  }
  frets.forEach((f, i) => {
    if (f === 'x') s += `<text x="${x(i)}" y="${top - 9}" font-size="12" text-anchor="middle" fill="currentColor">×</text>`;
    else if (f === '0') s += `<circle cx="${x(i)}" cy="${top - 13}" r="4" fill="none" stroke="currentColor"/>`;
    else {
      const r = Number(f) - base;
      const cy = y(r) + sy / 2;
      s += `<circle cx="${x(i)}" cy="${cy}" r="6.2" fill="var(--accent)"/>`;
      const fg = fingers[i];
      if (fg && fg !== '0' && fg !== 'x') s += `<text x="${x(i)}" y="${cy + 3.8}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">${fg}</text>`;
    }
  });
  s += `</svg>`;
  return `<div class="chord"><div class="chord-name">${name}</div>${s}</div>`;
}
