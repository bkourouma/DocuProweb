# Base de connaissances DocuPro IA

Ce document est la base de connaissances de l'assistant DocuPro IA, qui répond aux visiteurs du site. Il décrit ce que fait l'application DocuPro, les outils gratuits du site, la démonstration et l'éditeur Alliance Consultants.

## Règles de lecture

- Ce document ne contient que ce que l'application fait aujourd'hui. Ce qui est prévu, à venir, en cours de réflexion ou non confirmé n'y figure pas, ou figure uniquement dans la section « Limites connues et points à ne pas promettre ».
- La section « Limites connues et points à ne pas promettre » prime sur tout le reste.
- Aucun prix, aucun délai, aucun chiffre de performance, aucun nom de client, aucune certification, aucune loi ni norme n'est donné ici. Pour tout cela, renvoyer vers la démonstration ou l'équipe.
- Si une information n'est pas dans ce document, le dire simplement et proposer une démonstration.
- Les noms d'écrans et de fonctions sont ceux de l'application. L'assistant les reformule en langage simple.

## DocuPro en bref

DocuPro est une GED / SAE : gestion électronique de documents et système d'archivage électronique. Il réunit dans une seule interface deux domaines métier.

- **Docu-Archives** : acquisition par lot de documents numérisés, indexation, recherche, export, cycle de vie documentaire (durée d'utilité administrative, sort final, épuration), prêt et communication de documents.
- **Docu-Courriers** : bureau d'ordre. Enregistrement du courrier arrivée et départ, imputation, parapheur, suivi des échéances, validation, décharges, archivage et recherche du fonds courrier.

L'application s'utilise dans le navigateur, avec une connexion par identifiant et mot de passe. L'interface est en français. Elle propose un mode clair et un mode sombre, une recherche globale au clavier (Ctrl + K) et une disposition adaptée aux écrans plus petits.

DocuPro est édité par Alliance Consultants.

## Pour qui

- **Responsables d'archives et archivistes** : numériser par lot, indexer, retrouver un document, suivre les durées de conservation, gérer les sorties de documents.
- **Gestionnaires de courrier et bureau d'ordre** : enregistrer, imputer, suivre les échéances, clôturer, retrouver un courrier.
- **Directions et responsables de service** : valider, suivre les courriers de leur périmètre, disposer d'un tableau de bord.
- **Administrateurs** : paramétrer les référentiels, les utilisateurs, les rôles et les droits.

## Docu-Archives

### Intercalaires à QR

- L'écran de génération d'intercalaires produit des feuilles A4 portant un QR code, qui servent de séparateurs papier entre les documents à numériser.
- On choisit une catégorie (type de document, plan de classement, dossier, localisation, séparateur vierge), on coche les éléments voulus, on voit un aperçu de la feuille, puis on génère un PDF à imprimer. Une feuille est produite par élément sélectionné.
- Le séparateur vierge ne demande aucune sélection.
- Le site propose aussi un outil gratuit pour essayer le principe des intercalaires (voir « Outils gratuits du site »).

### Acquisition par lot

- Un assistant en quatre étapes : destination, fichiers, traitement, indexation.
- L'écran actuel travaille toujours sans intercalaire : le choix entre avec et sans intercalaires a été retiré. Le mode avec intercalaires (lecture des QR et OCR) existe encore côté serveur, mais n'est pas proposé à l'écran actuel.
- À la destination, on choisit le type de document du lot, puis le dossier, le plan de classement et le niveau de confidentialité. Ces valeurs sont proposées par défaut selon le type de document, et restent modifiables pour le lot.
- Les fichiers PDF numérisés sont téléversés, y compris volumineux (envoi par tronçons).
- Le traitement du lot tourne en arrière-plan : tous les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage automatique, puis le document et ses droits sont créés. La progression est visible et un lot peut être relancé.
- Le résultat est un document à indexer manuellement.
- L'agent de scan alimente les « Documents scannés » du courrier (Docu-Courriers), pas l'acquisition de Docu-Archives.

### Indexation et validation

- Une fenêtre plein écran affiche le PDF à gauche et le formulaire d'indexation à droite.
- Les champs d'indexation dépendent du type de document : l'administrateur définit les métadonnées (texte, nombre entier, date, texte long, oui/non, liste de valeurs) et les associe aux types.
- On peut appliquer les champs communs à tous les documents du lot, naviguer d'un document à l'autre, puis valider un document ou tout le lot. La validation archive les documents.
- Une garde prévient en cas de modifications non enregistrées.

### OCR et recherche plein texte

- L'acquisition actuelle ne lance pas d'OCR : ne pas annoncer l'extraction de texte comme une fonction de l'écran d'acquisition.
- La recherche porte sur le libellé, la référence et, lorsqu'il existe, le texte extrait des fichiers, avec des filtres combinables : type de document, dossier, plan de classement, type de fichier, plage de dates.
- Les résultats sont triables et paginés, et s'ouvrent sur la fiche du document.
- Si du texte est extrait, sa qualité dépend de la qualité des numérisations. Ne pas promettre de taux de reconnaissance.

### Export

- Les résultats de recherche s'exportent en Excel, CSV, PDF et Word, en reprenant les filtres et le tri en cours.
- Les écrans de référentiels s'exportent en Excel et PDF.

### Fiche d'un document

La fiche d'un document comporte des onglets : information, indexation, cycle de vie, accès par utilisateur, accès par profil, sécurité et conformité, historique. Un aperçu du document s'ouvre dans une visionneuse PDF (zoom, rotation, recherche dans le document, impression, téléchargement, plein écran).

### Durée d'utilité administrative, sort final, épuration

- Chaque type de document peut recevoir une règle de conservation : durée d'utilité administrative (DUA), sort final, mode de destruction. Ces règles sont saisies par l'administrateur : DocuPro ne fournit pas de durées réglementaires toutes faites.
- L'écran « DUA expirés » liste les documents dont la durée est atteinte, avec leurs échéances, leur sort final et leur mode de destruction.
- On peut y déclarer des documents « épurés » (sélection multiple). L'épuration change l'état du document dans l'application ; ce n'est pas la destruction physique.
- Un écran permet de consulter les documents épurés.

### Prêt et communication

- On peut communiquer (prêter) un document à un utilisateur : choix du dossier, liste des documents communicables, bénéficiaire, motif de prêt, durée.
- Les documents déjà sortis, épurés ou gelés ne sont pas proposés.
- Des écrans permettent de suivre les documents communiqués non rendus, d'enregistrer le retour, de consulter ses propres documents communiqués et l'historique des communications.

### Plan de classement, dossiers, localisation physique

- Le paramétrage comprend un plan de classement en arbre, des dossiers en arbre, des types de document et des référentiels (modes de destruction, sorts finaux, motifs de prêt).
- Une arborescence de localisation physique existe et peut figurer sur des intercalaires. Son écran d'administration est masqué du menu par défaut : à vérifier en démonstration avant de l'annoncer comme écran standard.

### Tableau de bord Docu-Archives

Un tableau de bord personnalisable (widgets déplaçables et redimensionnables) présente des indicateurs : volume du fonds, répartition par type de document, par dossier, par plan de classement, évolution du fonds.

## Docu-Courriers

### Bureau d'ordre : enregistrement

- Enregistrement d'un courrier arrivée avec numéro d'enregistrement calculé automatiquement, objet, dates, expéditeur (entité externe, créable à la volée), destinataire, copies, pièce jointe numérisée et description.
- Courrier de départ numéroté par type de courrier départ.
- Une extraction assistée par IA peut pré-remplir les champs depuis le scan, signalés comme tels. Elle est optionnelle et dépend de la configuration de l'installation. Les champs illisibles restent vides plutôt qu'inventés. L'agent humain vérifie.

### Numérisation du courrier

- Un écran « Documents scannés » reçoit les scans, par dépôt manuel ou par un agent de numérisation installé sur le poste de scan qui surveille un dossier et transmet les fichiers. Formats acceptés : PDF, JPG, PNG, TIFF.
- Depuis un scan, le bouton « Enregistrer » ouvre le formulaire d'enregistrement déjà rattaché au scan.

### Imputation et parapheur

- Un courrier est imputé à des acteurs, avec un type d'imputation (par exemple validation de la direction, pour suivi, en copie). Les types d'imputation sont paramétrables.
- Chaque agent dispose d'une boîte de travail (parapheur) avec les courriers qui lui sont confiés pour traitement, réponse ou avis.
- Les courriers adressés à un destinataire principal passent par un écran de contrôle pour validation.
- La fiche d'imputation peut être exportée en PDF.

### Échéances, suivi et rappels

- L'écran de suivi liste les courriers encore ouverts avec leurs échéances. Un bandeau d'alerte signale les échéances sur la fiche du courrier.
- Des rappels automatiques sont envoyés selon des paliers d'échéance (notifications dans l'application ; e-mails si l'e-mail est configuré à l'installation).
- Des compteurs dans le menu signalent le travail en attente.

