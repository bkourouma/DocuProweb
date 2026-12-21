# Passation — DocuPro Web

Carnet de reprise entre sessions. **Lire en premier** en début de session, et le
mettre à jour avant de conclure une tâche en plusieurs étapes (règle posée dans
AGENTS.md et CLAUDE.md).

Ce fichier décrit l'état présent du chantier, pas son historique (l'historique est
dans `git log`). Dates absolues (`AAAA-MM-JJ`). Pas de secret, pas de contenu de `.env`.

## Plan de clonage

- **Lot 0 — fondations** : import de la vitrine technique, marque DocuPro (noms,
  domaine placeholder `docupro.example`, Docker, documentation, CLAUDE.md et AGENTS.md).
- **Lot 1 — contenus et images de hero** : textes d'accueil et visuels DocuPro.
- **Autres lots — réécriture des contenus**, par fichier ou groupe de fichiers :
  - `src/lib/content.ts`, `pricing.ts`, `landings.ts`, `guides.ts`, `blog.ts`, `tools.ts`, `releases.ts` ;
  - `src/lib/wiki/*` (fonctionnalités) ;
  - `src/lib/comparatif-*` (comparatif) ;
  - `src/lib/assistant/*` (`prompt.ts`, `knowledge.md`, assistant DocuPro IA) ;
  - `src/components/mockups.tsx`, `src/components/hero.tsx`.

## État (lot 0)

- Fondations faites : code importé, nom et domaine DocuPro dans le code, Dockerfile
  et `docker-compose.yml`, documentation réécrite (README, RUNBOOK, gouvernance,
  formulaire, événements, SEO).
- Contenus de la vitrine précédente encore présents dans les fichiers de contenu
  listés ci-dessus : ils décrivent une offre immobilière et ne sont pas réécrits.
- Images hero : fichiers hérités dans `public/images/hero/` (`*.jpg`), à remplacer par
  les visuels DocuPro au lot 1.

## Prochaines étapes

1. Valider le lot 0 : `npm install`, `npm run lint`, `npm test`, `npm run build`.
   Corriger le `Dockerfile` (voir ci-dessous) avant tout `docker build`.
2. Lot 1 : fournir les visuels hero et les textes d'accueil DocuPro.
3. Réécrire les fichiers de contenu, lot par lot, en gardant les règles de
   `docs/seo/regles-editoriales.md` et le bilingue FR/EN.

## Points d'attention

- Le chemin du dossier de production (`/var/www/docupro-web`) est celui de
  `docker-compose.yml` ; à confirmer avant mise en production.
- Le module Événements présente un événement hérité de la vitrine précédente
  (`docs/workflows/EVENEMENTS.md`) : à remplacer ou à retirer avec le lot 1.
- `npm audit` signale des vulnérabilités (next, nodemailer, etc.) : à traiter dans un lot
  dédié ; les versions n'ont pas été modifiées au lot 0.
