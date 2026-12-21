import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "recherche-et-export",
  title: "Recherche, fiche et export",
  metaTitle: "Recherche de documents, fiche document et export",
  summary:
    "Retrouvez vos documents par mots-clés et filtres, ouvrez leur fiche détaillée, exportez les résultats en Excel, CSV, PDF ou Word et naviguez avec Ctrl+K.",
  intro:
    "Une fois les documents archivés, il faut les retrouver vite. La recherche combine un texte libre (libellé, référence) et des filtres ; les résultats s'exportent et chaque document a sa fiche détaillée. Une palette de commandes, ouverte par Ctrl+K, permet en plus de se rendre directement à un écran. Seuls les documents que vous avez le droit de consulter apparaissent dans les résultats.",
  features: [
    {
      slug: "recherche-multicritere",
      title: "Recherche multicritère",
      h1: "Recherche de documents : texte libre et filtres combinés",
      metaTitle: "Recherche de documents : texte libre et filtres",
      summary:
        "Cherchez dans le libellé et la référence des documents, puis affinez par type, dossier, plan de classement, type de fichier et dates. Triez et paginez.",
      intro:
        "L'écran Recherche de Docu-Archives réunit une grande barre de recherche et des filtres avancés. Vous tapez des mots, vous ajoutez des critères, et le tableau de résultats se met à jour. Les critères appliqués s'affichent en puces que l'on retire une à une. Chaque résultat ouvre la [fiche du document](/wiki/recherche-et-export/fiche-d-un-document), et le tableau peut être [exporté](/wiki/recherche-et-export/export-des-resultats).",
      enBref:
        "La barre de recherche porte sur le libellé et la référence des documents ; son indication à l'écran cite aussi le texte OCR, mais le traitement actuel de l'acquisition n'applique pas d'OCR. Les filtres avancés ajoutent le type de document, le dossier, le plan de classement, le type de fichier et une plage de dates. Vos droits d'accès s'appliquent : un document que vous ne pouvez pas consulter n'apparaît pas.",
      sections: [
        {
          title: "Les critères disponibles",
          body: [
            [
              "Texte libre : recherche dans le libellé et la référence.",
              "Type de document, dossier, plan de classement : choix dans les référentiels de l'organisation.",
              "Type de fichier : filtre sur le format du document.",
              "Date du document : une plage « Du … Au … ».",
            ],
            "La recherche ne part qu'au clic sur « Rechercher » ou à la touche Entrée, pas à chaque frappe.",
          ],
        },
        {
          title: "Lire les résultats",
          body: [
            "Le titre du tableau indique le nombre de résultats. Les colonnes Libellé, Type de document, Enregistré le, Dossier et Plan de classement se trient d'un clic, et la pagination propose plusieurs tailles de page. Les critères, le tri et la page sont conservés dans l'adresse : en revenant d'une fiche, vous retrouvez votre recherche.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Consulter › Recherche",
      status: "disponible",
      actions: [
        {
          title: "Rechercher par mots-clés",
          goal: "Retrouver un document à partir de mots de son libellé, ou de sa référence.",
          input: "Un ou plusieurs mots dans la barre de recherche.",
          output: "La liste des documents correspondants que vous avez le droit de consulter.",
        },
        {
          title: "Affiner avec les filtres avancés",
          goal: "Réduire les résultats par type, dossier, plan de classement, type de fichier ou période.",
          input: "Un ou plusieurs filtres, seuls ou combinés au texte libre.",
          output: "Un tableau réduit et des puces qui rappellent les filtres actifs.",
        },
        {
          title: "Retirer un filtre ou tout effacer",
          goal: "Élargir la recherche sans repartir de zéro.",
          input: "Un clic sur la croix d'une puce, sur « Tout effacer » ou sur « Réinitialiser ».",
          output: "Le tableau est recalculé avec les critères restants.",
        },
        {
          title: "Trier et paginer les résultats",
          goal: "Ordonner les résultats et naviguer dans une longue liste.",
          input: "Un clic sur l'en-tête d'une colonne, puis le choix de la page ou de sa taille.",
          output: "Un tableau trié et paginé, dont l'état est conservé dans l'adresse de la page.",
        },
        {
          title: "Ouvrir un document depuis les résultats",
          goal: "Consulter le détail d'un document trouvé.",
          input: "Un clic sur le libellé du document.",
          output: "La fiche du document, avec son aperçu et ses informations.",
        },
      ],
      faq: [
        {
          q: "La recherche porte-t-elle sur le contenu des documents ?",
          a: "Elle porte sur le libellé et la référence. Le texte lu par OCR n'est pris en compte que lorsqu'il existe, et le traitement actuel de l'acquisition n'applique pas d'OCR. Pour poser une question en langage courant, voir la [recherche IA](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions).",
        },
        {
          q: "Pourquoi un document que je cherche n'apparaît-il pas ?",
          a: "Seuls les documents que vous avez le droit de consulter sont listés. Un droit manquant ou une confidentialité plus élevée que votre habilitation masque le document.",
        },
        {
          q: "Comment retrouver ma recherche après avoir ouvert une fiche ?",
          a: "Le bouton de retour de la fiche ramène à la liste avec les mêmes critères, le même tri et la même page.",
        },
      ],
      related: [
        "recherche-et-export/export-des-resultats",
        "recherche-et-export/fiche-d-un-document",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "export-des-resultats",
      title: "Export des résultats",
      h1: "Export des résultats de recherche en Excel, CSV, PDF ou Word",
      metaTitle: "Export des résultats en Excel, CSV, PDF et Word",
      summary:
        "Exportez la liste des documents trouvés en Excel, CSV, PDF ou Word : le fichier reflète exactement les critères et le tri affichés dans la recherche.",
      intro:
        "Depuis l'écran de [recherche](/wiki/recherche-et-export/recherche-multicritere), le menu Exporter produit un fichier à partir des résultats. Vous choisissez le format voulu parmi quatre : Excel, CSV, PDF ou Word. Le fichier reflète les filtres et le tri en cours, ce qui permet de partager ou d'archiver une liste précise.",
      enBref:
        "Le menu Exporter propose Excel, CSV, PDF et Word. L'export reprend les critères et le tri de votre recherche. Il est désactivé tant qu'il n'y a aucun résultat.",
      sections: [
        {
          title: "Quel format choisir",
          body: [
            [
              "Excel et CSV : pour retravailler la liste dans un tableur.",
              "PDF : pour une liste prête à imprimer ou à transmettre.",
              "Word : pour insérer la liste dans un document de travail.",
            ],
          ],
        },
        {
          title: "À savoir",
          body: [
            "L'export dépend de vos droits : il ne contient que des documents que la recherche vous montre. Les écrans de paramétrage (plan de classement, dossiers, types de document) proposent aussi leur propre export.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Consulter › Recherche",
      status: "disponible",
      actions: [
        {
          title: "Exporter les résultats en Excel",
          goal: "Obtenir la liste dans un classeur à retravailler.",
          input: "Le choix « Excel » dans le menu Exporter.",
          output: "Un fichier téléchargé reprenant les résultats affichés.",
          prereq: "Une recherche qui donne au moins un résultat.",
        },
        {
          title: "Exporter les résultats en CSV",
          goal: "Obtenir une liste en texte brut, facile à importer dans un autre outil.",
          input: "Le choix « CSV » dans le menu Exporter.",
          output: "Un fichier CSV téléchargé.",
          prereq: "Une recherche qui donne au moins un résultat.",
        },
        {
          title: "Exporter les résultats en PDF",
          goal: "Obtenir une liste prête à imprimer ou à envoyer.",
          input: "Le choix « PDF » dans le menu Exporter.",
          output: "Un fichier PDF téléchargé.",
          prereq: "Une recherche qui donne au moins un résultat.",
        },
        {
          title: "Exporter les résultats en Word",
          goal: "Obtenir la liste dans un document à compléter.",
          input: "Le choix « Word » dans le menu Exporter.",
          output: "Un document Word téléchargé.",
          prereq: "Une recherche qui donne au moins un résultat.",
        },
        {
          title: "Exporter une sélection précise",
          goal: "Obtenir seulement les documents d'un dossier, d'un type ou d'une période.",
          input: "Des filtres appliqués avant l'export, ainsi que le tri voulu.",
          output: "Un fichier limité aux documents filtrés, dans l'ordre choisi.",
        },
      ],
      faq: [
        {
          q: "Que contient le fichier exporté ?",
          a: "Les documents que la recherche affiche, selon les critères et le tri en cours. L'export suit donc ce que vous voyez à l'écran.",
        },
        {
          q: "Pourquoi le bouton Exporter est-il grisé ?",
          a: "Parce que la recherche ne donne aucun résultat. Élargissez les critères, voir la fiche [recherche multicritère](/wiki/recherche-et-export/recherche-multicritere).",
        },
        {
          q: "Peut-on exporter le contenu des documents eux-mêmes ?",
          a: "L'export produit une liste de documents. Pour obtenir un fichier, ouvrez la [fiche du document](/wiki/recherche-et-export/fiche-d-un-document) et utilisez la visionneuse.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "fiche-d-un-document",
      title: "Fiche d'un document",
      h1: "Fiche d'un document : informations, droits, cycle de vie et historique",
      metaTitle: "Fiche d'un document : onglets, droits et historique",
      summary:
        "Ouvrez la fiche d'un document pour consulter ses informations, l'aperçu, le cycle de vie, les accès, l'intégrité, les versions et l'historique.",
      intro:
        "Un clic sur un résultat de la [recherche](/wiki/recherche-et-export/recherche-multicritere) ouvre la fiche du document. En haut, un bouton ouvre l'aperçu et des badges rappellent vos droits sur le document et son éventuel gel. En dessous, des onglets regroupent les informations, l'indexation, le cycle de vie, les accès, la sécurité, les versions et l'historique.",
      enBref:
        "La fiche affiche d'abord l'onglet Information, avec le libellé, le type, le dossier, le plan de classement, la confidentialité et les métadonnées. Les autres onglets dépendent de vos droits : certains ne s'affichent qu'à partir d'un niveau de modification. Les règles de conservation relèvent du [cycle de vie documentaire](/wiki/cycle-de-vie-documentaire/regles-de-conservation).",
      sections: [
        {
          title: "Les onglets de la fiche",
          body: [
            [
              "Information : libellé, type, date d'enregistrement, dossier, plan de classement, niveau de confidentialité et métadonnées renseignées.",
              "Indexation : modification des informations de description (selon vos droits).",
              "Cycle de vie : règle de conservation du type, durées, échéances, sort final et mode de destruction.",
              "Accès par utilisateur et Accès par profil : droits accordés nommément au document, voir [droits par document](/wiki/gouvernance-et-securite/droits-par-document).",
              "Sécurité et conformité : empreinte, vérification d'intégrité et cachet du serveur, voir [intégrité et scellement](/wiki/gouvernance-et-securite/integrite-et-scellement).",
              "Versions : liste des versions et dépôt d'une nouvelle version PDF, voir [versions et restauration](/wiki/espaces-et-editeur/versions-et-restauration).",
              "Historique : journal des consultations et des modifications.",
            ],
          ],
        },
        {
          title: "Aperçu du document",
          body: [
            "Le bouton « Visualiser le document » ouvre un volet avec la visionneuse : vignettes, zoom, rotation, recherche dans le texte, impression, téléchargement et plein écran. Pour un document rédigé dans l'éditeur, le bouton devient « Ouvrir le document » et ouvre l'éditeur.",
          ],
        },
      ],
      modules: ["docu-archives", "socle"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Consulter › Recherche",
      status: "disponible",
      actions: [
        {
          title: "Consulter les informations et les métadonnées",
          goal: "Connaître le rangement et la description d'un document d'un coup d'œil.",
          output: "Le libellé, le type, la date d'enregistrement, le dossier, le plan, la confidentialité et le nombre de métadonnées renseignées.",
        },
        {
          title: "Visualiser le document",
          goal: "Lire le document sans quitter la fiche.",
          output: "Un aperçu avec zoom, rotation, recherche dans le texte, impression, téléchargement et plein écran.",
        },
        {
          title: "Modifier l'indexation du document",
          goal: "Corriger le libellé, le rangement ou les métadonnées.",
          input: "Les nouvelles valeurs dans l'onglet Indexation.",
          output: "Le message « Indexation enregistrée » et le retour à l'onglet Information.",
          prereq: "Un niveau de droit de modification sur le document.",
        },
        {
          title: "Consulter le cycle de vie du document",
          goal: "Voir la règle de conservation applicable, les échéances et le sort final prévu.",
          output: "La règle du type, les durées d'utilité administrative et de conformité, les échéances calculées et le mode de destruction.",
          prereq: "Une règle de conservation doit être associée au type du document.",
        },
        {
          title: "Gérer les accès au document",
          goal: "Accorder ou retirer un droit nominatif sur le document, pour un utilisateur ou un profil.",
          input: "Un utilisateur ou un profil, un niveau de droit et, au besoin, une période.",
          output: "Le droit apparaît dans la liste et peut être retiré.",
          prereq: "Le droit de gérer les accès du document.",
        },
        {
          title: "Vérifier l'intégrité et déposer une version",
          goal: "S'assurer que le fichier n'a pas été altéré, et ajouter une nouvelle version PDF si nécessaire.",
          output: "Un verdict de vérification, le cachet du serveur et la liste des versions.",
          prereq: "Un niveau de droit de modification, et un niveau archivistique pour apposer un cachet.",
        },
        {
          title: "Consulter l'historique",
          goal: "Savoir qui a consulté ou modifié le document, et quand.",
          output: "Un journal daté des événements sur le document.",
        },
      ],
      faq: [
        {
          q: "Pourquoi certains onglets sont-ils absents ?",
          a: "L'onglet Indexation n'apparaît qu'avec un niveau de droit de modification, et les actions des onglets Versions et Sécurité dépendent aussi de votre niveau sur le document.",
        },
        {
          q: "Que signifie le badge « Gelé » ?",
          a: "Il signale un document gelé : il n'est notamment pas proposé à la [communication](/wiki/pret-et-communication/communiquer-un-document).",
        },
        {
          q: "Que se passe-t-il si le fichier est introuvable ?",
          a: "La fiche affiche « Aucun aperçu » et reste consultable : les informations, les accès et l'historique demeurent disponibles.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/integrite-et-scellement",
      ],
    },
    {
      slug: "recherche-globale-et-raccourcis",
      title: "Recherche globale et raccourcis",
      h1: "Recherche globale et raccourcis clavier : la palette Ctrl+K",
      metaTitle: "Recherche globale et raccourci clavier Ctrl+K",
      summary:
        "Ouvrez la palette de commandes avec Ctrl+K (⌘K sur Mac) pour aller à un écran ou lancer une action en quelques frappes, selon vos droits dans DocuPro.",
      intro:
        "La barre supérieure de DocuPro contient un déclencheur « Aller à un écran ». Un clic dessus, ou le raccourci Ctrl+K (⌘K sur Mac), ouvre une palette de commandes : vous tapez quelques lettres, la liste se filtre, Entrée ouvre l'écran. C'est la manière la plus rapide de naviguer, par exemple vers la [recherche de documents](/wiki/recherche-et-export/recherche-multicritere) ou l'[acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot).",
      enBref:
        "La palette cherche parmi les écrans et les actions de l'application, pas dans le contenu des documents. Elle reconnaît aussi des mots proches des libellés et n'affiche que ce que votre rôle vous permet d'ouvrir. Sur téléphone, une icône de loupe remplace le faux champ.",
      sections: [
        {
          title: "Ce que contient la palette",
          body: [
            [
              "Des actions : démarrer un nouveau lot, générer des intercalaires, rechercher des documents.",
              "Les écrans du menu auxquels votre rôle donne accès, classés par section.",
              "Des commandes de compte : Mon profil et Déconnexion.",
            ],
          ],
        },
        {
          title: "Au clavier",
          body: [
            "Ctrl+K ou ⌘K ouvre la palette. Les flèches haut et bas parcourent les résultats, Entrée ouvre celui qui est sélectionné et Échap ferme la fenêtre. Le nombre de résultats est annoncé aux lecteurs d'écran.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["utilisateur"],
      menu: "Barre supérieure › Aller à un écran",
      status: "disponible",
      actions: [
        {
          title: "Ouvrir la palette de commandes",
          goal: "Accéder à la navigation rapide depuis n'importe quel écran.",
          input: "Le raccourci Ctrl+K (⌘K sur Mac), ou un clic sur « Aller à un écran » dans la barre supérieure.",
          output: "Une fenêtre avec un champ « Rechercher une page ou une action… ».",
        },
        {
          title: "Aller à un écran par son nom",
          goal: "Ouvrir un écran sans parcourir le menu.",
          input: "Quelques lettres du libellé ou un mot proche (par exemple « prêt », « scan », « QR »).",
          output: "La liste des écrans correspondants que votre rôle permet d'ouvrir.",
        },
        {
          title: "Lancer une action courante",
          goal: "Démarrer directement un nouveau lot, générer des intercalaires ou rechercher des documents.",
          input: "Le nom de l'action dans la palette.",
          output: "L'écran correspondant s'ouvre.",
        },
        {
          title: "Naviguer et valider au clavier",
          goal: "Utiliser la palette sans souris.",
          input: "Flèches haut et bas, Entrée pour ouvrir, Échap pour fermer.",
          output: "L'écran choisi s'ouvre, ou la palette se ferme.",
        },
        {
          title: "Se déconnecter ou ouvrir son profil",
          goal: "Accéder aux commandes de compte sans passer par le menu utilisateur.",
          input: "« Mon profil » ou « Déconnexion » dans la palette.",
          output: "Le profil s'ouvre, ou la session se ferme.",
        },
      ],
      faq: [
        {
          q: "La palette recherche-t-elle dans mes documents ?",
          a: "Non, elle cherche des écrans et des actions. Pour chercher un document, utilisez la [recherche multicritère](/wiki/recherche-et-export/recherche-multicritere).",
        },
        {
          q: "Pourquoi un écran n'apparaît-il pas dans la palette ?",
          a: "Parce que votre rôle ne donne pas accès à cet écran : la palette applique les mêmes droits que le menu.",
        },
        {
          q: "Comment l'ouvrir sur un téléphone ?",
          a: "Par l'icône de loupe de la barre supérieure, qui remplace le champ « Aller à un écran » sur petit écran.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
  ],
};