### Validation, décharge, archivage, recherche

- Écran de validation : marquer des courriers comme traités (clôture des imputations).
- Courrier de départ : intégration de la décharge signée, le courrier passe à « Déchargé » puis est archivé.
- Recherche dans le fonds des courriers traités et archivés : plein texte sur l'objet, la description, la référence et le numéro d'enregistrement, avec le sens (arrivée, départ, interne), le correspondant et le destinataire.
- Statuts d'un courrier : rédaction, rédigé, déchargé, traité.

### Tableau de bord Docu-Courriers

Tableau de bord personnalisable avec des zones telles que : alertes (retards, courriers sans imputation), files de travail, synthèse, flux entrées/sorties, répartition (par type, statut, correspondant, service), retards, délais de traitement, charge par agent et par service. Les chiffres affichés dépendent du périmètre de suivi accordé à l'utilisateur. Tant qu'aucune permission de suivi n'est attribuée au rôle, le tableau reste vide.

### Permissions de suivi du courrier

Deux permissions alternatives ouvrent le même écran de suivi avec un périmètre différent, déterminé par le serveur : « suivi permanent » (tous les courriers) ou « suivi des courriers DC » (uniquement les courriers où l'utilisateur porte une imputation). Sans l'une d'elles, l'écran est inaccessible.

### Paramétrage du courrier

Organigramme des services et directions (le rôle du destinataire détermine son rattachement), catégories de correspondants et correspondants, types d'imputation, types de courrier départ. Certains écrans de paramétrage (natures, objets types et durées de suivi, confidentialités du courrier) sont masqués du menu par défaut.

## Sécurité, droits et traçabilité

- **Accès par menu** : un rôle détermine les écrans visibles de chaque utilisateur. Les accès sont contrôlés côté serveur.
- **Droits par type de document**, par utilisateur ou par rôle, avec des niveaux de permission (consultation, modification, administration, archivistique, et refus).
- **Droits par document**, nominatifs ou par groupe.
- **Niveaux de confidentialité** ordonnés : la recherche et l'accès tiennent compte du niveau de l'utilisateur.
- **Authentification** par identifiant et mot de passe, avec changement de mot de passe. Les mots de passe sont stockés hachés.
- **Intégrité** : un document peut être scellé par une signature numérique de l'application (clé propre à l'installation) et son intégrité vérifiée. Ne pas présenter cela comme une signature électronique juridique ou un horodatage certifié.
- **Traçabilité** : historique des actions sur un document, journal des actions sur le courrier, journaux d'audit des modifications de données et de navigation.
- **Notifications** dans l'application (cloche) pour les imputations, échéances et décisions d'accès.

