# Consignes pour les agents IA — DocuPro Web

Site vitrine de DocuPro (GED / SAE : Docu-Archives et Docu-Courriers). Ce fichier est la
source de vérité pour tous les agents : en cas de désaccord avec un autre document, il prime.
Le détail vit dans `docs/` et se charge à la demande (voir `CLAUDE.md`).

## Stack

- Next.js 16.3 (App Router, Turbopack), React 19, TypeScript 5, Tailwind 4 (thème dans
  `src/app/[lang]/globals.css`), ESLint 9.
- Node.js 24 (image Docker `node:24-alpine`). Tests avec `node --test`, sans framework externe.
- Pas de base de données, sauf le module Événements : SQLite via `node:sqlite`
  (fichier `EVENTS_DB_PATH`).
- Avant d'écrire du code Next.js, lire le guide de la version installée dans
  `node_modules/next/dist/docs/` : les APIs diffèrent de ce qui est connu.

## Commandes

- `npm install` : installe les dépendances.
- `npm run dev` : serveur local sur http://localhost:3000 (lance d'abord `scripts/build-knowledge.mjs`).
- `npm run build` : génère la base de connaissances (`prebuild`) puis `next build`.
- `npm run lint`, `npm test`, `npx tsc --noEmit` : à passer avant de conclure une modification.
- `node scripts/check-landings.mjs` et `node scripts/check-comparatif-en.mjs` : après une
  retouche des pages thématiques ou du comparatif.

## Structure

- `src/app/[lang]/` : pages. Français sans préfixe, anglais sous `/en` (routage dans `src/proxy.ts`).
- `src/app/api/` : routes serveur (chat, lead, booking, events).
- `src/app/admin/evenements/` : administration des événements, hors `[lang]`.
- `src/lib/` : contenus et données (`content.ts`, `pricing.ts`, `tools.ts`, `landings.ts`,
  `guides.ts`, `wiki/`…), i18n, `site.ts` (constantes du site).
- `src/components/` : composants en kebab-case, sous-dossiers par domaine.
- `tests/unit/` : tests unitaires. `scripts/` : contrôles et utilitaires.

## Règles

- **Bilingue FR/EN** : tout texte visible s'écrit `t("Français", "English")`
  (`getI18n()` côté serveur, `useI18n()` côté client). Une page en français seulement
  est déclarée dans `src/lib/french-only.ts`.
- **Contenus dans `src/lib/`** : textes, prix, outils et pages thématiques ne sont pas
  écrits en dur dans un composant.
- **Domaine** : une seule constante, `SITE_URL` dans `src/lib/site.ts` (domaine public
  `docupro.cloud`). Ne pas écrire le domaine en dur ailleurs.
- **Secrets** : jamais dans le code, ni sous `NEXT_PUBLIC_*` (valeur figée dans le bundle).
  Le fichier `.env` n'est jamais suivi, et un agent ne le lit ni ne l'écrit.
  `.env.example` liste chaque variable avec une valeur vide ; une nouvelle variable y
  est ajoutée, et dans `docker-compose.yml` si elle sert en production.
- **URL publiées** : ne pas changer le slug d'une page existante sans redirection 301
  dans `next.config.ts`.
- **Textes SEO** : suivre `docs/seo/regles-editoriales.md`.
- **Git** : pas de commit ni de push sans demande explicite de l'utilisateur.

## Documentation

- `docs/workflows/HANDOFF.md` : état du chantier. Le mettre à jour avant de conclure une
  tâche en plusieurs étapes.
- Conventions de code : `docs/governance/CODING_STANDARDS.md`. Sécurité et secrets :
  `docs/governance/SECURITY.md`.
- Décision d'architecture : un fichier par décision dans `docs/architecture/adr/`,
  à partir de `ADR-000-template.md`.
- Dates écrites en absolu (AAAA-MM-JJ), jamais « hier » ou « demain ».
