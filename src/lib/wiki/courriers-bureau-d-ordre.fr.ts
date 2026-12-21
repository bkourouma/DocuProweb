import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "courriers-bureau-d-ordre",
  title: "Courriers et bureau d'ordre",
  metaTitle: "Bureau d'ordre : enregistrer et suivre le courrier",
  summary:
    "Enregistrez le courrier arrivé et de départ, numérisez-le, joignez la décharge signée et retrouvez chaque courrier archivé avec Docu-Courriers.",
  intro:
    "Docu-Courriers prend en charge le bureau d'ordre : enregistrement du courrier arrivé avec un numéro automatique, file des documents scannés, courrier de départ numéroté par type et intégration de la décharge signée. Une fois traités, les courriers sont archivés et restent retrouvables par une recherche plein texte. Chaque courrier a sa fiche, avec ses imputations, ses fichiers et son échéance. La circulation interne (imputation, parapheur, suivi) est décrite dans [imputation et parapheur](/wiki/imputation-et-parapheur/imputer-un-courrier).",
  features: [
    {
      slug: "enregistrer-un-courrier-arrive",
      title: "Enregistrer un courrier arrivé",
      h1: "Enregistrer un courrier arrivé au bureau d'ordre",
      metaTitle: "Enregistrer un courrier arrivé : bureau d'ordre",
      summary:
        "Enregistrez un courrier arrivé avec un numéro automatique, son expéditeur, son destinataire, ses copies et le PDF numérisé. Saisie assistée par IA en option.",
      intro:
        "L'écran « Enregistrement » est le point d'entrée du courrier arrivé. L'agent du bureau d'ordre y renseigne le courrier, joint le PDF numérisé et choisit le destinataire. Le numéro d'enregistrement est proposé automatiquement. Une saisie automatique par IA, facultative, peut pré-remplir le formulaire à partir du document.",
      enBref:
        "Un formulaire en trois sections, un numéro d'enregistrement proposé automatiquement et un PDF joint. Le destinataire principal est ensuite chargé de contrôler le courrier. L'IA peut proposer des champs, mais c'est toujours vous qui validez.",
      sections: [
        {
          title: "Les sections du formulaire",
          body: [
            [
              "Identification du courrier : objet, date du courrier, date d'enregistrement et numéro d'enregistrement.",
              "Expéditeur et destinataire : référence de l'expéditeur, entité externe (le correspondant), destinataire et personnes en copie.",
              "Pièce jointe et description : le courrier numérisé en PDF et un résumé libre.",
            ],
            "Si le document vient de la file des documents scannés, il est déjà rattaché au formulaire : voir [documents scannés et agent de numérisation](/wiki/courriers-bureau-d-ordre/documents-scannes-et-agent-de-numerisation).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre"],
      menu: "Docu-Courriers › Traiter › Enregistrement",
      status: "disponible",
      actions: [
        {
          title: "Saisir l'identification du courrier",
          goal: "Décrire le courrier reçu : son objet, sa date et son numéro d'enregistrement.",
          input:
            "L'objet, la date du courrier (obligatoire), la date d'enregistrement et, si besoin, un autre numéro à la place de celui proposé.",
          output:
            "Un numéro d'enregistrement pré-calculé, que le système génère aussi si le champ est laissé vide.",
        },
        {
          title: "Choisir l'expéditeur et le destinataire",
          goal: "Indiquer d'où vient le courrier et qui doit le traiter.",
          input:
            "La référence de l'expéditeur, l'entité externe expéditrice (créable à la volée avec le bouton « Créer un expéditeur ») et le destinataire (un rôle destinataire) : ces trois champs sont obligatoires. Les personnes en copie sont facultatives.",
          output:
            "Le courrier est adressé au destinataire principal, et les personnes en copie reçoivent une imputation « En Copie ».",
          prereq:
            "Les entités externes et les rôles destinataires sont paramétrés dans l'administration.",
        },
        {
          title: "Joindre le courrier numérisé",
          goal: "Rattacher au courrier son PDF numérisé et un résumé.",
          input:
            "Le fichier PDF (seuls les PDF sont acceptés) et une description facultative.",
          output:
            "Le PDF est conservé avec le courrier et apparaît dans l'onglet « Fichiers » de sa fiche.",
        },
        {
          title: "Activer la saisie automatique par IA",
          goal: "Gagner du temps en laissant l'IA proposer l'objet, la date, l'expéditeur ou le résumé à partir du document.",
          input:
            "Cochez « Saisie automatique par IA », puis déposez le courrier à analyser (PDF ou image, taille limitée).",
          output:
            "Les champs pré-remplis portent la mention « IA ». Un champ illisible reste vide plutôt qu'inventé, et un expéditeur absent des correspondants enregistrés est signalé.",
          prereq:
            "Option facultative, disponible selon la configuration de votre organisation. Vérifiez chaque champ avant d'enregistrer.",
          status: "deploiement",
        },
        {
          title: "Enregistrer le courrier",
          goal: "Créer le courrier et le transmettre à son destinataire.",
          output:
            "Le courrier est créé avec son statut de départ « Rédaction » et sa pièce jointe, puis il apparaît dans la file « Courriers arrivés » de son destinataire.",
        },
      ],
      faq: [
        {
          q: "Le numéro d'enregistrement est-il automatique ?",
          a: "Oui. Il est proposé dès l'ouverture du formulaire. Si vous laissez le champ vide, le système en génère un à la création.",
        },
        {
          q: "L'IA remplit-elle le formulaire à ma place ?",
          a: "Non. La saisie automatique est facultative : elle propose des valeurs, signalées « IA », que vous relisez et corrigez avant d'enregistrer.",
        },
        {
          q: "Peut-on enregistrer un courrier sans PDF ?",
          a: "Non, le courrier numérisé est obligatoire pour un courrier arrivé saisi directement. Un document déjà déposé dans la file des documents scannés est rattaché automatiquement.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/documents-scannes-et-agent-de-numerisation",
        "imputation-et-parapheur/controle-des-courriers-arrives",
        "administration-et-utilisateurs/organigramme-et-entites-externes",
      ],
    },
    {
      slug: "documents-scannes-et-agent-de-numerisation",
      title: "Documents scannés et agent de numérisation",
      h1: "Documents scannés : file de numérisation et agent de scan",
      metaTitle: "Documents scannés : file et agent de numérisation",
      summary:
        "Les scans déposés par l'agent de numérisation ou à la main arrivent dans une file, prêts à être enregistrés comme courrier en un clic.",
      intro:
        "L'écran « Documents scannés » regroupe les courriers numérisés qui attendent d'être enregistrés. Ils y arrivent de deux façons : par un agent installé sur le poste de scan, ou par un dépôt manuel. Le bouton « Enregistrer » ouvre le formulaire d'enregistrement avec le scan déjà rattaché.",
      enBref:
        "Un agent surveille le dossier où votre scanner dépose ses fichiers et les envoie dans la file. Vous pouvez aussi déposer des fichiers à la main. Un clic sur « Enregistrer » ouvre le formulaire de [l'enregistrement d'un courrier arrivé](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive).",
      sections: [
        {
          title: "Comment les scans arrivent dans la file",
          body: [
            [
              "Par l'agent de numérisation : installé sur le poste de scan, il surveille le dossier où le scanner écrit ses fichiers et envoie chaque fichier terminé dans la file. Plus rien n'est à téléverser à la main.",
              "Par dépôt manuel : un bouton « Déposer un document » accepte plusieurs fichiers à la fois (PDF, JPG, PNG, TIFF).",
            ],
            "Après un envoi réussi, l'agent range le fichier dans un sous-dossier daté et ne le renvoie plus. Un fichier refusé est mis à part avec un fichier texte qui en donne le motif.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "agent-numerisation"],
      menu: "Docu-Courriers › Traiter › Documents scannés",
      status: "disponible",
      actions: [
        {
          title: "Installer l'agent sur le poste de scan",
          goal: "Faire arriver automatiquement les scans dans la file, sans les téléverser un par un.",
          input:
            "L'adresse du serveur DocuPro, une clé de service posée une fois à l'installation, le nom du poste et, si besoin, un autre dossier à surveiller.",
          output:
            "Chaque fichier numérisé est envoyé dans la file « Documents scannés ». L'agent n'a ni compte utilisateur ni accès aux autres écrans.",
          prereq:
            "Un poste Windows relié au serveur, et un administrateur qui a posé la clé de service côté serveur.",
          profiles: ["agent-numerisation", "administrateur"],
        },
        {
          title: "Déposer un document à la main",
          goal: "Ajouter à la file un scan qui ne passe pas par l'agent.",
          input: "Un ou plusieurs fichiers PDF, JPG, PNG ou TIFF.",
          output:
            "Les fichiers apparaissent dans la liste « Documents en attente ». Si un dépôt échoue, l'écran indique quels fichiers et pourquoi.",
        },
        {
          title: "Consulter un scan",
          goal: "Vérifier le contenu d'un scan avant de l'enregistrer.",
          output:
            "Un aperçu intégré s'ouvre sans quitter l'écran. Si le fichier est introuvable, un message l'indique clairement.",
        },
        {
          title: "Enregistrer le scan comme courrier",
          goal: "Transformer un scan en courrier arrivé sans ressaisir le fichier.",
          output:
            "Le formulaire d'enregistrement s'ouvre avec un bandeau « Document scanné rattaché ». Une fois le courrier enregistré, le scan sort de la file.",
        },
        {
          title: "Rafraîchir la file",
          goal: "Voir les derniers scans arrivés.",
          output:
            "La liste (nom du fichier, date de numérisation) est mise à jour. Si l'actualisation échoue, l'écran prévient que la liste affichée peut ne plus être à jour.",
        },
      ],
      faq: [
        {
          q: "Faut-il un agent pour utiliser les documents scannés ?",
          a: "Non. L'agent évite le dépôt manuel, mais vous pouvez toujours déposer vos fichiers directement depuis l'écran.",
        },
        {
          q: "Quels formats sont acceptés ?",
          a: "PDF, JPG, PNG et TIFF.",
        },
        {
          q: "L'agent supprime-t-il mes fichiers ?",
          a: "Non. Après l'envoi, il les déplace dans un sous-dossier daté du poste ; ils ne sont pas effacés.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "acquisition-et-ocr/acquisition-par-lot",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
    {
      slug: "courrier-de-depart-et-decharge",
      title: "Courrier de départ et décharge",
      h1: "Courrier de départ numéroté et intégration de la décharge signée",
      metaTitle: "Courrier de départ et décharge signée",
      summary:
        "Créez un courrier de départ numéroté par type, lié au courrier reçu, puis intégrez la décharge signée : le courrier passe en Déchargé et est archivé.",
      intro:
        "Deux écrans couvrent le courrier sortant : « Courrier de départ » pour créer la réponse, « Intégration décharge » pour rattacher la preuve de remise signée. Le numéro est attribué par type de courrier de départ. La décharge clôt le courrier : il passe en « Déchargé », puis il est archivé.",
      enBref:
        "Vous créez le courrier de départ avec un numéro proposé selon son type. Vous pouvez le lier à un courrier arrivé, qui est alors archivé. Plus tard, le scan de la décharge signée clôt le courrier de départ.",
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre"],
      menu: "Docu-Courriers › Expédier › Courrier de départ",
      status: "disponible",
      actions: [
        {
          title: "Créer un courrier de départ",
          goal: "Enregistrer un courrier sortant avec son numéro.",
          input:
            "L'objet et la date (obligatoires), le type de courrier de départ, le numéro de référence (proposé selon le type, généré s'il est vide), le destinataire externe et le PDF à envoyer (facultatif).",
          output:
            "Un courrier de départ numéroté, dont le rédacteur est l'utilisateur connecté.",
          prereq: "Les types de courrier de départ sont paramétrés dans l'administration.",
        },
        {
          title: "Lier le départ à un courrier reçu",
          goal: "Relier la réponse au courrier arrivé auquel elle répond.",
          input:
            "Choisissez le destinataire externe, puis l'un des courriers déjà enregistrés pour ce correspondant.",
          output:
            "Après confirmation, le courrier lié est archivé, donc clos, à la création du départ.",
        },
        {
          title: "Intégrer la décharge signée",
          goal: "Rattacher au courrier de départ la preuve scannée de sa remise.",
          input:
            "Le courrier de départ concerné (la liste ne propose que ceux sans décharge) et le scan de la décharge signée, au format PDF.",
          output:
            "La pièce est marquée « Décharge signée » dans les fichiers du courrier.",
          prereq: "Le courrier de départ a été envoyé et la décharge scannée.",
        },
        {
          title: "Clore le courrier par la décharge",
          goal: "Terminer le circuit du courrier de départ.",
          output:
            "Après confirmation, le courrier passe en « Déchargé » puis est archivé. Il sort de la liste des départs en attente de décharge.",
        },
      ],
      faq: [
        {
          q: "Comment est numéroté un courrier de départ ?",
          a: "Chaque type de courrier de départ a sa propre numérotation. Le numéro est proposé automatiquement et généré à la création s'il reste vide.",
        },
        {
          q: "Que devient le courrier arrivé auquel je réponds ?",
          a: "Si vous le liez au départ, il est archivé à la création du départ. L'écran vous demande de le confirmer avant.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
        "courriers-bureau-d-ordre/recherche-de-courriers",
        "administration-et-utilisateurs/parametrage-des-courriers",
      ],
    },
    {
      slug: "recherche-de-courriers",
      title: "Recherche de courriers",
      h1: "Recherche de courriers traités et archivés",
      metaTitle: "Recherche de courriers : plein texte et filtres",
      summary:
        "Retrouvez les courriers traités et archivés par une recherche plein texte et des filtres : sens, statut, correspondant, nature et date du courrier.",
      intro:
        "L'écran « Recherche courrier » donne accès au fonds des courriers traités et archivés. Une recherche plein texte porte sur l'objet, la description, la référence et le numéro d'enregistrement. Des filtres affinent le résultat, et chaque ligne ouvre la [fiche du courrier](/wiki/courriers-bureau-d-ordre/fiche-d-un-courrier).",
      enBref:
        "Tapez un mot, une référence ou un numéro, puis affinez avec les filtres. Les résultats indiquent le numéro, l'objet, le sens, le correspondant, le destinataire, le statut et la date. Un clic ouvre la fiche.",
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "destinataire", "direction"],
      menu: "Docu-Courriers › Suivre › Recherche courrier",
      status: "disponible",
      actions: [
        {
          title: "Lancer une recherche plein texte",
          goal: "Retrouver un courrier à partir de quelques mots.",
          input: "Un mot ou une expression : objet, description, référence ou numéro d'enregistrement.",
          output: "La liste des courriers archivés correspondants.",
        },
        {
          title: "Affiner avec les filtres",
          goal: "Réduire les résultats à ce que vous cherchez.",
          input:
            "Le sens (Arrivée, Départ, Interne), le statut, le correspondant, la nature et la période de date du courrier.",
          output:
            "Les filtres actifs s'affichent au-dessus des résultats, et un bouton « Tout effacer » les retire.",
        },
        {
          title: "Lire les résultats",
          goal: "Identifier rapidement le bon courrier.",
          output:
            "Les colonnes : numéro d'enregistrement, objet, sens, correspondant, destinataire, statut et date.",
        },
        {
          title: "Ouvrir la fiche d'un courrier",
          goal: "Consulter le détail, les imputations et les fichiers.",
          output:
            "Un clic sur la ligne ouvre la fiche, avec un fil d'Ariane pour revenir à la liste.",
        },
        {
          title: "Réinitialiser la recherche",
          goal: "Repartir d'une recherche vide.",
          output: "Le texte et tous les filtres sont effacés.",
        },
      ],
      faq: [
        {
          q: "La recherche porte-t-elle sur les courriers en cours ?",
          a: "Non. Cet écran couvre les courriers traités et archivés. Les courriers en cours se suivent dans l'écran de suivi.",
        },
        {
          q: "Quels champs sont interrogés par la recherche plein texte ?",
          a: "L'objet, la description, la référence et le numéro d'enregistrement.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
        "imputation-et-parapheur/suivi-et-validation",
        "recherche-et-export/recherche-multicritere",
      ],
    },
    {
      slug: "fiche-d-un-courrier",
      title: "Fiche d'un courrier",
      h1: "Fiche d'un courrier : informations, imputations et fichiers",
      metaTitle: "Fiche d'un courrier : onglets et workflow",
      summary:
        "La fiche d'un courrier réunit ses informations, ses imputations et ses fichiers, avec un bandeau d'échéance, un aperçu et les actions du workflow.",
      intro:
        "Chaque courrier a une fiche en pleine page, ouverte depuis les listes de travail ou la recherche. Trois onglets y regroupent les informations du courrier, ses imputations et ses fichiers. Un bandeau signale l'échéance, et un aperçu permet de lire le document sans le télécharger.",
      enBref:
        "Onglet « Courrier » pour les informations et les actions, « Imputations » pour qui doit traiter quoi, « Fichiers » pour les pièces jointes. Le courrier suit les statuts Rédaction, Rédigé, Déchargé puis Traité.",
      sections: [
        {
          title: "Le parcours d'un courrier",
          body: [
            "Le statut d'un courrier évolue ainsi : Rédaction, Rédigé, Déchargé, puis Traité. Un courrier peut aussi être supprimé.",
            "Selon l'état du courrier, la fiche propose les actions du circuit : marquer traité, enregistrer la validation DG, décharger, enregistrer la réponse ou archiver. Voir [imputer un courrier](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "destinataire", "direction"],
      menu: "Docu-Courriers › Suivre › Recherche courrier",
      status: "disponible",
      actions: [
        {
          title: "Consulter les informations du courrier",
          goal: "Lire les données de l'onglet « Courrier ».",
          output:
            "Numéro d'enregistrement, date du courrier, date d'enregistrement, correspondant, destinataire et description.",
        },
        {
          title: "Lire le bandeau d'échéance",
          goal: "Voir d'un coup d'œil si la date butoir approche ou est dépassée.",
          output:
            "Un bandeau coloré annonce l'échéance à l'approche de la date butoir, puis le retard. Il disparaît quand le courrier est traité.",
        },
        {
          title: "Visualiser le courrier",
          goal: "Lire le document sans le télécharger.",
          output: "Un tiroir « Aperçu du courrier » affiche le fichier.",
        },
        {
          title: "Gérer les imputations",
          goal: "Savoir qui doit traiter le courrier, et ajouter ou clore une imputation.",
          output:
            "L'onglet « Imputations » liste chaque imputation avec son type, son destinataire et son état (en attente ou traitée). Vous pouvez en ajouter, les traiter ou les supprimer après confirmation.",
        },
        {
          title: "Consulter et télécharger les fichiers",
          goal: "Accéder aux pièces jointes du courrier.",
          output:
            "L'onglet « Fichiers » liste les pièces, avec aperçu et téléchargement. La décharge signée y est repérée par la mention « Décharge signée ».",
        },
        {
          title: "Faire avancer le courrier dans son circuit",
          goal: "Passer d'une étape à l'autre sans quitter la fiche.",
          output:
            "Selon l'état du courrier : « Marquer traité », « Validation DG », « Décharger », « Enregistrer la réponse » ou « Archiver ». Les actions irréversibles demandent une confirmation.",
        },
      ],
      faq: [
        {
          q: "Où voit-on l'historique des imputations ?",
          a: "Dans l'onglet « Imputations » de la fiche, qui date chaque imputation. La fiche d'imputation exportable est décrite dans la fonctionnalité « Imputer un courrier ».",
        },
        {
          q: "Peut-on rouvrir un courrier archivé ?",
          a: "Non. L'archivage clôt le courrier, et l'application prévient avant de le faire.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "imputation-et-parapheur/rappels-et-echeances",
        "courriers-bureau-d-ordre/recherche-de-courriers",
      ],
    },
  ],
};
