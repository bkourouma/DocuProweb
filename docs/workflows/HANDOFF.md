# Passation — DocuPro Web

Carnet de reprise entre sessions. **Lire en premier** en début de session, et le
mettre à jour avant de conclure une tâche en plusieurs étapes (règle posée dans
AGENTS.md et CLAUDE.md).

Ce fichier décrit l'état présent du chantier, pas son historique (l'historique est
dans `git log`). Dates absolues (`AAAA-MM-JJ`). Pas de secret, pas de contenu de `.env`.

## État (2026-12-21, après le lot 6)

Site vitrine DocuPro (GED / SAE : Docu-Archives et Docu-Courriers), bilingue FR/EN,
domaine public `docupro.cloud` (constante unique `SITE_DOMAIN` dans `src/lib/site.ts` ;
l'application est sur `app.docupro.cloud`). Tous les lots de réécriture sont faits.

| Lot | Contenu |
| --- | --- |
| 0 | Fondations : import technique, marque DocuPro, Docker, documentation |
| 1 | Accueil, carrousel, maquettes, rôles, images de hero |
| 2 | Tarifs sur devis, FAQ, historique des versions |
| 3 | Wiki des fonctionnalités, bilingue |
| 4 | Pages thématiques (15), guides, blog |
| 5 | 6 outils gratuits, comparatif, assistant « DocuPro IA », événements |
| 6 | Intégration : domaine, langues et sitemap, liens internes, cohérence acquisition, restes |

Points structurants :

- **Langues** : pages thématiques, guides et événements en français seulement
  (`src/lib/french-only.ts`) ; wiki, FAQ, blog, outils, comparatif et pages fixes bilingues.
- **Liens internes** : `tests/unit/internal-links.test.ts` extrait tous les liens internes
  de `src/` et vérifie qu'ils pointent vers une route existante. Un lien mort fait échouer `npm test`.
- **Acquisition** : l'écran d'acquisition actuel travaille TOUJOURS sans intercalaire (choix
  retiré le 2026-09-16). Tous les PDF d'un lot sont fusionnés en un seul document, sans OCR ni
  découpage, puis indexés à la main. Le mode QR + OCR reste dans le worker et l'API mais n'est
  pas proposé : ne pas le promettre. Les intercalaires sont des repères papier générables
  (`/outils/intercalaires-qr`) ; la recherche affiche « texte OCR » quand il existe.
- **Rôles de la page d'accueil** : identifiants `directeur`, `archiviste`, `numerisation`,
  `bureau-ordre`, `agent`, `demandeur`, `administrateur` (`src/lib/content.ts`, ancres `#roles-*`).
- **Tarifs** : sur devis, aucun prix public. Seule DocuPro est chiffrée dans le comparatif.
- **Slugs** : trois slugs gardent un vocabulaire QR/OCR alors que leur contenu est aligné sur la
  vérité produit (`numerisation-par-qr-intercalaires`, `ocr-recherche-plein-texte`, guide
  `numeriser-par-lot-qr-bonnes-pratiques`). À renommer avec redirection 301 si l'on veut.

## Prochaines étapes

1. **Domaine** : brancher `docupro.cloud` (DNS, certificat, `deploy/nginx-docupro.conf`),
   vérifier `www`, la redirection et `app.docupro.cloud/login`.
2. **Mesure d'audience** : renseigner l'identifiant GA4 (`src/lib/ga.ts`) et
   `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, puis vérifier le bandeau de consentement sur le domaine réel.
3. **Réservation de démonstration** : brancher l'outil de réservation et tester le parcours.
4. **E-mails** : configurer les envois (SMTP des événements, réception des formulaires :
   `docs/FORM-RECEPTION.md`) et la boîte `support@docupro.cloud`.
5. **`npm audit`** : des vulnérabilités sont signalées (next, nodemailer, etc.) ; à traiter dans
   un lot dédié de montée de versions.
6. **Mentions légales** : l'identité de l'éditeur (raison sociale, RCCM, compte contribuable,
   adresse postale, hébergeur) est reprise de `src/lib/site.ts` ; à confirmer par l'éditeur.
   Profils sociaux officiels de DocuPro (`docuproProfiles`) : à renseigner s'ils existent.
7. Valider les points métier listés dans le rapport du lot 6.

## Points d'attention

- Le chemin du dossier de production (`/var/www/docupro-web`) est celui de
  `docker-compose.yml` ; à confirmer avant mise en production.
- Module Événements : l'événement d'exemple « Démonstration DocuPro en ligne » est en
  brouillon et `featuredEvent` vaut `null` (aucun bandeau par défaut).
- `next dev` réécrivait `AGENTS.md` ; `agentRules: false` est posé dans `next.config.ts`.
  Si le fichier est modifié malgré cela, `git checkout AGENTS.md`.
