import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "administration-et-utilisateurs",
  title: "Administration et utilisateurs",
  metaTitle: "Administration et utilisateurs d'une GED : comptes et rôles",
  summary:
    "Gérez les comptes, les rôles et les invitations, l'organigramme, les référentiels du courrier, l'identité des e-mails et la plateforme multi-organisations.",
  intro:
    "Ce domaine regroupe les écrans qui préparent DocuPro avant le premier usage : qui peut se connecter, ce que chaque rôle voit dans le menu, comment les services et les correspondants sont décrits, et comment l'organisation apparaît dans les e-mails. Il décrit aussi la console de l'exploitant, qui ouvre et suspend les organisations clientes. La plupart des écrans sont réservés à l'administrateur de l'organisation. Les référentiels du courrier alimentent ensuite le [bureau d'ordre](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive).",
  features: [
    {
      slug: "utilisateurs-et-roles",
      title: "Utilisateurs et rôles",
      h1: "Gérer les utilisateurs, les rôles et les invitations",
      metaTitle: "Utilisateurs et rôles : comptes, menus et invitations",
      summary:
        "Créez des comptes, invitez des collègues par e-mail et définissez, pour chaque rôle, les menus qu'il peut ouvrir dans DocuPro. Le rôle règle ce que l'on voit.",
      intro:
        "L'écran Utilisateurs liste les comptes de l'organisation et les invitations en cours. L'écran Rôles définit, pour chaque rôle, les menus accessibles : c'est le rôle qui détermine ce que la personne voit dans la barre latérale. Ces deux écrans sont réservés aux personnes autorisées par leur rôle, en pratique l'administrateur.",
      enBref:
        "Un compte porte un rôle, et un rôle ouvre une liste de menus. Vous pouvez créer un compte directement ou inviter une personne par e-mail. Un rôle système est complet et ne se modifie pas.",
      sections: [
        {
          title: "Comptes, rôles et menus",
          body: [
            "Le compte identifie la personne : nom d'utilisateur, prénom, nom, adresse e-mail de contact, rôle et état (actif ou désactivé). Le rôle choisit les menus que le compte peut ouvrir ; les droits sur les documents se règlent à part, dans la [gouvernance et la sécurité](/wiki/gouvernance-et-securite/droits-par-type-de-document).",
            [
              "Un utilisateur sans rôle ne voit que l'accueil.",
              "Supprimer un rôle retire ce rôle aux comptes qui le portent.",
              "Un rôle système donne un accès complet : il n'est ni modifiable ni supprimable.",
            ],
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Administration › Utilisateurs (et Rôles)",
      status: "disponible",
      actions: [
        {
          title: "Créer un compte",
          goal: "Ouvrir directement un accès pour une personne qui n'a pas d'adresse e-mail, ou quand vous préférez fixer vous-même un mot de passe provisoire.",
          input:
            "Nom d'utilisateur, prénom, nom, adresse e-mail de contact (facultative), mot de passe provisoire, rôle, et groupe si votre organisation en utilise.",
          output:
            "Un compte actif. La personne doit changer son mot de passe à sa première connexion.",
        },
        {
          title: "Inviter une personne par e-mail",
          goal: "Laisser la personne créer elle-même son accès, ou rejoindre l'organisation si elle y a déjà un compte.",
          input:
            "Adresse e-mail, rôle, et case « Inviter comme administrateur » si besoin.",
          output:
            "Un lien d'invitation envoyé par e-mail, limité dans le temps. Vous pouvez renvoyer ou révoquer l'invitation depuis l'onglet Invitations ; une invitation révoquée cesse de fonctionner aussitôt.",
          prereq:
            "L'envoi des e-mails doit être configuré pour votre installation. Pensez ensuite à affecter un groupe à la personne si votre organisation en utilise.",
        },
        {
          title: "Modifier, désactiver ou supprimer un compte",
          goal: "Faire évoluer un accès : changer le rôle, suspendre un compte sans le perdre, ou le supprimer définitivement.",
          output:
            "Un compte désactivé ne peut plus se connecter et peut être réactivé. La suppression est définitive et demande une confirmation nominative.",
        },
        {
          title: "Réinitialiser le mot de passe d'un compte",
          goal: "Dépanner une personne qui n'accède plus à son compte, sans connaître son mot de passe.",
          output:
            "Soit un lien de réinitialisation envoyé à l'adresse du compte, soit un mot de passe provisoire que vous fixez, à changer à la prochaine connexion.",
        },
        {
          title: "Fermer les sessions d'un compte",
          goal: "Déconnecter une personne de tous ses appareils, par exemple après la perte d'un poste.",
          output: "La personne devra se reconnecter partout.",
        },
        {
          title: "Créer un rôle et choisir ses menus",
          goal: "Définir ce qu'une fonction peut voir : archiviste, agent du bureau d'ordre, lecteur…",
          input:
            "Nom du rôle, puis cases à cocher des menus accessibles, regroupés par section.",
          output:
            "Un rôle prêt à être attribué. Une alerte vous prévient si vous quittez l'écran avec des modifications non enregistrées.",
        },
      ],
      faq: [
        {
          q: "Quelle différence entre créer un compte et inviter une personne ?",
          a: "La création directe fixe un identifiant libre et un mot de passe provisoire. L'invitation envoie un lien par e-mail : la personne crée elle-même son accès. Pour quelqu'un qui a une adresse e-mail, l'invitation est la voie conseillée par l'écran.",
        },
        {
          q: "Un collaborateur ne voit presque rien : pourquoi ?",
          a: "Son rôle n'ouvre pas les menus attendus, ou aucun rôle ne lui est attribué. Vérifiez le rôle du compte, puis les menus cochés pour ce rôle.",
        },
        {
          q: "Peut-on limiter ce qu'un rôle fait sur les documents ?",
          a: "Les menus règlent l'accès aux écrans. Les droits sur les types de document et les niveaux de confidentialité se définissent dans la section Sécurité documentaire.",
        },
      ],
      related: [
        "administration-et-utilisateurs/connexion-et-profil",
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/confidentialite",
      ],
    },
    {
      slug: "connexion-et-profil",
      title: "Connexion et profil",
      h1: "Se connecter à DocuPro et gérer son profil",
      metaTitle: "Connexion, mot de passe et profil utilisateur",
      summary:
        "Connectez-vous, acceptez une invitation, réinitialisez votre mot de passe, confirmez votre e-mail et consultez votre profil, votre rôle et vos accès.",
      intro:
        "Chaque personne se connecte avec son nom d'utilisateur et son mot de passe. Les liens reçus par e-mail (invitation, réinitialisation, confirmation d'adresse) ouvrent des pages dédiées, sans connexion préalable. Une fois connecté, l'écran Mon profil montre l'identité, le rôle, les menus accessibles et l'habilitation de confidentialité de la personne.",
      enBref:
        "On se connecte avec un nom d'utilisateur et un mot de passe ; les liens reçus par e-mail servent à rejoindre l'organisation, réinitialiser ou confirmer. Le profil résume vos droits et permet de changer votre mot de passe. L'interface est proposée en français, anglais, espagnol et arabe.",
      sections: [
        {
          title: "Liens reçus par e-mail",
          body: [
            "Trois situations ouvrent une page sans connexion : l'invitation à rejoindre une organisation, la réinitialisation d'un mot de passe lancée par votre administrateur et la confirmation de votre adresse e-mail. Un lien expiré ou déjà utilisé affiche un message clair ; il faut alors en demander un nouveau.",
            "Les comptes sont créés et les invitations envoyées depuis l'écran [Utilisateurs et rôles](/wiki/administration-et-utilisateurs/utilisateurs-et-roles). La page de connexion n'a pas de lien « mot de passe oublié » : la réinitialisation passe par l'administrateur.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["utilisateur"],
      menu: "Menu utilisateur › Mon profil",
      status: "disponible",
      actions: [
        {
          title: "Se connecter",
          goal: "Ouvrir sa session DocuPro.",
          input: "Nom d'utilisateur et mot de passe.",
          output:
            "L'accès aux menus de votre rôle. Si votre compte appartient à plusieurs organisations, un écran vous demande laquelle ouvrir.",
        },
        {
          title: "Accepter une invitation",
          goal: "Rejoindre l'organisation qui vous a invité.",
          input:
            "Pour un nouvel utilisateur : prénom, nom, mot de passe et sa confirmation. Si un compte existe déjà pour l'adresse invitée, vous vous connectez avec ce compte.",
          output: "Un compte prêt à l'emploi, rattaché à l'organisation.",
          prereq: "Un lien d'invitation valide, reçu par e-mail.",
        },
        {
          title: "Définir un nouveau mot de passe",
          goal: "Reprendre la main sur votre compte après une réinitialisation.",
          input: "Le nouveau mot de passe, saisi deux fois.",
          output: "Un mot de passe modifié et un retour vers la page de connexion.",
          prereq: "Le lien de réinitialisation envoyé à l'adresse de votre compte.",
        },
        {
          title: "Confirmer son adresse e-mail",
          goal: "Prouver que l'adresse de contact est bien la vôtre, pour recevoir les notifications par e-mail.",
          input:
            "Depuis le profil, votre adresse et votre mot de passe actuel ; puis un clic sur le lien reçu.",
          output: "Une adresse confirmée.",
          prereq:
            "Utile quand votre identifiant n'est pas lui-même une adresse e-mail.",
        },
        {
          title: "Consulter son profil et ses accès",
          goal: "Voir qui vous êtes pour DocuPro : identité, organisation, rôle, rattachement organisationnel, nombre de menus accessibles et niveau d'habilitation de confidentialité.",
          output:
            "Une lecture seule de vos droits, utile pour expliquer à l'administrateur ce qui manque.",
        },
        {
          title: "Changer son mot de passe",
          goal: "Renouveler votre mot de passe, ou le remplacer quand l'application l'exige.",
          input: "Le mot de passe actuel, le nouveau et sa confirmation.",
          output:
            "Un mot de passe modifié. Un bandeau vous le rappelle tant qu'un changement est exigé.",
        },
        {
          title: "Choisir la langue de l'interface",
          goal: "Afficher DocuPro dans votre langue de travail.",
          output:
            "Français, anglais, espagnol ou arabe, depuis le sélecteur de langue de la barre supérieure ou de la page de connexion. L'interface s'affiche en thème clair : le thème sombre n'est pas proposé.",
        },
      ],
      faq: [
        {
          q: "J'ai oublié mon mot de passe, que faire ?",
          a: "Demandez à votre administrateur de vous envoyer un lien de réinitialisation depuis l'écran Utilisateurs, ou de fixer un mot de passe provisoire.",
        },
        {
          q: "Pourquoi mon lien d'invitation ne fonctionne-t-il plus ?",
          a: "Le lien est limité dans le temps et cesse de fonctionner s'il a été révoqué. Demandez une nouvelle invitation à votre administrateur.",
        },
        {
          q: "Puis-je modifier mon nom depuis le profil ?",
          a: "Selon la nature de votre compte. Quand l'identité dépend de l'adresse e-mail, l'écran vous indique de contacter votre administrateur.",
        },
      ],
      related: [
        "administration-et-utilisateurs/utilisateurs-et-roles",
        "gouvernance-et-securite/confidentialite",
      ],
    },
    {
      slug: "organigramme-et-entites-externes",
      title: "Organigramme et entités externes",
      h1: "Organigramme des services et correspondants externes",
      metaTitle: "Organigramme et correspondants externes du courrier",
      summary:
        "Décrivez les services et directions, rattachez-y vos rôles, puis tenez à jour la liste des correspondants externes et leurs types pour le courrier.",
      intro:
        "Pour router un courrier, DocuPro a besoin de connaître votre organisation et vos correspondants. L'organigramme est une arborescence de services ou directions. Les rôles y sont rattachés, de sorte que le service d'un courrier se déduit du rôle de son destinataire. Les entités externes sont les expéditeurs et destinataires hors de l'organisation (ministère, société, particulier…), classés par type.",
      enBref:
        "Un arbre de services, un rattachement de chaque rôle à un nœud, et un annuaire de correspondants externes classés par type. Ces référentiels servent à l'enregistrement et à l'imputation des courriers.",
      sections: [
        {
          title: "Comment les pièces s'assemblent",
          body: [
            [
              "L'organigramme est un arbre : chaque nœud est un service ou une direction, avec un parent éventuel.",
              "Le rattachement associe un rôle à un nœud. À l'enregistrement d'un courrier, le service est déduit du rôle du destinataire.",
              "Un rôle sans rattachement laisse le courrier sans service : l'écran l'indique par la mention « Non rattaché ».",
              "Les types d'entité externe sont des catégories ; chaque correspondant en porte une.",
            ],
            "Ces référentiels servent à [enregistrer un courrier arrivé](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive) et à [l'imputer](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Paramétrage Courrier › Organigrammes",
      status: "disponible",
      actions: [
        {
          title: "Créer un nœud d'organigramme",
          goal: "Ajouter un service ou une direction à l'arborescence.",
          input: "Nom du nœud et parent (laissez vide pour une racine).",
          output: "Un nœud placé dans l'arbre, que vous pouvez ensuite déplacer sous un autre parent.",
        },
        {
          title: "Désactiver un nœud",
          goal: "Retirer un service qui n'existe plus.",
          output:
            "Le nœud et tout son sous-arbre sont désactivés ; les courriers existants conservent leur rattachement.",
        },
        {
          title: "Rattacher un rôle à un nœud",
          goal: "Dire à quel service appartiennent les personnes qui portent ce rôle.",
          input: "Pour chaque rôle, le nœud d'organigramme à lui assigner.",
          output:
            "Le service d'un courrier se déduit alors du rôle de son destinataire.",
        },
        {
          title: "Définir les types d'entité externe",
          goal: "Classer vos correspondants : ministère, société, particulier…",
          input: "Le libellé du type. Vous pouvez aussi en créer un à la volée depuis le champ Type d'une entité externe.",
          output: "Un type proposé dans la liste de choix des correspondants.",
        },
        {
          title: "Créer une entité externe",
          goal: "Ajouter un correspondant à l'annuaire pour le retrouver à l'enregistrement d'un courrier.",
          input: "Nom, type, adresse e-mail et téléphone (les deux derniers sont facultatifs).",
          output: "Un correspondant filtrable par nom dans la liste.",
        },
        {
          title: "Désactiver une entité externe",
          goal: "Retirer de la liste un correspondant qui n'est plus utilisé.",
          output:
            "Il n'est plus proposé pour les nouveaux courriers ; les courriers existants le conservent.",
        },
      ],
      faq: [
        {
          q: "Pourquoi un courrier n'a-t-il pas de service ?",
          a: "Le rôle du destinataire n'est probablement rattaché à aucun nœud d'organigramme. Rattachez-le depuis l'écran Rôles ↔ organigramme.",
        },
        {
          q: "Peut-on ajouter des champs personnalisés à un correspondant ?",
          a: "L'écran des entités externes propose les champs nom, type, e-mail et téléphone. Pour des besoins plus précis, demandez une démonstration.",
        },
      ],
      related: [
        "administration-et-utilisateurs/parametrage-des-courriers",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/imputer-un-courrier",
      ],
    },
    {
      slug: "parametrage-des-courriers",
      title: "Paramétrage des courriers",
      h1: "Paramétrer le courrier : natures, objets, types de départ",
      metaTitle: "Paramétrage du courrier : natures, objets et départs",
      summary:
        "Configurez les listes du courrier : natures, objets types avec durées de suivi, types de courrier départ et niveaux de confidentialité du courrier.",
      intro:
        "Les listes de choix du bureau d'ordre se paramètrent dans la section Paramétrage Courrier. Les types de courrier départ sont visibles au menu. Les natures, les objets types et les confidentialités du courrier existent aussi, mais leurs écrans ne figurent pas dans le menu de la barre latérale : ils s'ouvrent par leur adresse directe.",
      enBref:
        "Chaque liste se gère de la même façon : ajouter un libellé, le modifier, le désactiver. Les objets types portent en plus une durée de suivi externe et interne en jours. Désactiver un élément ne touche pas aux courriers déjà enregistrés.",
      sections: [
        {
          title: "Les listes du courrier",
          body: [
            [
              "Types de courrier départ : types proposés à la rédaction d'un courrier de départ ; ils pilotent la numérotation par type.",
              "Natures de courrier : par exemple officiel. Écran masqué du menu.",
              "Objets de courrier : modèles d'objet, avec une durée de suivi externe et une durée de suivi interne, en jours. Écran masqué du menu.",
              "Confidentialités du courrier : niveaux proposés sur un courrier. Écran masqué du menu.",
            ],
            "Les types d'imputation, eux, sont décrits avec [l'imputation d'un courrier](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["administrateur"],
      menu: "Réglages › Paramétrage Courrier › Types de courrier départ",
      status: "disponible",
      actions: [
        {
          title: "Ajouter un type de courrier départ",
          goal: "Proposer un nouveau type de courrier sortant, par exemple une note de service.",
          input: "Le libellé du type.",
          output:
            "Un type disponible dans le [courrier de départ](/wiki/courriers-bureau-d-ordre/courrier-de-depart-et-decharge).",
        },
        {
          title: "Gérer les natures de courrier",
          goal: "Distinguer des familles de courrier, par exemple « Officiel ».",
          input: "Le libellé de la nature.",
          output: "Une liste de natures à choisir à l'enregistrement.",
          prereq: "L'écran est masqué du menu : il s'ouvre par son adresse directe, selon vos droits.",
        },
        {
          title: "Définir des objets types et leurs durées de suivi",
          goal: "Standardiser les objets de courrier et fixer, pour chacun, un délai de suivi externe et un délai de suivi interne.",
          input: "Libellé, durée de suivi externe en jours, durée de suivi interne en jours.",
          output: "Des objets à choisir à l'enregistrement, avec leurs délais de suivi.",
          prereq: "L'écran est masqué du menu : il s'ouvre par son adresse directe.",
        },
        {
          title: "Gérer les confidentialités du courrier",
          goal: "Proposer des niveaux de confidentialité à poser sur un courrier, par exemple « Confidentiel ».",
          input: "Le libellé du niveau.",
          output: "Une liste de niveaux disponibles sur les courriers.",
          prereq: "L'écran est masqué du menu : il s'ouvre par son adresse directe.",
        },
        {
          title: "Désactiver un élément de liste",
          goal: "Retirer une valeur devenue inutile sans casser l'historique.",
          output:
            "L'élément n'est plus proposé ; les courriers existants le conservent.",
        },
      ],
      faq: [
        {
          q: "Où sont les écrans des natures, des objets et des confidentialités ?",
          a: "Ils existent mais ne figurent pas dans le menu de la barre latérale. Ils s'ouvrent par leur adresse directe, sous réserve des droits de votre rôle.",
        },
        {
          q: "À quoi servent les durées de suivi d'un objet ?",
          a: "Chaque objet type peut porter une durée de suivi externe et interne, exprimée en jours. Elles alimentent le suivi des échéances du courrier.",
        },
      ],
      related: [
        "administration-et-utilisateurs/organigramme-et-entites-externes",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/rappels-et-echeances",
      ],
    },
    {
      slug: "identite-et-e-mails",
      title: "Identité et e-mails",
      h1: "Identité de l'organisation et e-mails de notification",
      metaTitle: "Identité de l'organisation et e-mails de notification",
      summary:
        "Renseignez le nom, les coordonnées et le logo de votre organisation : ils s'affichent dans tous les e-mails de notification envoyés par DocuPro.",
      intro:
        "Deux écrans règlent la façon dont votre organisation apparaît. Paramétrage e-mail définit l'identité affichée dans les e-mails de notification (nom, contact, site web, logo) avec un aperçu du rendu. Organisation, réservé à l'administrateur, tient le profil de l'organisation : nom, raison sociale, coordonnées.",
      enBref:
        "Un nom, un contact et un logo suffisent pour que les notifications arrivent à votre image. Un aperçu montre l'e-mail avant l'enregistrement. Sans configuration d'envoi sur votre installation, seules les notifications dans l'application sont émises.",
      sections: [
        {
          title: "Ce qui se règle où",
          body: [
            [
              "Paramétrage e-mail : cartes Identité, Coordonnées et Logo, avec un aperçu d'une notification d'exemple.",
              "Organisation : nom, raison sociale, adresse e-mail de contact, téléphone, adresse postale et pays. L'identifiant court est fixé à l'ouverture et ne change pas.",
            ],
            "Les e-mails concernés sont ceux des [notifications](/wiki/tableaux-de-bord/notifications) : courrier imputé, échéance, décision d'accès.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Administration › Paramétrage e-mail (et Organisation)",
      status: "disponible",
      actions: [
        {
          title: "Renseigner l'identité des e-mails",
          goal: "Choisir le nom d'organisation qui signe vos notifications.",
          input: "Le nom de l'organisation.",
          output: "Un nom affiché dans l'en-tête des e-mails.",
        },
        {
          title: "Renseigner les coordonnées de contact",
          goal: "Donner aux destinataires une adresse et un site pour vous joindre.",
          input: "E-mail de contact et site web (adresse complète).",
          output: "Des coordonnées affichées dans les e-mails.",
        },
        {
          title: "Déposer ou retirer le logo",
          goal: "Faire figurer votre logo dans les e-mails.",
          input: "Un fichier image à déposer. Le retrait demande une confirmation.",
          output:
            "Le logo apparaît dans l'aperçu. Sans logo, les e-mails partent sans logo tant qu'aucun autre n'est déposé.",
        },
        {
          title: "Prévisualiser l'e-mail",
          goal: "Voir le rendu avant d'enregistrer.",
          output:
            "Un aperçu d'une notification d'exemple avec votre identité. Un indicateur signale les modifications non enregistrées.",
        },
        {
          title: "Mettre à jour le profil de l'organisation",
          goal: "Tenir à jour les informations officielles de l'organisation.",
          input:
            "Nom, raison sociale, e-mail de contact, téléphone, adresse postale, pays.",
          output:
            "Un profil enregistré. La langue et le fuseau horaire ne se modifient pas depuis cet écran.",
          prereq: "Réservé aux administrateurs de l'organisation.",
        },
      ],
      faq: [
        {
          q: "Pourquoi ne reçoit-on aucun e-mail ?",
          a: "L'envoi d'e-mails dépend de la configuration de votre installation. Sans elle, seules les notifications affichées dans l'application sont émises.",
        },
        {
          q: "Peut-on changer l'identifiant court de l'organisation ?",
          a: "Non. Il est fixé à l'ouverture de l'organisation et l'écran le précise.",
        },
      ],
      related: [
        "tableaux-de-bord/notifications",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "administration-de-la-plateforme",
      title: "Administration de la plateforme",
      h1: "Console exploitant : gérer les organisations clientes",
      metaTitle: "Plateforme multi-organisations : console exploitant",
      summary:
        "La console exploitant ouvre et suspend les organisations clientes, gère les exploitants, les racines de connecteurs, le journal et les réglages IA.",
      intro:
        "Une même installation de DocuPro peut accueillir plusieurs organisations clientes, chacune dans un espace cloisonné. La console exploitant est l'écran de la personne qui fait fonctionner la plateforme : elle ouvre les organisations, les suspend ou les réactive, et suit le journal. Elle n'est pas destinée aux collaborateurs d'une organisation. La fonction est en cours de déploiement.",
      enBref:
        "Réservée aux exploitants, la console liste les organisations (appelées tenants à l'écran), les ouvre, les suspend et trace chaque opération au journal. Elle s'ouvre depuis la page de connexion ou le menu utilisateur d'un compte exploitant.",
      sections: [
        {
          title: "Les écrans de la console",
          body: [
            [
              "Tenants : liste des organisations avec état, collaborateurs actifs et dernière activité ; ouverture d'une nouvelle organisation ; fiche détaillée.",
              "Exploitants : comptes qui peuvent utiliser la console, à créer, désactiver ou réactiver.",
              "Racines de connecteurs : périmètre autorisé pour les connecteurs d'une organisation.",
              "Journal : historique des opérations de la plateforme, filtrable.",
            ],
            "Les racines autorisées encadrent les [connecteurs](/wiki/connecteurs-workflows-et-ia/connecteurs) ; les réglages IA ouverts ici complètent le [paramétrage de l'IA](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia) fait par chaque organisation.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["operateur-plateforme"],
      menu: "Console exploitant",
      status: "deploiement",
      actions: [
        {
          title: "Ouvrir une organisation cliente",
          goal: "Créer l'espace d'une nouvelle organisation, avec son premier administrateur.",
          input:
            "Nom, identifiant court (non modifiable ensuite), coordonnées facultatives, langue, fuseau horaire, puis le premier administrateur.",
          output:
            "Une organisation prête, avec son premier administrateur.",
        },
        {
          title: "Suspendre ou réactiver une organisation",
          goal: "Couper ou rétablir l'accès de tous les collaborateurs d'une organisation.",
          input: "Un motif et une confirmation explicite.",
          output:
            "L'accès est coupé ou rétabli. Chaque suspension est conservée dans l'historique de la fiche.",
        },
        {
          title: "Gérer les administrateurs d'une organisation",
          goal: "Ajouter ou retirer les administrateurs d'une organisation.",
          output:
            "Les opérations sur les comptes administrateurs sont tracées au journal.",
        },
        {
          title: "Gérer les exploitants",
          goal: "Décider qui peut utiliser la console.",
          input: "Les informations d'identité de l'exploitant.",
          output:
            "Un exploitant créé, qui peut ensuite être désactivé.",
        },
        {
          title: "Encadrer les racines de connecteurs",
          goal: "Délimiter ce que les connecteurs d'une organisation peuvent atteindre.",
          input: "L'organisation concernée et la ressource autorisée.",
          output: "Une racine autorisée. La suppression est tracée au journal.",
        },
        {
          title: "Consulter le journal",
          goal: "Retrouver qui a fait quoi sur la plateforme.",
          input: "Filtres facultatifs : organisation, compte acteur, code de l'action.",
          output: "Une liste paginée avec date, acteur, action, organisation concernée, motif et détails.",
        },
        {
          title: "Régler l'IA d'une organisation",
          goal: "Renseigner le fournisseur, le modèle et le point d'accès utilisés pour l'organisation.",
          output:
            "Des réglages enregistrés. Le mode d'IA et le masquage des données restent réglés par l'organisation elle-même.",
        },
      ],
      faq: [
        {
          q: "L'exploitant voit-il les documents des organisations ?",
          a: "La console gère les organisations, leurs comptes administrateurs et leurs réglages. Elle n'est pas conçue pour parcourir les documents ou les courriers d'une organisation, qui restent cloisonnés.",
        },
        {
          q: "Que se passe-t-il à la suspension d'une organisation ?",
          a: "Les collaborateurs de l'organisation perdent l'accès jusqu'à la réactivation. Les données ne sont pas supprimées.",
        },
      ],
      related: [
        "administration-et-utilisateurs/utilisateurs-et-roles",
        "connecteurs-workflows-et-ia/connecteurs",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
      ],
    },
  ],
};
