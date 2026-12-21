import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "gouvernance-et-securite",
  title: "Gouvernance et sécurité documentaire",
  metaTitle: "Sécurité documentaire : droits, confidentialité, intégrité",
  summary:
    "Droits par type de document, accès par document, niveaux de confidentialité, intégrité et scellement, nettoyage assisté et permissions de suivi du courrier.",
  intro:
    "Dans DocuPro, la sécurité documentaire répond à deux questions distinctes : qui peut voir un document, et que peut-il en faire une fois qu'il le voit. La confidentialité filtre l'accès ; les niveaux de permission gradent les actions. S'y ajoutent le contrôle d'intégrité des fichiers, un nettoyage assisté qui propose sans jamais supprimer, et les permissions qui bornent le suivi du courrier.",
  features: [
    {
      slug: "droits-par-type-de-document",
      title: "Droits par type de document",
      h1: "Droits par type de document : par utilisateur et par rôle",
      metaTitle: "Droits par type de document : utilisateur et rôle",
      summary:
        "Accordez un niveau de permission sur un ou plusieurs types de document à des utilisateurs nommés ou à des rôles entiers, puis retirez-le en un clic.",
      intro:
        "Les droits par type de document déterminent ce qu'une personne peut faire sur tous les documents d'un type : lire, modifier, administrer ou gérer le cycle de vie. Ils s'accordent à des utilisateurs nommés ou, plus simplement, à des rôles entiers. Ils s'ajoutent à la [confidentialité](/wiki/gouvernance-et-securite/confidentialite), qui décide d'abord si le document est visible.",
      enBref:
        "Deux écrans identiques : l'un pour les utilisateurs, l'autre pour les rôles. Vous choisissez des bénéficiaires, des types de document et un niveau de permission. La liste des droits se regroupe par bénéficiaire, avec retrait unitaire ou en bloc.",
      sections: [
        {
          title: "Les niveaux de permission",
          body: [
            [
              "Consultation : lire la fiche et le fichier.",
              "Modification : en plus, indexer et modifier les métadonnées.",
              "Administration : en plus, gérer les accès du document.",
              "Archivistique : en plus, le cycle de vie du document et le cachet d'intégrité.",
            ],
            "Le refus n'est pas un niveau que l'on accorde : l'absence de droit vaut déjà refus. Le niveau effectif d'une personne est calculé par l'application à partir de ses droits. Il conditionne l'indexation, la gestion des accès et le cycle de vie.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur"],
      menu: "Réglages › Sécurité Documentaire › Sécurité type document par utilisateur / par rôle",
      status: "disponible",
      actions: [
        {
          title: "Accorder un droit à des utilisateurs",
          goal: "Donner à des personnes nommées un niveau de permission sur des types de document.",
          input:
            "Un ou plusieurs utilisateurs, un ou plusieurs types de document et un niveau de permission.",
          output:
            "Un droit pour chaque combinaison utilisateur et type. Un message confirme le nombre de droits accordés.",
        },
        {
          title: "Accorder un droit à des rôles",
          goal: "Donner le même niveau à tous les membres d'un rôle, sans traiter les comptes un par un.",
          input: "Un ou plusieurs rôles, un ou plusieurs types de document et un niveau.",
          output: "Un droit pour chaque combinaison rôle et type.",
        },
        {
          title: "Renseigner une période facultative",
          goal: "Garder trace d'un début et d'une fin de droit.",
          input: "Une date de début et une date de fin, toutes deux facultatives.",
          output: "La période figure dans la liste des droits. Sans dates, elle indique « Sans limite ».",
        },
        {
          title: "Consulter les droits accordés",
          goal: "Voir qui a quel niveau sur quel type de document.",
          output:
            "Une liste groupée par bénéficiaire, avec le nombre de droits, puis le détail : type de document, niveau et période.",
        },
        {
          title: "Retirer un droit ou tous les droits d'un bénéficiaire",
          goal: "Reprendre un accès devenu inutile.",
          input: "Le bouton Retirer sur une ligne, ou Tout retirer sur le bénéficiaire, puis la confirmation.",
          output: "Le bénéficiaire perd l'accès aux types concernés.",
        },
      ],
      faq: [
        {
          q: "Quelle différence entre accorder à un utilisateur et à un rôle ?",
          a: "Un droit par rôle s'applique à toutes les personnes qui ont ce rôle ; un droit par utilisateur vise une personne nommée. Le premier est plus simple à maintenir pour un service entier.",
        },
        {
          q: "Peut-on interdire explicitement un type de document ?",
          a: "Il n'y a pas de droit de refus à accorder : une personne sans droit sur un type n'y a pas accès. Il suffit de ne pas lui en donner, ou de retirer le droit.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/confidentialite",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "droits-par-document",
      title: "Droits par document",
      h1: "Droits par document : accès par utilisateur et par profil",
      metaTitle: "Droits par document : accès par utilisateur et profil",
      summary:
        "Accordez ou retirez un accès nominatif sur un document précis depuis sa fiche, grâce aux onglets Accès par utilisateur et Accès par profil du document.",
      intro:
        "Quand un droit par type de document est trop large, la fiche d'un document permet d'accorder un accès à un seul document. Deux onglets se partagent la tâche : l'accès par utilisateur pour une personne nommée, l'accès par profil pour un groupe. Les droits par type se gèrent, eux, dans les [droits par type de document](/wiki/gouvernance-et-securite/droits-par-type-de-document).",
      enBref:
        "Depuis la fiche d'un document, deux onglets listent les accès explicites et permettent d'en ajouter ou d'en retirer. Le niveau choisi va de la consultation à l'administration. Un badge de la fiche rappelle vos droits effectifs sur le document.",
      sections: [
        {
          title: "Comment se combinent les droits",
          body: [
            "Le niveau effectif de la personne est le plus élevé de ses droits applicables : droits sur le document lui-même, nominatifs ou via son profil, et droits sur le type du document. Le créateur d'un document dispose au minimum d'un niveau de modification.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Docu-Archives › Consulter › Recherche › fiche d'un document › Accès par utilisateur / Accès par profil",
      status: "disponible",
      actions: [
        {
          title: "Ouvrir les onglets d'accès d'un document",
          goal: "Voir qui a un droit explicite sur le document.",
          output:
            "Deux listes : les droits nominatifs et les droits par profil, avec le niveau, la date d'attribution et la période.",
          prereq: "Vous pouvez ouvrir la fiche du document.",
          profiles: ["utilisateur", "archiviste", "administrateur"],
        },
        {
          title: "Accorder un accès à un utilisateur",
          goal: "Donner à une personne un niveau de permission sur ce seul document.",
          input:
            "L'utilisateur, le niveau, et si besoin une date de début et de fin.",
          output: "Un message confirme que le droit est accordé et la liste se met à jour.",
          prereq: "Un niveau de permission suffisant pour gérer les accès du document (niveau Administration).",
        },
        {
          title: "Accorder un accès à un profil",
          goal: "Donner un niveau à un groupe entier pour ce document.",
          input: "Le profil, le niveau et, si besoin, une période.",
          output: "Le droit est ajouté à l'onglet Accès par profil.",
          prereq: "Un niveau de permission suffisant pour gérer les accès du document (niveau Administration).",
        },
        {
          title: "Retirer un accès",
          goal: "Reprendre un droit accordé à un document.",
          input: "Le bouton Retirer sur la ligne, puis la confirmation.",
          output:
            "La personne ou le profil perd l'accès nominatif à ce document. Ses droits par type de document ne changent pas.",
        },
      ],
      faq: [
        {
          q: "Où gérer les droits sur tous les documents d'un type ?",
          a: "Dans l'administration de la sécurité documentaire, avec les droits par type de document. Les onglets de la fiche ne gèrent que le document ouvert.",
        },
        {
          q: "Pourquoi les boutons sont-ils inactifs ?",
          a: "Parce que votre niveau sur ce document ne permet pas d'en gérer les accès. Il faut le niveau Administration.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/confidentialite",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "confidentialite",
      title: "Confidentialité",
      h1: "Confidentialité des documents : niveaux et habilitations",
      metaTitle: "Confidentialité : niveaux et habilitation utilisateurs",
      summary:
        "Définissez des niveaux de confidentialité ordonnés du plus ouvert au plus fermé, puis habilitez vos utilisateurs pour qu'ils voient les documents adaptés.",
      intro:
        "La confidentialité décide si une personne peut voir un document. Vous définissez une échelle de niveaux, du plus ouvert au plus fermé, puis vous donnez à chaque utilisateur une habilitation. Un document classé à un niveau n'est visible que des personnes habilitées au moins à ce niveau. Une fois le document visible, les [droits par type de document](/wiki/gouvernance-et-securite/droits-par-type-de-document) précisent ce que l'on peut en faire.",
      enBref:
        "Deux écrans : l'un pour définir les niveaux, l'autre pour habiliter les utilisateurs en masse. L'ordre des niveaux porte la règle d'accès. La recherche applique la même règle que l'ouverture d'une fiche.",
      sections: [
        {
          title: "La règle d'accès",
          body: [
            [
              "Un document sans niveau de confidentialité n'est pas filtré par cette règle.",
              "Un document classé n'est visible que d'une personne dont l'habilitation est au moins égale à son niveau.",
              "Une personne sans habilitation n'atteint aucun document classé.",
              "Le créateur d'un document peut toujours l'ouvrir. Les administrateurs et le poste de numérisation ne sont pas bloqués par cette règle.",
            ],
            "La recherche applique la même comparaison que l'ouverture d'une fiche : les listes ne révèlent pas ce que la fiche refuse d'ouvrir.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur"],
      menu: "Réglages › Sécurité Documentaire › Confidentialités / Confidentialité des utilisateurs",
      status: "disponible",
      actions: [
        {
          title: "Définir les niveaux de confidentialité",
          goal: "Créer l'échelle des niveaux, du plus ouvert au plus fermé.",
          input: "Le libellé de chaque niveau (par exemple « Confidentiel »).",
          output:
            "Un niveau ajouté en fin d'échelle, avec son rang. Le rang n'est pas modifiable après création.",
        },
        {
          title: "Renommer ou désactiver un niveau",
          goal: "Faire évoluer le référentiel sans casser l'existant.",
          input: "Le libellé modifié en place, ou la désactivation avec confirmation.",
          output:
            "Le niveau est renommé ou désactivé. Avant de désactiver un niveau, vérifiez les documents qui le portent.",
        },
        {
          title: "Habiliter des utilisateurs",
          goal: "Donner à plusieurs comptes le même niveau d'habilitation en une seule opération.",
          input:
            "Une sélection d'utilisateurs, le niveau à appliquer et la confirmation. Un champ de recherche filtre l'affichage.",
          output:
            "L'habilitation existante est remplacée. Un message indique les comptes modifiés.",
        },
        {
          title: "Retirer une habilitation",
          goal: "Retirer à des comptes tout accès aux documents classés.",
          input: "Aucun niveau choisi, puis la confirmation.",
          output:
            "Ces comptes n'atteignent plus aucun document porteur d'un niveau de confidentialité. La confirmation énonce cette conséquence.",
        },
        {
          title: "Classer un document",
          goal: "Donner un niveau de confidentialité à un document.",
          output:
            "Le niveau figure sur la fiche du document. Il peut aussi être proposé par défaut selon le type de document.",
          profiles: ["archiviste", "administrateur"],
        },
      ],
      faq: [
        {
          q: "Quelle différence entre confidentialité et droits par type ?",
          a: "La confidentialité répond à la question « puis-je voir ce document ? ». Les droits par type répondent à « que puis-je en faire ? ». Les deux se combinent.",
        },
        {
          q: "Que se passe-t-il si je retire l'habilitation d'un utilisateur ?",
          a: "Il n'atteint plus aucun document classé. L'application vous le rappelle dans la confirmation avant d'appliquer.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/nettoyage-et-gouvernance",
      ],
    },
    {
      slug: "integrite-et-scellement",
      title: "Intégrité et scellement",
      h1: "Intégrité et scellement des documents archivés",
      metaTitle: "Intégrité et scellement des documents d'archives",
      summary:
        "Contrôlez que les fichiers archivés n'ont pas changé : empreinte, vérification d'intégrité, scellement et bilan du fonds avec les documents non conformes.",
      intro:
        "Un fichier archivé doit rester identique à celui qui a été déposé. DocuPro calcule pour cela une empreinte à partir du contenu de chaque fichier : si le fichier change, l'empreinte ne correspond plus. Le scellement ajoute une signature et une date du serveur. Un écran d'intégrité du fonds donne le bilan à l'échelle de toute la collection, et la fiche de chaque document le détail pour une pièce.",
      enBref:
        "Une empreinte rend le fichier vérifiable ; le contrôle relit le fichier archivé et la compare. Le scellement signe et date le document. L'écran Intégrité du fonds contrôle et scelle par tranches, et liste les documents non conformes.",
      sections: [
        {
          title: "Quatre notions à distinguer",
          body: [
            [
              "Empreinte posée : un code calculé à partir du contenu du fichier. Il rend le fichier mesurable.",
              "Document vérifié : le fichier archivé a été relu et son empreinte comparée. C'est ce chiffre qui dit ce qui a réellement été contrôlé.",
              "Non conforme : l'empreinte ne correspond plus. L'intégrité du document n'est pas garantie.",
              "Document scellé : signé et daté par le serveur. Un scellement ne peut pas être annulé depuis l'application.",
            ],
          ],
        },
      ],
      modules: ["docu-archives", "socle"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Contrôler › Intégrité du fonds",
      status: "disponible",
      actions: [
        {
          title: "Lire le bilan du fonds",
          goal: "Savoir combien de documents sont mesurables, vérifiés, non conformes et scellés.",
          output:
            "Des indicateurs : documents au fonds, empreintes posées, documents vérifiés, non conformes et documents scellés. Si les indicateurs ne peuvent pas être chargés, l'écran le dit au lieu d'afficher un faux zéro.",
        },
        {
          title: "Contrôler tout le fonds",
          goal: "Relire les fichiers archivés et comparer leur empreinte.",
          input:
            "Le bouton Contrôler tout le fonds. Le contrôle se fait par tranches, les documents jamais contrôlés d'abord. Vous pouvez l'arrêter après la tranche en cours.",
          output:
            "Un bilan : documents contrôlés, conformes et non conformes. Ce qui est déjà contrôlé reste acquis si vous arrêtez.",
        },
        {
          title: "Examiner les documents non conformes",
          goal: "Retrouver les pièces dont l'intégrité n'est plus garantie.",
          output:
            "Un tableau avec le document (lien vers sa fiche), la date du constat et l'état « Intégrité non garantie ».",
        },
        {
          title: "Sceller les documents non scellés",
          goal: "Signer et dater les documents qui ne l'ont pas encore été.",
          input: "Le bouton Sceller les documents non scellés, puis la confirmation.",
          output:
            "Chaque document reçoit une signature et une date du serveur. Le scellement est automatique à l'acquisition et à la validation de l'indexation, pour les documents récents.",
        },
        {
          title: "Vérifier l'intégrité d'un document",
          goal: "Contrôler une seule pièce depuis sa fiche.",
          input:
            "L'onglet Sécurité et conformité, puis Vérifier maintenant ; Apposer le cachet ou Renouveler le cachet pour le sceller.",
          output:
            "L'état du fichier (conforme, non conforme, fichier absent) et l'état du cachet (par exemple « Scellé et intact »).",
          prereq:
            "Le niveau Modification pour vérifier un document, le niveau Archivistique pour apposer ou renouveler un cachet.",
          profiles: ["archiviste", "administrateur"],
        },
      ],
      faq: [
        {
          q: "Un contrôle modifie-t-il mes documents ?",
          a: "Non. Le contrôle relit le fichier et compare son empreinte, sans le modifier. Seul le scellement ajoute une signature, et il demande une confirmation.",
        },
        {
          q: "Que faire d'un document non conforme ?",
          a: "Ouvrez sa fiche depuis la liste pour consulter le détail par fichier. L'écran signale qu'il n'est pas garanti : l'investigation relève de votre organisation.",
        },
      ],
      related: [
        "recherche-et-export/fiche-d-un-document",
        "cycle-de-vie-documentaire/regles-de-conservation",
        "gouvernance-et-securite/droits-par-document",
      ],
    },
    {
      slug: "nettoyage-et-gouvernance",
      title: "Nettoyage et gouvernance",
      h1: "Nettoyage et gouvernance : doublons, données personnelles, sensibilité",
      metaTitle: "Nettoyage assisté : doublons, données personnelles",
      summary:
        "Repérez les doublons, les données personnelles et les documents sensibles : les règles et l'IA proposent, une personne valide, rien n'est supprimé.",
      intro:
        "La gouvernance aide à tenir un fonds propre et protégé. Elle détecte les doublons, les données personnelles et propose un niveau de sensibilité. Ces détections sont des propositions : des règles et, si elle est activée, l'IA proposent, et une personne décide de chacune. Rien n'est supprimé ni appliqué automatiquement. La [confidentialité](/wiki/gouvernance-et-securite/confidentialite) retenue pour un document peut en découler.",
      enBref:
        "Une analyse produit des propositions de trois natures. Vous validez ou rejetez chacune. Un doublon validé est archivé logiquement, jamais supprimé.",
      sections: [
        {
          title: "Trois natures de proposition",
          body: [
            [
              "Doublons : fichier à l'empreinte identique ou titre et métadonnées proches. L'original est le document le plus ancien, les autres sont proposés comme doublons.",
              "Données personnelles : adresses e-mail, numéros de téléphone, IBAN, numéros de carte, numéros de sécurité sociale, pièces d'identité. Seuls des comptes et des extraits masqués sont conservés, jamais la valeur brute.",
              "Sensibilité : un niveau de confidentialité est proposé à partir des détections, de mots-clés et, si l'IA est active, de son avis. L'application ne propose jamais d'abaisser un niveau.",
            ],
            "Les noms de personnes ne sont repérés que par un modèle installé sur place. Si l'IA est désactivée, seules les détections par règles sont actives, et l'écran le signale.",
          ],
        },
        {
          title: "Ce qui se passe quand vous validez",
          body: [
            [
              "Doublon : le doublon est archivé logiquement, avec un lien vers l'original. Ce n'est pas une suppression et l'opération est réversible.",
              "Sensibilité : le niveau de confidentialité proposé est appliqué au document. Un abaissement demande une confirmation explicite et des droits renforcés.",
              "Données personnelles : prise d'acte, sans effet sur le document.",
              "Rejet : le document n'est pas modifié.",
            ],
          ],
        },
      ],
      modules: ["docu-ged", "docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Docu-Archives › Contrôler › Gouvernance",
      status: "deploiement",
      actions: [
        {
          title: "Lancer une analyse",
          goal: "Générer des propositions pour un ou plusieurs documents, ou pour tout le fonds.",
          input:
            "Des documents à choisir par leur titre ou leur numéro, ou l'option Analyser tout le fonds, avec confirmation.",
          output:
            "L'analyse s'exécute en arrière-plan : les propositions apparaissent dans la liste ensuite.",
        },
        {
          title: "Filtrer les propositions",
          goal: "Se concentrer sur une nature, un statut ou un niveau de confiance.",
          input: "La nature, le statut et la confiance minimale, ou un clic sur une carte de synthèse.",
          output: "La liste réduite aux propositions qui correspondent.",
        },
        {
          title: "Examiner un doublon",
          goal: "Comparer un document à son original avant de décider.",
          output:
            "Un groupe de doublons avec l'original et ses copies, et la raison du rapprochement (empreinte identique, titre et métadonnées proches, similarité sémantique).",
        },
        {
          title: "Archiver un doublon",
          goal: "Mettre de côté un doublon sans le supprimer.",
          input: "Le bouton Archiver le doublon, puis la confirmation.",
          output:
            "Le doublon est archivé logiquement : le document n'est pas supprimé.",
        },
        {
          title: "Appliquer un niveau de sensibilité proposé",
          goal: "Classer un document plus finement selon ce qu'il contient.",
          input: "Le bouton Appliquer le niveau, avec une confirmation supplémentaire pour un abaissement.",
          output: "Le niveau de confidentialité proposé est posé sur le document.",
        },
        {
          title: "Prendre acte des données personnelles",
          goal: "Consigner qu'une détection a été relue.",
          input: "Le bouton Prendre acte.",
          output: "La prise d'acte est enregistrée, sans effet sur le document.",
        },
        {
          title: "Rejeter une proposition",
          goal: "Écarter une détection sans modifier le document.",
          input: "Le bouton Rejeter, puis la confirmation.",
          output: "La proposition passe à l'état rejeté ; le document n'est pas modifié.",
        },
      ],
      faq: [
        {
          q: "L'IA supprime-t-elle des documents ?",
          a: "Non. L'IA et les règles proposent, une personne valide. Même un doublon validé n'est qu'archivé logiquement : rien n'est supprimé automatiquement.",
        },
        {
          q: "Faut-il l'IA pour détecter les doublons ?",
          a: "Non. Les doublons exacts et les titres proches se repèrent par règles. L'IA ajoute seulement la comparaison de sens.",
        },
        {
          q: "Les données personnelles détectées sont-elles stockées ?",
          a: "Non, pas en clair. Seuls des comptes et des contextes masqués sont conservés.",
        },
      ],
      related: [
        "gouvernance-et-securite/confidentialite",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "permissions-de-suivi-courrier",
      title: "Permissions de suivi du courrier",
      h1: "Permissions de suivi du courrier : tous les courriers ou mes imputations",
      metaTitle: "Permissions de suivi du courrier : périmètre d'accès",
      summary:
        "Deux permissions de suivi ouvrent le même écran avec un périmètre différent : tous les courriers, ou seulement ceux où l'agent est imputé, côté serveur.",
      intro:
        "Le suivi des courriers répond à deux besoins. Le bureau d'ordre ou la direction doivent piloter tout le flux ; un agent doit voir seulement les courriers qui lui sont imputés. DocuPro ne multiplie pas les écrans : deux permissions de suivi, attribuées aux rôles, ouvrent le même écran avec un périmètre de données différent. Ce périmètre pilote aussi le [tableau de bord des courriers](/wiki/tableaux-de-bord/tableau-de-bord-courriers).",
      enBref:
        "Deux permissions alternatives se cochent dans la gestion des rôles : le suivi de tous les courriers, ou celui de vos imputations uniquement. Sans aucune des deux, le suivi reste vide. Le périmètre est calculé par le serveur et ne se modifie pas à l'écran.",
      sections: [
        {
          title: "Les deux permissions",
          body: [
            [
              "Suivi permanent courrier (tous les courriers) : le suivi porte sur l'ensemble des courriers.",
              "Suivi des courriers DC (mes imputations uniquement) : le suivi porte seulement sur les courriers où la personne porte une imputation.",
              "Aucune des deux : l'écran de suivi est inaccessible et les compteurs restent à zéro.",
            ],
            "Les deux permissions sont alternatives et non cumulatives. Si un rôle les a toutes les deux, le suivi de tous les courriers l'emporte. Un rôle désactivé ne donne aucun périmètre. Les administrateurs et les rôles système disposent du périmètre complet.",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["administrateur"],
      menu: "Réglages › Administration › Rôles",
      status: "disponible",
      actions: [
        {
          title: "Accorder le suivi de tous les courriers",
          goal: "Permettre à un rôle de piloter l'ensemble du flux de courrier.",
          input: "La case « Suivi permanent courrier (tous les courriers) » dans la fiche du rôle.",
          output:
            "Les personnes de ce rôle voient tous les courriers ouverts dans le suivi et dans le tableau de bord.",
          prereq: "Le rôle existe et il est actif.",
        },
        {
          title: "Accorder le suivi limité à mes imputations",
          goal: "Limiter un agent aux courriers qui lui ont été imputés.",
          input: "La case « Suivi des courriers DC (mes imputations uniquement) » dans la fiche du rôle.",
          output:
            "Les personnes de ce rôle ne voient que les courriers où elles portent une imputation.",
        },
        {
          title: "Vérifier le périmètre d'une personne",
          goal: "Savoir ce qu'une personne verra dans le suivi.",
          output:
            "Dans le tableau de bord des courriers, le périmètre est affiché : tous les courriers, ou ceux où vous êtes imputé. Sans permission, un message indique qu'aucun périmètre n'est accordé.",
          profiles: ["utilisateur", "destinataire", "administrateur"],
        },
        {
          title: "Comprendre un suivi vide",
          goal: "Diagnostiquer pourquoi le suivi ou le tableau de bord n'affiche rien.",
          output:
            "Le plus souvent, aucune permission de suivi n'est attribuée au rôle, ou le rôle est désactivé. L'attribuer à nouveau rétablit l'écran.",
        },
      ],
      faq: [
        {
          q: "Peut-on cocher les deux permissions ?",
          a: "Oui, mais elles ne s'additionnent pas : le suivi de tous les courriers l'emporte. Cochez-en une seule selon le besoin du rôle.",
        },
        {
          q: "Pourquoi ne pas filtrer à l'écran plutôt que par permission ?",
          a: "Le périmètre est décidé côté serveur à partir du rôle, pas par un filtre que l'on pourrait modifier à l'écran. Un agent ne peut donc pas élargir sa propre vue.",
        },
      ],
      related: [
        "tableaux-de-bord/tableau-de-bord-courriers",
        "imputation-et-parapheur/suivi-et-validation",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
  ],
};
