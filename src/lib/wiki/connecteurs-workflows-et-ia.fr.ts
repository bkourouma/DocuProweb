import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "connecteurs-workflows-et-ia",
  title: "Connecteurs, workflows et IA",
  metaTitle: "Connecteurs, workflows Docu-Flow et recherche IA",
  summary:
    "Reprenez des documents depuis vos sources externes, faites circuler le travail avec Docu-Flow et interrogez vos documents avec une IA optionnelle.",
  intro:
    "Ce domaine regroupe les fonctions Docu-GED les plus récentes : les connecteurs qui reprennent des documents depuis des sources externes, les workflows Docu-Flow qui font circuler le travail entre personnes et agents, et la recherche IA. Ces fonctions sont en cours de déploiement : leur disponibilité pour une organisation se confirme en démonstration. L'IA est toujours optionnelle : elle propose, une personne valide. Elle se règle depuis l'écran Réglages IA, réservé aux administrateurs.",
  features: [
    {
      slug: "connecteurs",
      title: "Connecteurs",
      h1: "Connecteurs de sources : reprendre des documents d'un dossier, d'une messagerie ou du cloud",
      metaTitle: "Connecteurs : importer des documents depuis vos sources",
      summary:
        "Reliez DocuPro à un dossier surveillé, une boîte e-mail, Google Drive, OneDrive, SharePoint ou Outlook et reprenez vos documents en copie ou en synchronisation.",
      intro:
        "Un connecteur relie DocuPro à une source externe d'où reprendre des documents. Un administrateur le crée, choisit le type de source et le mode de reprise, puis lance ou planifie la synchronisation. Les documents repris s'ajoutent à votre GED, avec leur provenance, et peuvent alimenter la [recherche IA](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions).",
      enBref:
        "Types de sources proposés : dossier surveillé, boîte e-mail dédiée, Google Drive, Microsoft OneDrive, SharePoint, pièces jointes Outlook et messagerie WhatsApp Business. Trois modes de reprise : copie, indexation en place et synchronisation. L'écran des connecteurs est réservé à l'administration.",
      sections: [
        {
          title: "Les trois modes de reprise",
          body: [
            [
              "Copie : le fichier est importé dans DocuPro, qui en devient dépositaire ; la source n'est plus nécessaire ensuite.",
              "Indexation en place : seul le texte est conservé pour la recherche ; le fichier reste à la source.",
              "Synchronisation : la copie est tenue à jour, les modifications faites à la source sont répercutées.",
            ],
            "Tous les types ne proposent pas tous les modes : le mode est parfois imposé par le type de source, et l'écran l'indique.",
          ],
        },
        {
          title: "Droits d'origine et groupes",
          body: [
            "Un document repris n'est jamais plus ouvert que dans sa source. Vous associez des adresses ou comptes de la source à des groupes DocuPro ; sans correspondance, le document n'est visible que des groupes de repli que vous indiquez. Les changements de droits faits plus tard à la source ne sont pas répercutés automatiquement sur les documents déjà repris.",
          ],
        },
        {
          title: "Suivre ce qui a été repris",
          body: [
            "Le détail d'un connecteur liste les synchronisations (début, fin, résultat, éléments créés, en erreur ou en doublon) et les éléments repris avec leur provenance : état, dates d'origine, auteur, droits d'origine et lien vers le document. Un contenu déjà présent est reconnu comme doublon.",
          ],
        },
      ],
      modules: ["docu-ged", "socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Administration › Connecteurs",
      status: "deploiement",
      actions: [
        {
          title: "Créer un connecteur",
          goal: "Déclarer une source à partir de laquelle reprendre des documents.",
          input: "Un libellé, le type de source, le mode de reprise, le dossier de destination et la planification.",
          output: "Un connecteur actif, listé dans l'écran Connecteurs. Le type ne peut plus être modifié ensuite.",
          prereq: "Le rôle d'administrateur.",
        },
        {
          title: "Autoriser l'accès au compte d'une source cloud",
          goal: "Relier un compte Google ou Microsoft au connecteur, en lecture seule.",
          input: "Une autorisation donnée depuis le bouton « Autoriser » du connecteur.",
          output: "Le connecteur peut lire les fichiers ou les pièces jointes du compte, sans les modifier ni les supprimer.",
          prereq: "Le connecteur de type Google Drive, OneDrive, SharePoint ou Outlook doit être enregistré.",
        },
        {
          title: "Associer les droits de la source aux groupes DocuPro",
          goal: "Décider qui peut voir les documents repris.",
          input: "Des correspondances « adresse ou compte de la source → groupe DocuPro » et des groupes de repli.",
          output: "Les documents repris sont visibles des groupes désignés, jamais davantage que dans la source.",
        },
        {
          title: "Tester la connexion",
          goal: "Vérifier que DocuPro atteint bien la source avec les réglages saisis.",
          output: "Un message « Test de connexion réussi » ou « Test de connexion échoué ».",
        },
        {
          title: "Lancer ou planifier une synchronisation",
          goal: "Reprendre les nouveaux éléments de la source, à la demande ou à intervalle régulier.",
          input: "Le bouton « Synchroniser maintenant », ou un intervalle en minutes.",
          output: "Une passe de synchronisation, listée avec son résultat.",
        },
        {
          title: "Consulter les synchronisations et les éléments repris",
          goal: "Savoir ce qui a été importé, ce qui est en erreur et ce qui est un doublon.",
          output: "L'historique des passes et la liste des éléments avec leur état, leur provenance et leur document.",
        },
        {
          title: "Activer ou désactiver un connecteur",
          goal: "Suspendre ou reprendre un connecteur sans le recréer.",
          prereq: "Une confirmation est demandée avant la désactivation.",
          output: "Le connecteur n'est plus synchronisé tant qu'il est inactif.",
        },
      ],
      faq: [
        {
          q: "DocuPro modifie-t-il les fichiers de la source ?",
          a: "Non. Les connecteurs de dossiers et de messagerie lisent la source sans la modifier, et l'autorisation demandée aux comptes cloud est en lecture seule.",
        },
        {
          q: "Les droits d'accès de la source sont-ils recopiés automatiquement ?",
          a: "Pas intégralement. Vous associez des comptes de la source à des groupes DocuPro, avec des groupes de repli. Une modification ou un retrait de droit fait ensuite à la source n'est pas répercuté automatiquement sur le document déjà repris.",
        },
        {
          q: "Les documents repris sont-ils analysés par l'IA ?",
          a: "Seulement si l'IA est activée par votre administrateur, voir [paramétrage de l'IA](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia). Sinon, aucun contenu n'est envoyé à un modèle.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "workflows-docu-flow",
      title: "Workflows Docu-Flow",
      h1: "Workflows Docu-Flow : concevoir, lancer et suivre des circuits de traitement",
      metaTitle: "Workflows Docu-Flow : circuits, tâches et agents IA",
      summary:
        "Concevez des circuits d'étapes, lancez-les, traitez vos tâches dans une boîte unique et suivez chaque instance, avec des agents IA validés par une personne.",
      intro:
        "Docu-Flow fait circuler un travail (un courrier, un document, une demande) entre des personnes et, au choix, des agents d'IA, selon un circuit d'étapes dessiné à l'écran. Chaque étape humaine est confiée à une personne, un groupe ou un rôle ; chaque décision est journalisée. Un agent propose, une personne valide. Les workflows s'appuient sur les [courriers](/wiki/imputation-et-parapheur/imputer-un-courrier) et les documents de l'organisation.",
      enBref:
        "Cinq écrans couvrent le cycle : Conception des workflows, Lancer un workflow, Boîte de tâches, Suivi des workflows et Administration des workflows. Un administrateur autorise les outils des agents, fixe des plafonds de coût et dispose d'un arrêt d'urgence. L'IA reste optionnelle et soumise à validation humaine.",
      sections: [
        {
          title: "Les écrans de Docu-Flow",
          body: [
            [
              "Conception des workflows : créer un circuit à partir d'un modèle ou en décrivant le besoin en français, l'ajuster dans un éditeur graphique, vérifier et publier. Une version publiée ne change plus.",
              "Lancer un workflow : choisir un workflow publié et le démarrer, avec au besoin des données et un objet lié.",
              "Boîte de tâches : réunit les tâches qui vous sont confiées et les propositions d'agent à valider.",
              "Suivi des workflows : vos instances, leurs étapes franchies et un journal lisible.",
              "Administration des workflows : toutes les instances, que l'on peut annuler, suspendre ou reprendre.",
            ],
          ],
        },
        {
          title: "Agents d'IA et garde-fous",
          body: [
            "Une étape peut être confiée à un agent. Au niveau « suggère », rien n'est appliqué ; au niveau « agit avec validation », l'agent prépare une action qu'une personne applique. Le niveau « autonome » est réservé à un workflow marqué à faible risque et évalué. Le catalogue propose notamment des agents de tri du courrier, de rédaction de réponse, de contrôle de dossier et de relance d'imputations, ainsi que des circuits sans IA.",
            "Un administrateur choisit les outils que chaque workflow autorise, fixe des plafonds de coût, et peut déclencher un arrêt d'urgence : plus aucun appel au modèle, et les tâches reviennent à une personne.",
          ],
        },
      ],
      modules: ["docu-flow", "docu-ged"],
      profiles: ["utilisateur", "administrateur"],
      menu: "Docu-Flow › Traiter › Boîte de tâches",
      status: "deploiement",
      actions: [
        {
          title: "Créer un workflow à partir d'un modèle ou d'une description",
          goal: "Obtenir un brouillon de circuit, à relire avant toute publication.",
          input: "Le choix d'un modèle du catalogue, ou une description du besoin en français.",
          output: "Un brouillon avec ses hypothèses et les éléments à compléter. Rien n'est publié automatiquement.",
          prereq: "Le droit d'accès à la conception des workflows.",
        },
        {
          title: "Modifier et publier un workflow",
          goal: "Compléter les étapes, les responsables, les seuils et les échéances, puis mettre le circuit en service.",
          input: "Des étapes (formulaire, validation, décision, affectation, liste de vérification, génération, agent) reliées entre elles.",
          output: "Une version publiée, figée. Pour la modifier, on crée un nouveau brouillon.",
        },
        {
          title: "Lancer un workflow",
          goal: "Démarrer un circuit publié pour un travail précis.",
          input: "Le workflow choisi, des données facultatives et, si besoin, l'objet lié (courrier, document).",
          output: "Une instance en cours, suivie dans l'écran Suivi des workflows.",
          prereq: "Le droit de lancer des workflows et un workflow publié.",
        },
        {
          title: "Traiter une tâche dans la boîte",
          goal: "Remplir un formulaire, valider, rejeter ou déléguer une tâche qui vous est confiée.",
          input: "La réponse demandée par l'étape, un commentaire facultatif, ou le choix d'un autre utilisateur pour déléguer.",
          output: "La tâche est terminée et le circuit avance à l'étape suivante.",
        },
        {
          title: "Valider une proposition d'un agent",
          goal: "Accepter, modifier ou refuser ce que l'agent propose avant tout effet.",
          output: "La proposition s'affiche avec son explication, ses sources et sa confiance. Refuser n'applique rien.",
          prereq: "Une étape agent configurée, et l'IA activée dans les réglages.",
        },
        {
          title: "Suivre, suspendre, reprendre ou annuler une instance",
          goal: "Garder la main sur un circuit en cours.",
          output: "Les étapes franchies, un journal lisible et les actions suspendre, reprendre ou annuler.",
          prereq: "Être le lanceur, ou administrateur des workflows.",
        },
        {
          title: "Régler les outils, l'évaluation et les plafonds des agents",
          goal: "Encadrer ce que les agents peuvent faire et dépenser.",
          input: "Les outils autorisés par workflow, les jeux d'évaluation, les plafonds de coût et l'arrêt d'urgence.",
          output: "Des agents limités aux outils autorisés, évalués avant tout niveau autonome, et stoppables immédiatement.",
          prereq: "Le droit d'administrer les workflows.",
        },
      ],
      faq: [
        {
          q: "Un agent peut-il agir sans que je valide ?",
          a: "Par défaut non : l'agent propose, une personne valide. Le niveau autonome est réservé à un workflow marqué à faible risque par un administrateur et dont l'étape a réussi son évaluation.",
        },
        {
          q: "Peut-on décrire un workflow en langage courant ?",
          a: "Oui. L'écran de conception génère un brouillon à partir d'une description, avec ses hypothèses. Il faut le relire, le corriger et le publier soi-même.",
        },
        {
          q: "Les workflows peuvent-ils démarrer automatiquement ?",
          a: "Des déclencheurs par événement (arrivée d'un courrier, dépôt d'un document, échéance atteinte, seuil franchi) existent et s'affichent dans la fiche d'un workflow. Leur mise en place se confirme en démonstration.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "imputation-et-parapheur/imputer-un-courrier",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "recherche-ia-et-questions",
      title: "Recherche IA et questions",
      h1: "Recherche IA : poser une question à vos documents en langage courant",
      metaTitle: "Recherche IA : interroger vos documents en langage courant",
      summary:
        "Posez une question en langage courant à vos documents : DocuPro propose des passages pertinents et une réponse avec ses sources, à vérifier par vous.",
      intro:
        "L'écran Recherche IA complète la [recherche multicritère](/wiki/recherche-et-export/recherche-multicritere). Vous écrivez une question, vous obtenez soit des passages de documents qui s'en rapprochent, soit une réponse rédigée qui cite ses sources. Seuls les documents que vous avez le droit de consulter sont utilisés. La réponse est une aide : elle se vérifie dans les documents cités.",
      enBref:
        "Deux boutons : « Rechercher » liste des passages pertinents, « Poser la question » rédige une réponse appuyée sur des sources cliquables. Si l'IA est désactivée, la recherche retombe sur le plein texte et l'écran le dit. Ni résultat ni réponse n'est garanti : l'écran peut répondre qu'il n'a trouvé aucune réponse fiable.",
      sections: [
        {
          title: "Ce que l'écran affiche",
          body: [
            [
              "Passages pertinents : extraits de documents proches de la question, avec un indicateur de pertinence.",
              "Réponse : un texte rédigé, dont les repères numérotés renvoient aux sources citées.",
              "Sources citées : le document, sa version et les pages concernées, avec un lien pour l'ouvrir.",
              "Exemples de questions pour démarrer.",
            ],
          ],
        },
        {
          title: "Limites à connaître",
          body: [
            "La recherche ne porte que sur les documents dont le texte a été indexé pour la recherche IA. L'IA se règle dans le [paramétrage de l'IA](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia) : désactivée, elle ne reçoit aucune donnée, et le masquage des données sensibles y est obligatoire en mode cloud.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Consulter › Recherche IA",
      status: "deploiement",
      actions: [
        {
          title: "Poser une question en langage courant",
          goal: "Obtenir une réponse rédigée à partir de vos documents.",
          input: "Une question, envoyée avec la touche Entrée (Maj+Entrée pour un saut de ligne).",
          output: "Une réponse accompagnée de ses sources citées, ou le message « Aucune réponse fiable trouvée ».",
          prereq: "L'IA activée par l'administrateur de l'organisation.",
        },
        {
          title: "Rechercher des passages pertinents",
          goal: "Retrouver les extraits de documents qui se rapprochent du sens de votre requête.",
          input: "Un texte de recherche et le bouton « Rechercher ».",
          output: "Une liste de passages avec leur document, leur version, leurs pages et leur pertinence.",
        },
        {
          title: "Vérifier les sources citées",
          goal: "Contrôler la réponse dans les documents d'origine.",
          input: "Un clic sur un repère de la réponse ou sur une source.",
          output: "Le document cité s'ouvre ; la version et les pages sont indiquées à côté.",
        },
        {
          title: "Annuler une recherche en cours",
          goal: "Interrompre une requête qui met du temps à répondre.",
          input: "Le bouton Annuler.",
          output: "L'écran revient à l'état d'avant la requête.",
        },
        {
          title: "Utiliser la recherche plein texte quand l'IA est désactivée",
          goal: "Continuer à chercher même sans modèle d'IA.",
          output: "Des documents trouvés par recherche plein texte, avec un message indiquant que l'IA est désactivée.",
          status: "disponible",
        },
      ],
      faq: [
        {
          q: "La réponse de l'IA est-elle fiable ?",
          a: "Elle ne l'est pas par principe : c'est une proposition appuyée sur les sources citées, que vous vérifiez. Quand aucune source ne convient, l'écran indique qu'aucune réponse fiable n'a été trouvée.",
        },
        {
          q: "Puis-je obtenir des documents auxquels je n'ai pas droit ?",
          a: "Non. La recherche IA applique les mêmes droits d'accès que le reste de l'application : seuls les documents autorisés fournissent des passages et des sources.",
        },
        {
          q: "Que se passe-t-il si l'IA est désactivée ?",
          a: "L'écran le signale et propose des résultats de recherche plein texte. Rien n'est envoyé à un modèle d'IA.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "recherche-et-export/recherche-multicritere",
        "espaces-et-editeur/redaction-assistee",
      ],
    },
    {
      slug: "parametrage-de-l-ia",
      title: "Paramétrage de l'IA",
      h1: "Paramétrage de l'IA : mode, masquage des données et limites",
      metaTitle: "Paramétrage de l'IA : mode, masquage et données",
      summary:
        "Choisissez si l'IA est désactivée, locale ou cloud pour votre organisation et activez le masquage des données sensibles avant tout envoi à un modèle.",
      intro:
        "L'écran Réglages IA, réservé aux administrateurs de l'organisation, décide si les fonctions d'IA sont utilisables. Vous choisissez un mode : désactivée, locale ou cloud, puis le masquage des données sensibles. Le fournisseur, les modèles et le point d'accès sont gérés par l'exploitant de la plateforme. Les fonctions d'IA, comme la [recherche IA](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions), restent optionnelles et soumises à validation humaine.",
      enBref:
        "Trois modes : Désactivée (aucune donnée envoyée à un modèle), Locale (modèle sur un service local fixé par l'exploitant) et Cloud (service cloud fixé par l'exploitant, masquage obligatoire). Deux réglages sont en lecture seule : le seuil d'application automatique et le délai d'attente d'une analyse.",
      sections: [
        {
          title: "Les trois modes",
          body: [
            [
              "Désactivée : aucune donnée n'est envoyée à un modèle. Les fonctions d'IA affichent qu'elles sont désactivées.",
              "Locale : le modèle tourne sur un service local fixé par l'exploitant.",
              "Cloud : le modèle est un service cloud fixé par l'exploitant ; le masquage des données est obligatoire.",
            ],
            "Les modes local et cloud ne sont disponibles que si l'exploitant a configuré le service correspondant pour votre organisation.",
          ],
        },
        {
          title: "Ce que l'IA décide, et ce qu'elle ne décide pas",
          body: [
            "L'IA propose ; une personne valide. Tant que le seuil d'application automatique n'est pas défini par l'exploitant, rien n'est appliqué sans validation. Chaque appel à un modèle est journalisé.",
          ],
        },
      ],
      modules: ["docu-ged", "socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Administration › Réglages IA",
      status: "deploiement",
      actions: [
        {
          title: "Choisir le mode de l'IA",
          goal: "Décider si l'IA est désactivée, locale ou cloud pour l'organisation.",
          input: "L'un des trois modes, avec le texte d'aide de chacun.",
          output: "Le mode enregistré, ou un message si le service correspondant n'est pas encore configuré par l'exploitant.",
          prereq: "Être administrateur de l'organisation.",
        },
        {
          title: "Activer le masquage des données sensibles",
          goal: "Masquer les données sensibles avant tout envoi à un modèle.",
          input: "L'interrupteur « Masquage des données sensibles ».",
          output: "Le texte envoyé à un modèle est masqué. En mode cloud, le masquage ne peut pas être désactivé.",
        },
        {
          title: "Consulter les réglages fixés par l'exploitant",
          goal: "Connaître le seuil d'application automatique et le délai d'attente d'une analyse.",
          output: "Deux valeurs en lecture seule ; pour les modifier, il faut s'adresser à l'exploitant.",
        },
        {
          title: "Désactiver l'IA",
          goal: "Interrompre toute utilisation de l'IA dans l'organisation.",
          input: "Le mode « Désactivée », puis l'enregistrement.",
          output: "Aucune donnée n'est envoyée à un modèle ; les écrans d'IA indiquent qu'elle est désactivée.",
        },
      ],
      faq: [
        {
          q: "Qui choisit le fournisseur et les modèles d'IA ?",
          a: "L'exploitant de la plateforme. L'administrateur de l'organisation choisit seulement le mode et le masquage.",
        },
        {
          q: "L'IA applique-t-elle des changements toute seule ?",
          a: "Non par défaut. Tant que l'exploitant n'a pas défini de seuil d'application automatique, chaque proposition attend une validation par une personne.",
        },
        {
          q: "Quelles fonctions dépendent de ce réglage ?",
          a: "La [recherche IA](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions), les agents des [workflows Docu-Flow](/wiki/connecteurs-workflows-et-ia/workflows-docu-flow) et d'autres fonctions optionnelles d'extraction.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
        "connecteurs-workflows-et-ia/workflows-docu-flow",
        "gouvernance-et-securite/nettoyage-et-gouvernance",
      ],
    },
  ],
};
