# Règles éditoriales et SEO · docupro.cloud

Ces règles s'appliquent à tout texte visible du site : pages, balises `title`, H1, meta descriptions, FAQ, liens internes et contenus bilingues. Une modification qui les enfreint n'est pas livrée. Ce fichier se modifie à la main, après accord de l'équipe DocuPro.

## 1. Vérité produit

- **R1. Source.** Une fonction n'est annoncée que si l'application la propose aujourd'hui. Référence : `src/lib/assistant/knowledge.md`, dont la section « Limites connues et points à ne pas promettre » prime, et les pages publiées.
- **R2. Acquisition (Docu-Archives).** L'acquisition travaille sans intercalaire : tous les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage, puis le document est indexé à la main. Ne pas écrire que DocuPro lit les QR ou découpe les lots à l'acquisition. Le mode QR + OCR existe côté serveur mais n'est pas proposé : ne pas le présenter.
- **R3. Intercalaires.** Ce sont des repères papier (feuilles A4 à QR code, imprimées et glissées entre les documents à numériser).
- **R4. Recherche.** La recherche porte sur le libellé, la référence et, quand il existe, le texte OCR (l'écran l'affiche « texte OCR »). Ne pas promettre de taux de reconnaissance.
- **R5. Limites.** Rien de la section « Limites connues » n'est présenté comme disponible : signature électronique, application mobile native, intégrations non documentées, disponibilité ou sauvegarde garanties, conformité à un texte.
- **R6. Fonctions à venir.** Elles sont présentées comme telles, sans date ni formule floue (« prochainement », « bientôt disponible », « d'ici… »).

## 2. Chiffres, prix et preuves

- **R7. Aucun chiffre inventé** : ni prix, délai, volume, performance, statistique ni nombre d'utilisateurs.
- **R8. Tarifs sur devis.** Aucun prix, remise, offre ni durée d'essai n'est affiché. Les renvois vont vers `/tarifs` et `/contact`.
- **R9. Aucune preuve non avérée.** Pas de client, témoignage, certification, norme, label ni récompense qui ne soit établi. Pas de superlatif affirmé comme un fait (« le meilleur », « n°1 », « leader », « le seul »).
- **R10. Droit et durées.** Aucune loi, article ni durée légale de conservation n'est cité sans vérification. Les outils de durée d'utilité administrative (`/outils/duree-utilite-administrative`) n'embarquent aucune durée : c'est l'utilisateur qui la saisit. DocuPro n'est jamais présenté comme « conforme » à un texte ou à une norme.

## 3. Langues

- **R11. Bilingue FR/EN** : wiki, FAQ, blog, outils et pages fixes. Un texte bilingue (champs `fr` et `en`) change dans les deux langues à la fois. Statut du wiki : voir la note de `docs/seo/matrice-mots-cles.md`.
- **R12. Français seulement** : pages thématiques et guides, déclarés dans `src/lib/french-only.ts`. Ils n'ont pas de version anglaise.

## 4. Balises

- **R13. Un seul H1 par page**, et aucun H1 identique sur deux pages.
- **R14. Longueurs.** Pages thématiques : title de 66 caractères au plus, meta de 110 à 165 (contrôlé par `scripts/check-landings.mjs`). Guides et blog : title de 60 au plus, meta de 160 au plus. Outils : title de 60 au plus, meta de 155 au plus. Le suffixe « | DocuPro » compte dans la longueur.
- **R15. Pas de bourrage ni de redite.** Un mot-clé apparaît là où il se lit naturellement. Une phrase ne répète pas ce que la phrase ou la parenthèse précédente vient de dire.
- **R16. Une page, une intention.** Le title, le H1 et la meta d'une page ne reprennent pas le mot-clé principal d'une autre page. Voir `docs/seo/matrice-mots-cles.md`.

## 5. Adresses et liens

- **R17. Slugs.** Aucun slug d'une page existante ne change sans redirection 301 dans `next.config.ts`.
- **R18. Liens internes.** Ils pointent vers des pages qui existent. Les pages thématiques gardent leurs liens vers `/tarifs` et `/contact`.
- **R19. Domaine.** Le domaine public est `docupro.cloud` (constante `SITE_URL` de `src/lib/site.ts`). L'application est sur `app.docupro.cloud`.

## 6. Contrôles

Après toute retouche des pages thématiques ou du comparatif, lancer :

- `node scripts/check-landings.mjs`
- `node scripts/check-comparatif-en.mjs`
