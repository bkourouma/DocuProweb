import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "imputation-et-parapheur",
  title: "Imputation et parapheur",
  metaTitle: "Imputation de courrier et parapheur électronique",
  summary:
    "Contrôlez les courriers arrivés, imputez-les, suivez les échéances et faites valider : le circuit d'imputation et de parapheur de Docu-Courriers.",
  intro:
    "Une fois enregistré, un courrier circule entre ceux qui doivent le contrôler, le traiter ou le valider. Docu-Courriers organise ce circuit avec des files de travail : « Courriers arrivés » pour le destinataire principal, « Courriers Imputés » pour chaque personne concernée, « Suivi des courriers » pour les échéances et « Validation » pour la direction. Des rappels automatiques préviennent à l'approche de la date butoir.",
  features: [
    {
      slug: "controle-des-courriers-arrives",
      title: "Contrôle des courriers arrivés",
      h1: "Contrôler les courriers arrivés qui vous sont adressés",
      metaTitle: "Contrôle des courriers arrivés par le destinataire",
      summary:
        "La file « Courriers arrivés » liste les courriers adressés à vous comme destinataire principal et en attente de validation, avec leur échéance.",
      intro:
        "L'écran « Courriers arrivés » est la boîte de réception du destinataire principal désigné à l'enregistrement. Il n'y figure que les courriers qui vous sont adressés, tant qu'ils ne sont pas validés. Le contrôle n'a pas de bouton dédié : dès que vous imputez le courrier, il est validé et quitte la file.",
      enBref:
        "Seuls les courriers dont vous êtes le destinataire principal apparaissent ici. Ouvrez-en un, lisez-le, puis [imputez-le](/wiki/imputation-et-parapheur/imputer-un-courrier) : il est alors validé de lui-même. L'échéance est visible dès la liste.",
      modules: ["docu-courriers"],
      profiles: ["destinataire"],
      menu: "Docu-Courriers › Traiter › Courriers arrivés",
      status: "disponible",
      actions: [
        {
          title: "Consulter la file des courriers arrivés",
          goal: "Voir les courriers qui attendent votre contrôle.",
          output:
            "Une liste avec le numéro d'enregistrement, l'objet, le sens, le correspondant, le destinataire et la date butoir. Les retards de la page sont signalés.",
          prereq:
            "Le courrier a été enregistré avec vous (ou votre rôle) comme destinataire.",
        },
        {
          title: "Ouvrir la fiche d'un courrier",
          goal: "Lire le courrier et ses pièces avant de décider.",
          output:
            "La fiche en pleine page, avec les onglets « Courrier », « Imputations » et « Fichiers ».",
        },
        {
          title: "Imputer le courrier pour le valider",
          goal: "Confier le courrier à une ou plusieurs personnes, ce qui le valide.",
          input: "Un rôle, un ou plusieurs destinataires et un type d'imputation.",
          output:
            "Le courrier est validé automatiquement et sort de la file « Courriers arrivés ». Il n'y revient pas.",
        },
        {
          title: "Repérer les courriers urgents",
          goal: "Prioriser selon la date butoir.",
          output:
            "L'échéance est affichée dès la liste, sans ouvrir chaque fiche.",
        },
      ],
      faq: [
        {
          q: "Un autre collègue voit-il mes courriers à contrôler ?",
          a: "Non. Ce n'est pas une file commune : un courrier n'apparaît que pour son destinataire principal.",
        },
        {
          q: "Où est le bouton « Valider » ?",
          a: "Il n'existe pas : le contrôle se fait en imputant le courrier. L'imputation le valide et le retire de la file.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/parapheur",
      ],
    },
    {
      slug: "imputer-un-courrier",
      title: "Imputer un courrier",
      h1: "Imputer un courrier : types d'imputation et fiche d'imputation",
      metaTitle: "Imputation de courrier : types et fiche d'imputation",
      summary:
        "Imputez un courrier à une ou plusieurs personnes avec un type d'imputation, une échéance et des instructions, puis imprimez la fiche d'imputation.",
      intro:
        "L'imputation confie un courrier à une personne : pour traitement, pour validation, pour suivi ou en copie. Vous choisissez un rôle, les destinataires, un type d'imputation, une échéance facultative et des instructions. Chaque imputation reste visible et datée sur la fiche du courrier, et une fiche d'imputation peut être imprimée ou téléchargée.",
      enBref:
        "Quatre types d'imputation sont fournis par le système, d'autres se paramètrent. Une imputation se crée depuis l'onglet « Imputations » de la fiche. La fiche d'imputation récapitule le circuit du courrier.",
      sections: [
        {
          title: "Les types d'imputation",
          body: [
            [
              "Validation DG : demande la validation de la direction générale.",
              "Pour Suivi : le courrier est destiné au suivi.",
              "Validation Direction : demande la validation de la direction.",
              "En Copie : information sans traitement attendu ; c'est le type appliqué aux personnes en copie à l'enregistrement.",
            ],
            "Ces quatre types système sont à ne pas désactiver. Les autres types se créent dans le [paramétrage des courriers](/wiki/administration-et-utilisateurs/parametrage-des-courriers). L'option « Suivi » d'un type fait que l'imputation est considérée comme traitée dès que son destinataire consulte le courrier.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["destinataire", "direction"],
      menu: "Docu-Courriers › Traiter › Courriers arrivés",
      status: "disponible",
      actions: [
        {
          title: "Ajouter une imputation",
          goal: "Confier le courrier à une ou plusieurs personnes.",
          input:
            "Un rôle, un ou plusieurs destinataires de ce rôle (liste des utilisateurs actifs), un type d'imputation, une échéance facultative et des instructions de traitement.",
          output:
            "Une imputation par destinataire, visible dans l'onglet « Imputations » avec son état « En attente ».",
        },
        {
          title: "Demander une validation DG ou Direction",
          goal: "Faire valider le courrier par la direction générale ou la direction.",
          input: "Le type d'imputation « Validation DG » ou « Validation Direction ».",
          output:
            "La demande de validation est portée par l'imputation. La validation DG s'enregistre depuis la fiche du courrier, après confirmation, et ne peut plus être retirée depuis l'application.",
        },
        {
          title: "Mettre des personnes en copie",
          goal: "Informer sans demander de traitement.",
          input:
            "Le type « En Copie », ou la liste « En copie » du formulaire d'enregistrement.",
          output: "Les personnes concernées reçoivent le courrier en information.",
        },
        {
          title: "Traiter ou supprimer une imputation",
          goal: "Clore une imputation faite, ou retirer celle qui est erronée.",
          output:
            "Une imputation traitée passe à l'état « Traitée » avec sa date. La suppression demande une confirmation.",
        },
        {
          title: "Générer la fiche d'imputation",
          goal: "Obtenir un document qui récapitule le courrier et ses imputations.",
          output:
            "Depuis « Suivi des courriers », une fenêtre « Fiche d'imputation » s'ouvre : vous pouvez l'imprimer ou la télécharger au format DOCX. Son historique reprend les actions datées du courrier.",
        },
        {
          title: "Paramétrer les types d'imputation",
          goal: "Adapter les types proposés à votre organisation.",
          input:
            "Le libellé d'un nouveau type et son option « Suivi », dans l'administration.",
          output: "Le type apparaît dans la liste du formulaire d'imputation.",
          prereq: "Droits d'administration du paramétrage des courriers.",
          profiles: ["administrateur"],
        },
      ],
      faq: [
        {
          q: "Peut-on imputer à plusieurs personnes à la fois ?",
          a: "Oui. Le formulaire accepte un ou plusieurs destinataires pour un même rôle et crée une imputation par personne.",
        },
        {
          q: "À quoi sert l'option « Suivi » d'un type ?",
          a: "Elle évite un traitement manuel : l'imputation de ce type est traitée automatiquement quand le destinataire lit le courrier.",
        },
        {
          q: "Peut-on créer ses propres types d'imputation ?",
          a: "Oui, dans l'administration. Les quatre types système restent en place et ne doivent pas être désactivés.",
        },
      ],
      related: [
        "imputation-et-parapheur/controle-des-courriers-arrives",
        "imputation-et-parapheur/suivi-et-validation",
        "administration-et-utilisateurs/parametrage-des-courriers",
      ],
    },
    {
      slug: "parapheur",
      title: "Parapheur",
      h1: "Parapheur : votre boîte de travail des courriers imputés",
      metaTitle: "Parapheur électronique : courriers imputés",
      summary:
        "Le parapheur de Docu-Courriers est votre boîte de travail personnelle : les courriers qui vous sont confiés pour traitement, réponse ou avis.",
      intro:
        "L'écran « Courriers Imputés » est votre parapheur. Il rassemble les courriers qu'on vous a confiés, avec leur échéance visible dès la liste pour prioriser. Chaque ligne ouvre la fiche du courrier, où vous traitez votre imputation.",
      enBref:
        "Une boîte de travail personnelle, sans filtre à régler. Les courriers sont classés avec leur date butoir. Vous ouvrez la fiche, vous traitez, et l'imputation passe à « Traitée ».",
      modules: ["docu-courriers"],
      profiles: ["destinataire", "direction"],
      menu: "Docu-Courriers › Traiter › Courriers Imputés",
      status: "disponible",
      actions: [
        {
          title: "Consulter votre boîte de travail",
          goal: "Voir tous les courriers qui vous sont imputés.",
          output:
            "La liste avec numéro, objet, sens, correspondant, destinataire et date butoir. L'écran indique combien de courriers sont en retard sur la page.",
        },
        {
          title: "Ouvrir un courrier à traiter",
          goal: "Lire le courrier, ses instructions et ses fichiers.",
          output:
            "La fiche en pleine page, avec l'aperçu du courrier et les instructions de l'imputation.",
        },
        {
          title: "Traiter votre imputation",
          goal: "Indiquer que votre part du travail est faite.",
          output: "L'imputation passe à l'état « Traitée » avec sa date.",
        },
        {
          title: "Enregistrer la réponse",
          goal: "Noter que la réponse au courrier a été apportée.",
          output:
            "Le courrier porte la mention d'enregistrement de la réponse, avec une trace datée dans son historique.",
        },
      ],
      faq: [
        {
          q: "Quelle différence avec « Courriers arrivés » ?",
          a: "« Courriers arrivés » concerne le destinataire principal avant validation. Le parapheur regroupe les courriers qu'on vous a imputés ensuite.",
        },
        {
          q: "Le parapheur remplace-t-il le papier ?",
          a: "Il remplace la circulation du dossier papier par une boîte de travail numérique : le courrier numérisé, ses instructions et son échéance sont consultables depuis la fiche.",
        },
      ],
      related: [
        "imputation-et-parapheur/suivi-et-validation",
        "imputation-et-parapheur/rappels-et-echeances",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
    {
      slug: "suivi-et-validation",
      title: "Suivi et validation",
      h1: "Suivi des courriers en cours et validation de la direction",
      metaTitle: "Suivi des courriers et validation direction",
      summary:
        "Suivez les courriers en cours avec leurs échéances, ouvrez la fiche d'imputation, puis faites valider et marquez les courriers comme traités en lot.",
      intro:
        "Deux écrans complètent le circuit. « Suivi des courriers » liste les courriers en cours avec leurs échéances, pour piloter et relancer. « Validation » présente les courriers validés au contrôle et pas encore traités : la direction peut en marquer plusieurs comme traités d'un seul geste.",
      enBref:
        "Le suivi donne la vue d'ensemble des courriers ouverts. La validation sert à clore les courriers : sélection multiple, confirmation, puis imputations closes. L'étendue du suivi dépend des droits de votre rôle.",
      sections: [
        {
          title: "Qui voit quoi dans le suivi",
          body: [
            [
              "Le suivi permanent donne accès à tous les courriers en cours.",
              "Le suivi limité aux courriers imputés ne montre que ceux où vous portez une imputation.",
              "Sans l'une ou l'autre de ces permissions, l'écran n'est pas accessible.",
            ],
            "Le périmètre est fixé par le serveur selon votre rôle : il ne se règle pas à l'écran. Voir [permissions de suivi courrier](/wiki/gouvernance-et-securite/permissions-de-suivi-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "direction", "destinataire"],
      menu: "Docu-Courriers › Suivre › Suivi des courriers",
      status: "disponible",
      actions: [
        {
          title: "Suivre les courriers en cours",
          goal: "Voir les courriers non traités avec leur date butoir.",
          output:
            "Une liste paginée, avec les retards signalés, et l'accès à la fiche de chaque courrier.",
        },
        {
          title: "Ouvrir la fiche d'imputation",
          goal: "Obtenir le récapitulatif d'un courrier et de ses imputations.",
          output:
            "Une icône « Fiche d'imputation » sur chaque ligne ouvre un aperçu à imprimer ou à télécharger.",
        },
        {
          title: "Consulter les courriers à valider",
          goal: "Voir les courriers contrôlés qui n'ont pas encore été traités.",
          output: "La liste de l'écran « Validation », avec l'aperçu d'un courrier au clic.",
          profiles: ["direction"],
        },
        {
          title: "Marquer des courriers comme traités",
          goal: "Clore plusieurs courriers en une seule opération.",
          input: "Cochez un ou plusieurs courriers, puis « Marquer comme traité ».",
          output:
            "Après confirmation, les imputations sont closes et les courriers sortent des files actives. Elles ne peuvent plus être rouvertes depuis l'application.",
          profiles: ["direction"],
        },
        {
          title: "Marquer un courrier comme traité depuis sa fiche",
          goal: "Clore un courrier isolé en un clic.",
          output: "Le courrier est marqué traité, sans confirmation supplémentaire.",
        },
      ],
      faq: [
        {
          q: "Peut-on annuler « Marquer comme traité » ?",
          a: "Non, pas depuis l'application. C'est pourquoi la validation en lot demande une confirmation.",
        },
        {
          q: "Pourquoi ne vois-je pas tous les courriers dans le suivi ?",
          a: "Votre rôle peut être limité aux courriers qui vous sont imputés. Un administrateur peut lui accorder le suivi de tous les courriers.",
        },
      ],
      related: [
        "imputation-et-parapheur/rappels-et-echeances",
        "tableaux-de-bord/tableau-de-bord-courriers",
        "gouvernance-et-securite/permissions-de-suivi-courrier",
      ],
    },
    {
      slug: "rappels-et-echeances",
      title: "Rappels et échéances",
      h1: "Rappels automatiques et échéances des courriers",
      metaTitle: "Rappels et échéances de courrier : alertes",
      summary:
        "Docu-Courriers prévient à l'approche de la date butoir d'un courrier et de l'échéance d'une imputation, sans vous submerger de relances.",
      intro:
        "Chaque courrier peut avoir une date butoir, et chaque imputation une échéance. Docu-Courriers vous prévient par paliers, avant puis après le dépassement. Le bandeau affiché sur la fiche et les rappels envoyés annoncent le même palier le même jour.",
      enBref:
        "Un bandeau sur la fiche du courrier annonce l'échéance à l'approche, le jour même, puis le retard. Des rappels automatiques sont envoyés à ces mêmes moments. Un délai minimum entre deux rappels d'imputation évite l'excès de messages.",
      sections: [
        {
          title: "Les paliers d'alerte",
          body: [
            [
              "Première alerte : l'échéance approche.",
              "Rappel : l'échéance est proche.",
              "Dernière chance : l'échéance est demain.",
              "Urgence : l'échéance est aujourd'hui.",
              "Retard : l'échéance est dépassée.",
            ],
            "Entre deux paliers, rien n'est affiché ni envoyé, volontairement. Un courrier traité n'affiche plus d'alerte.",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["destinataire", "bureau-ordre", "direction"],
      menu: "Docu-Courriers › Suivre › Suivi des courriers",
      status: "disponible",
      actions: [
        {
          title: "Fixer une date butoir",
          goal: "Donner une échéance au courrier.",
          output:
            "La date butoir s'affiche dans les listes et déclenche les paliers d'alerte.",
        },
        {
          title: "Fixer l'échéance d'une imputation",
          goal: "Demander un traitement avant une date donnée.",
          input: "Une date dans le champ « Échéance » du formulaire d'imputation.",
          output:
            "Le destinataire est averti à l'approche de l'échéance de son imputation.",
        },
        {
          title: "Lire le bandeau d'échéance",
          goal: "Savoir où en est le courrier.",
          output:
            "Le bandeau indique par exemple « Échéance demain » ou « Échéance dépassée », avec la date et le nombre de jours de retard.",
        },
        {
          title: "Recevoir les rappels automatiques",
          goal: "Être prévenu sans surveiller les listes.",
          output:
            "Des rappels sont envoyés aux paliers d'alerte. Un intervalle minimum entre deux rappels d'une même imputation limite les relances répétées.",
        },
        {
          title: "Repérer les retards dans les files",
          goal: "Traiter en priorité ce qui est en retard.",
          output:
            "Les listes de travail indiquent la date butoir et le retard, et signalent le nombre de courriers en retard sur la page.",
        },
      ],
      faq: [
        {
          q: "Pourquoi ne suis-je pas prévenu tous les jours ?",
          a: "Les alertes suivent des paliers précis, pour ne pas multiplier les messages. Entre deux paliers, le système reste volontairement silencieux.",
        },
        {
          q: "Les rappels continuent-ils après le traitement ?",
          a: "Non. Un courrier traité n'affiche plus d'alerte, car son échéance n'engage plus personne.",
        },
      ],
      related: [
        "imputation-et-parapheur/suivi-et-validation",
        "tableaux-de-bord/notifications",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
  ],
};
