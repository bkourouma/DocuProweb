import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "intercalaires-et-qr",
  title: "Intercalaires QR et classement",
  metaTitle: "Intercalaires QR, plan de classement et types de document",
  summary:
    "Générez des intercalaires à QR code, structurez le plan de classement et les dossiers, et paramétrez les types de document et leurs métadonnées dans DocuPro.",
  intro:
    "Avant de numériser, il faut savoir où ranger les documents et comment les décrire. Ce domaine regroupe la génération d'intercalaires à QR code, le plan de classement avec ses dossiers, et les types de document avec leurs métadonnées. Ces référentiels alimentent ensuite l'[acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot) et la [recherche](/wiki/recherche-et-export/recherche-multicritere). Ils se paramètrent depuis le menu Réglages de Docu-Archives.",
  features: [
    {
      slug: "generer-des-intercalaires",
      title: "Générer des intercalaires",
      h1: "Intercalaires QR : générer des feuilles séparatrices à imprimer",
      metaTitle: "Intercalaires QR : générer des feuilles séparatrices",
      summary:
        "Produisez un PDF d'intercalaires à QR code, une feuille A4 par type de document, plan de classement, dossier ou lieu, à imprimer avant la numérisation.",
      intro:
        "Un intercalaire est une feuille séparatrice qui porte un QR code et le libellé de l'élément qu'il représente. Vous choisissez une catégorie, cochez les éléments voulus et DocuPro produit un PDF prêt à imprimer, avec une feuille A4 par élément. Ces feuilles s'insèrent dans les liasses papier pour repérer les ruptures entre documents. Attention : l'écran d'[acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot) actuel n'exploite pas les intercalaires ; il fonctionne sans, et le traitement par intercalaires n'y est pas proposé.",
      enBref:
        "Vous choisissez une catégorie (type de document, plan de classement, dossier, localisation ou séparateur vierge), puis les éléments à imprimer. DocuPro génère un PDF avec une feuille A4 à QR code par élément, ouvert pour impression. L'écran d'acquisition actuel n'exploite pas encore ces feuilles. Les listes proviennent des référentiels décrits dans la fiche [plan de classement et dossiers](/wiki/intercalaires-et-qr/plan-de-classement-et-dossiers).",
      sections: [
        {
          title: "Les catégories d'intercalaires",
          body: [
            "L'écran propose une colonne de catégories, la liste des éléments de la catégorie choisie et un aperçu de la feuille.",
            [
              "Type de document : une feuille par type (facture, contrat, etc.).",
              "Plan de classement : une feuille par élément du plan, avec sa place dans la hiérarchie.",
              "Dossier : une feuille par dossier.",
              "Localisation : une feuille par lieu du référentiel de géolocalisation.",
              "Séparateur vierge : une feuille unique à QR code, sans sélection.",
            ],
          ],
        },
        {
          title: "À savoir avant d'imprimer",
          body: [
            [
              "La génération reste bloquée tant qu'aucun élément n'est coché, sauf pour le séparateur vierge.",
              "Le champ « Filtrer les éléments… » aide à retrouver un élément dans une longue liste ; « Tout sélectionner » agit alors sur les résultats affichés.",
              "Le QR code encode la catégorie et l'élément : il est conçu pour être relu à la numérisation.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste", "administrateur"],
      menu: "Réglages › Paramétrage Archives › Intercalaires",
      status: "disponible",
      actions: [
        {
          title: "Choisir une catégorie d'intercalaires",
          goal: "Indiquer si les feuilles représentent des types de document, des éléments du plan de classement, des dossiers, des lieux ou un séparateur vierge.",
          input: "La catégorie, parmi celles de la colonne de gauche.",
          output: "La liste des éléments de cette catégorie, présentée avec leur hiérarchie.",
        },
        {
          title: "Sélectionner les éléments à imprimer",
          goal: "Cocher les éléments pour lesquels une feuille doit être produite.",
          input: "Les éléments cochés, avec au besoin un filtre par mot.",
          output: "Un compteur d'éléments sélectionnés et un aperçu d'une feuille.",
          prereq: "Les types, plans, dossiers ou lieux doivent avoir été créés dans le paramétrage.",
        },
        {
          title: "Générer le PDF des intercalaires",
          goal: "Produire le fichier à imprimer, une feuille A4 à QR code par élément.",
          output: "Un PDF d'intercalaires, ouvert pour impression.",
        },
        {
          title: "Générer un séparateur vierge",
          goal: "Obtenir une feuille unique à QR code qui sépare deux documents sans leur attribuer de type ni de rangement.",
          output: "Un PDF d'une seule feuille.",
        },
        {
          title: "Insérer les intercalaires dans la liasse papier",
          goal: "Placer chaque feuille imprimée au bon endroit avant de numériser, pour que la rupture entre documents soit repérable sur le papier. L'écran d'acquisition actuel n'exploite pas les intercalaires : les fichiers d'un lot y sont réunis en un seul document.",
          prereq: "Les feuilles doivent être imprimées et la liasse prête à passer au scanner.",
        },
      ],
      faq: [
        {
          q: "Que contient une feuille d'intercalaire ?",
          a: "Un QR code, la mention « INTERCALAIRE » et le libellé de l'élément. Le séparateur vierge porte un QR code sans élément associé.",
        },
        {
          q: "Les intercalaires sont-ils obligatoires pour numériser ?",
          a: "Non. L'écran d'acquisition actuel fonctionne sans intercalaire et n'exploite pas ceux que vous imprimez : les fichiers d'un lot sont réunis en un seul document. Voir la fiche [acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot).",
        },
        {
          q: "Peut-on générer des intercalaires pour des lieux de conservation ?",
          a: "Oui, la catégorie Localisation reprend le référentiel de géolocalisation décrit dans la fiche [plan de classement et dossiers](/wiki/intercalaires-et-qr/plan-de-classement-et-dossiers).",
        },
      ],
      related: [
        "intercalaires-et-qr/plan-de-classement-et-dossiers",
        "acquisition-et-ocr/acquisition-par-lot",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
      ],
    },
    {
      slug: "plan-de-classement-et-dossiers",
      title: "Plan de classement et dossiers",
      h1: "Plan de classement et dossiers : organiser l'arborescence des archives",
      metaTitle: "Plan de classement, dossiers et géolocalisation",
      summary:
        "Construisez l'arborescence de vos archives : plan de classement, dossiers et lieux de conservation, en arbres modifiables directement dans l'écran.",
      intro:
        "Le plan de classement, les dossiers et la géolocalisation sont trois référentiels hiérarchiques. Chacun s'affiche en arbre : vous ajoutez un élément sous un parent, vous modifiez son nom ou son code en cliquant dessus, et vous le désactivez si besoin. Les documents sont ensuite rangés dans ces arbres lors de l'[acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) et retrouvés par la [recherche](/wiki/recherche-et-export/recherche-multicritere).",
      enBref:
        "Trois écrans d'administration, un par référentiel : plan de classement, dossiers et géolocalisation. Chaque élément a un nom, un code et un parent facultatif. Désactiver un élément retire aussi ses sous-éléments des choix proposés, sans toucher aux documents déjà rangés.",
      sections: [
        {
          title: "Trois référentiels, un même mode d'emploi",
          body: [
            [
              "Plan de classement : l'arborescence des cotes (par exemple Ressources humaines, puis Paie). Le code est facultatif.",
              "Dossiers : l'arborescence des dossiers ou chemises. Le nom et le code sont obligatoires.",
              "Géolocalisation : l'arborescence des lieux de conservation (bâtiment, étage, salle, armoire). Le nom et le code sont obligatoires. Cet écran ne figure pas dans le menu ; il s'ouvre par son adresse directe.",
            ],
            "Dans les trois écrans, le tableau en arbre est à gauche et le formulaire « Nouvel élément » à droite. Un clic sur un nom ou un code permet de le modifier sur place.",
          ],
        },
        {
          title: "Désactiver sans perdre les documents",
          body: [
            "Le bouton de désactivation demande une confirmation. Il retire l'élément et ses sous-éléments des listes de choix, mais les documents déjà rangés restent lisibles. Pour un dossier, le message le précise : le dossier ne sera plus proposé au classement.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Réglages › Paramétrage Archives › Plan de classement",
      status: "disponible",
      actions: [
        {
          title: "Créer un élément du plan de classement",
          goal: "Ajouter une cote à l'arborescence, à la racine ou sous un parent.",
          input: "Le nom de l'élément, un parent facultatif et un code facultatif.",
          output: "Le nouvel élément apparaît dans l'arbre et dans les listes de choix.",
        },
        {
          title: "Créer un dossier",
          goal: "Ajouter un dossier pour ranger les documents, à la racine ou sous un autre dossier.",
          input: "Le nom, le code et un dossier parent facultatif.",
          output: "Le dossier est proposé à l'acquisition, à l'indexation et dans les filtres de recherche.",
        },
        {
          title: "Créer un lieu de conservation",
          goal: "Décrire où se trouvent physiquement les archives, du bâtiment à l'armoire.",
          input: "Le nom, le code et un parent facultatif.",
          output: "Un élément de géolocalisation, utilisable notamment pour générer des intercalaires de localisation.",
        },
        {
          title: "Modifier le nom ou le code d'un élément",
          goal: "Corriger un libellé ou un code sans recréer l'élément.",
          input: "Un clic sur la cellule à modifier, puis la nouvelle valeur.",
          output: "La valeur est enregistrée et un message de confirmation s'affiche.",
        },
        {
          title: "Désactiver un élément et ses sous-éléments",
          goal: "Retirer une branche de l'arbre des choix proposés quand elle n'est plus utile.",
          prereq: "Une confirmation est demandée avant la désactivation.",
          output: "L'élément et ses sous-éléments ne sont plus proposés ; les documents déjà rangés restent lisibles.",
        },
        {
          title: "Exporter un référentiel",
          goal: "Obtenir la liste des éléments dans un fichier, pour la relire ou la partager.",
          output: "Un fichier exporté depuis l'écran du référentiel.",
        },
      ],
      faq: [
        {
          q: "Quelle différence entre le plan de classement et les dossiers ?",
          a: "Le plan de classement décrit la nature intellectuelle des documents (la cote), le dossier décrit leur regroupement matériel. Un document peut porter les deux, c'est ce que proposent l'acquisition et l'indexation.",
        },
        {
          q: "Supprimer un dossier supprime-t-il les documents qu'il contient ?",
          a: "Non. L'écran parle de désactivation : le dossier et ses sous-dossiers ne sont plus proposés au classement, mais les documents déjà rangés restent lisibles.",
        },
        {
          q: "À quoi sert la géolocalisation ?",
          a: "À décrire les lieux de conservation sous forme d'arbre. Ces lieux peuvent notamment faire l'objet d'intercalaires, voir la fiche [générer des intercalaires](/wiki/intercalaires-et-qr/generer-des-intercalaires).",
        },
      ],
      related: [
        "intercalaires-et-qr/generer-des-intercalaires",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "types-de-document-et-metadonnees",
      title: "Types de document et métadonnées",
      h1: "Types de document et métadonnées : paramétrer l'indexation",
      metaTitle: "Types de document et métadonnées d'indexation",
      summary:
        "Définissez vos types de document, leur rangement par défaut, les métadonnées à saisir selon le type et les listes de valeurs proposées à l'indexation.",
      intro:
        "Le type de document commande le reste : il porte le rangement proposé par défaut et les champs à renseigner à l'indexation. Vous créez les types, vous paramétrez leur dossier, leur plan de classement et leur confidentialité par défaut, puis vous associez les métadonnées voulues. À l'[indexation](/wiki/acquisition-et-ocr/indexation-et-validation), le formulaire se compose alors tout seul.",
      enBref:
        "Quatre écrans se complètent : Types de document, Paramétrage des types, Métadonnées et Métadonnées par type, plus Éléments des listes pour les choix d'une liste. Le type sert aussi de repère dans la recherche et dans la fiche d'un document.",
      sections: [
        {
          title: "Les écrans du paramétrage",
          body: [
            [
              "Types de document : la liste des types (facture, contrat…). On les ajoute, on les renomme sur place, on les désactive.",
              "Paramétrage des types : pour un type, le dossier, le plan de classement et la confidentialité proposés par défaut à l'acquisition.",
              "Métadonnées : les champs d'indexation réutilisables, chacun avec son type de saisie.",
              "Métadonnées par type : les champs qui composent le formulaire d'un type donné.",
              "Éléments des listes : les valeurs proposées pour les métadonnées de type liste.",
            ],
          ],
        },
        {
          title: "Les types de saisie d'une métadonnée",
          body: [
            "Chaque métadonnée a un type de saisie qui détermine le champ affiché à l'indexation : texte, texte long, nombre entier, date, oui / non ou liste de valeurs. Une liste sans valeur ne propose aucun choix : ses valeurs se saisissent dans l'écran Éléments des listes.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Réglages › Paramétrage Archives › Types de document",
      status: "disponible",
      actions: [
        {
          title: "Créer un type de document",
          goal: "Ajouter une famille de documents que l'on pourra choisir à l'acquisition, à l'indexation et dans les filtres de recherche.",
          input: "Le libellé du type.",
          output: "Le type apparaît dans la liste et dans les listes de choix.",
        },
        {
          title: "Paramétrer le rangement par défaut d'un type",
          goal: "Préremplir le dossier, le plan de classement et la confidentialité quand on numérise un lot de ce type.",
          input: "Le type, puis le dossier, le plan et la confidentialité proposés par défaut.",
          output: "À l'acquisition, ces valeurs sont préremplies et restent modifiables pour le lot.",
          prereq: "Le type, ainsi que les dossiers et plans à proposer, doivent exister.",
        },
        {
          title: "Définir une métadonnée et son type de saisie",
          goal: "Créer un champ d'indexation réutilisable, avec le bon contrôle de saisie.",
          input: "Le libellé de la métadonnée et son type de saisie.",
          output: "Le champ est disponible pour être associé à un ou plusieurs types de document.",
        },
        {
          title: "Associer des métadonnées à un type de document",
          goal: "Choisir les champs à renseigner pour les documents d'un type donné.",
          input: "Un type de document et les métadonnées à cocher.",
          output: "Le formulaire d'indexation de ce type affiche exactement ces champs.",
          prereq: "Les métadonnées doivent avoir été créées.",
        },
        {
          title: "Renseigner les valeurs d'une liste",
          goal: "Fournir les choix proposés pour une métadonnée de type liste de valeurs.",
          input: "La métadonnée concernée et les valeurs à ajouter.",
          output: "Les valeurs apparaissent dans la liste déroulante à l'indexation.",
        },
        {
          title: "Désactiver un type, une métadonnée ou une valeur",
          goal: "Retirer un choix des formulaires à venir sans effacer ce qui a déjà été saisi.",
          prereq: "Une confirmation est demandée.",
          output: "Le choix n'est plus proposé ; les valeurs déjà saisies sur les documents sont conservées.",
        },
      ],
      faq: [
        {
          q: "Le paramétrage d'un type est-il obligatoire ?",
          a: "Non. Un type non paramétré fonctionne : l'écran d'acquisition le signale et demande de choisir le dossier et le plan à la main.",
        },
        {
          q: "Peut-on changer le rangement par défaut au moment de numériser ?",
          a: "Oui. Les valeurs du type sont préremplies, mais le dossier, le plan et la confidentialité restent modifiables pour le lot en cours.",
        },
        {
          q: "Où retrouve-t-on les métadonnées d'un document ?",
          a: "Dans l'onglet Information de la [fiche d'un document](/wiki/recherche-et-export/fiche-d-un-document) et, pour les modifier, dans l'onglet Indexation.",
        },
      ],
      related: [
        "acquisition-et-ocr/indexation-et-validation",
        "intercalaires-et-qr/plan-de-classement-et-dossiers",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
  ],
};
