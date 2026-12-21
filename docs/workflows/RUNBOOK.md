# Runbook — DocuPro Web

Lancer, configurer et dépanner le site. En cas de désaccord avec
[AGENTS.md](../../AGENTS.md), AGENTS.md prime.

## Prérequis

| Outil   | Version vérifiée (2026-09-27, Windows 11) | Vérifier       |
| ------- | ----------------------------------------- | -------------- |
| Node.js | 24.12 (image Docker : `node:24-alpine`)   | `node -v`      |
| npm     | 11.6                                      | `npm -v`       |
| Next.js | 16.3.6 (Turbopack)                        | `package.json` |

Pas de base de données, sauf le module Événements : un fichier SQLite
(`EVENTS_DB_PATH`, `node:sqlite`). Services externes facultatifs en développement :
OpenRouter (assistant), un webhook n8n (formulaire de démonstration), SMTP ou
Resend (e-mails du module Événements). Sans eux, le site tourne ; l'assistant répond
« pas encore configuré » (503) et le formulaire répond 503 tant que le webhook n8n
n'est pas configuré.

## Installation

```bash
npm install
```

### Fichiers d'environnement

Copier `.env.example` en `.env.local` (fait par l'utilisateur : les agents ne
lisent ni n'écrivent les `.env`). Toutes les variables sont facultatives en
développement :

| Variable                  | Lue par                                         | Rôle                                                                 |
| ------------------------- | ----------------------------------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_BOOKING_URL` | `demo-modal.tsx`, `booking-embed.tsx` (client)  | Lien de réservation ; vide = formulaire intégré. **Figée au build.** |
| `N8N_WEBHOOK_URL`         | `src/app/api/lead/route.ts` (serveur)           | Webhook qui reçoit les demandes de démonstration (secret de fait).   |
| `OPENROUTER_API_KEY`      | `src/app/api/chat/route.ts` (serveur)           | Clé de l'assistant DocuPro IA (secret).                              |
| `OPENROUTER_MODEL`        | `src/app/api/chat/route.ts` (serveur)           | Modèle ; défaut `deepseek/deepseek-v4.1-flash`.                      |

Les autres variables (secrets du formulaire, module Événements) sont décrites dans
`.env.example`, [FORM-RECEPTION.md](../FORM-RECEPTION.md) et [EVENEMENTS.md](EVENEMENTS.md).

En production, ces valeurs viennent de `/var/www/docupro-web/.env` sur le
serveur, lu par `docker-compose.yml`.

## Lancer

```bash
npm run dev      # predev (base de connaissances) puis next dev → http://localhost:3000
```

Version de production locale : `npm run build && npm start` (port 3000).

## Ports

| Service                     | Port | Où c'est décidé                                  |
| --------------------------- | ---- | ------------------------------------------------ |
| `next dev` / `next start`   | 3000 | défaut Next                                      |
| Conteneur de production     | 3000 | `Dockerfile` (`PORT=3000`)                       |
| Hôte de production (nginx)  | 3023 | `docker-compose.yml` (`127.0.0.1:3023:3000`)     |

Pas de CORS ni d'origine à aligner : le navigateur appelle `/api/chat` et
`/api/lead` sur la même origine.

## Commandes quotidiennes

```bash
npx tsc --noEmit                      # typage
npm run lint                          # ESLint
npm run build                         # build de production
npm test                              # tests unitaires (node --test sur tests/unit/*.test.ts)
node scripts/check-landings.mjs       # après toute retouche des pages thématiques
node scripts/check-comparatif-en.mjs  # après toute retouche du comparatif
```

## Worktrees git

Un `git worktree` n'a pas ses propres dépendances installées : les commandes du
projet y échouent tant qu'elles ne sont pas résolvables. Avant de lancer `npm` dans
un worktree, soit installer les dépendances dans le worktree, soit poser une
jonction vers celles du checkout principal (sous Windows :
`mklink /J "<worktree>\node_modules" "<checkout principal>\node_modules"`).

**Limite constatée le 2026-09-27** : avec un `node_modules` en jonction,
`npx tsc --noEmit`, `npm run lint` et `next typegen` fonctionnent, mais
`npm run build` échoue (Turbopack : `Symlink [project]/node_modules is
invalid, it points out of the filesystem root`). Pour construire ou lancer le
site depuis un worktree, y faire un vrai `npm install`.

Sur un checkout ou un worktree neuf, `npx tsc --noEmit` échoue tant que deux
fichiers générés manquent (`Cannot find name 'PageProps'`, et
`Cannot find module './knowledge.generated'`) : lancer d'abord
`node scripts/build-knowledge.mjs && npx next typegen` (ou une fois
`npm run dev` / `npm run build`). C'est ce que fait la CI.

Seul `node_modules/` est à partager. Chaque worktree garde ses propres
artefacts générés : `.next/`, `tsconfig.tsbuildinfo`,
`src/lib/assistant/knowledge.generated.ts` (régénéré par `npm run dev` ou
`npm run build`) ; un `.env.local` n'existe pas dans un nouveau worktree et
c'est à l'utilisateur de le créer.

## Déploiement

Le dépôt ne contient pas de workflow de déploiement automatique : le déploiement
est manuel, sur le serveur, à la demande explicite de l'utilisateur. La procédure
de référence est la section « Déploiement Docker » du [README.md](../../README.md).
Le fichier `.env` de production reste sur le serveur : aucune procédure ne le copie
ni ne le modifie.

### Retour arrière

Avant de reconstruire, garder l'image en service sous un nom de secours :

```bash
cd /var/www/docupro-web
docker tag docupro-web:latest docupro-web:avant-<AAAAMMJJ>
docker compose up -d --build
curl -fsS http://127.0.0.1:3023/robots.txt
```

Pour revenir en arrière :

```bash
docker tag docupro-web:avant-<AAAAMMJJ> docupro-web:latest
docker compose up -d --no-build
```

### Envoi manuel des sources

Depuis le dépôt à jour (sans `node_modules`, `.next`, `.git` ni `.env*`) :

```bash
tar --exclude=node_modules --exclude=.next --exclude=.git --exclude='.env*' -czf site.tgz .
scp site.tgz <serveur>:/var/www/docupro-web/
ssh <serveur> 'cd /var/www/docupro-web && tar -xzf site.tgz && rm site.tgz && docker compose up -d --build && curl -fsS http://127.0.0.1:3023/robots.txt'
```

`tar` ajoute et écrase mais ne supprime pas les fichiers retirés du dépôt. Regrouper
les commandes en une seule connexion SSH : sshd coupe les reconnexions répétées.

## Dépannage

- **Assistant : « L'assistant n'est pas encore configuré »** : pas de
  `OPENROUTER_API_KEY` dans l'environnement du serveur (réponse 503 voulue).
- **Formulaire en 503** : configuration du webhook n8n absente
  (`N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`) ; voir `docs/FORM-RECEPTION.md`.
- **404 sous `/en/faq` ou `/en/<page thématique>`** : page déclarée française
  seulement (`src/lib/french-only.ts`).

Comportements prévus par le code (lus, pas encore rencontrés) :

- **Assistant : « Vous avez envoyé beaucoup de messages »** : plus de 25
  requêtes en 10 min depuis la même IP (limite en mémoire du processus,
  remise à zéro au redémarrage).
- **Build : `Ajouter /<slug> dans src/lib/french-only.ts`** : une page
  thématique ajoutée à `landings.ts` sans être déclarée française seulement.
- **Lien de réservation inchangé après modification** : `NEXT_PUBLIC_BOOKING_URL`
  est figée au build ; relancer `npm run dev` ou reconstruire l'image.
