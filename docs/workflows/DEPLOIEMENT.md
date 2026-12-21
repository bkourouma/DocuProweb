# Déploiement continu (CD)

## Fonctionnement
- `ci.yml` : sur chaque PR et chaque poussée sur `main` (tests, types, lint, comparatif, landings, build, SHA du serveur standalone).
- `deploy.yml` : sur `main`, rejoue la CI, construit l'image `ghcr.io/bkourouma/docupro-web:<sha>` sur GitHub, puis un runner auto-hébergé la tire par digest, relance `docker compose`, vérifie la santé (local et public, SHA attesté) et revient en arrière automatiquement en cas d'échec.
- **Inactif par défaut** : il ne s'exécute que si la variable de dépôt `DEPLOY_ENABLED` vaut `true`.

## Mise en route (une fois, par une personne ayant accès au serveur)
1. Serveur Linux avec Docker + Docker Compose, nginx (`deploy/nginx-docupro.conf`) et certificat TLS pour `docupro.cloud`.
2. Créer `/var/www/docupro-web/` et y placer le `.env` de production (modèle : `.env.example`) — jamais dans le dépôt.
3. Installer un runner GitHub auto-hébergé avec les étiquettes `self-hosted, linux, x64, docupro-web`, utilisateur membre du groupe `docker`.
4. Paramètres du dépôt : variable `DEPLOY_ENABLED=true`, et `PUBLIC_APP_URL=https://docupro.cloud` une fois le DNS et nginx en place (contrôle de santé public) ; variables facultatives `NEXT_PUBLIC_BOOKING_URL`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID`.
5. Le paquet GHCR hérite des droits du dépôt ; le `GITHUB_TOKEN` suffit.
6. Premier déploiement : Actions > Déploiement > Run workflow.

## Retour arrière manuel
`docker image ls docupro-web` puis `docker tag docupro-web:avant-ci-… docupro-web:latest && docker compose up -d --no-build --pull never`.

## Serveur « alliance » (état au 2026-12-21)
- Port local du conteneur : **3025** (3023 = immotopia-site, déjà pris).
- Dossier : `/var/www/docupro-web` (utilisateur `deployer`), runner `docupro-web` dans `/home/deployer/actions-runner-docupro-web`.
- **DNS** : `docupro.cloud` ne pointe pas encore vers le serveur (IPv4 147.93.44.169). À faire chez le registrar, puis installer `deploy/nginx-docupro.conf` et le certificat (certbot) ; le site reste inaccessible publiquement d'ici là.
