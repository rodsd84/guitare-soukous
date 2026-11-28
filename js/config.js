// Configuration générale.
export const CONFIG = {
  startDate: '2027-01-01',     // début du programme
  dailyGoalMin: 45,            // objectif quotidien (minutes)
  weeklyGoalMin: 270,          // 6 × 45 min
  passScore: 70,               // score minimal (%) pour valider un module

  // Synchronisation entre appareils (Supabase). Laisse vide tant que le compte n'est pas créé.
  // Voir README.md, section « Activer la synchronisation ».
  // La clé « publishable » est publique par conception : les données sont protégées par les règles RLS.
  supabaseUrl: 'https://jvshkhpfharcpoammjsj.supabase.co',
  supabaseAnonKey: 'sb_publishable_jA3dsNq9yen0r9WZqzRIDA_xeN2J9RR',
};