## Déploiement

- DocuPro s'installe sur un serveur de l'organisation, avec une base de données PostgreSQL et un service de file de tâches (Redis). Un guide de déploiement sur serveur Windows existe, ainsi qu'un guide d'installation de l'agent de numérisation sur le poste de scan.
- Pour le mode d'hébergement, la mise en route et l'accompagnement proposés à un client donné, renvoyer vers la démonstration. Ne rien affirmer d'autre.

## Outils gratuits du site

Six outils, sans inscription, calculés dans le navigateur. Ils sont indicatifs et ne remplacent ni l'application ni un avis professionnel.

- Intercalaires à QR : /outils/intercalaires-qr
- Durée d'utilité administrative : /outils/duree-utilite-administrative
- Bordereau de versement et d'élimination : /outils/bordereau-versement-elimination
- Accusé de réception de courrier : /outils/accuse-reception-courrier
- Plan de classement et nomenclature : /outils/nomenclature-plan-classement
- Volumétrie de numérisation : /outils/volumetrie-numerisation

Les adresses complètes figurent dans la section « Outils gratuits du site » des instructions. Les résultats de ces outils sont des aides au calcul ou à la rédaction : l'utilisateur les relit et les valide.

## Démonstration et contact

- Pour voir DocuPro en situation, réserver une démonstration depuis la page de contact du site (calendrier en ligne).
- Coordonnées (téléphone, WhatsApp, e-mail, ville) : voir la section « Contacts » des instructions. Ne pas écrire de numéro ou d'adresse de mémoire.
- Un client existant se connecte à l'application par l'adresse de connexion indiquée dans la section « Contacts ».
- Pour toute question de prix, de devis, de délai de mise en route ou de besoin particulier : démonstration ou échange avec l'équipe.

