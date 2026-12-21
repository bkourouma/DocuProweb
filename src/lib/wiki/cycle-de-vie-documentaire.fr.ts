import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "cycle-de-vie-documentaire",
  title: "Cycle de vie documentaire",
  metaTitle: "Cycle de vie documentaire : DUA et conservation",
  summary:
    "Règles de conservation par type de document, DUA, sort final, mode de destruction et épuration des documents échus dans Docu-Archives, étape par étape.",
  intro:
    "Un document d'archives ne se conserve pas indéfiniment sans règle. Dans Docu-Archives, chaque type de document porte une règle de conservation : durée de conformité, durée d'utilité administrative (DUA), sort final et mode de destruction. Les documents dont la DUA est atteinte remontent dans une liste de suivi, où l'archiviste les déclare épurés. Cette étape change l'état du document ; elle ne détruit pas physiquement le fichier.",
  features: [
    {
      slug: "regles-de-conservation",
      title: "Règles de conservation",
      h1: "Règles de conservation : DUA, sort final et mode de destruction",
      metaTitle: "Règles de conservation et DUA par type de document",
      summary:
        "Paramétrez le cycle de vie de chaque type de document : durée de conformité, DUA, sort final et mode de destruction, avec leurs référentiels.",
      intro:
        "La règle de conservation décrit ce qu'il advient d'un document au fil du temps. Elle se définit une seule fois par type de document, puis s'applique à tous les documents de ce type. Les échéances de chaque document en découlent et alimentent le suivi des [DUA expirées](/wiki/cycle-de-vie-documentaire/dua-expirees-et-epuration).",
      enBref:
        "Une règle par type de document : durée de conformité, DUA, sort final et mode de destruction. Les durées se saisissent en années. Les sorts finaux et les modes de destruction se choisissent dans deux référentiels que vous tenez à jour.",
      sections: [
        {
          title: "Ce que contient une règle",
          body: [
            "Chaque règle se compose de quatre éléments, saisis pour un type de document.",
            [
              "Durée de conformité, en années : la période pendant laquelle le document doit être conservé.",
              "Durée d'utilité administrative (DUA), en années : au-delà, le document apparaît dans la liste des DUA expirées. Une valeur de 0 signifie « immédiat ».",
              "Sort final : la destination du document au terme de sa conservation, choisie dans le référentiel des sorts finaux.",
              "Mode de destruction : la façon dont la destruction est prévue, choisie dans le référentiel des modes de destruction.",
            ],
          ],
        },
        {
          title: "Les référentiels associés",
          body: [
            "Les sorts finaux et les modes de destruction sont des listes simples, que vous complétez selon vos usages. On y crée une ligne, on modifie un libellé en cliquant sur la cellule, et on désactive un élément avec une confirmation. Une règle de conservation ne peut s'appuyer que sur les éléments de ces listes.",
            "Les [types de document](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees) doivent exister avant d'y rattacher une règle.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Réglages › Paramétrage Archives › Cycles de vie",
      status: "disponible",
      actions: [
        {
          title: "Définir la règle d'un type de document",
          goal: "Donner à un type de document sa durée de conformité, sa DUA, son sort final et son mode de destruction.",
          input:
            "Le type de document, la durée de conformité et la DUA en années, puis, au choix, le sort final et le mode de destruction.",
          output:
            "Une règle enregistrée pour le type. Les documents de ce type reçoivent des échéances calculées à partir d'elle.",
          prereq:
            "Le type de document existe, et les sorts finaux ainsi que les modes de destruction à utiliser sont créés.",
        },
        {
          title: "Modifier une règle existante",
          goal: "Corriger une durée ou changer un sort final sans repartir de zéro.",
          input:
            "La règle à reprendre : un bouton la charge dans le formulaire, vous ajustez les valeurs puis vous enregistrez.",
          output:
            "La règle est remplacée. Un message vous prévient quand le type possède déjà une règle : l'enregistrement la remplace.",
        },
        {
          title: "Supprimer une règle",
          goal: "Retirer la règle d'un type, ou de plusieurs types à la fois.",
          output:
            "Sans règle, les documents du type n'ont plus d'échéance de conservation et cessent de remonter dans les DUA expirées. Une confirmation vous rappelle cette conséquence.",
        },
        {
          title: "Gérer les sorts finaux",
          goal: "Tenir à jour la liste des destinations possibles d'un document en fin de conservation.",
          input: "Le libellé de chaque sort final, créé en ligne ou modifié en place.",
          output:
            "Une liste de choix disponible dans les règles de conservation. Un élément devenu inutile se désactive avec confirmation.",
        },
        {
          title: "Gérer les modes de destruction",
          goal: "Tenir à jour la liste des façons de détruire un document, pour qu'elles soient choisies de manière homogène.",
          input: "Le libellé de chaque mode de destruction, créé en ligne ou modifié en place.",
          output: "Une liste de choix proposée dans les règles de conservation.",
        },
        {
          title: "Consulter le cycle de vie d'un document",
          goal: "Voir, sur la fiche d'un document, la règle qui lui est appliquée et ses échéances.",
          output:
            "L'onglet Cycle de vie affiche la règle du type, la durée de conformité, la DUA, les échéances calculées, le sort final et le mode de destruction. Une dérogation propre au document est signalée quand elle existe.",
          prereq:
            "Le document existe et son type possède une règle de conservation. Sans règle, l'onglet l'indique.",
          profiles: ["utilisateur", "archiviste"],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce que la DUA ?",
          a: "La durée d'utilité administrative est la période pendant laquelle un document reste utile à l'activité. Dans Docu-Archives, quand elle est atteinte, le document apparaît dans la liste des DUA expirées pour qu'une décision soit prise.",
        },
        {
          q: "Peut-on avoir une règle différente pour chaque type de document ?",
          a: "Oui. Une règle se définit par type de document : une facture, un contrat ou un dossier du personnel peuvent avoir des durées, un sort final et un mode de destruction distincts.",
        },
        {
          q: "Que se passe-t-il si je supprime une règle ?",
          a: "Les documents du type n'ont plus d'échéance calculable et ne figurent plus parmi les DUA expirées. L'application vous le rappelle avant de confirmer.",
        },
      ],
      related: [
        "cycle-de-vie-documentaire/dua-expirees-et-epuration",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "dua-expirees-et-epuration",
      title: "DUA expirées et épuration",
      h1: "DUA expirées : déclarer des documents épurés",
      metaTitle: "DUA expirées et épuration des documents archivés",
      summary:
        "Repérez les documents dont la DUA est atteinte, comprenez leurs échéances, puis déclarez-les épurés. L'épuration n'est pas la destruction physique.",
      intro:
        "L'écran des DUA expirées liste les documents dont la durée d'utilité administrative est atteinte ou proche de l'être. Pour chacun, vous voyez le sort final et le mode de destruction prévus par la [règle de conservation](/wiki/cycle-de-vie-documentaire/regles-de-conservation). L'archiviste peut alors déclarer des documents épurés, un par un ou par sélection multiple.",
      enBref:
        "Les documents échus apparaissent dans une liste filtrable, avec leurs échéances. Les déclarer épurés les fait passer à l'état « Épuré » et dans la liste des documents épurés. Cette opération change l'état documentaire ; elle ne détruit pas physiquement le fichier.",
      sections: [
        {
          title: "Épuration et destruction physique : deux choses distinctes",
          body: [
            "Déclarer un document épuré modifie son état documentaire. Le document quitte la liste des DUA expirées et rejoint celle des documents épurés, qui se consulte sans modification possible.",
            "L'épuration n'est pas la destruction physique du fichier. L'écran le rappelle dans son encart pédagogique. La destruction effective, selon le mode prévu par la règle, reste une opération que votre organisation conduit selon ses propres procédures.",
          ],
        },
        {
          title: "Lire les colonnes de la liste",
          body: [
            [
              "Départ du décompte : la date du document, à défaut sa date de création. C'est le point de départ du calcul des échéances.",
              "Échéance DUA : la date à laquelle la durée d'utilité administrative est atteinte.",
              "Échéance conformité : la date de fin de la durée de conformité.",
              "Sort final et mode de destruction : ceux de la règle du type de document.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Contrôler › DUA expirés",
      status: "disponible",
      actions: [
        {
          title: "Afficher les documents à DUA échue",
          goal: "Voir les documents dont la DUA est atteinte, et ceux qui le seront bientôt.",
          input:
            "Une fenêtre d'échéance : échu aujourd'hui, ou échu dans les 3, 6 ou 12 mois.",
          output:
            "La liste des documents concernés, avec le délai restant ou écoulé pour chacun et la date limite retenue.",
          prereq:
            "Les types de document concernés possèdent une règle de conservation.",
        },
        {
          title: "Rechercher un document échu",
          goal: "Retrouver rapidement un document dans la liste.",
          input: "Un mot du titre, un numéro de pièce ou un type de document.",
          output: "La liste réduite aux documents qui correspondent.",
        },
        {
          title: "Contrôler les échéances avant de décider",
          goal: "Vérifier les dates, le sort final et le mode de destruction de chaque document avant toute épuration.",
          output:
            "Une lecture claire du point de départ, de l'échéance DUA, de l'échéance de conformité, du sort final et du mode de destruction.",
        },
        {
          title: "Déclarer des documents épurés",
          goal: "Faire passer des documents échus à l'état « Épuré ».",
          input: "Une sélection de documents dans la liste, puis la confirmation.",
          output:
            "Les documents quittent la liste des DUA expirées et rejoignent celle des documents épurés. Aucun fichier n'est détruit physiquement.",
          prereq:
            "Votre rôle ouvre l'écran des DUA expirées. Vérifiez les échéances avant de confirmer.",
        },
        {
          title: "Consulter les documents épurés",
          goal: "Retrouver les documents déjà épurés et leurs informations de conservation.",
          output:
            "Une liste en lecture seule : document, type, dossier, date, échéance DUA, sort final et mode de destruction.",
        },
      ],
      faq: [
        {
          q: "L'épuration supprime-t-elle le fichier ?",
          a: "Non. L'épuration change l'état documentaire du document. Ce n'est pas la destruction physique, et l'application ne détruit pas le fichier à cette étape.",
        },
        {
          q: "Pourquoi un document n'apparaît-il pas dans les DUA expirées ?",
          a: "Soit sa DUA n'est pas encore atteinte pour la fenêtre choisie, soit son type de document n'a pas de règle de conservation, soit il a déjà été épuré.",
        },
      ],
      related: [
        "cycle-de-vie-documentaire/regles-de-conservation",
        "recherche-et-export/fiche-d-un-document",
        "pret-et-communication/communiquer-un-document",
      ],
    },
  ],
};
