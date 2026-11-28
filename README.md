# Mon parcours guitare : du débutant au soukous (2027 → 2033)

Site personnel d'apprentissage de la guitare : 7 niveaux, 84 modules mensuels, évaluation à la fin de chaque mois.
Fonctionne sur ordinateur, tablette et téléphone, et peut s'installer comme une appli (PWA) et marcher hors ligne.

## Lancer le site sur l'ordinateur

```powershell
python -m http.server 5173
```
Puis ouvrir http://localhost:5173

## Structure

| Fichier | Rôle |
|---|---|
| `index.html`, `css/style.css` | Page et apparence (clair/sombre automatique) |
| `js/data/level1.js` | **Contenu du niveau 1** (leçons, séances types, évaluations) |
| `js/data/program.js` | Les 7 niveaux (le contenu détaillé est ajouté au fur et à mesure) |
| `js/data/chords.js` | Bibliothèque d'accords + dessin des diagrammes |
| `js/views.js` | Pages : accueil, cours, leçon, séance guidée, outils, journal, progrès |
| `js/eval.js` | Évaluation mensuelle (technique 30, répertoire 30, théorie 20, oreille 20) |
| `js/tools.js` | Métronome, accordeur (micro), enregistreur |
| `js/store.js` | Sauvegarde de la progression (sur l'appareil) |
| `js/sync.js`, `js/config.js` | Synchronisation entre appareils (Supabase) |
| `sw.js` | Mode hors ligne. **Incrémenter `VERSION` à chaque mise à jour.** |

## Mettre le site en ligne (gratuit)

L'accès depuis la tablette ou le téléphone, ainsi que le micro (accordeur, enregistreur), nécessitent une adresse **https**.
Option la plus simple : **Netlify Drop** (https://app.netlify.com/drop). Il suffit de glisser-déposer le dossier du projet.
Autres options : GitHub Pages, Cloudflare Pages.

## Activer la synchronisation (Supabase)

1. Créer un compte gratuit sur https://supabase.com, puis un nouveau projet.
2. Dans **SQL Editor**, exécuter :

```sql
create table public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "lecture perso" on public.progress for select using (auth.uid() = user_id);
create policy "ecriture perso" on public.progress for insert with check (auth.uid() = user_id);
create policy "maj perso" on public.progress for update using (auth.uid() = user_id);
```

3. Dans **Authentication → URL Configuration**, ajouter l'adresse du site en ligne dans *Site URL* et *Redirect URLs*.
4. Dans **Project Settings → API**, copier *Project URL* et la clé *anon public* dans `js/config.js` (`supabaseUrl`, `supabaseAnonKey`).
5. Sur chaque appareil : page **Progrès** → saisir son e-mail → cliquer sur le lien reçu.
