import { LEVEL1_MODULES } from './level1.js';

// Programme complet sur 7 ans. Le contenu détaillé est ajouté niveau par niveau.
export const LEVELS = [
  {
    id: 'n1', num: 1, year: 2027, title: 'Fondations', guitar: 'Électro-acoustique',
    summary: 'Posture, accordage, accords ouverts, rythme, notes du manche, pentatonique, power chords, technique pouce-index.',
    modules: LEVEL1_MODULES,
  },
  {
    id: 'n2', num: 2, year: 2028, title: 'Rythme & harmonie', guitar: 'Électro-acoustique',
    summary: 'Accords barrés complets, gamme majeure, intervalles, tonalités et degrés (I-IV-V), fingerpicking avancé, entraînement d\'oreille, premiers motifs d\'accompagnement de rumba congolaise.',
    modules: [],
  },
  {
    id: 'n3', num: 3, year: 2029, title: 'Technique solo', guitar: 'Passage à l\'électrique (juillet)',
    summary: 'Liaisons (hammer-on, pull-off), glissés, bends, vibrato, système CAGED, arpèges de triades, tierces et sixtes parallèles, réglage d\'ampli et son clair.',
    modules: [],
  },
  {
    id: 'n4', num: 4, year: 2030, title: 'Rumba congolaise', guitar: 'Électrique + acoustique',
    summary: 'Les trois rôles : accompagnement, mi-solo et solo. Le style de Franco, Docteur Nico et Tabu Ley. Introduction au sebene.',
    modules: [],
  },
  {
    id: 'n5', num: 5, year: 2031, title: 'Soukous & sebene', guitar: 'Électrique',
    summary: 'Tempo rapide (130 à 160 BPM), ostinatos, phrases cycliques, solo de sebene (style Diblo Dibala, Dally Kimoko), mi-solo, jeu avec basse et batterie.',
    modules: [],
  },
  {
    id: 'n6', num: 6, year: 2032, title: 'Improvisation & styles voisins', guitar: 'Électrique',
    summary: 'Improvisation sur sebene, relevé à l\'oreille, ndombolo, highlife, makossa, benga. Création de ses propres phrases.',
    modules: [],
  },
  {
    id: 'n7', num: 7, year: 2033, title: 'Maîtrise', guitar: 'Électrique',
    summary: 'Répertoire complet, composition, jeu en groupe, enregistrement. Examen final : 3 morceaux et un sebene improvisé.',
    modules: [],
  },
];

export const ALL_MODULES = LEVELS.flatMap((l) => l.modules.map((m) => ({ ...m, level: l })));

export function getModule(id) { return ALL_MODULES.find((m) => m.id === id); }
export function getLevel(id) { return LEVELS.find((l) => l.id === id); }
export function getLesson(id) {
  for (const m of ALL_MODULES) {
    const i = m.lessons.findIndex((l) => l.id === id);
    if (i >= 0) return { lesson: m.lessons[i], module: m, index: i };
  }
  return null;
}

const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

// Mois prévu au calendrier pour un module (niveau n, mois m), à partir de la date de début.
export function plannedMonth(startDate, levelNum, month) {
  const [y, mo] = startDate.split('-').map(Number);
  const idx = (levelNum - 1) * 12 + (month - 1) + (mo - 1);
  return { year: y + Math.floor(idx / 12), month: idx % 12 };
}
export function plannedLabel(startDate, levelNum, month) {
  const p = plannedMonth(startDate, levelNum, month);
  return `${MONTHS_FR[p.month]} ${p.year}`;
}
export { MONTHS_FR };
