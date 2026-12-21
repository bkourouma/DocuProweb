# DocuPro Web

Site vitrine de DocuPro, qui regroupe deux applications de gestion documentaire :
Docu-Archives (GED / SAE) et Docu-Courriers. Pages publiques bilingues FR/EN, assistant
DocuPro IA, formulaire de démonstration, outils gratuits, wiki fonctionnel et module
d'inscription aux événements.

## Démarrage

Prérequis : Node.js 24 (la version de l'image Docker).

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run dev` et `npm run build` génèrent d'abord la base de connaissances de l'assistant
(`scripts/build-knowledge.mjs`).

## Scripts

| Commande                  | Rôle                                                            |
| ------------------------- | --------------------------------------------------------------- |
| `npm run dev`             | Serveur de développement                                        |
| `npm run build`           | Build de production (`next build`)                              |
| `npm start`               | Lance le build de production sur le port 3000                   |
| `npm run lint`            | ESLint                                                          |
| `npm test`                | Tests unitaires (`node --test tests/unit/*.test.ts`)            |
| `npm run events:seed`     | Crée le premier événement du module Événements (idempotent)     |
| `npm run events:purge`    | Purge les données personnelles expirées du module Événements    |

Contrôles complémentaires : `node scripts/check-landings.mjs` (pages thématiques) et
`node scripts/check-comparatif-en.mjs` (comparatif FR/EN).

## Variables d'environnement

Copier `.env.example` en `.env.local` pour le développement. Ne jamais committer un `.env`.
Toutes les variables sont facultatives en développement : sans elles, la fonction
concernée est désactivée. Le détail de chaque variable est dans `.env.example`.

- `NEXT_PUBLIC_BOOKING_URL` : lien de réservation affiché dans la fenêtre de démonstration (figé au build).
- `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` : assistant DocuPro IA.
- `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, `N8N_WEBHOOK_TEST_URL`, `N8N_WEBHOOK_TEST_SECRET`,
  `FORM_RECIPE_AUTH_TOKEN`, `MC_FORM_SOURCE_ID` : réception du formulaire (voir `docs/FORM-RECEPTION.md`).
- `EVENTS_*`, `RESEND_API_KEY` : module Événements, administration et e-mails (voir `docs/workflows/EVENEMENTS.md`).

## Structure

```text
src/app/[lang]/        pages (français sans préfixe, anglais sous /en)
src/app/api/           routes serveur (chat, lead, booking, events)
src/app/admin/         administration des événements
src/lib/               contenus bilingues, i18n, constantes du site (site.ts)
src/components/        composants React
scripts/               contrôles, génération et seed
tests/unit/            tests unitaires
docs/                  exploitation, gouvernance, SEO, architecture
```

## Déploiement Docker

- `Dockerfile` : image de production multi-étapes (Next.js `standalone`, `node:24-alpine`).
- `docker-compose.yml` : service `web` sur `127.0.0.1:3023` (port 3000 dans le conteneur),
  volume `docupro-events` pour la base SQLite des événements.
- `deploy/nginx-docupro.conf` : reverse proxy nginx de référence, domaine placeholder
  `docupro.example`.

```bash
# Sur le serveur, le fichier .env de production reste sur le serveur (jamais dans le dépôt)
docker compose up -d --build
curl -fsS http://127.0.0.1:3023/robots.txt
```

`NEXT_PUBLIC_BOOKING_URL` est figée dans le build : après une modification, reconstruire l'image.

Procédure complète et retour arrière : `docs/workflows/RUNBOOK.md`, section « Déploiement ».

## Origine

Dérivé de la vitrine ImmoTopia (clone technique).