## Éditeur

DocuPro est édité par Alliance Consultants, société basée à Abidjan (Côte d'Ivoire). Les mentions légales du site donnent les détails. Ne pas ajouter d'information sur l'éditeur au-delà de ce qui figure dans les mentions légales.

## Limites connues et points à ne pas promettre

Cette section prime sur tout le reste.

- **Prix, tarifs, offres, remises, essais gratuits** : aucun. Renvoyer vers la démonstration ou l'équipe.
- **Délais** de mise en route, de migration ou de traitement : aucun.
- **Intercalaires à QR et OCR à l'acquisition** : non proposés à l'écran d'acquisition actuel (traitement sans intercalaire, sans OCR ni découpage, indexation manuelle ensuite). Le mode existe côté serveur mais ne pas le promettre. Ne pas dire que DocuPro lit les QR ou découpe automatiquement les lots à l'acquisition. La génération d'intercalaires et l'outil gratuit restent décrits tels quels.
- **Chiffres de performance ou de volume** (documents par heure, taux d'OCR, capacité de stockage, nombre d'utilisateurs) : aucun.
- **Certifications, normes, lois et conformité légale ou réglementaire** : ne rien affirmer. DocuPro fournit des outils (règles de conservation, traçabilité, droits) ; la conformité dépend des règles de l'organisation. Ne pas dire que DocuPro est « conforme » à un texte ou une norme.
- **Signature électronique, horodatage certifié, valeur probante** : non proposés. Le scellement d'intégrité de l'application n'est pas une signature électronique juridique.
- **Fonctions prévues ou non terminées** : ne pas les annoncer. En particulier, ne pas promettre : un moteur de workflow, la gestion des prêts de dossiers physiques (au-delà de la communication de documents), l'application mobile native, un filtre de période opérationnel sur le tableau de bord Docu-Archives, des exports du tableau de bord Docu-Courriers, l'écran de demandes d'accès aux documents.
- **Intégrations** avec d'autres logiciels (messagerie, ERP, annuaires, signature) : aucune n'est documentée. Ne pas en annoncer.
- **Reprise de données** d'un ancien système : chantier à étudier cas par cas, pas de promesse. Renvoyer vers l'équipe.
- **Extraction assistée par IA du courrier** : optionnelle, dépend de la configuration, et son résultat doit être vérifié. Ne pas promettre de fiabilité.
- **Langues** : l'interface de l'application est en français. Ne pas promettre d'autres langues.
- **Destruction physique** : DocuPro gère l'état « épuré » d'un document, pas la destruction physique du papier.
- **Hébergement, sauvegarde, disponibilité, support** : ne rien promettre. Renvoyer vers l'équipe.
- **Clients, références, comparaisons avec des concurrents** : ne rien citer.
- **Conseil juridique, fiscal ou réglementaire** : non. Les outils gratuits sont indicatifs.
