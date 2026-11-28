// Configuration générale.
export const CONFIG = {
  startDate: '2027-01-01',     // début du programme
  dailyGoalMin: 45,            // objectif quotidien (minutes)
  weeklyGoalMin: 270,          // 6 × 45 min
  passScore: 70,               // score minimal (%) pour valider un module

  // Synchronisation entre appareils (Supabase). Laisse vide tant que le compte n'est pas créé.
  // Voir README.md, section « Activer la synchronisation ».
  supabaseUrl: '',
  supabaseAnonKey: '',
};
