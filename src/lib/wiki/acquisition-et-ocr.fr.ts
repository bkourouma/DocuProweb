import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "acquisition-et-ocr",
  title: "Acquisition par lot des documents numérisés",
  metaTitle: "Numérisation par lot : indexation et validation",
  summary:
    "Versez vos documents numérisés par lot dans DocuPro, suivez le traitement, puis indexez et validez chaque document avec une visionneuse intégrée.",
  intro:
    "L'acquisition par lot est le chemin d'entrée des documents numérisés dans Docu-Archives. Vous choisissez le type de document et le rangement, vous déposez vos PDF, le traitement se déroule à l'écran, puis vous indexez et validez le lot. Le traitement actuel n'applique pas d'OCR : le texte des pages n'est donc pas lu à l'acquisition, et la [recherche](/wiki/recherche-et-export/recherche-multicritere) s'appuie sur les champs d'indexation que vous renseignez. Les référentiels utilisés viennent des [types de document](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
  features: [
    {
      slug: "acquisition-par-lot",
      title: "Acquisition par lot",
      h1: "Numérisation par lot : verser des PDF et lancer le traitement",
      metaTitle: "Numérisation par lot : verser des PDF dans la GED",
      summary:
        "Choisissez le type de document et le rangement, déposez vos PDF numérisés et suivez le traitement du lot jusqu'à l'indexation, étape par étape.",
      intro:
        "L'écran Acquisition par lot vous guide en quatre étapes : Destination, Fichiers, Traitement, Indexation. Vous indiquez ce que vous numérisez, vous déposez des fichiers PDF, DocuPro traite le lot et vous passez à l'[indexation et à la validation](/wiki/acquisition-et-ocr/indexation-et-validation). Un lot qui échoue peut être relancé sans tout recommencer.",
      enBref:
        "Vous choisissez un type de document, un dossier de destination et un plan de classement, puis vous déposez des PDF. Dans l'écran actuel, les fichiers du lot sont réunis en un seul document, sans OCR ni découpage, à indexer à la main. Le mode par [intercalaires QR](/wiki/intercalaires-et-qr/generer-des-intercalaires) avec lecture OCR existe dans le traitement mais n'est pas proposé par l'écran : l'écran actuel n'exploite pas les intercalaires.",
      sections: [
        {
          title: "Les quatre étapes de l'écran",
          body: [
            [
              "Destination : le type de document du lot, le dossier de destination, le plan de classement et, si besoin, la confidentialité.",
              "Fichiers : le dépôt des PDF par glisser-déposer ou par sélection, puis « Lancer le traitement ».",
              "Traitement : une barre de progression suit le lot ; en cas d'échec, « Relancer le traitement » est proposé.",
              "Indexation : une fois le lot prêt, la fenêtre d'indexation s'ouvre automatiquement.",
            ],
          ],
        },
        {
          title: "Valeurs par défaut du type",
          body: [
            "Quand le type de document est paramétré, le dossier, le plan de classement et la confidentialité sont préremplis. Vous pouvez les modifier pour le lot. Si le type n'est pas paramétré, l'écran le signale et renvoie vers le [paramétrage des types](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste"],
      menu: "Docu-Archives › Verser › Acquisition par lot",
      status: "disponible",
      actions: [
        {
          title: "Choisir le type de document et la destination",
          goal: "Dire ce que contient le lot et où le ranger avant tout dépôt de fichiers.",
          input: "Le type de document, le dossier de destination, le plan de classement et, facultativement, la confidentialité.",
          output: "Les valeurs préremplies par le paramétrage du type, modifiables pour ce lot.",
          prereq: "Les types, dossiers et plans doivent exister.",
        },
        {
          title: "Déposer les fichiers PDF",
          goal: "Ajouter au lot les documents numérisés.",
          input: "Un ou plusieurs fichiers PDF, par glisser-déposer ou sélection. Les autres formats sont refusés.",
          output: "La liste des fichiers prêts à être envoyés.",
        },
        {
          title: "Lancer le traitement du lot",
          goal: "Envoyer les fichiers et démarrer le traitement.",
          output: "Un lot numéroté, dont la progression s'affiche à l'écran.",
          prereq: "Au moins un fichier PDF, un type, un dossier et un plan doivent être choisis.",
        },
        {
          title: "Suivre le lot et relancer en cas d'échec",
          goal: "Vérifier que le traitement aboutit et reprendre un lot en échec.",
          output: "Un tableau des documents produits (document, numéro de pièce, type, pages, statut), ou un message d'erreur avec « Relancer le traitement ».",
        },
        {
          title: "Démarrer un nouveau lot",
          goal: "Repartir de zéro une fois le lot terminé ou abandonné.",
          output: "L'écran revient à l'étape Destination.",
        },
      ],
      faq: [
        {
          q: "Quels formats de fichier sont acceptés ?",
          a: "Uniquement des fichiers PDF. Un autre format est refusé avec le message « Seuls les fichiers PDF sont acceptés ».",
        },
        {
          q: "Que devient un lot dont le traitement échoue ?",
          a: "L'écran affiche l'échec et propose « Relancer le traitement ». Si le suivi est interrompu, « Vérifier l'état » permet de relire l'avancement.",
        },
        {
          q: "À quoi servent les intercalaires QR dans l'acquisition ?",
          a: "Ils signalent les ruptures entre documents dans une liasse. L'écran actuel n'exploite pas les intercalaires et n'applique pas d'OCR ; la fiche [générer des intercalaires](/wiki/intercalaires-et-qr/generer-des-intercalaires) décrit leur production.",
        },
      ],
      related: [
        "acquisition-et-ocr/indexation-et-validation",
        "intercalaires-et-qr/generer-des-intercalaires",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
      ],
    },
    {
      slug: "indexation-et-validation",
      title: "Indexation et validation",
      h1: "Indexation et validation : décrire et archiver les documents d'un lot",
      metaTitle: "Indexation des documents et validation d'un lot",
      summary:
        "Renseignez les métadonnées de chaque document du lot dans une fenêtre avec visionneuse PDF, puis validez le document ou tout le lot pour l'archiver.",
      intro:
        "Quand le traitement est terminé, la fenêtre d'indexation s'ouvre en plein écran : le document est affiché à gauche, le formulaire à droite. Le rangement du lot (type, plan, dossier, confidentialité) est rappelé, et les champs de métadonnées dépendent du type de document. Vous enregistrez, puis vous validez : un document validé est archivé et devient [recherchable](/wiki/recherche-et-export/recherche-multicritere).",
      enBref:
        "Vous renseignez les champs du type de document, vous pouvez appliquer les mêmes valeurs à tous les documents du lot, puis vous enregistrez. La validation du document ou de tout le lot demande une confirmation et archive les documents. Les champs affichés viennent du [paramétrage des métadonnées](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
      sections: [
        {
          title: "Dans la fenêtre d'indexation",
          body: [
            [
              "À gauche, la visionneuse affiche le document. Si l'aperçu est indisponible, l'indexation reste possible.",
              "À droite, le rangement du lot est rappelé, puis les champs du type de document.",
              "Pour un lot de plusieurs documents, la liste « Documents du lot » permet de passer de l'un à l'autre, et le bouton « Appliquer à tous » recopie les champs renseignés ; un champ laissé vide n'est pas modifié.",
              "Un compteur indique combien de documents sont déjà validés.",
            ],
          ],
        },
        {
          title: "Raccourcis clavier",
          body: [
            "Les flèches vers le bas ou la droite passent au document suivant, les flèches vers le haut ou la gauche au précédent, et la touche Entrée enregistre. Ces raccourcis sont ignorés quand le curseur est dans un champ de saisie.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste"],
      menu: "Docu-Archives › Verser › Acquisition par lot",
      status: "disponible",
      actions: [
        {
          title: "Renseigner les métadonnées d'un document",
          goal: "Décrire le document avec les champs prévus pour son type.",
          input: "Les valeurs des champs : texte, date, nombre, oui / non ou choix dans une liste, selon le paramétrage.",
          output: "Un formulaire adapté au type de document, enregistrable à tout moment.",
          prereq: "Les métadonnées doivent être associées au type de document dans le paramétrage.",
        },
        {
          title: "Appliquer les champs communs à tous les documents",
          goal: "Gagner du temps quand plusieurs documents d'un lot partagent les mêmes valeurs.",
          input: "Les champs communs renseignés. Un champ vide n'est pas modifié.",
          output: "Les valeurs sont recopiées sur tous les documents du lot.",
        },
        {
          title: "Naviguer entre les documents du lot",
          goal: "Passer d'un document à l'autre sans quitter la fenêtre.",
          input: "Un clic dans la liste « Documents du lot », les boutons Précédent et Suivant ou les touches fléchées.",
          output: "La visionneuse et le formulaire affichent le document choisi.",
        },
        {
          title: "Enregistrer l'indexation",
          goal: "Conserver la saisie sans archiver encore le document.",
          output: "Le message « Indexation enregistrée ». Fermer la fenêtre avec des modifications non enregistrées demande une confirmation.",
        },
        {
          title: "Valider un document ou tout le lot",
          goal: "Archiver le document, ou tous les documents du lot, une fois l'indexation correcte.",
          input: "Une confirmation avant validation.",
          output: "Les documents validés sont archivés. Quand tous le sont, l'écran annonce que l'acquisition est finalisée et prête pour un nouveau lot.",
        },
        {
          title: "Rouvrir l'indexation d'un document déjà archivé",
          goal: "Corriger une description après coup depuis la fiche du document.",
          output: "L'onglet Indexation de la fiche d'un document, proposé selon vos droits.",
          prereq: "Un niveau de droit suffisant sur le document.",
        },
      ],
      faq: [
        {
          q: "Les champs à remplir sont-ils les mêmes pour tous les documents ?",
          a: "Non, ils dépendent du type de document choisi pour le lot. Ils se définissent dans le [paramétrage des types et des métadonnées](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
        },
        {
          q: "Que se passe-t-il si je ferme la fenêtre en cours de saisie ?",
          a: "Si des modifications ne sont pas enregistrées, une confirmation vous est demandée. Vous pouvez enregistrer avant de fermer, et reprendre l'indexation plus tard depuis le lot.",
        },
        {
          q: "Où est conservé le rangement choisi pour le lot ?",
          a: "Il est posé à l'étape Destination de l'[acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot) et simplement rappelé dans la fenêtre d'indexation.",
        },
      ],
      related: [
        "acquisition-et-ocr/acquisition-par-lot",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
  ],
};
