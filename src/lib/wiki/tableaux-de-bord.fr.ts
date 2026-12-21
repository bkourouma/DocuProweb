import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "tableaux-de-bord",
  title: "Tableaux de bord et notifications",
  metaTitle: "Tableaux de bord et notifications archives et courriers",
  summary:
    "Pilotez le fonds d'archives et le courrier avec des tableaux de bord personnalisables, et restez prévenu par les notifications dans l'application et par e-mail.",
  intro:
    "DocuPro propose deux tableaux de bord : l'un pour le fonds d'archives, l'autre pour le courrier. Chacun se compose de widgets que chaque utilisateur peut déplacer, ajouter ou réinitialiser. Les notifications complètent ces vues : elles préviennent les personnes concernées d'une imputation, d'une échéance ou d'une décision, dans l'application et, si le canal est configuré, par e-mail.",
  features: [
    {
      slug: "tableau-de-bord-archives",
      title: "Tableau de bord des archives",
      h1: "Tableau de bord des archives : indicateurs du fonds documentaire",
      metaTitle: "Tableau de bord des archives : indicateurs du fonds",
      summary:
        "Suivez le fonds d'archives par type, dossier et plan de classement sur la période de votre choix, avec une mise en page de widgets propre à chaque utilisateur.",
      intro:
        "Le tableau de bord de Docu-Archives donne une vue d'ensemble du fonds : nombre de documents archivés, répartition par type, par dossier et par plan de classement, croissance sur la période. Chaque utilisateur compose sa propre page en déplaçant, ajoutant ou retirant des widgets. Les chiffres s'appuient sur les documents issus de l'[acquisition par lot](/wiki/acquisition-et-ocr/acquisition-par-lot).",
      enBref:
        "Une période à choisir, des widgets pour lire le fonds, et une mise en page que chacun personnalise. Un mode édition explicite évite de déplacer un widget par erreur. Un bouton remet la mise en page d'origine.",
      sections: [
        {
          title: "Les widgets disponibles",
          body: [
            [
              "Indicateurs : documents archivés, types de document et dossiers.",
              "Par type de document : la composition du fonds par type.",
              "Par dossier : les documents rangés dans chaque dossier.",
              "Par plan de classement : le volume par élément du plan.",
              "Croissance du fonds : le fonds cumulé sur la période.",
            ],
            "Les widgets proposés dépendent de vos droits. Un bandeau d'accueil propose en raccourci de démarrer une acquisition ou de rechercher un document.",
          ],
        },
        {
          title: "Personnaliser la mise en page",
          body: [
            "Hors édition, la grille est figée. Le bouton Personnaliser ouvre le mode édition : vous glissez l'en-tête d'un widget pour le déplacer, son coin inférieur droit pour le redimensionner, et vous pouvez aussi utiliser les boutons Monter et Descendre au clavier. Enregistrer conserve votre version, Annuler l'abandonne.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste", "administrateur"],
      menu: "Docu-Archives › Consulter › Tableaux de bord",
      status: "disponible",
      actions: [
        {
          title: "Choisir la période affichée",
          goal: "Restreindre les chiffres à la période qui vous intéresse.",
          input:
            "Un préréglage (aujourd'hui, 7 jours, 30 jours, mois, trimestre, année) ou des dates de début et de fin personnalisées. La période par défaut est de 30 jours.",
          output: "Tous les widgets se recalculent sur la période choisie.",
        },
        {
          title: "Lire les indicateurs du fonds",
          goal: "Connaître en un coup d'œil la taille et la structure du fonds.",
          output:
            "Le nombre de documents archivés, de types de document et de dossiers, puis les répartitions par type, par dossier et par plan de classement.",
        },
        {
          title: "Suivre la croissance du fonds",
          goal: "Voir comment le fonds s'accumule sur la période.",
          output: "Un graphique du fonds cumulé.",
        },
        {
          title: "Personnaliser la mise en page",
          goal: "Composer un tableau de bord adapté à votre usage.",
          input:
            "Le mode édition : déplacer, redimensionner, puis Enregistrer ou Annuler. En quittant sans enregistrer, l'application demande confirmation.",
          output: "Votre mise en page est conservée pour votre compte.",
        },
        {
          title: "Ajouter un widget",
          goal: "Afficher un indicateur absent de votre tableau de bord.",
          input: "Le bouton Ajouter un widget, puis un choix dans le catalogue.",
          output: "Le widget s'ajoute à la grille.",
        },
        {
          title: "Réinitialiser la mise en page",
          goal: "Revenir à la mise en page livrée et en suivre les évolutions futures.",
          input: "Le bouton Réinitialiser, puis la confirmation.",
          output: "La mise en page par défaut est rétablie.",
        },
      ],
      faq: [
        {
          q: "Chaque utilisateur voit-il le même tableau de bord ?",
          a: "Non. La mise en page est personnelle : chacun déplace, ajoute ou retire des widgets sans modifier la page des autres.",
        },
        {
          q: "Comment retrouver la mise en page d'origine ?",
          a: "Entrez en mode édition puis utilisez Réinitialiser. La mise en page livrée est rétablie après confirmation.",
        },
      ],
      related: [
        "tableaux-de-bord/tableau-de-bord-courriers",
        "recherche-et-export/recherche-multicritere",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "tableau-de-bord-courriers",
      title: "Tableau de bord des courriers",
      h1: "Tableau de bord des courriers : retards, files et délais",
      metaTitle: "Tableau de bord courriers : retards, files et délais",
      summary:
        "Pilotez le courrier : alertes de retard, files de travail, flux, répartition, délais et charge par agent, dans un tableau de bord personnalisable.",
      intro:
        "Le tableau de bord de Docu-Courriers aide le bureau d'ordre et les responsables à piloter le flux de courrier. Il regroupe des widgets : alertes, files de travail, synthèse, flux, répartition, retards, délais, charge et hygiène des données. Ce que vous voyez dépend de vos [permissions de suivi](/wiki/gouvernance-et-securite/permissions-de-suivi-courrier) : sans elles, le tableau de bord reste vide.",
      enBref:
        "Neuf widgets pour surveiller retards, files, flux et charge. Le périmètre découle de vos permissions de suivi et ne se modifie pas à l'écran. Comme pour les archives, la mise en page se personnalise par utilisateur.",
      sections: [
        {
          title: "Les widgets",
          body: [
            [
              "Alertes : courriers en retard, imputations en retard et courriers sans imputation.",
              "Files : les files de travail, avec le périmètre qui vous est accordé.",
              "Synthèse : courriers enregistrés, archivés, en cours et délai de traitement, avec le détail par type.",
              "Flux : entrées et sorties sur la période, et encours cumulé.",
              "Répartition : par type, statut, correspondant et service. La part « non renseignée » reste visible et n'est pas fondue dans « Autres ».",
              "Retards : paliers d'échéance, ancienneté des courriers en attente et retards les plus anciens.",
              "Délais : délai médian et respect des délais de suivi paramétrés. Les courriers sans durée de suivi sont écartés du calcul.",
              "Charge : courriers ouverts, traités et en retard par agent et par service.",
              "Hygiène : défauts de saisie et de paramétrage qui faussent les autres indicateurs.",
            ],
          ],
        },
        {
          title: "Un tableau de bord vide, c'est normal sans permission de suivi",
          body: [
            "Tant qu'aucune permission de suivi n'est attribuée à votre rôle, l'écran affiche « Aucun périmètre de suivi ne vous est accordé » et reste vide. Un administrateur peut accorder le suivi de tous les courriers ou seulement de vos imputations, depuis la gestion des rôles.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "direction", "destinataire", "administrateur"],
      menu: "Docu-Courriers › Suivre › Tableau de bord",
      status: "disponible",
      actions: [
        {
          title: "Lire les alertes",
          goal: "Repérer d'abord ce qui demande une action : retards et courriers sans imputation.",
          output:
            "Trois compteurs : courriers en retard, imputations en retard, courriers sans imputation. Un message vous rassure quand il n'y a aucune alerte.",
        },
        {
          title: "Suivre les files de travail",
          goal: "Voir ce qui attend un traitement dans votre périmètre.",
          output:
            "Les files avec le nombre de courriers et l'ancienneté du plus ancien. Le périmètre affiché (tous les courriers ou ceux où vous êtes imputé) découle de vos permissions.",
        },
        {
          title: "Analyser le flux et la répartition",
          goal: "Comprendre ce qui entre, ce qui sort et comment le courrier se répartit.",
          input: "La période choisie en haut de l'écran.",
          output:
            "Les courriers enregistrés, archivés et en cours, le flux par période et les ventilations par type, statut, correspondant et service.",
        },
        {
          title: "Surveiller les retards et les délais",
          goal: "Anticiper les échéances et mesurer la rapidité de traitement.",
          output:
            "Les paliers d'échéance, les retards les plus anciens (une ligne s'ouvre au clic) et le délai médian de traitement.",
        },
        {
          title: "Mesurer la charge par agent et par service",
          goal: "Équilibrer le travail entre les personnes et les services.",
          output:
            "Pour chaque agent et chaque service, les courriers ouverts, traités et en retard, et le délai médian.",
        },
        {
          title: "Contrôler l'hygiène des données",
          goal: "Corriger les défauts de saisie qui dégradent les indicateurs.",
          output:
            "La liste des défauts détectés, ou un message indiquant qu'aucun n'a été trouvé. Le détail se déplie à la demande.",
        },
        {
          title: "Personnaliser le tableau de bord",
          goal: "Composer votre page : déplacer, ajouter, retirer ou réinitialiser des widgets.",
          input:
            "Le bouton Personnaliser, puis Ajouter un widget, Réinitialiser, Enregistrer ou Annuler.",
          output: "Votre mise en page est conservée pour votre compte.",
        },
      ],
      faq: [
        {
          q: "Pourquoi mon tableau de bord courrier est-il vide ?",
          a: "Aucune permission de suivi n'est attribuée à votre rôle. Demandez à un administrateur de vous accorder le suivi de tous les courriers ou celui de vos imputations.",
        },
        {
          q: "Puis-je élargir le périmètre depuis l'écran ?",
          a: "Non. Le périmètre découle de vos permissions de suivi : il n'est pas modifiable depuis le tableau de bord.",
        },
      ],
      related: [
        "gouvernance-et-securite/permissions-de-suivi-courrier",
        "imputation-et-parapheur/suivi-et-validation",
        "imputation-et-parapheur/rappels-et-echeances",
      ],
    },
    {
      slug: "notifications",
      title: "Notifications",
      h1: "Notifications : cloche dans l'application et e-mails",
      metaTitle: "Notifications : cloche in-app et e-mails de DocuPro",
      summary:
        "Soyez prévenu des imputations, échéances de courrier et décisions : une cloche dans l'application et, si le canal est configuré, des e-mails.",
      intro:
        "Les notifications préviennent les personnes concernées sans qu'elles aient à surveiller les écrans. Elles s'affichent dans une cloche en haut de l'application et, si votre organisation a configuré l'envoi d'e-mails, elles partent aussi par courriel. Elles accompagnent notamment l'[imputation des courriers](/wiki/imputation-et-parapheur/imputer-un-courrier) et les [rappels et échéances](/wiki/imputation-et-parapheur/rappels-et-echeances).",
      enBref:
        "Une cloche avec un badge de notifications non lues, une liste déroulante et un marquage « lu ». Les e-mails s'ajoutent seulement si le canal est configuré. Sans lui, les notifications restent dans l'application.",
      sections: [
        {
          title: "Quand êtes-vous notifié ?",
          body: [
            [
              "Lors d'une imputation de courrier, quand un courrier vous est destiné ou que vous êtes en copie.",
              "Quand une imputation est traitée : l'auteur de l'imputation est prévenu.",
              "À l'approche d'une échéance de courrier, et quand elle est dépassée.",
              "Lors d'une validation de la direction, d'une réponse envoyée ou d'une décharge reçue.",
              "Lors d'une décision sur une demande d'accès.",
            ],
          ],
        },
        {
          title: "Dans l'application et par e-mail",
          body: [
            "La cloche fonctionne toujours. L'e-mail est un canal facultatif : tant que l'envoi n'est pas configuré pour votre organisation, seules les notifications dans l'application partent. L'identité affichée dans les e-mails (nom, coordonnées, logo) se règle dans l'[identité et les e-mails](/wiki/administration-et-utilisateurs/identite-et-e-mails).",
          ],
        },
      ],
      modules: ["socle", "docu-courriers"],
      profiles: ["utilisateur", "destinataire", "bureau-ordre", "administrateur"],
      menu: "Barre supérieure › Notifications",
      status: "disponible",
      actions: [
        {
          title: "Ouvrir la cloche des notifications",
          goal: "Lire vos dernières notifications.",
          output:
            "Une liste déroulante, avec un badge qui indique le nombre de notifications non lues. Un message s'affiche quand il n'y a aucune notification.",
        },
        {
          title: "Marquer une notification comme lue",
          goal: "Faire disparaître de votre compteur une notification traitée.",
          input: "Un clic sur la notification.",
          output: "Le badge diminue d'une unité.",
        },
        {
          title: "Tout marquer comme lu",
          goal: "Vider d'un geste le compteur de non lues.",
          input: "Le bouton Tout marquer lu.",
          output: "Toutes vos notifications sont marquées comme lues.",
        },
        {
          title: "Recevoir une notification par e-mail",
          goal: "Être prévenu même sans ouvrir l'application.",
          prereq:
            "Le canal e-mail est configuré pour l'organisation et votre compte possède une adresse e-mail.",
          output:
            "Un e-mail aux couleurs de votre organisation, en plus de la notification dans l'application.",
        },
      ],
      faq: [
        {
          q: "Pourquoi ne reçois-je pas d'e-mails ?",
          a: "Le canal e-mail est facultatif. S'il n'est pas configuré pour votre organisation, seules les notifications dans l'application partent. Votre administrateur peut le vérifier.",
        },
        {
          q: "Les notifications concernent-elles seulement le courrier ?",
          a: "Elles accompagnent surtout le courrier : imputations, échéances, validations. Elles couvrent aussi les décisions sur les demandes d'accès.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "imputation-et-parapheur/rappels-et-echeances",
        "administration-et-utilisateurs/identite-et-e-mails",
      ],
    },
  ],
};
