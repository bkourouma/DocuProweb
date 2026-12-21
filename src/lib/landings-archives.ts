import type { Landing } from "./landings";

/**
 * Pages thématiques « archives et GED » de DocuPro. Français uniquement.
 * Aucun chiffre, prix, client, norme ni date inventés : on décrit ce que font les écrans.
 */
export const landingsArchives: Landing[] = [
  {
    slug: "logiciel-ged-sae",
    metaTitle: "Logiciel GED et SAE : archives et courriers en un seul outil",
    metaDescription:
      "DocuPro réunit GED, archivage électronique et gestion du courrier dans une seule interface web : numérisation, recherche, cycle de vie, droits d'accès.",
    eyebrow: "GED et SAE",
    h1: "Un logiciel GED et SAE pour gérer vos documents et vos archives",
    intro:
      "DocuPro est une GED (gestion électronique de documents) et un SAE (système d'archivage électronique) accessibles depuis un navigateur. Il couvre deux domaines dans la même interface : Docu-Archives pour le fonds documentaire et Docu-Courriers pour le bureau d'ordre. Pour comprendre le principe de l'archivage, consultez la page [archivage électronique et SAE](/archivage-electronique-sae).",
    sections: [
      {
        title: "Deux domaines, une seule interface",
        intro:
          "Les services d'une administration ou d'une organisation manipulent à la fois des archives et du courrier. DocuPro les traite côte à côte, avec les mêmes comptes et les mêmes droits.",
        items: [
          {
            title: "Docu-Archives",
            text: "Acquisition par lot, intercalaires QR comme repères papier, indexation, recherche plein texte, fiche document, cycle de vie, prêt et communication, tableaux de bord du fonds.",
          },
          {
            title: "Docu-Courriers",
            text: "Enregistrement du courrier arrivée et départ, imputation, parapheur, échéances, décharge, recherche dans le fonds courrier traité et archivé.",
          },
          {
            title: "Sécurité et administration",
            text: "Comptes, rôles, droits par type de document ou par document, niveaux de confidentialité, scellement, journaux d'audit.",
          },
        ],
      },
      {
        title: "Du papier au document retrouvable",
        paragraphs: [
          "Le point de départ est souvent un fonds papier. Vous numérisez le lot en PDF ; l'acquisition par lot fusionne les PDF en un seul document, sans OCR ni découpage, que vous indexez ensuite manuellement avec les métadonnées de son type. Des feuilles à QR code, que vous imprimez, servent de repères papier pour trier la pile.",
          "Le détail est décrit dans la page [numérisation par lot et intercalaires QR](/numerisation-par-qr-intercalaires). Une fois indexés, les documents se retrouvent par leur libellé, leur référence ou leur texte OCR lorsqu'il existe, grâce à la [recherche plein texte](/ocr-recherche-plein-texte).",
        ],
      },
      {
        title: "Ce que la fiche document rassemble",
        bullets: [
          "Les informations et l'indexation du document, avec une visionneuse PDF (vignettes, zoom, rotation, recherche dans le document, impression, téléchargement).",
          "Le cycle de vie : règle de conservation, durée d'utilité administrative, sort final.",
          "Les accès par utilisateur et par profil.",
          "La sécurité : empreinte d'intégrité, scellement cryptographique et vérification.",
          "L'historique des actions menées sur le document.",
        ],
      },
      {
        title: "Un paramétrage qui suit votre organisation",
        paragraphs: [
          "Plan de classement et dossiers sont des arbres que vous construisez. Les types de document portent leurs métadonnées (texte, nombre entier, date, texte long, oui/non, liste de valeurs), leur règle de conservation et leur confidentialité par défaut. Les modes de destruction, les sorts finaux, les motifs de prêt et la géolocalisation sont également paramétrables.",
          "Les tableaux de bord sont personnalisables : indicateurs, répartition par type de document, par dossier, par plan de classement, croissance du fonds.",
        ],
        note: "Pour connaître les formules et les conditions, consultez la page [Tarifs](/tarifs).",
      },
    ],
    faq: [
      {
        q: "Quelle différence entre GED et SAE ?",
        a: "La GED organise, retrouve et partage les documents au quotidien. Le SAE s'intéresse à leur conservation dans la durée : règles de conservation, sort final, intégrité. DocuPro réunit les deux dans une même interface.",
      },
      {
        q: "DocuPro fonctionne-t-il dans un navigateur ?",
        a: "Oui. L'application est une interface web. Un service optionnel, l'agent de numérisation, s'installe sur le poste de scan pour envoyer automatiquement les fichiers d'un dossier surveillé.",
      },
      {
        q: "Peut-on gérer le courrier et les archives dans le même outil ?",
        a: "Oui. Docu-Courriers prend en charge l'enregistrement et le suivi du courrier. Le courrier traité peut ensuite être archivé et retrouvé par recherche plein texte.",
      },
      {
        q: "Comment sont protégés les documents ?",
        a: "Par des comptes, des rôles, des droits par type de document ou par document, des niveaux de confidentialité, un scellement avec vérification d'intégrité et des journaux d'audit. Voir [sécurité documentaire et droits d'accès](/securite-documentaire-droits-acces).",
      },
      {
        q: "Comment démarrer ?",
        a: "Le mieux est de cadrer votre fonds et vos besoins avec nous. [Contactez-nous](/contact) pour échanger sur votre organisation, puis consultez les [Tarifs](/tarifs).",
      },
    ],
    related: ["archivage-electronique-sae", "numerisation-par-qr-intercalaires", "securite-documentaire-droits-acces"],
  },
  {
    slug: "ged-vs-dossiers-partages-excel",
    metaTitle: "GED ou dossiers partagés et Excel : quelles différences ?",
    metaDescription:
      "Dossiers partagés et tableurs montrent vite leurs limites pour des archives. Comparez-les à une GED : recherche, droits, traçabilité, cycle de vie.",
    eyebrow: "Comparatif de pratiques",
    h1: "GED ou dossiers partagés et tableurs : ce qui change vraiment",
    intro:
      "Beaucoup de services s'organisent avec un lecteur réseau et un tableur pour suivre leurs documents. Cela fonctionne tant que le fonds reste modeste et que tout le monde connaît les habitudes. Cette page compare ces pratiques à une GED comme [DocuPro](/logiciel-ged-sae), sans jugement sur vos outils actuels.",
    sections: [
      {
        title: "Là où les dossiers partagés et les tableurs atteignent leurs limites",
        bullets: [
          "Le même document existe en plusieurs exemplaires, sous des noms différents.",
          "Le tableur de suivi n'est pas relié aux fichiers : une ligne peut pointer vers un fichier déplacé ou supprimé.",
          "Les droits se gèrent par dossier, rarement par document ni par niveau de confidentialité.",
          "Personne ne sait qui a consulté, modifié ou emprunté un document.",
          "Rien n'indique quand un document peut être épuré ni ce qu'il devient ensuite.",
          "Retrouver un document dépend de la mémoire de la personne qui l'a rangé.",
        ],
      },
      {
        title: "Tableau comparatif",
        table: {
          caption: "Pratiques courantes et réponse d'une GED",
          head: ["Critère", "Dossiers partagés", "Tableur de suivi", "DocuPro"],
          rows: [
            [
              "Retrouver un document",
              "Par le nom du fichier et l'arborescence",
              "Par filtre sur les colonnes saisies",
              "Recherche plein texte (libellé, référence, texte OCR) et filtres avancés",
            ],
            [
              "Classement",
              "Arborescence libre, variable selon les personnes",
              "Une ligne par document, sans lien avec le fichier",
              "Plan de classement et dossiers en arbre, types de document paramétrés",
            ],
            [
              "Description des documents",
              "Dans le nom du fichier",
              "Colonnes ajoutées au fil du temps",
              "Métadonnées typées selon le type de document",
            ],
            [
              "Droits d'accès",
              "Par dossier",
              "Par fichier ouvert ou fermé",
              "Par type de document, par document, par utilisateur ou par profil, avec niveaux de confidentialité",
            ],
            [
              "Traçabilité",
              "Limitée ou absente",
              "Absente",
              "Historique des actions et journaux d'audit",
            ],
            [
              "Intégrité",
              "Aucun contrôle",
              "Aucun contrôle",
              "Empreinte d'intégrité, scellement et vérification",
            ],
            [
              "Fin de vie",
              "Suppression manuelle",
              "Colonne de date à surveiller",
              "Règle de conservation, écran des DUA expirés, déclaration d'épuration",
            ],
            [
              "Prêt de documents",
              "Non géré",
              "Ligne saisie à la main",
              "Prêt avec motif et durée, retour, historique",
            ],
          ],
        },
        note: "Le tableau décrit des pratiques répandues, non vos outils en particulier. Chaque organisation a ses propres usages.",
      },
      {
        title: "Ce qu'apporte la structure",
        items: [
          {
            title: "Un document, une fiche",
            text: "Chaque document a sa fiche : indexation, cycle de vie, accès, sécurité, historique. Le fichier et sa description ne se séparent plus.",
          },
          {
            title: "Des champs adaptés à chaque type",
            text: "Un type de document porte ses propres métadonnées. L'indexation propose les champs utiles, et vous pouvez appliquer les champs communs à tous les documents d'un lot.",
          },
          {
            title: "Un fonds qui se pilote",
            text: "Des tableaux de bord montrent la répartition par type de document, par dossier et par plan de classement, ainsi que la croissance du fonds.",
          },
        ],
      },
      {
        title: "Reprendre l'existant sans tout recommencer",
        paragraphs: [
          "Vos documents déjà numérisés se téléversent par lot, y compris les gros fichiers envoyés par tronçons. Le type de document, le dossier et le plan de classement sont préremplis par le paramétrage, puis vous validez l'indexation.",
          "Le cadrage de la reprise se fait avec l'équipe : [contactez-nous](/contact) pour en parler. Les formules sont présentées sur la page [Tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "Un dossier partagé bien organisé ne suffit-il pas ?",
        a: "Pour un petit fonds géré par peu de personnes, il peut suffire. Les limites apparaissent avec le volume, le nombre d'utilisateurs, le besoin de tracer les accès et d'encadrer la fin de vie des documents.",
      },
      {
        q: "Peut-on continuer à utiliser un tableur avec DocuPro ?",
        a: "Les résultats de recherche s'exportent en Excel, CSV, PDF et Word. Vous gardez donc la possibilité de produire des listes pour vos échanges ou vos rapports.",
      },
      {
        q: "La GED remplace-t-elle l'archivage papier ?",
        a: "Non, elle l'accompagne. Vous numérisez les documents utiles et vous les indexez ; la géolocalisation, référentiel arborescent paramétrable, peut servir à repérer les emplacements de rangement.",
      },
      {
        q: "Faut-il reclasser tous les documents avant de commencer ?",
        a: "Non. Le plan de classement et les dossiers se construisent dans le paramétrage, puis l'acquisition par lot permet d'indexer progressivement.",
      },
      {
        q: "Comment savoir qui a consulté un document ?",
        a: "La fiche document garde l'historique des actions, et des journaux d'audit complètent le suivi. Voir [sécurité documentaire](/securite-documentaire-droits-acces).",
      },
    ],
    related: ["logiciel-ged-sae", "ocr-recherche-plein-texte", "securite-documentaire-droits-acces"],
  },
  {
    slug: "archivage-electronique-sae",
    metaTitle: "Archivage électronique et SAE : organiser et conserver",
    metaDescription:
      "Archivage électronique avec un SAE : plan de classement, règles de conservation, DUA, sort final, intégrité et traçabilité. Découvrez l'approche DocuPro.",
    eyebrow: "Archivage électronique",
    h1: "Archivage électronique et SAE : conserver ce qui compte, le temps qu'il faut",
    intro:
      "Archiver, ce n'est pas seulement stocker. C'est classer, décrire, protéger, puis décider à terme de ce que devient chaque document. Un système d'archivage électronique (SAE) porte cette discipline dans l'outil. DocuPro l'applique dans Docu-Archives, au sein d'une [GED et SAE](/logiciel-ged-sae) complète.",
    sections: [
      {
        title: "Les quatre questions d'un fonds bien tenu",
        items: [
          {
            title: "Où est-il classé ?",
            text: "Un plan de classement et des dossiers en arbre donnent à chaque document une place. Les types de document précisent sa nature.",
          },
          {
            title: "Comment est-il décrit ?",
            text: "Chaque type porte ses métadonnées : texte, nombre entier, date, texte long, oui/non, liste de valeurs. La description est homogène d'un document à l'autre.",
          },
          {
            title: "Qui peut le voir ?",
            text: "Droits par type de document ou par document, accès par utilisateur ou par profil, niveaux de confidentialité ordonnés du plus ouvert au plus fermé.",
          },
          {
            title: "Que devient-il à terme ?",
            text: "La règle de conservation du type précise la durée d'utilité administrative, le sort final et le mode de destruction.",
          },
        ],
      },
      {
        title: "La confiance dans le document conservé",
        paragraphs: [
          "Un archive n'a de valeur que si l'on sait qu'elle n'a pas été altérée. La fiche document affiche une empreinte d'intégrité, un scellement cryptographique et une vérification que vous pouvez relancer. L'historique des actions et les journaux d'audit conservent la trace de ce qui a été fait.",
          "Le détail des droits et des contrôles est présenté dans [sécurité documentaire et droits d'accès](/securite-documentaire-droits-acces).",
        ],
        note: "DocuPro fournit les outils de traçabilité et de contrôle. Les exigences juridiques propres à votre contexte se vérifient avec vos référents archives et juridiques.",
      },
      {
        title: "Un cycle de vie piloté jusqu'au bout",
        bullets: [
          "La règle de conservation est définie une fois par type de document.",
          "L'écran « DUA expirés » liste les documents dont la durée d'utilité administrative est atteinte.",
          "Vous sélectionnez plusieurs documents et les déclarez « épurés » ; l'écran « Documents épurés » les regroupe.",
          "L'épuration change l'état documentaire : elle n'est pas la destruction physique du papier ou du fichier.",
        ],
        note: "Le fonctionnement est détaillé dans [DUA, sort final et épuration](/duree-utilite-administrative-sort-final).",
      },
      {
        title: "Papier et numérique dans le même fonds",
        paragraphs: [
          "Un SAE ne se limite pas aux fichiers nativement numériques. Vos documents papier sont numérisés par lot, indexés puis suivis comme les autres. La géolocalisation, référentiel arborescent paramétrable, sert aussi de catégorie d'intercalaires.",
          "Pour cadrer votre projet, [contactez-nous](/contact) ; les formules figurent sur la page [Tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un système d'archivage électronique ?",
        a: "C'est un outil qui organise, décrit, protège et suit le cycle de vie des documents conservés, du versement jusqu'à leur sort final.",
      },
      {
        q: "Quelle est la différence entre sauvegarde et archivage ?",
        a: "Une sauvegarde sert à restaurer un système après un incident. L'archivage conserve des documents classés, décrits et encadrés par des règles de conservation et de fin de vie.",
      },
      {
        q: "DocuPro garantit-il la conformité juridique de mes archives ?",
        a: "Non. L'outil apporte classement, traçabilité, contrôle d'intégrité et gestion du cycle de vie. La conformité dépend de vos règles internes et du cadre applicable chez vous, à valider avec vos référents.",
      },
      {
        q: "Peut-on archiver du papier avec DocuPro ?",
        a: "Oui. Les documents papier sont numérisés par lot, puis indexés ; des intercalaires QR peuvent servir de repères papier. Voir [numérisation par lot et intercalaires QR](/numerisation-par-qr-intercalaires).",
      },
      {
        q: "Que signifie « épuré » dans DocuPro ?",
        a: "Un document épuré a changé d'état documentaire après expiration de sa DUA. Ce n'est pas une destruction physique, qui reste une opération à mener selon le mode de destruction prévu.",
      },
      {
        q: "Peut-on suivre l'intégrité d'un document ?",
        a: "Oui. La fiche document présente son empreinte d'intégrité, son scellement et permet de vérifier que le fichier n'a pas changé.",
      },
    ],
    related: ["duree-utilite-administrative-sort-final", "securite-documentaire-droits-acces", "logiciel-ged-sae"],
  },
  {
    slug: "numerisation-par-qr-intercalaires",
    metaTitle: "Numérisation par lot et intercalaires QR : méthode et étapes",
    metaDescription:
      "Numérisez vos archives par lot avec DocuPro : intercalaires QR comme repères papier, fusion des PDF en un document et indexation guidée en 4 étapes.",
    eyebrow: "Numérisation par lot",
    h1: "Numériser par lot, avec des intercalaires QR comme repères papier",
    intro:
      "Numériser un fonds papier document par document est long et propice aux erreurs de classement. Vous numérisez en continu, DocuPro fusionne les PDF du lot en un seul document que vous indexez ensuite, et des intercalaires à QR code servent de repères papier pour trier la pile. La [recherche plein texte](/ocr-recherche-plein-texte) affiche le texte OCR lorsqu'il existe.",
    sections: [
      {
        title: "Le principe",
        paragraphs: [
          "DocuPro génère des feuilles A4 portant un QR code, au format PDF à imprimer. Chaque feuille correspond à un élément : un type de document, un élément du plan de classement, un dossier ou une géolocalisation. Un séparateur vierge est aussi disponible.",
          "Vous glissez les feuilles entre vos documents comme repères papier, vous numérisez, puis vous envoyez les PDF. L'écran d'acquisition travaille toujours sans intercalaire : les QR ne sont pas lus, tous les PDF du lot sont fusionnés en un seul document, sans OCR ni découpage. Le mode avec QR et OCR existe côté serveur, mais n'est pas proposé à l'écran. L'outil gratuit « intercalaires QR » (page /outils/intercalaires-qr) permet de générer les feuilles.",
        ],
      },
      {
        title: "L'assistant d'acquisition en 4 étapes",
        items: [
          {
            title: "1. Destination",
            text: "Vous choisissez le type de document, puis le dossier, le plan de classement et la confidentialité, préremplis par le paramétrage du type et modifiables.",
          },
          {
            title: "2. Fichiers",
            text: "Vous téléversez vos PDF numérisés. Les gros fichiers sont envoyés par tronçons.",
          },
          {
            title: "3. Traitement",
            text: "DocuPro fusionne tous les PDF du lot en un seul document, sans OCR ni découpage. Sa progression est suivie à l'écran et le traitement peut être relancé.",
          },
          {
            title: "4. Indexation",
            text: "Une visionneuse PDF et des champs de métadonnées adaptés au type de document vous permettent de valider chaque document ou tout le lot.",
          },
        ],
      },
      {
        title: "Une indexation qui évite la ressaisie",
        bullets: [
          "Le type de document, le dossier, le plan de classement et la confidentialité sont préremplis par le paramétrage du type, et restent modifiables.",
          "Les champs de métadonnées sont générés selon le type de document.",
          "L'action « appliquer les champs communs à tous les documents » reporte une valeur partagée sur tout le lot.",
          "Vous validez un document à la fois, ou tout le lot en une fois.",
        ],
      },
      {
        title: "Automatiser l'envoi depuis le poste de scan",
        paragraphs: [
          "L'agent de numérisation est un service optionnel installé sur le poste de scan. Il surveille un dossier et envoie à l'application les fichiers qui y arrivent. Votre opérateur n'a plus qu'à numériser.",
          "Pour savoir si ce service convient à votre poste, [contactez-nous](/contact). Les conditions sont présentées sur la page [Tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "Faut-il des intercalaires ?",
        a: "Non. L'assistant travaille toujours sans intercalaire. Les intercalaires restent des repères papier que vous pouvez générer et imprimer.",
      },
      {
        q: "Que peut représenter un QR code ?",
        a: "Un type de document, un élément du plan de classement, un dossier ou une géolocalisation. Un séparateur vierge existe aussi.",
      },
      {
        q: "Comment imprimer les intercalaires ?",
        a: "DocuPro génère un PDF de feuilles A4 que vous imprimez avec votre matériel habituel.",
      },
      {
        q: "Que faire si le traitement d'un lot échoue ou doit être refait ?",
        a: "Le traitement d'un lot peut être relancé depuis l'application.",
      },
      {
        q: "Peut-on envoyer de gros fichiers ?",
        a: "Oui. Les PDF volumineux sont envoyés par tronçons.",
      },
      {
        q: "Où retrouve-t-on les documents après indexation ?",
        a: "Dans la recherche : par libellé, référence ou texte OCR, avec des filtres avancés. Voir [OCR et recherche plein texte](/ocr-recherche-plein-texte).",
      },
    ],
    related: ["ocr-recherche-plein-texte", "logiciel-ged-sae", "archivage-electronique-sae"],
  },
  {
    slug: "ocr-recherche-plein-texte",
    metaTitle: "Texte OCR et recherche plein texte dans vos archives",
    metaDescription:
      "Retrouvez un document par son contenu : texte OCR consultable, recherche plein texte, filtres avancés, tri et export Excel, CSV, PDF ou Word avec DocuPro.",
    eyebrow: "Recherche documentaire",
    h1: "Texte OCR et recherche plein texte : retrouver un document",
    intro:
      "Un scan est une image : sans reconnaissance de caractères, son texte reste invisible pour la recherche. L'OCR le rend lisible par la machine. Dans DocuPro, la recherche affiche le texte OCR lorsqu'il existe, à côté du libellé et de la référence. L'acquisition par lot, elle, ne lance pas d'OCR à l'écran. Les lots se repèrent avec des [intercalaires QR](/numerisation-par-qr-intercalaires).",
    sections: [
      {
        title: "Ce que la recherche interroge",
        paragraphs: [
          "La recherche plein texte porte sur le libellé du document, sa référence et le texte issu de l'OCR. Vous pouvez donc retrouver un document dont vous ne connaissez qu'une phrase ou un nom cité dans le corps du texte.",
          "Dans l'assistant d'acquisition actuel, aucun OCR n'est lancé : le lot est fusionné en un seul document, indexé manuellement. Le mode QR et OCR existe côté serveur, mais n'est pas proposé à l'écran.",
        ],
      },
      {
        title: "Affiner les résultats",
        items: [
          { title: "Type de document", text: "Limitez la recherche à une nature de document." },
          { title: "Dossier et plan de classement", text: "Restez dans une branche de votre arborescence." },
          { title: "Type de fichier", text: "Distinguez les formats présents dans le fonds." },
          { title: "Plage de dates", text: "Ciblez une période précise." },
        ],
        note: "Les résultats se trient et se paginent. Chaque ligne ouvre la fiche du document.",
      },
      {
        title: "Lire et réutiliser un résultat",
        bullets: [
          "La visionneuse PDF offre vignettes, zoom, rotation, recherche dans le document, impression et téléchargement.",
          "Les résultats s'exportent en Excel, CSV, PDF et Word pour vos rapports et vos échanges.",
          "Les droits restent appliqués : un utilisateur ne retrouve que ce que ses accès lui permettent de consulter.",
        ],
      },
      {
        title: "Mieux chercher grâce à une bonne indexation",
        paragraphs: [
          "Le plein texte ne remplace pas l'indexation. Un libellé clair, une référence cohérente et des métadonnées renseignées rendent la recherche plus fiable. L'indexation guidée de l'acquisition par lot sert précisément à cela.",
          "Le courrier a sa propre recherche plein texte dans Docu-Courriers, pour le fonds traité et archivé. Pour cadrer votre projet sur vos documents, [contactez-nous](/contact) et consultez les [Tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce que l'OCR ?",
        a: "C'est la reconnaissance optique de caractères : elle transforme le texte d'une image numérisée en texte exploitable par la recherche.",
      },
      {
        q: "Sur quoi porte la recherche plein texte ?",
        a: "Sur le libellé, la référence et le texte issu de l'OCR.",
      },
      {
        q: "Peut-on exporter une liste de résultats ?",
        a: "Oui, en Excel, CSV, PDF et Word.",
      },
      {
        q: "La qualité du scan joue-t-elle sur la recherche ?",
        a: "Oui. Un scan net donne un texte reconnu plus fiable. Une bonne indexation compense en grande partie un scan moyen.",
      },
      {
        q: "Peut-on chercher dans un document ouvert ?",
        a: "Oui. La visionneuse PDF comprend une recherche dans le document.",
      },
    ],
    related: ["numerisation-par-qr-intercalaires", "ged-vs-dossiers-partages-excel", "logiciel-ged-sae"],
  },
  {
    slug: "duree-utilite-administrative-sort-final",
    metaTitle: "DUA, sort final et épuration : gérer la fin de vie des documents",
    metaDescription:
      "Durée d'utilité administrative, sort final, mode de destruction : paramétrez la règle par type de document et traitez les DUA expirés dans DocuPro.",
    eyebrow: "Cycle de vie documentaire",
    h1: "DUA, sort final et épuration : maîtriser la fin de vie des documents",
    intro:
      "Un document n'est pas conservé indéfiniment au même titre. Sa durée d'utilité administrative (DUA) dit combien de temps il sert à l'organisation, et son sort final ce qu'il devient ensuite. DocuPro porte cette règle sur chaque type de document, dans le cycle de vie de la [fiche document](/archivage-electronique-sae).",
    sections: [
      {
        title: "Une règle par type de document",
        paragraphs: [
          "La règle de conservation se paramètre sur le type de document, une seule fois. Tous les documents de ce type en héritent.",
        ],
        items: [
          { title: "Conformité", text: "Le paramètre de conformité associé au type de document." },
          { title: "DUA", text: "La durée d'utilité administrative après laquelle le document arrive en fin de période active." },
          { title: "Sort final", text: "Le devenir du document, choisi dans la liste des sorts finaux que vous avez définie." },
          { title: "Mode de destruction", text: "La manière de détruire, choisie dans la liste des modes de destruction paramétrés." },
        ],
      },
      {
        title: "Traiter les DUA expirés",
        bullets: [
          "L'écran « DUA expirés » liste les documents dont la DUA est atteinte.",
          "Vous sélectionnez plusieurs documents à la fois.",
          "Vous les déclarez « épurés » en une seule action.",
          "L'écran « Documents épurés » regroupe ensuite ceux qui ont changé d'état.",
        ],
      },
      {
        title: "Épuration et destruction : deux choses différentes",
        paragraphs: [
          "Dans DocuPro, l'épuration change l'état documentaire d'un document. Elle n'est pas la destruction physique d'un original papier ni l'effacement d'un fichier.",
          "La destruction elle-même reste une opération à conduire selon le mode de destruction prévu et vos procédures internes. La déclaration d'épuration sert à tenir à jour l'état du fonds et à ne plus proposer ces documents à la communication.",
        ],
        note: "Les documents épurés ne sont plus proposés pour un [prêt ou une communication](/pret-communication-documents-archives).",
      },
      {
        title: "Pourquoi poser ces règles dès le paramétrage",
        items: [
          {
            title: "Moins d'arbitrages au cas par cas",
            text: "La décision est prise au niveau du type, pas à chaque document.",
          },
          {
            title: "Un fonds qui ne grossit pas sans contrôle",
            text: "Les documents arrivés en fin d'utilité sont repérés, au lieu de s'accumuler sans suite.",
          },
          {
            title: "Une trace de ce qui a été décidé",
            text: "La fiche document garde l'historique des actions menées.",
          },
        ],
        note: "Les valeurs de DUA et les sorts finaux dépendent de votre cadre réglementaire et de vos référents archives. Pour être accompagné, [contactez-nous](/contact) ; voir aussi les [Tarifs](/tarifs).",
      },
    ],
    faq: [
      {
        q: "Que signifie DUA ?",
        a: "Durée d'utilité administrative : la période pendant laquelle un document reste utile à l'organisation qui l'a produit ou reçu.",
      },
      {
        q: "Qu'est-ce que le sort final ?",
        a: "C'est ce qui est décidé pour le document au terme de sa DUA. Les sorts finaux disponibles sont ceux que vous paramétrez.",
      },
      {
        q: "DocuPro détruit-il mes documents à l'expiration de la DUA ?",
        a: "Non. L'application signale les DUA expirés et permet de déclarer les documents épurés, ce qui change leur état documentaire. La destruction physique n'est pas effectuée par cette déclaration.",
      },
      {
        q: "Peut-on traiter plusieurs documents d'un coup ?",
        a: "Oui. L'écran « DUA expirés » permet une sélection multiple avant la déclaration d'épuration.",
      },
      {
        q: "Où retrouve-t-on les documents épurés ?",
        a: "Dans l'écran « Documents épurés ».",
      },
      {
        q: "Qui fixe les durées de conservation ?",
        a: "C'est votre organisation, avec ses référents archives. DocuPro fournit les champs pour enregistrer et appliquer ces règles.",
      },
    ],
    related: ["archivage-electronique-sae", "pret-communication-documents-archives", "securite-documentaire-droits-acces"],
  },
  {
    slug: "pret-communication-documents-archives",
    metaTitle: "Prêt et communication de documents d'archives : suivi des sorties",
    metaDescription:
      "Suivez qui détient quel document : prêt avec motif et durée, retour, mes documents communiqués et historique des communications dans DocuPro.",
    eyebrow: "Prêt et communication",
    h1: "Prêt et communication de documents : savoir qui détient quoi",
    intro:
      "Un document d'archives qui sort d'un service doit pouvoir être retrouvé. Sans suivi, on ignore qui le détient, depuis quand et pourquoi. DocuPro enregistre chaque sortie au bénéfice d'un utilisateur, avec un motif et une durée, dans Docu-Archives. L'ensemble s'appuie sur les droits décrits dans [sécurité documentaire](/securite-documentaire-droits-acces).",
    sections: [
      {
        title: "Enregistrer une sortie",
        paragraphs: [
          "La sortie d'un document est faite au bénéfice d'un utilisateur. Vous renseignez le motif de prêt, choisi dans la liste que vous avez paramétrée, et la durée.",
        ],
        bullets: [
          "Les documents déjà sortis ne sont pas proposés à un nouveau prêt.",
          "Les documents épurés ne sont pas proposés.",
          "Les documents gelés ne sont pas proposés non plus.",
        ],
      },
      {
        title: "Les écrans du circuit",
        items: [
          { title: "Documents communiqués", text: "La liste des documents actuellement sortis." },
          { title: "Retour", text: "L'enregistrement du retour d'un document communiqué." },
          { title: "Mes documents communiqués", text: "Chaque utilisateur voit ce qui lui a été confié." },
          { title: "Historique des communications", text: "La trace des sorties et retours passés." },
        ],
      },
      {
        title: "Pourquoi un suivi structuré",
        paragraphs: [
          "Un document papier prêté puis oublié est un document perdu pour les autres services. Un registre sur tableur ne se met à jour que si quelqu'un y pense. Dans DocuPro, le prêt fait partie du fonctionnement du fonds : la sortie, le bénéficiaire, le motif et le retour sont consignés au même endroit.",
          "Le motif de prêt et la durée sont renseignés à la sortie, et le retour est enregistré. Pour le cycle complet des documents, voir [DUA et sort final](/duree-utilite-administrative-sort-final).",
        ],
      },
      {
        title: "Prêt et droits d'accès",
        paragraphs: [
          "Le prêt ne remplace pas les droits. Les accès par utilisateur, par profil et par niveau de confidentialité continuent de s'appliquer à la consultation du document numérique.",
          "Pour adapter les motifs de prêt et le circuit à votre organisation, [contactez-nous](/contact). Les conditions figurent sur la page [Tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle différence entre prêt et communication ?",
        a: "Dans DocuPro, une même fonction enregistre la sortie d'un document au bénéfice d'un utilisateur. Les écrans parlent de documents communiqués et d'historique des communications.",
      },
      {
        q: "Peut-on prêter un document déjà sorti ?",
        a: "Non. Les documents déjà sortis ne sont pas proposés. Ils redeviennent disponibles après leur retour.",
      },
      {
        q: "Et les documents épurés ou gelés ?",
        a: "Ils ne sont pas proposés à la communication.",
      },
      {
        q: "Peut-on personnaliser les motifs de prêt ?",
        a: "Oui. Les motifs de prêt font partie du paramétrage.",
      },
      {
        q: "Un utilisateur peut-il voir ses propres emprunts ?",
        a: "Oui, via l'écran « Mes documents communiqués ».",
      },
    ],
    related: ["duree-utilite-administrative-sort-final", "securite-documentaire-droits-acces", "logiciel-ged-sae"],
  },
  {
    slug: "securite-documentaire-droits-acces",
    metaTitle: "Sécurité documentaire : droits d'accès, confidentialité, audit",
    metaDescription:
      "Rôles, droits par type de document ou par document, niveaux de confidentialité, scellement d'intégrité et journaux d'audit : la sécurité de DocuPro en détail.",
    eyebrow: "Sécurité et droits",
    h1: "Sécurité documentaire : droits d'accès, confidentialité, intégrité et audit",
    intro:
      "Protéger un fonds, c'est décider qui voit quoi, pouvoir prouver qu'un document n'a pas changé et garder la trace des actions. DocuPro regroupe ces moyens dans l'administration de l'application. Ils s'appliquent à toute la [GED et SAE](/logiciel-ged-sae), archives comme courriers.",
    sections: [
      {
        title: "Qui voit quoi",
        items: [
          {
            title: "Comptes et rôles",
            text: "Chaque personne a un compte. Les rôles déterminent les menus accessibles.",
          },
          {
            title: "Droits par type de document",
            text: "Attribués à un utilisateur ou à un rôle, avec des niveaux de permission.",
          },
          {
            title: "Droits par document",
            text: "Sur la fiche, accès par utilisateur et accès par profil, pour traiter les cas particuliers.",
          },
        ],
      },
      {
        title: "Les niveaux de confidentialité",
        paragraphs: [
          "Les niveaux de confidentialité sont ordonnés du plus ouvert au plus fermé. Vous en définissez la liste. Chaque type de document porte une confidentialité par défaut, préremplie à l'acquisition et modifiable document par document.",
          "Ce classement donne un langage commun : on sait immédiatement qu'un document est plus fermé qu'un autre.",
        ],
      },
      {
        title: "Intégrité et traçabilité",
        bullets: [
          "Une empreinte d'intégrité est associée au document.",
          "Un scellement cryptographique fige cette empreinte, et une vérification permet de contrôler que le fichier est inchangé.",
          "L'historique des actions figure sur la fiche du document.",
          "Des journaux d'audit conservent la trace des opérations.",
          "Les mots de passe sont stockés sous forme d'empreinte (hachés), jamais en clair.",
        ],
        note: "Ces moyens renforcent la fiabilité du fonds. Leur portée juridique dépend de votre contexte et se vérifie avec vos référents.",
      },
      {
        title: "Une administration lisible au quotidien",
        paragraphs: [
          "Un administrateur ajuste les comptes, les rôles et les droits depuis l'application. Le mode clair ou sombre et la palette de commandes (Ctrl+K) accélèrent la navigation sans toucher aux droits.",
          "Pour examiner votre modèle de droits avant de démarrer, [contactez-nous](/contact) ; les formules sont sur la page [Tarifs](/tarifs). Les accès jouent aussi sur le [prêt de documents](/pret-communication-documents-archives).",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on limiter l'accès à un seul document ?",
        a: "Oui. La fiche document gère les accès par utilisateur et par profil.",
      },
      {
        q: "Les droits se définissent-ils par utilisateur ou par rôle ?",
        a: "Les deux sont possibles pour les droits par type de document, avec des niveaux de permission.",
      },
      {
        q: "Comment vérifier qu'un fichier n'a pas été modifié ?",
        a: "La fiche document présente l'empreinte d'intégrité et le scellement cryptographique, et permet de lancer la vérification.",
      },
      {
        q: "Existe-t-il un journal des actions ?",
        a: "Oui. L'historique des actions apparaît sur la fiche document et des journaux d'audit complètent le suivi.",
      },
      {
        q: "Les mots de passe sont-ils protégés ?",
        a: "Oui : ils sont stockés sous forme d'empreinte (hachés), jamais en clair.",
      },
      {
        q: "DocuPro est-il certifié ?",
        a: "Nous n'annonçons aucune certification. Les moyens de sécurité sont décrits ici, et nous répondons volontiers à vos questions : [contactez-nous](/contact).",
      },
    ],
    related: ["archivage-electronique-sae", "pret-communication-documents-archives", "logiciel-ged-sae"],
  },
];
