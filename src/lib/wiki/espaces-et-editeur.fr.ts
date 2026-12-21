import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "espaces-et-editeur",
  title: "Espaces et éditeur collaboratif",
  metaTitle: "Espaces de travail et éditeur collaboratif de documents",
  summary:
    "Regroupez des documents dans des espaces partagés, rédigez à plusieurs en temps réel, suivez les versions et validez vous-même chaque brouillon IA.",
  intro:
    "Docu-GED ajoute à l'archivage un lieu de travail : l'espace regroupe des documents, des membres et, au besoin, une publication. Dans un espace, on rédige à plusieurs dans l'éditeur collaboratif, avec commentaires, mentions et échange au format DOCX. Chaque enregistrement laisse une version que l'on peut restaurer, et l'assistant de rédaction propose un brouillon que vous seul décidez d'insérer. Ces fonctions sont en cours de déploiement : leur disponibilité pour votre organisation se confirme en démonstration.",
  features: [
    {
      slug: "espaces-de-travail",
      title: "Espaces de travail",
      h1: "Espaces de travail partagés pour vos documents",
      metaTitle: "Espaces de travail : partager et publier des documents",
      summary:
        "Créez un espace privé, partagé ou de collaboration, gérez ses membres et leurs droits, rattachez des documents et publiez l'espace aux utilisateurs connectés.",
      intro:
        "Un espace regroupe des documents pour les partager ou y travailler ensemble. Son propriétaire choisit sa nature, y ajoute des utilisateurs ou des rôles avec un droit de lecture, de contribution ou de gestion, puis peut le publier. L'appartenance à un espace ne donne jamais, à elle seule, accès à un document : les [droits documentaires](/wiki/gouvernance-et-securite/droits-par-document) continuent de s'appliquer.",
      enBref:
        "Trois natures à la création : privé, partagé, collaboration. Les membres reçoivent un droit de lecture, de contribution ou de gestion. Publier un espace le rend lisible aux utilisateurs connectés qui ont le menu Espaces ; il n'existe pas de lien public sans connexion.",
      sections: [
        {
          title: "Natures d'espace et droits",
          body: [
            [
              "Privé : réservé à son propriétaire.",
              "Partagé : le propriétaire choisit des membres, utilisateurs ou rôles.",
              "Collaboration : espace de travail commun, où les membres contributeurs rattachent et détachent des documents.",
              "Publication : état d'un espace partagé que l'on publie ; un espace privé se partage d'abord.",
            ],
            [
              "Lecture : voir l'espace et ses documents accessibles.",
              "Contribution : rattacher et détacher des documents, créer des documents dans l'espace.",
              "Gestion : modifier l'espace, gérer les membres, publier et dépublier. Seul le propriétaire supprime l'espace.",
            ],
            "L'administrateur n'a pas de passe-droit : il lit les espaces partagés d'autrui sans les gérer et ne voit pas les espaces privés.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Consulter › Espaces",
      status: "deploiement",
      actions: [
        {
          title: "Créer un espace",
          goal: "Ouvrir un lieu pour regrouper des documents.",
          input: "Libellé, description, nature (privé, partagé ou collaboration).",
          output:
            "Un espace dont vous êtes propriétaire, visible dans la liste filtrable par nature, avec votre droit et son état de publication.",
        },
        {
          title: "Ajouter des membres",
          goal: "Donner accès à des personnes ou à tous les titulaires d'un rôle.",
          input:
            "Un utilisateur ou un rôle, et son droit : lecture, contribution ou gestion.",
          output:
            "Un membre listé, dont vous pouvez modifier le droit ou retirer l'accès. Un membre peut aussi quitter l'espace.",
        },
        {
          title: "Rattacher un document",
          goal: "Faire apparaître un document existant dans l'espace.",
          input: "Une recherche par libellé de document.",
          output:
            "Le document est listé dans l'espace. Il faut pouvoir contribuer à l'espace et avoir accès au document ; détacher ne supprime pas le document.",
        },
        {
          title: "Publier un espace",
          goal: "Rendre un espace lisible par les utilisateurs connectés autorisés.",
          input: "Une adresse facultative ; laissée vide, elle est générée à partir du libellé.",
          output:
            "Un espace marqué « Publié ». Les lecteurs voient les documents qu'ils ont le droit d'ouvrir, et ceux qui portent un niveau de confidentialité ne sont pas montrés en lecture publique.",
          prereq:
            "Un droit de gestion sur l'espace. Un espace privé ne se publie pas : partagez-le d'abord.",
        },
        {
          title: "Lire un espace publié",
          goal: "Consulter la publication d'un collègue ou d'un service.",
          output:
            "La page de l'espace publié, accessible après connexion et si votre rôle ouvre le menu Espaces. Une adresse inconnue ou dépubliée affiche que l'espace n'existe plus.",
          prereq: "Être connecté.",
        },
        {
          title: "Dépublier ou supprimer un espace",
          goal: "Retirer la publication, ou clore l'espace.",
          output:
            "Dépublié, l'espace reste en place mais son adresse cesse de fonctionner. Supprimer demande une confirmation ; les documents rattachés ne sont pas supprimés.",
        },
      ],
      faq: [
        {
          q: "Un lien de publication est-il lisible sans connexion ?",
          a: "Non. La lecture d'un espace publié exige d'être connecté et d'avoir le menu Espaces. L'application ne propose pas de lien public anonyme.",
        },
        {
          q: "Être membre d'un espace donne-t-il accès à tous ses documents ?",
          a: "Non. Chaque document reste soumis à ses propres droits et à sa confidentialité. Le rattachement exige d'ailleurs d'avoir accès au document.",
        },
        {
          q: "Qui peut supprimer un espace ?",
          a: "Son propriétaire uniquement. Les documents rattachés ne sont pas supprimés avec l'espace.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "gouvernance-et-securite/droits-par-document",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "editeur-collaboratif",
      title: "Éditeur collaboratif",
      h1: "Éditeur collaboratif de documents en temps réel",
      metaTitle: "Éditeur collaboratif : rédiger à plusieurs en direct",
      summary:
        "Rédigez un document à plusieurs en temps réel, commentez, mentionnez vos collègues et échangez au format DOCX depuis un espace de travail partagé.",
      intro:
        "L'éditeur collaboratif crée et modifie des documents texte dans un [espace de travail](/wiki/espaces-et-editeur/espaces-de-travail). Plusieurs personnes y écrivent en même temps, voient la présence de chacun et laissent des commentaires ancrés dans le texte. Les droits du document s'appliquent : sans droit de modification, l'éditeur s'ouvre en lecture seule.",
      enBref:
        "Un document texte, plusieurs auteurs en direct, des commentaires à résoudre, des mentions qui notifient, un import et un export DOCX. L'état de connexion et d'enregistrement reste affiché. Fonction en cours de déploiement.",
      sections: [
        {
          title: "À savoir avant de rédiger",
          body: [
            [
              "Un document se crée depuis un espace (bouton « Nouveau document ») : vide, à partir d'un modèle ou par import DOCX.",
              "Une mention notifie la personne mais ne lui donne aucun accès au document.",
              "Les commentaires se résolvent et se rouvrent ; l'application ne propose pas de les supprimer.",
              "Les images ne sont pas reprises à l'import ni à l'export DOCX.",
            ],
            "Chaque enregistrement forme une [version](/wiki/espaces-et-editeur/versions-et-restauration) que l'on peut restaurer.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Consulter › Espaces › Nouveau document",
      status: "deploiement",
      actions: [
        {
          title: "Créer un document texte",
          goal: "Démarrer un document dans un espace.",
          input:
            "L'espace, un titre (facultatif : le nom du fichier est repris), un modèle ou un fichier DOCX à importer.",
          output: "Un document créé dans l'espace choisi, puis ouvert dans l'éditeur.",
          prereq: "Un droit de contribution sur l'espace.",
        },
        {
          title: "Rédiger à plusieurs en temps réel",
          goal: "Écrire ensemble sans s'envoyer de fichiers.",
          output:
            "Les modifications de chacun apparaissent aussitôt, avec la présence des participants. Un indicateur affiche l'état : connecté, reconnexion, hors ligne, enregistré. En lecture seule, la barre d'outils est désactivée.",
        },
        {
          title: "Commenter et résoudre",
          goal: "Discuter d'un passage sans modifier le texte.",
          input:
            "Sélectionnez un passage, saisissez votre commentaire, répondez aux autres.",
          output:
            "Des fils de discussion filtrables ; on résout ou on rouvre un commentaire, et un clic ramène au passage commenté.",
        },
        {
          title: "Mentionner un collègue",
          goal: "Attirer l'attention d'une personne sur un document ou un commentaire.",
          input: "Tapez @ puis choisissez dans la liste des personnes qui ont déjà accès au document.",
          output:
            "La personne est notifiée. Une mention ne donne aucun droit sur le document.",
        },
        {
          title: "Exporter en DOCX",
          goal: "Obtenir une copie du document pour un traitement de texte.",
          output:
            "Un fichier DOCX nommé d'après le document, avec ses commentaires regroupés en annexe.",
        },
        {
          title: "Importer un DOCX",
          goal: "Reprendre un texte déjà écrit ou remplacer le contenu d'un document.",
          input: "Un fichier DOCX de taille limitée.",
          output:
            "Dans un document existant, une confirmation précède le remplacement, qui concerne toutes les personnes connectées ; une version est conservée avant et après l'import.",
          prereq: "Un droit de modification sur le document.",
        },
      ],
      faq: [
        {
          q: "Que se passe-t-il si la connexion est coupée ?",
          a: "L'éditeur indique la reconnexion automatique et prévient quand des modifications n'ont peut-être pas été enregistrées. Rechargez ou reconnectez-vous si la connexion est interrompue.",
        },
        {
          q: "Pourquoi mon document est-il en lecture seule ?",
          a: "Vous n'avez pas le droit de le modifier. La mention « Lecture seule » s'affiche dans l'éditeur.",
        },
        {
          q: "Les commentaires suivent-ils dans l'export ?",
          a: "Oui, ils sont ajoutés en annexe du fichier DOCX exporté.",
        },
      ],
      related: [
        "espaces-et-editeur/espaces-de-travail",
        "espaces-et-editeur/versions-et-restauration",
        "espaces-et-editeur/redaction-assistee",
      ],
    },
    {
      slug: "versions-et-restauration",
      title: "Versions et restauration",
      h1: "Versions d'un document : historique et restauration",
      metaTitle: "Versions de document : historique et restauration",
      summary:
        "Consultez l'historique des versions d'un document, déposez une nouvelle version, restaurez une version antérieure et retrouvez l'empreinte de chacune.",
      intro:
        "Chaque document garde la trace de ses versions : création, modifications, restaurations. Pour un document PDF, vous déposez une nouvelle version. Pour un texte de l'éditeur, des versions se créent à chaque enregistrement manuel et de façon automatique. Restaurer une version n'efface rien : une nouvelle version est créée à partir de l'ancienne.",
      enBref:
        "Un historique par document, avec auteur, résumé du changement et nature de la version. Restaurer crée une nouvelle version et conserve l'historique. Chaque version porte une empreinte qui permet de vérifier qu'un contenu est identique.",
      sections: [
        {
          title: "Quand une version est créée",
          body: [
            [
              "À la création du document.",
              "Quand vous déposez une nouvelle version d'un PDF, ou enregistrez une version depuis l'éditeur.",
              "Automatiquement pendant l'édition, ou à la fermeture de l'éditeur, quand le contenu a changé.",
              "Avant et après un import DOCX, et lors d'une restauration.",
            ],
            "Si le contenu est identique à la version courante, aucune nouvelle version n'est créée. L'application ne propose ni suppression ni comparaison de versions, et un document gelé ou épuré n'accepte plus de nouvelle version. La [fiche d'un document](/wiki/recherche-et-export/fiche-d-un-document) donne accès à l'onglet Versions.",
          ],
        },
      ],
      modules: ["docu-ged", "docu-archives"],
      profiles: ["utilisateur"],
      menu: "Fiche d'un document › Versions (et Historique de l'éditeur)",
      status: "deploiement",
      actions: [
        {
          title: "Consulter l'historique des versions",
          goal: "Voir qui a changé quoi, et quand.",
          output:
            "La liste des versions, de la plus récente à la plus ancienne : numéro, version courante, version validée, nature (création, modification, synchro depuis la source, restauration, modification par l'IA), auteur et commentaire.",
        },
        {
          title: "Déposer une nouvelle version",
          goal: "Remplacer le fichier d'un document par une version corrigée.",
          input: "Un fichier PDF et, facultativement, un résumé du changement.",
          output: "Une nouvelle version courante ; les précédentes restent consultables.",
          prereq: "Un niveau de droit permettant de modifier le document.",
        },
        {
          title: "Enregistrer une version depuis l'éditeur",
          goal: "Figer l'état d'un texte à un moment précis.",
          input: "Un résumé facultatif.",
          output:
            "Une version enregistrée. Si le contenu n'a pas changé depuis la version courante, l'éditeur vous le dit et n'en crée pas.",
        },
        {
          title: "Restaurer une version antérieure",
          goal: "Revenir à un état précédent sans rien perdre.",
          output:
            "Une confirmation, puis une nouvelle version créée à partir de l'ancienne, avec la mention « Restaurée depuis la version n ». L'historique est conservé.",
          prereq: "Un droit de modification, et un document ni gelé ni épuré.",
        },
        {
          title: "Ouvrir le fichier d'une version",
          goal: "Relire le contenu d'une version passée.",
          output: "Le fichier de la version choisie s'ouvre à l'écran.",
        },
        {
          title: "Consulter ou copier l'empreinte d'une version",
          goal: "Vérifier qu'un contenu est strictement identique à un autre.",
          output:
            "Une empreinte propre à chaque version, affichée au survol et copiable en un clic.",
        },
      ],
      faq: [
        {
          q: "Restaurer écrase-t-il les versions récentes ?",
          a: "Non. La restauration crée une nouvelle version à partir de l'ancienne ; rien n'est réécrit ni supprimé.",
        },
        {
          q: "Peut-on comparer deux versions ?",
          a: "L'application ne propose pas de comparaison entre versions : vous consultez ou restaurez chaque version séparément.",
        },
        {
          q: "À quoi sert l'empreinte d'une version ?",
          a: "Elle caractérise le contenu : deux versions de même contenu ont la même empreinte. C'est aussi pourquoi un dépôt identique à la version courante est refusé.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "recherche-et-export/fiche-d-un-document",
        "gouvernance-et-securite/integrite-et-scellement",
      ],
    },
    {
      slug: "redaction-assistee",
      title: "Rédaction assistée",
      h1: "Rédaction assistée : modèles et brouillon IA",
      metaTitle: "Rédaction assistée par IA : modèles et brouillons",
      summary:
        "Partez d'un modèle de document, puis laissez l'IA proposer un brouillon que vous relisez avant de l'insérer. Fonction optionnelle, désactivable.",
      intro:
        "À la création d'un document, vous pouvez choisir un modèle (courrier officiel, compte rendu, note de service…). Dans l'éditeur, le panneau « Rédiger avec l'IA » propose un brouillon à partir de votre consigne. Le brouillon est toujours une proposition : il n'entre dans le document que si vous cliquez sur Insérer. L'IA reste optionnelle et son administrateur peut la désactiver.",
      enBref:
        "Des modèles de départ, une consigne, un brouillon affiché comme proposition, puis Insérer, Remplacer la sélection, Rejeter ou Régénérer. Sans IA, vous pouvez toujours insérer le squelette d'un modèle. Pas de promesse de résultat : relisez toujours.",
      sections: [
        {
          title: "Modèles disponibles",
          body: [
            [
              "Document vide",
              "Courrier officiel",
              "Lettre de réponse",
              "Compte rendu de réunion",
              "Procès-verbal",
              "Note de service",
              "Rapport de synthèse",
              "Attestation",
            ],
            "Un modèle fournit une structure de départ. Le document s'ouvre ensuite dans l'[éditeur collaboratif](/wiki/espaces-et-editeur/editeur-collaboratif), avec l'assistant à portée de clic. L'IA se règle dans le [paramétrage de l'IA](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia).",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Consulter › Espaces › Nouveau document (puis éditeur › Rédiger avec l'IA)",
      status: "deploiement",
      actions: [
        {
          title: "Créer un document depuis un modèle",
          goal: "Démarrer avec une structure adaptée plutôt qu'une page blanche.",
          input: "L'espace, un titre facultatif, un modèle.",
          output:
            "Un document pré-structuré, ouvert dans l'éditeur avec l'assistant de rédaction. Un modèle est indisponible avec l'import DOCX.",
          prereq: "Un droit de contribution sur l'espace.",
        },
        {
          title: "Demander un brouillon à l'IA",
          goal: "Obtenir une première rédaction à partir d'une consigne.",
          input:
            "Le modèle, une consigne d'au moins quelques caractères, et si vous le souhaitez la case « Utiliser ce document comme contexte ».",
          output:
            "Un brouillon affiché comme proposition, avec la mention qu'il n'est pas inséré. Les documents pris comme contexte sont ceux que vous avez le droit de lire.",
          prereq: "L'IA doit être activée pour l'organisation.",
          status: "deploiement",
        },
        {
          title: "Insérer ou remplacer avec la proposition",
          goal: "Décider vous-même de ce qui entre dans le document.",
          output:
            "Insérer place le texte au curseur ; Remplacer la sélection substitue le passage choisi. Tant que vous ne cliquez pas, le document n'est pas modifié.",
          prereq: "Un droit de modification : en lecture seule, l'insertion est désactivée.",
        },
        {
          title: "Rejeter ou régénérer une proposition",
          goal: "Écarter un brouillon qui ne convient pas, ou en demander un autre.",
          output:
            "Rejeter laisse le document intact. Régénérer relance la rédaction avec la même consigne.",
        },
        {
          title: "Insérer un modèle sans IA",
          goal: "Utiliser les squelettes de modèles même quand l'IA est désactivée.",
          output:
            "Le panneau explique que l'IA est désactivée par l'administrateur et propose seulement l'insertion du squelette de modèle au curseur.",
        },
      ],
      faq: [
        {
          q: "L'IA écrit-elle directement dans mon document ?",
          a: "Jamais. Le brouillon est une proposition affichée à part, et il n'est inséré qu'après votre clic. Relisez-le comme tout texte produit par une IA.",
        },
        {
          q: "Peut-on désactiver la rédaction assistée ?",
          a: "Oui. Quand l'administrateur désactive l'IA, le panneau le signale et ne propose plus que les modèles de départ.",
        },
        {
          q: "L'IA lit-elle mes autres documents ?",
          a: "Seulement ceux que vous cochez comme contexte et que vous avez le droit de consulter.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
  ],
};
