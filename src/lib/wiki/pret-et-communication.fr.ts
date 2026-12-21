import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "pret-et-communication",
  title: "Prêt et communication de documents",
  metaTitle: "Prêt et communication de documents d'archives",
  summary:
    "Communiquez un document d'archives à un bénéficiaire avec un motif et une date de retour, puis suivez les prêts en cours et leur historique.",
  intro:
    "Quand un document d'archives sort de son dossier, il faut savoir à qui, pourquoi et jusqu'à quand. Docu-Archives encadre cette communication : vous choisissez le dossier, les documents, le bénéficiaire, le motif de prêt et les dates. Ensuite, des écrans de suivi montrent les documents sortis, ceux qui sont en retard et l'historique des retours.",
  features: [
    {
      slug: "communiquer-un-document",
      title: "Communiquer un document",
      h1: "Communiquer un document d'archives : prêt à un bénéficiaire",
      metaTitle: "Communiquer un document d'archives : prêt et motif",
      summary:
        "Faites sortir un ou plusieurs documents d'un dossier au profit d'un bénéficiaire, avec un motif de prêt, une date de début et une date de retour prévue.",
      intro:
        "La communication d'un document enregistre sa sortie : qui le reçoit, pour quel motif, à partir de quand et jusqu'à quand. Vous partez d'un dossier, vous cochez les documents communicables, puis vous renseignez le bénéficiaire et les dates. Les prêts créés se suivent ensuite dans les [documents communiqués](/wiki/pret-et-communication/suivi-des-documents-communiques).",
      enBref:
        "On choisit un dossier, puis les documents communicables qu'il contient. On désigne le bénéficiaire, le motif de prêt, la date de début et le retour prévu. Les documents déjà sortis, épurés ou gelés ne sont pas proposés.",
      sections: [
        {
          title: "Quels documents sont communicables",
          body: [
            "L'écran ne propose que les documents qui peuvent réellement sortir. Un document déjà communiqué et non rendu, un document épuré ou un document gelé n'apparaît pas dans la liste. Cela évite de créer deux prêts concurrents sur la même pièce.",
            "Si le dossier ne contient aucun document communicable, l'écran vous l'indique plutôt que d'afficher une liste vide sans explication.",
          ],
        },
        {
          title: "Le motif de prêt",
          body: [
            "Le motif se choisit dans un référentiel de motifs de prêt (par exemple une consultation). Il se gère dans le paramétrage des archives : on y ajoute ou on y modifie les motifs en place. Tant qu'aucun motif n'existe, l'écran de communication vous invite à en créer.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Communiquer › Communiquer un document",
      status: "disponible",
      actions: [
        {
          title: "Choisir un dossier",
          goal: "Désigner le dossier d'où sortent les documents.",
          input: "Le dossier, choisi dans la liste des dossiers.",
          output: "La liste des documents communicables de ce dossier.",
        },
        {
          title: "Sélectionner les documents à communiquer",
          goal: "Cocher un ou plusieurs documents qui sortent ensemble pour le même bénéficiaire.",
          input: "Une ou plusieurs cases cochées dans la liste.",
          output:
            "Un compteur de documents sélectionnés, et la liste des pièces avec leur type et leur date.",
        },
        {
          title: "Désigner le bénéficiaire et le motif",
          goal: "Dire à qui le document est remis et pourquoi il sort.",
          input: "Le bénéficiaire (un utilisateur) et le motif de prêt.",
          prereq:
            "Au moins un motif de prêt existe dans le référentiel. Sinon, créez-le d'abord.",
        },
        {
          title: "Fixer la date de début et le retour prévu",
          goal: "Encadrer la durée du prêt.",
          input:
            "La date de début, qui ne peut pas être dans le futur, et la date de retour prévue, qui doit suivre la date de début.",
          output:
            "Le bouton Communiquer reste inactif tant que le formulaire est incomplet ou incohérent. Les champs requis indiquent ce qui manque.",
        },
        {
          title: "Communiquer les documents",
          goal: "Enregistrer la sortie et créer la communication.",
          output:
            "Un message confirme le nombre de documents communiqués, le bénéficiaire et le numéro de la communication. Les documents passent dans la liste des documents communiqués.",
          prereq:
            "Votre rôle ouvre l'écran Communiquer un document. Tous les champs requis sont renseignés.",
        },
        {
          title: "Gérer les motifs de prêt",
          goal: "Tenir à jour les raisons pour lesquelles un document peut sortir.",
          input: "Le libellé de chaque motif, créé en ligne ou modifié en place.",
          output: "Une liste de motifs proposée dans l'écran de communication.",
          profiles: ["administrateur", "archiviste"],
        },
      ],
      faq: [
        {
          q: "Peut-on communiquer plusieurs documents à la fois ?",
          a: "Oui. Vous cochez plusieurs documents du même dossier : ils sortent ensemble pour le même bénéficiaire, avec le même motif et les mêmes dates.",
        },
        {
          q: "Pourquoi un document n'apparaît-il pas dans la liste ?",
          a: "Parce qu'il n'est pas communicable : il est déjà sorti et non rendu, il a été épuré ou il est gelé.",
        },
        {
          q: "Le bénéficiaire doit-il avoir un compte ?",
          a: "Oui. Le bénéficiaire se choisit parmi les utilisateurs de l'application. Il retrouve ses prêts dans « Mes documents communiqués ».",
        },
      ],
      related: [
        "pret-et-communication/suivi-des-documents-communiques",
        "cycle-de-vie-documentaire/dua-expirees-et-epuration",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "suivi-des-documents-communiques",
      title: "Suivi des documents communiqués",
      h1: "Suivi des documents communiqués : prêts en cours et retours",
      metaTitle: "Suivi des documents communiqués : prêts et retours",
      summary:
        "Suivez les documents sortis, repérez les retours en retard, enregistrez les retours en un clic et consultez l'historique des communications terminées.",
      intro:
        "Une fois un document communiqué, il reste à savoir où il se trouve et quand il revient. Trois écrans se partagent ce suivi : tous les documents sortis, vos propres prêts, et l'historique des communications terminées. Le retour d'un document s'enregistre depuis les deux premiers. Les prêts se créent avec la [communication d'un document](/wiki/pret-et-communication/communiquer-un-document).",
      enBref:
        "Documents communiqués liste tous les prêts non rendus, avec le retour en un clic. Mes documents communiqués montre uniquement les vôtres. L'historique des communications regroupe les prêts terminés, en consultation seule.",
      sections: [
        {
          title: "Trois écrans pour trois besoins",
          body: [
            [
              "Documents communiqués : tous les documents sortis et non rendus, tous bénéficiaires confondus.",
              "Mes documents communiqués : la vue personnelle du bénéficiaire, limitée à ses propres prêts.",
              "Historique des communications : les prêts terminés, en consultation seule. Il n'y a plus de retour à enregistrer.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "utilisateur", "administrateur"],
      menu: "Docu-Archives › Communiquer › Documents communiqués",
      status: "disponible",
      actions: [
        {
          title: "Consulter les documents communiqués",
          goal: "Voir tous les documents actuellement sortis et à qui ils ont été remis.",
          output:
            "Un tableau avec le numéro, le document, le bénéficiaire, le motif, la date de début, le retour prévu et le retour effectif.",
          profiles: ["archiviste", "administrateur"],
        },
        {
          title: "Repérer les retours en retard",
          goal: "Identifier les documents dont la date de retour prévue est dépassée.",
          output:
            "Les dates de retour dépassées sont signalées dans le tableau, pour relancer le bénéficiaire.",
        },
        {
          title: "Rechercher un prêt",
          goal: "Retrouver un prêt par son document, son bénéficiaire ou son motif.",
          input: "Un mot dans la zone de recherche, puis l'actualisation de la liste si besoin.",
          output: "La liste réduite aux prêts qui correspondent.",
        },
        {
          title: "Enregistrer le retour d'un document",
          goal: "Constater que le document est revenu et clore le prêt.",
          input: "Le bouton Retourner sur la ligne du prêt, puis la confirmation.",
          output:
            "Le prêt est clos et sort de la liste des documents communiqués. Il apparaît dans l'historique des communications.",
        },
        {
          title: "Consulter mes documents communiqués",
          goal: "Voir les documents qui vous ont été remis et leur date de retour prévue.",
          output:
            "La liste de vos propres prêts, filtrée automatiquement sur votre compte.",
          profiles: ["utilisateur", "archiviste"],
        },
        {
          title: "Consulter l'historique des communications",
          goal: "Retrouver les prêts terminés et leur date de retour effective.",
          output: "Une liste en lecture seule, sans bouton de retour.",
        },
      ],
      faq: [
        {
          q: "Qui peut enregistrer le retour d'un document ?",
          a: "Le retour s'enregistre depuis « Documents communiqués » et « Mes documents communiqués », selon les écrans que votre rôle ouvre.",
        },
        {
          q: "Où retrouver un prêt une fois le document rendu ?",
          a: "Dans l'historique des communications, qui regroupe les prêts terminés en consultation seule.",
        },
      ],
      related: [
        "pret-et-communication/communiquer-un-document",
        "recherche-et-export/fiche-d-un-document",
        "recherche-et-export/recherche-multicritere",
      ],
    },
  ],
};
