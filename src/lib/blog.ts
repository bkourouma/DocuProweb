/**
 * Blog de DocuPro (rubrique /blog, menu « Ressources »), en français et en anglais : chaque article existe dans les
 * deux langues (/blog/slug et /en/blog/slug), reliés par hreflang.
 *
 * Contrairement aux guides (référence durable), le blog accueille des articles datés : conseils, méthodes, repères.
 * Règle éditoriale (contenus.md) : on ne présente que ce qui est en production ; jamais de date de livraison,
 * jamais de chiffre, de client ou de prix inventé. Les prix ne s'écrivent pas ici : renvoyer vers /tarifs.
 * Les liens vers des pages françaises seulement (/wiki, /guides, pages thématiques) ne vont que dans le texte français.
 *
 * Ajouter un article : ajouter un objet `BlogPost` à `posts` (le plus récent en premier) ; le sitemap, l'index,
 * les données structurées et les pages sont générés. Dans les textes, « [texte](/chemin) » devient un lien interne.
 */

import type { Locale } from "./i18n";
import type { GuideBlock, GuideSection } from "./guides";

export type BlogContent = {
  /** Balise <title> complète (60 caractères au plus) */
  metaTitle: string;
  /** Meta description (160 caractères au plus) */
  metaDescription: string;
  /** Titre H1 de l'article */
  h1: string;
  /** Rubrique affichée au-dessus du titre */
  category: string;
  /** Résumé court pour les cartes de l'index */
  summary: string;
  intro: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  /** Pages produit à consulter */
  productLinks: { label: string; href: string; text: string }[];
  cta: { title: string; text: string };
};

export type BlogPost = {
  slug: string;
  /** Dates ISO (AAAA-MM-JJ) : publication et dernière mise à jour réelle du contenu */
  published: string;
  updated: string;
  /** Slugs d'autres articles à lire ensuite */
  related: string[];
  fr: BlogContent;
  en: BlogContent;
};

/* ------------------------------------------------------------------ Article 1 : numériser n'est pas archiver */

const numeriserPasArchiver: BlogPost = {
  slug: "numeriser-nest-pas-archiver",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: ["intercalaire-qr-code-comment-ca-marche", "duree-utilite-administrative-expliquee"],
  fr: {
    metaTitle: "Numériser n'est pas archiver : ce qui manque aux PDF",
    metaDescription:
      "Un dossier de PDF n'est pas une archive : classement, métadonnées, conservation et droits d'accès manquent. Les repères pour passer du scan à l'archivage.",
    h1: "Numériser n'est pas archiver : ce qui manque à un dossier de PDF",
    category: "Archivage",
    summary: "Classement, métadonnées, conservation, droits : ce qu'il faut ajouter à un lot de PDF numérisés pour en faire une archive.",
    intro:
      "Beaucoup d'organisations ont numérisé leurs papiers et se disent prêtes. Elles disposent de milliers de fichiers PDF dans des dossiers partagés, nommés au gré de chacun. Numériser, c'est changer le support. Archiver, c'est organiser, décrire, conserver et protéger. Cet article passe en revue ce qui manque le plus souvent à un dossier de PDF pour devenir un fonds exploitable.",
    sections: [
      {
        id: "support-ou-systeme",
        title: "Un scan change le support, pas l'organisation",
        blocks: [
          { type: "p", text: "Un PDF issu d'un scanner reste une image d'une page. Il ne dit ni de quel type de document il s'agit, ni à quel dossier il appartient, ni combien de temps il doit être gardé, ni qui a le droit de le lire. Ces informations vivaient auparavant dans la tête des personnes et dans la disposition des armoires. Une fois les armoires vidées, elles disparaissent si on ne les recrée pas." },
          { type: "p", text: "C'est la différence entre un dossier de fichiers et un système d'archivage électronique. Pour situer les deux approches, consultez la page [archivage électronique et SAE](/archivage-electronique-sae) et celle qui compare [GED et dossiers partagés](/ged-vs-dossiers-partages-excel)." },
        ],
      },
      {
        id: "quatre-manques",
        title: "Les quatre manques d'un dossier de PDF",
        blocks: [
          {
            type: "ol",
            items: [
              { title: "Le classement", text: "sans plan de classement, chacun range à sa façon. Le même document existe en plusieurs endroits, ou n'existe nulle part là où on le cherche." },
              { title: "Les métadonnées", text: "le nom du fichier ne suffit pas. Référence, date, correspondant, type de document : ces champs rendent un document retrouvable et comparable aux autres." },
              { title: "La conservation", text: "rien n'indique quand un document peut quitter le fonds, ni ce qu'il devient ensuite. Sans règle, on garde tout, ou on supprime au hasard." },
              { title: "Les droits", text: "un dossier partagé ouvre souvent tout à tout le monde, ou rien à personne. Un document confidentiel ne se distingue pas d'un document ordinaire." },
            ],
          },
        ],
      },
      {
        id: "ce-que-fait-docupro",
        title: "Ce que DocuPro ajoute à vos scans",
        blocks: [
          { type: "p", text: "Dans Docu-Archives, un document n'est pas seulement un fichier : c'est un fichier rattaché à une description et à des règles." },
          {
            type: "ul",
            items: [
              { title: "Un plan de classement et des dossiers", text: "organisés en arbres, que vous paramétrez selon votre administration." },
              { title: "Des types de document", text: "chacun avec ses métadonnées (texte, nombre entier, date, texte long, oui/non, liste de valeurs) et ses préréglages." },
              { title: "Une règle de conservation par type", text: "conformité, durée d'utilité administrative, sort final et mode de destruction." },
              { title: "Des droits fins", text: "par type de document, par document, avec des niveaux de confidentialité ordonnés du plus ouvert au plus fermé." },
              { title: "Une traçabilité", text: "empreinte d'intégrité, scellement cryptographique avec vérification, et historique des actions sur chaque document." },
            ],
          },
          { type: "p", text: "Le numérique devient alors un fonds : on y cherche, on y contrôle les accès et on y applique des règles de cycle de vie. La page [logiciel GED et SAE](/logiciel-ged-sae) présente l'ensemble." },
        ],
      },
      {
        id: "au-quotidien",
        title: "Ce que cela change au quotidien",
        blocks: [
          { type: "p", text: "Pour un agent, la différence se voit dès la première recherche. Avec des fichiers nommés au hasard, on ouvre dix documents pour trouver le bon. Avec un fonds décrit, on filtre par type de document, par dossier ou par plage de dates, et l'on arrive directement à la fiche du document." },
          { type: "p", text: "Pour un responsable, la différence se voit dans la maîtrise : on sait qui a accès à quoi, ce qui est confidentiel et ce qui arrive en fin de conservation. Rien de tout cela n'exige de changer vos habitudes de numérisation du jour au lendemain. Le gain vient de la description et des règles que l'on ajoute au scan, pas du scanner lui-même." },
        ],
      },
      {
        id: "par-ou-commencer",
        title: "Par où commencer",
        blocks: [
          { type: "p", text: "Inutile de tout reprendre d'un coup. Une démarche progressive donne de meilleurs résultats qu'une migration précipitée." },
          {
            type: "ol",
            items: [
              "Choisissez un périmètre limité : un service, un type de document, une série de dossiers.",
              "Définissez le plan de classement et les types de document concernés, avec leurs métadonnées utiles.",
              "Associez à chaque type une règle de conservation et un niveau de confidentialité.",
              "Versez le lot par acquisition, indexez, puis vérifiez avant d'étendre au reste.",
            ],
          },
          { type: "p", text: "Le guide pour [numériser par lot avec des intercalaires QR](/guides/numeriser-par-lot-qr-bonnes-pratiques) montre comment préparer le papier pour que cette étape reste fluide." },
        ],
      },
    ],
    faq: [
      { q: "Un PDF numérisé est-il déjà une archive ?", a: "Non. C'est un fichier. Il devient un document archivé lorsqu'il est classé, décrit par des métadonnées, soumis à une règle de conservation et protégé par des droits d'accès." },
      { q: "Peut-on garder nos PDF dans des dossiers partagés ?", a: "Pour un petit volume, cela peut suffire un temps. Dès que les documents se comptent en grand nombre, l'absence de métadonnées, de règles de conservation et de droits par document devient un frein." },
      { q: "Faut-il tout reclasser avant de commencer ?", a: "Non. Commencez par un périmètre restreint, avec un plan de classement clair, puis étendez progressivement." },
      { q: "Que devient le papier après la numérisation ?", a: "Cela dépend de vos règles internes et de ce que vous devez conserver. DocuPro gère le cycle de vie du document numérique ; la décision sur le papier relève de votre organisation." },
    ],
    productLinks: [
      { label: "Archivage électronique et SAE", href: "/archivage-electronique-sae", text: "Ce qui distingue un système d'archivage d'un simple dossier de fichiers." },
      { label: "Tarifs", href: "/tarifs", text: "Consulter les offres DocuPro." },
    ],
    cta: { title: "Transformez vos scans en fonds exploitable", text: "Parlez-nous de votre organisation : nous vous montrons comment DocuPro classe, décrit, protège et fait vivre vos documents." },
  },
  en: {
    metaTitle: "Scanning is not archiving: what a PDF folder lacks",
    metaDescription:
      "A folder of PDFs is not an archive: filing structure, metadata, retention and access rights are missing. A guide to going from scanning to real archiving.",
    h1: "Scanning is not archiving: what a folder of PDFs is missing",
    category: "Archiving",
    summary: "Filing structure, metadata, retention, access rights: what to add to a batch of scanned PDFs to turn it into an archive.",
    intro:
      "Many organisations have scanned their paper records and consider the job done. They now hold thousands of PDF files in shared folders, named as each person saw fit. Scanning changes the medium. Archiving means organising, describing, keeping and protecting. This article reviews what a folder of PDFs most often lacks before it can become a usable record collection.",
    sections: [
      {
        id: "medium-or-system",
        title: "A scan changes the medium, not the organisation",
        blocks: [
          { type: "p", text: "A PDF produced by a scanner is still an image of a page. It does not say what type of document it is, which file it belongs to, how long it must be kept or who may read it. That information used to live in people's heads and in the layout of the filing cabinets. Once the cabinets are emptied, it disappears unless it is rebuilt." },
          { type: "p", text: "That is the difference between a folder of files and an electronic archiving system. The two approaches differ in what each one lets you control, from filing to access rights and retention." },
        ],
      },
      {
        id: "four-gaps",
        title: "The four gaps in a folder of PDFs",
        blocks: [
          {
            type: "ol",
            items: [
              { title: "Filing structure", text: "without a classification plan, everyone files in their own way. The same document exists in several places, or nowhere near where you look for it." },
              { title: "Metadata", text: "a file name is not enough. Reference, date, correspondent, document type: these fields make a document findable and comparable with others." },
              { title: "Retention", text: "nothing says when a document may leave the collection, or what happens to it next. Without a rule, you either keep everything or delete at random." },
              { title: "Access rights", text: "a shared folder often opens everything to everyone, or nothing to anyone. A confidential document looks like any other." },
            ],
          },
        ],
      },
      {
        id: "what-docupro-adds",
        title: "What DocuPro adds to your scans",
        blocks: [
          { type: "p", text: "In Docu-Archives, a document is not just a file: it is a file attached to a description and to rules." },
          {
            type: "ul",
            items: [
              { title: "A classification plan and folders", text: "organised as trees, which you set up to match your administration." },
              { title: "Document types", text: "each with its own metadata (text, integer, date, long text, yes/no, value list) and presets." },
              { title: "A retention rule per type", text: "compliance, administrative retention period, final disposition and destruction method." },
              { title: "Fine-grained rights", text: "by document type and by document, with confidentiality levels ordered from most open to most restricted." },
              { title: "Traceability", text: "an integrity fingerprint, cryptographic sealing with verification, and a history of actions on each document." },
            ],
          },
          { type: "p", text: "The digital files then become a record collection: you can search it, control who gets in and apply lifecycle rules. To see how this fits your organisation, look at the [pricing](/tarifs) or [contact us](/contact)." },
        ],
      },
      {
        id: "day-to-day",
        title: "What this changes day to day",
        blocks: [
          { type: "p", text: "For an officer, the difference shows from the very first search. With randomly named files, you open ten documents to find the right one. With a described collection, you filter by document type, by folder or by date range, and go straight to the document record." },
          { type: "p", text: "For a manager, the difference shows in control: you know who has access to what, what is confidential and what is reaching the end of its retention. None of this requires changing your scanning habits overnight. The gain comes from the description and the rules added to the scan, not from the scanner itself." },
        ],
      },
      {
        id: "where-to-start",
        title: "Where to start",
        blocks: [
          { type: "p", text: "There is no need to redo everything at once. A gradual approach gives better results than a rushed migration." },
          {
            type: "ol",
            items: [
              "Choose a limited scope: one department, one document type, one series of files.",
              "Define the classification plan and the document types involved, with the metadata that matter.",
              "Attach a retention rule and a confidentiality level to each type.",
              "Load the batch through acquisition, index it, then check the result before extending to the rest.",
            ],
          },
          { type: "p", text: "Our article on [how QR separator sheets work](/blog/intercalaire-qr-code-comment-ca-marche) shows how to prepare the paper so this step stays smooth." },
        ],
      },
    ],
    faq: [
      { q: "Is a scanned PDF already an archive?", a: "No. It is a file. It becomes an archived document once it is filed, described with metadata, subject to a retention rule and protected by access rights." },
      { q: "Can we keep our PDFs in shared folders?", a: "For a small volume, that may do for a while. Once documents are numerous, the lack of metadata, retention rules and per-document rights becomes a brake." },
      { q: "Do we have to reorganise everything before starting?", a: "No. Start with a narrow scope and a clear classification plan, then extend gradually." },
      { q: "What happens to the paper after scanning?", a: "That depends on your internal rules and on what you must keep. DocuPro manages the lifecycle of the digital document; the decision about the paper rests with your organisation." },
    ],
    productLinks: [
      { label: "Pricing", href: "/tarifs", text: "See the DocuPro plans." },
      { label: "Contact", href: "/contact", text: "Talk to us about your archives." },
    ],
    cta: { title: "Turn your scans into a usable collection", text: "Tell us about your organisation: we will show you how DocuPro files, describes, protects and manages the life of your documents." },
  },
};

/* ------------------------------------------------------------------ Article 2 : intercalaires QR */

const intercalaireQr: BlogPost = {
  slug: "intercalaire-qr-code-comment-ca-marche",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: ["numeriser-nest-pas-archiver", "retrouver-un-document-recherche-plein-texte-ocr"],
  fr: {
    metaTitle: "Intercalaires QR : des repères papier pour préparer un lot",
    metaDescription:
      "À quoi servent les intercalaires QR : génération des feuilles à imprimer, repères papier dans la pile, numérisation du lot et indexation, étape par étape.",
    h1: "Intercalaires QR : des repères papier pour préparer un lot",
    category: "Numérisation",
    summary: "Génération des feuilles, repères papier, numérisation du lot et indexation : à quoi servent les intercalaires QR.",
    intro:
      "Numériser une pile de documents, puis retrouver chacun dans le bon dossier : les intercalaires QR sont des repères papier qui aident à préparer cette pile. Une feuille à QR code, glissée entre deux documents, marque où un document commence et à quoi il correspond. Voici, étape par étape, ce qui se passe dans DocuPro.",
    sections: [
      {
        id: "principe",
        title: "Le principe : une feuille qui parle au logiciel",
        blocks: [
          { type: "p", text: "Un intercalaire est une feuille A4 portant un QR code. Placée devant un document, elle indique de quel type de document il s'agit et dans quel dossier ou quel plan de classement il va. C'est un repère papier. Aujourd'hui, l'écran d'acquisition travaille toujours sans intercalaire : les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage, puis indexés manuellement." },
        ],
      },
      {
        id: "generation",
        title: "Étape 1 : générer les feuilles",
        blocks: [
          { type: "p", text: "Dans Docu-Archives, vous générez les feuilles depuis l'application. Une feuille est produite par élément :" },
          {
            type: "ul",
            items: [
              "un type de document ;",
              "un élément du plan de classement ;",
              "un dossier ;",
              "une géolocalisation.",
            ],
          },
          { type: "p", text: "Un séparateur vierge est aussi disponible, pour marquer la coupure entre deux documents sans leur associer d'information. Le résultat est un PDF que vous imprimez." },
        ],
      },
      {
        id: "lecture-decoupage",
        title: "Étape 2 : numériser et téléverser le lot",
        blocks: [
          { type: "p", text: "Vous préparez la pile : un intercalaire, puis le document, puis l'intercalaire suivant, et ainsi de suite. Après numérisation, le lot est téléversé dans l'application (les gros fichiers sont envoyés par tronçons). L'écran d'acquisition ne lit pas les QR codes et ne propose plus de mode avec intercalaires : tous les PDF du lot sont fusionnés en un seul document, sans OCR ni découpage." },
          { type: "note", text: "Les intercalaires sont une aide à la préparation du papier, pas une obligation : vous indiquez vous-même la destination du lot et vous l'indexez manuellement." },
        ],
      },
      {
        id: "ocr-indexation",
        title: "Étape 3 : indexation",
        blocks: [
          { type: "p", text: "Une fois le lot déposé, l'assistant d'acquisition vous conduit à l'indexation : une visionneuse PDF affiche le document, et les champs de métadonnées sont générés selon son type de document." },
          {
            type: "ul",
            items: [
              { title: "Valeurs préremplies", text: "le type de document, le dossier, le plan de classement et la confidentialité viennent du paramétrage du type. Vous pouvez les modifier." },
              { title: "Champs communs", text: "l'action « appliquer les champs communs à tous les documents » évite de ressaisir la même valeur sur chaque pièce." },
              { title: "Validation", text: "vous validez un document, ou tout le lot d'un coup." },
            ],
          },
          { type: "p", text: "Quand un texte OCR existe, la recherche l'exploite : pour comprendre comment il devient cherchable, lisez l'article sur la [recherche plein texte et l'OCR](/blog/retrouver-un-document-recherche-plein-texte-ocr)." },
        ],
      },
      {
        id: "preparer",
        title: "Préparer son lot avec soin",
        blocks: [
          { type: "p", text: "La qualité du lot dépend en partie de la préparation du papier. Quelques réflexes simples aident :" },
          {
            type: "ul",
            items: [
              { title: "Des feuilles bien imprimées", text: "un QR code pâle, froissé ou taché est plus difficile à lire." },
              { title: "Un lot cohérent", text: "un lot par service ou par type de document facilite la vérification à l'indexation." },
              { title: "Un contrôle avant téléversement", text: "assurez-vous que les pages sont complètes et dans l'ordre." },
              { title: "Un contrôle à l'indexation", text: "l'étape d'indexation sert à vérifier chaque document avant de le valider." },
            ],
          },
        ],
      },
      {
        id: "agent",
        title: "Un agent de numérisation, en option",
        blocks: [
          { type: "p", text: "Pour éviter le téléversement manuel, un agent de numérisation peut être installé sur le poste de scan. Ce service optionnel surveille un dossier et envoie les fichiers à l'application. Le scanner dépose, DocuPro reçoit." },
        ],
      },
    ],
    faq: [
      { q: "Faut-il obligatoirement des intercalaires ?", a: "Non. L'écran d'acquisition travaille toujours sans intercalaire : les PDF d'un lot sont fusionnés en un seul document, puis indexés manuellement. Les intercalaires restent des repères papier que vous pouvez générer avec l'outil gratuit." },
      { q: "Que contiennent les QR codes ?", a: "Chaque feuille est liée à un élément : un type de document, un élément du plan de classement, un dossier ou une géolocalisation. Un séparateur vierge est aussi disponible." },
      { q: "La qualité du scan compte-t-elle ?", a: "Oui. Aucun traitement automatique n'est infaillible, et un scan net se lit et se retrouve mieux. C'est pourquoi l'étape d'indexation permet de contrôler et de corriger chaque document avant validation." },
      { q: "Comment envoyer de gros fichiers numérisés ?", a: "Les PDF volumineux sont téléversés par tronçons, ce qui évite d'envoyer un fichier massif d'un seul bloc." },
    ],
    productLinks: [
      { label: "Numérisation par QR et intercalaires", href: "/numerisation-par-qr-intercalaires", text: "La démarche complète, de la feuille à l'indexation." },
      { label: "Générer des intercalaires QR", href: "/outils/intercalaires-qr", text: "L'outil gratuit pour imprimer vos feuilles." },
      { label: "Tarifs", href: "/tarifs", text: "Consulter les offres DocuPro." },
    ],
    cta: { title: "Essayez la numérisation par lot sur vos propres documents", text: "Contactez-nous : nous vous montrons la génération des feuilles et l'indexation sur un cas qui ressemble au vôtre." },
  },
  en: {
    metaTitle: "QR separator sheets: paper markers to prepare a batch",
    metaDescription:
      "What QR separator sheets are for: generating the sheets to print, paper markers in the pile, scanning the batch and indexing, step by step.",
    h1: "QR separator sheets: paper markers to prepare a batch",
    category: "Scanning",
    summary: "Sheet generation, paper markers, batch scanning and indexing: what QR separator sheets are for.",
    intro:
      "Scanning a pile of documents, then finding each one in the right folder: QR separator sheets are paper markers that help you prepare that pile. A sheet carrying a QR code, slipped between two documents, marks where a document starts and what it corresponds to. Here is, step by step, what happens in DocuPro.",
    sections: [
      {
        id: "principle",
        title: "The principle: a sheet that talks to the software",
        blocks: [
          { type: "p", text: "A separator sheet is an A4 page carrying a QR code. Placed in front of a document, it says which document type it is and which folder or classification plan it goes to. It is a paper marker. Today, the acquisition screen always works without separator sheets: the PDFs of a batch are merged into a single document, with no OCR or splitting, then indexed manually." },
        ],
      },
      {
        id: "generation",
        title: "Step 1: generate the sheets",
        blocks: [
          { type: "p", text: "In Docu-Archives, you generate the sheets from the application. One sheet is produced per item:" },
          {
            type: "ul",
            items: [
              "a document type;",
              "an element of the classification plan;",
              "a folder;",
              "a geolocation.",
            ],
          },
          { type: "p", text: "A blank separator is also available, to mark the break between two documents without attaching any information. The result is a PDF that you print." },
        ],
      },
      {
        id: "reading-splitting",
        title: "Step 2: scan and upload the batch",
        blocks: [
          { type: "p", text: "You prepare the pile: a separator sheet, then the document, then the next separator sheet, and so on. After scanning, the batch is uploaded to the application (large files are sent in chunks). The acquisition screen does not read the QR codes and no longer offers a mode with separator sheets: all the PDFs of the batch are merged into a single document, with no OCR or splitting." },
          { type: "note", text: "Separator sheets help you prepare the paper but are not required: you specify the batch destination yourself and index it manually." },
        ],
      },
      {
        id: "ocr-indexing",
        title: "Step 3: indexing",
        blocks: [
          { type: "p", text: "Once the batch is uploaded, the acquisition wizard takes you to indexing: a PDF viewer shows the document, and the metadata fields are generated according to its document type." },
          {
            type: "ul",
            items: [
              { title: "Prefilled values", text: "the document type, folder, classification plan and confidentiality come from the type's settings. You can change them." },
              { title: "Common fields", text: "the action to apply common fields to all documents saves you from re-entering the same value on every item." },
              { title: "Validation", text: "you validate one document, or the whole batch at once." },
            ],
          },
          { type: "p", text: "When OCR text exists, search uses it: to see how it becomes searchable, read our article on [OCR and full-text search](/blog/retrouver-un-document-recherche-plein-texte-ocr)." },
        ],
      },
      {
        id: "preparing",
        title: "Preparing your batch with care",
        blocks: [
          { type: "p", text: "The quality of the batch depends partly on how the paper is prepared. A few simple habits help:" },
          {
            type: "ul",
            items: [
              { title: "Well-printed sheets", text: "a pale, creased or stained QR code is harder to read." },
              { title: "A consistent batch", text: "one batch per department or per document type makes checking easier at the indexing step." },
              { title: "A check before upload", text: "make sure the pages are complete and in order." },
              { title: "A check at indexing", text: "the indexing step is there to verify each document before you validate it." },
            ],
          },
        ],
      },
      {
        id: "agent",
        title: "A scanning agent, as an option",
        blocks: [
          { type: "p", text: "To avoid manual uploads, a scanning agent can be installed on the scanning workstation. This optional service watches a folder and sends the files to the application. The scanner drops, DocuPro receives." },
        ],
      },
    ],
    faq: [
      { q: "Are separator sheets mandatory?", a: "No. The acquisition screen always works without separator sheets: the PDFs of a batch are merged into a single document, then indexed manually. Separator sheets remain paper markers that you can generate with the free tool." },
      { q: "What do the QR codes contain?", a: "Each sheet is linked to an item: a document type, an element of the classification plan, a folder or a geolocation. A blank separator is also available." },
      { q: "Does scan quality matter?", a: "Yes. No automatic processing is infallible, and a sharp scan reads and is found better. That is why the indexing step lets you check and correct each document before validation." },
      { q: "How are large scanned files sent?", a: "Large PDFs are uploaded in chunks, which avoids sending one massive file in a single block." },
    ],
    productLinks: [
      { label: "QR separator sheet generator", href: "/outils/intercalaires-qr", text: "The free tool to print your sheets." },
      { label: "Contact", href: "/contact", text: "See batch acquisition on a case like yours." },
      { label: "Pricing", href: "/tarifs", text: "See the DocuPro plans." },
    ],
    cta: { title: "Try batch scanning on your own documents", text: "Contact us: we will show you sheet generation and indexing on a case close to yours." },
  },
};

/* ------------------------------------------------------------------ Article 3 : du courrier arrivé à la décharge */

const courrierDecharge: BlogPost = {
  slug: "parcours-d-un-courrier-arrive-a-la-decharge",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: ["retrouver-un-document-recherche-plein-texte-ocr", "duree-utilite-administrative-expliquee"],
  fr: {
    metaTitle: "Du courrier arrivé à la décharge : le parcours d'un courrier",
    metaDescription:
      "Le parcours d'un courrier dans un bureau d'ordre : enregistrement, imputation, traitement, suivi des échéances, décharge puis archivage, étape par étape.",
    h1: "Du courrier arrivé à la décharge : le parcours d'un courrier dans un bureau d'ordre",
    category: "Courriers",
    summary: "Enregistrement, imputation, traitement, échéances, décharge et archivage : le cycle de vie d'un courrier dans Docu-Courriers.",
    intro:
      "Un courrier qui arrive au bureau d'ordre n'est jamais qu'une feuille de papier au départ. Pourtant, il va traverser plusieurs mains, appeler une réponse, parfois un avis, et finir archivé. Cet article suit son parcours de bout en bout, tel qu'il se déroule dans Docu-Courriers, pour montrer où se jouent la traçabilité et le respect des délais.",
    sections: [
      {
        id: "enregistrement",
        title: "1. L'enregistrement",
        blocks: [
          { type: "p", text: "Tout commence par l'enregistrement du courrier, à l'arrivée comme au départ. L'application pré-calcule le numéro d'enregistrement (une numérotation par type existe pour le départ). Vous renseignez le correspondant ou l'entité externe, le destinataire principal, les destinataires en copie, la description, et vous joignez la pièce numérisée." },
          { type: "p", text: "Les documents scannés arrivent dans une file, alimentée par l'agent de numérisation ou par dépôt manuel (PDF, JPG, PNG, TIFF). Il suffit ensuite de cliquer sur « Enregistrer ». Une extraction par IA, optionnelle, peut préremplir les champs depuis le scan : ils sont signalés comme préremplis, jamais inventés, et restent à vérifier." },
        ],
      },
      {
        id: "imputation",
        title: "2. L'imputation",
        blocks: [
          { type: "p", text: "Le courrier arrivé est d'abord contrôlé par le destinataire principal. Il est ensuite imputé : on confie le courrier à un acteur, avec un rôle et un type d'imputation, pour traitement, réponse ou avis. Les types d'imputation sont paramétrables, et certains types système existent (validation, pour suivi, en copie)." },
          { type: "p", text: "Chaque personne retrouve ses courriers confiés dans sa boîte de travail personnelle, le parapheur. La page [imputation et suivi des échéances](/imputation-echeances-courrier) détaille cette étape, et celle sur le [circuit de validation](/parapheur-electronique-circuit-validation) précise ce que couvre le parapheur." },
        ],
      },
      {
        id: "traitement",
        title: "3. Le traitement et le suivi",
        blocks: [
          { type: "p", text: "Pendant le traitement, le courrier passe par des statuts : rédaction, rédigé, déchargé, traité. L'historique daté de toutes les actions est conservé sur le courrier. Le suivi des courriers affiche les échéances et permet d'éditer la fiche d'imputation en PDF." },
          {
            type: "ul",
            items: [
              { title: "Rappels automatiques", text: "des paliers d'alerte préviennent avant l'échéance." },
              { title: "Notifications", text: "dans l'application (la cloche) et par e-mail si le canal e-mail est configuré." },
              { title: "Validation", text: "les courriers traités sont marqués comme tels dans la file de validation." },
            ],
          },
        ],
      },
      {
        id: "decharge",
        title: "4. La décharge",
        blocks: [
          { type: "p", text: "Pour un courrier de départ, la décharge est la preuve que le destinataire l'a reçu : le document signé, une fois numérisé, est rattaché au courrier de départ. Le courrier passe alors à l'état « déchargé », puis il est archivé." },
          { type: "note", text: "L'intégration de la décharge se fait depuis une file dédiée : on y rattache le scan de la décharge signée au courrier concerné." },
        ],
      },
      {
        id: "tracabilite",
        title: "Pourquoi cette chaîne compte",
        blocks: [
          { type: "p", text: "Un bureau d'ordre se juge à sa capacité à répondre à trois questions : où est ce courrier, qui l'a en main, et pour quand. Dans un classeur ou un tableur, chaque réponse demande une recherche et un coup de téléphone. Dans un circuit tracé, elle se lit à l'écran." },
          {
            type: "ul",
            items: [
              { title: "Pour l'agent", text: "sa boîte de travail rassemble ce qu'on lui a confié, avec les échéances." },
              { title: "Pour le responsable de service", text: "les retards et la charge par agent sont visibles avant de devenir des urgences." },
              { title: "Pour l'organisation", text: "l'historique daté de chaque action permet de reconstituer ce qui s'est passé sur un courrier." },
            ],
          },
        ],
      },
      {
        id: "retrouver",
        title: "5. Retrouver et piloter",
        blocks: [
          { type: "p", text: "Le fonds de courriers traités et archivés se recherche en plein texte, dans le sens arrivée, départ ou interne. Un tableau de bord personnalisable regroupe alertes, files de travail, flux entrées et sorties, retards, délais et charge par agent et par service. Consultez la page [tableaux de bord du courrier](/tableau-de-bord-courrier-suivi) pour le détail." },
          { type: "p", text: "Pour organiser le service autour de ce circuit, le guide [organiser le bureau d'ordre](/guides/organiser-le-bureau-d-ordre-courrier) propose une méthode, et la page [gestion du courrier et bureau d'ordre](/gestion-courrier-bureau-ordre) présente la solution." },
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre courrier arrivé et courrier départ ?", a: "Le courrier arrivé est reçu par le service puis contrôlé et imputé. Le courrier départ est émis, avec une numérotation par type, et sa décharge est rattachée une fois signée." },
      { q: "Que signifie imputer un courrier ?", a: "Le confier à un acteur précis, avec un rôle et un type d'imputation, pour traitement, réponse ou avis." },
      { q: "L'extraction par IA remplit-elle seule les champs ?", a: "Elle est optionnelle. Elle préremplit des champs depuis le scan, les signale comme tels et ne les invente pas : vous les vérifiez avant d'enregistrer." },
      { q: "Les rappels d'échéance partent-ils par e-mail ?", a: "Les notifications s'affichent toujours dans l'application. L'e-mail s'ajoute si le canal e-mail est configuré." },
    ],
    productLinks: [
      { label: "Gestion du courrier et bureau d'ordre", href: "/gestion-courrier-bureau-ordre", text: "Le parcours complet, de l'enregistrement à l'archivage." },
      { label: "Tarifs", href: "/tarifs", text: "Consulter les offres DocuPro." },
    ],
    cta: { title: "Suivez chaque courrier jusqu'à sa décharge", text: "Contactez-nous : nous vous montrons le circuit complet de Docu-Courriers sur un exemple proche de votre bureau d'ordre." },
  },
  en: {
    metaTitle: "From incoming mail to discharge: a letter's journey",
    metaDescription:
      "A letter's journey through a registry office: registration, assignment, processing, deadline tracking, discharge and archiving, step by step.",
    h1: "From incoming mail to discharge: the journey of a letter through a registry office",
    category: "Mail",
    summary: "Registration, assignment, processing, deadlines, discharge and archiving: the lifecycle of a letter in Docu-Courriers.",
    intro:
      "A letter reaching the registry office starts out as a sheet of paper. Yet it will pass through several hands, call for a reply or an opinion, and end up archived. This article follows its journey from start to finish, as it unfolds in Docu-Courriers, to show where traceability and deadlines are won or lost.",
    sections: [
      {
        id: "registration",
        title: "1. Registration",
        blocks: [
          { type: "p", text: "It all begins with registering the letter, incoming or outgoing. The application pre-calculates the registration number (numbering by type exists for outgoing mail). You enter the correspondent or external entity, the main recipient, the recipients in copy, the description, and you attach the scanned document." },
          { type: "p", text: "Scanned documents arrive in a queue, fed by the scanning agent or by manual upload (PDF, JPG, PNG, TIFF). You then just click “Register”. An optional AI extraction can prefill the fields from the scan: they are flagged as prefilled, never invented, and remain to be checked." },
        ],
      },
      {
        id: "assignment",
        title: "2. Assignment",
        blocks: [
          { type: "p", text: "The incoming letter is first checked by the main recipient. It is then assigned: the letter is entrusted to a person, with a role and an assignment type, for processing, reply or opinion. Assignment types are configurable, and some system types exist (validation, for follow-up, in copy)." },
          { type: "p", text: "Each person finds the letters entrusted to them in a personal work inbox (the “parapheur”). If you would like to see it on your own mail flow, [contact us](/contact)." },
        ],
      },
      {
        id: "processing",
        title: "3. Processing and follow-up",
        blocks: [
          { type: "p", text: "During processing, the letter moves through statuses: drafting, drafted, discharged, processed. The dated history of every action is kept on the letter. Letter tracking displays deadlines and lets you export the assignment sheet as a PDF. Each person therefore knows what is waiting for them, and each manager can see what is late." },
          {
            type: "ul",
            items: [
              { title: "Automatic reminders", text: "alert thresholds warn you ahead of the deadline." },
              { title: "Notifications", text: "in the application (the bell) and by email if the email channel is configured." },
              { title: "Validation", text: "processed letters are marked as such in the validation queue." },
            ],
          },
        ],
      },
      {
        id: "discharge",
        title: "4. Discharge",
        blocks: [
          { type: "p", text: "For an outgoing letter, the discharge is the proof that the recipient received it: the signed document, once scanned, is attached to the outgoing letter. The letter then moves to the “discharged” state, and is archived." },
          { type: "note", text: "Discharge integration is done from a dedicated queue: you attach the scan of the signed discharge to the letter concerned." },
        ],
      },
      {
        id: "why-it-matters",
        title: "Why this chain matters",
        blocks: [
          { type: "p", text: "A registry office is judged on its ability to answer three questions: where is this letter, who has it in hand, and by when. In a binder or a spreadsheet, each answer takes a search and a phone call. In a traced circuit, it can be read on screen." },
          {
            type: "ul",
            items: [
              { title: "For the officer", text: "the personal work inbox gathers what has been entrusted to them, with the deadlines." },
              { title: "For the department head", text: "delays and workload per officer are visible before they become emergencies." },
              { title: "For the organisation", text: "the dated history of each action makes it possible to reconstruct what happened to a letter." },
            ],
          },
        ],
      },
      {
        id: "find-and-steer",
        title: "5. Finding and steering",
        blocks: [
          { type: "p", text: "The collection of processed and archived letters can be searched in full text, in the incoming, outgoing or internal direction. A customisable dashboard brings together alerts, work queues, inflows and outflows, delays, turnaround times and workload by officer and by department." },
          { type: "p", text: "The same logic of capture, indexing and search applies to scanned documents in general: see our article on [OCR and full-text search](/blog/retrouver-un-document-recherche-plein-texte-ocr)." },
        ],
      },
    ],
    faq: [
      { q: "What is the difference between incoming and outgoing mail?", a: "Incoming mail is received by the department, then checked and assigned. Outgoing mail is issued, with numbering by type, and its discharge is attached once signed." },
      { q: "What does assigning a letter mean?", a: "Entrusting it to a specific person, with a role and an assignment type, for processing, reply or opinion." },
      { q: "Does AI extraction fill in the fields on its own?", a: "It is optional. It prefills fields from the scan, flags them as such and does not invent anything: you check them before registering." },
      { q: "Are deadline reminders sent by email?", a: "Notifications always appear in the application. Email is added if the email channel is configured." },
    ],
    productLinks: [
      { label: "Contact", href: "/contact", text: "See the full mail circuit on a case like yours." },
      { label: "Pricing", href: "/tarifs", text: "See the DocuPro plans." },
    ],
    cta: { title: "Follow every letter through to its discharge", text: "Contact us: we will show you the complete Docu-Courriers circuit on an example close to your registry office." },
  },
};

/* ------------------------------------------------------------------ Article 4 : durée d'utilité administrative */

const duaExpliquee: BlogPost = {
  slug: "duree-utilite-administrative-expliquee",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: ["numeriser-nest-pas-archiver", "parcours-d-un-courrier-arrive-a-la-decharge"],
  fr: {
    metaTitle: "La durée d'utilité administrative (DUA) expliquée",
    metaDescription:
      "DUA, sort final, épuration, destruction physique : les notions expliquées simplement, avec leur traduction dans un logiciel d'archivage électronique.",
    h1: "La durée d'utilité administrative expliquée simplement",
    category: "Cycle de vie",
    summary: "DUA, sort final, épuration et destruction physique : ce que chaque notion veut dire et comment les articuler.",
    intro:
      "Combien de temps garder un document, et que faire ensuite ? C'est la question à laquelle répond la durée d'utilité administrative, souvent abrégée DUA. Le sujet semble technique, il est pourtant simple une fois les mots posés. Cet article explique la DUA, le sort final, l'épuration et la destruction physique, et montre ce que DocuPro en fait.",
    sections: [
      {
        id: "dua",
        title: "La DUA : la durée pendant laquelle le document sert",
        blocks: [
          { type: "p", text: "La durée d'utilité administrative est la période pendant laquelle un document reste utile à l'organisation qui l'a produit ou reçu, pour son fonctionnement ou pour justifier ses actes. Elle ne se confond pas avec une durée imposée par un texte : c'est une notion de gestion, que chaque organisation fixe en fonction de ses besoins et de ses obligations propres." },
          { type: "note", text: "Cet article ne donne volontairement aucune durée. Les durées applicables dépendent de votre cadre réglementaire et de vos règles internes : elles se définissent avec vos responsables et, si besoin, un professionnel du droit." },
        ],
      },
      {
        id: "sort-final",
        title: "Le sort final : ce qui arrive après la DUA",
        blocks: [
          { type: "p", text: "Quand la DUA est atteinte, il faut décider ce que devient le document. C'est le sort final. Selon votre organisation, un document peut être conservé durablement parce qu'il présente un intérêt à long terme, ou être éliminé parce qu'il n'est plus utile. Le sort final se décide par type de document, et non pièce par pièce, pour que la règle reste lisible." },
        ],
      },
      {
        id: "epuration",
        title: "Épuration et destruction physique : deux choses distinctes",
        blocks: [
          { type: "p", text: "C'est la confusion la plus fréquente. Dans DocuPro, l'épuration change l'état documentaire d'un document : on déclare qu'il est « épuré ». Ce n'est pas la destruction physique. Les deux étapes peuvent se suivre, mais elles ne se confondent pas." },
          {
            type: "table",
            caption: "Épuration et destruction physique",
            head: ["Notion", "Ce que c'est", "Dans DocuPro"],
            rows: [
              ["Épuration", "Changement de l'état documentaire du document", "Déclaration « épuré », écran « Documents épurés »"],
              ["Destruction physique", "Élimination matérielle du support", "Mode de destruction paramétré par type de document"],
            ],
          },
          { type: "p", text: "Séparer ces deux notions permet de tracer la décision d'épurer avant toute élimination matérielle, et de ne pas détruire sans l'avoir décidé." },
        ],
      },
      {
        id: "dans-docupro",
        title: "Ce que fait DocuPro",
        blocks: [
          { type: "p", text: "Dans Docu-Archives, la règle de conservation se définit par type de document : conformité, durée d'utilité administrative, sort final et mode de destruction. Les sorts finaux et les modes de destruction sont des listes que vous paramétrez." },
          {
            type: "ol",
            items: [
              "Vous paramétrez la règle de conservation du type de document.",
              "Les documents dont la DUA est atteinte apparaissent à l'écran « DUA expirés ».",
              "Vous les sélectionnez, en choisissant plusieurs à la fois, et déclarez « épuré ».",
              "Les documents épurés se retrouvent à l'écran « Documents épurés ».",
            ],
          },
          { type: "p", text: "Le guide [calendrier de conservation, DUA et sort final](/guides/calendrier-conservation-dua-sort-final) aide à construire la règle, et la page [DUA, sort final et épuration](/duree-utilite-administrative-sort-final) présente les écrans." },
        ],
      },
      {
        id: "exemple",
        title: "Un exemple sans chiffre",
        blocks: [
          { type: "p", text: "Prenons un type de document fictif, « Dossier de marché ». Vous lui associez une règle : une DUA, un sort final choisi parmi vos sorts finaux paramétrés et un mode de destruction. À chaque document de ce type versé dans Docu-Archives, la règle s'applique sans ressaisie." },
          { type: "p", text: "Le jour où la DUA d'un document est atteinte, il apparaît à l'écran « DUA expirés ». Un responsable passe la liste en revue, sélectionne ce qui doit l'être et déclare l'épuration. La décision est prise sur la base d'une règle écrite, pas d'un souvenir." },
        ],
      },
      {
        id: "bonnes-pratiques",
        title: "Trois réflexes utiles",
        blocks: [
          {
            type: "ul",
            items: [
              { title: "Une règle par type", text: "évitez les exceptions au cas par cas, elles rendent le fonds illisible." },
              { title: "Une décision tracée", text: "gardez trace de qui a décidé d'épurer, et quand." },
              { title: "Une validation métier", text: "faites relire le calendrier par les services producteurs avant de l'appliquer." },
            ],
          },
          { type: "p", text: "La règle de conservation ne s'applique qu'à des documents classés et décrits : voir notre article sur [ce qui manque à un dossier de PDF](/blog/numeriser-nest-pas-archiver)." },
        ],
      },
    ],
    faq: [
      { q: "La DUA est-elle fixée par la loi ?", a: "La DUA est une notion de gestion fixée par chaque organisation. Les obligations de conservation applicables à votre secteur se vérifient auprès de votre responsable ou d'un professionnel du droit." },
      { q: "Épurer un document, est-ce le détruire ?", a: "Non. Dans DocuPro, l'épuration change l'état documentaire du document. La destruction physique est une opération distincte." },
      { q: "Peut-on traiter plusieurs documents d'un coup ?", a: "Oui. L'écran « DUA expirés » permet la sélection multiple avant de déclarer les documents épurés." },
      { q: "Où retrouve-t-on les documents épurés ?", a: "À l'écran « Documents épurés », qui regroupe ceux dont l'épuration a été déclarée." },
    ],
    productLinks: [
      { label: "DUA, sort final et épuration", href: "/duree-utilite-administrative-sort-final", text: "Les écrans de cycle de vie de Docu-Archives." },
      { label: "Tarifs", href: "/tarifs", text: "Consulter les offres DocuPro." },
    ],
    cta: { title: "Donnez un cycle de vie à vos documents", text: "Contactez-nous : nous vous montrons la règle de conservation, l'écran des DUA expirés et la déclaration d'épuration." },
  },
  en: {
    metaTitle: "Administrative retention period (DUA) explained",
    metaDescription:
      "DUA, final disposition, culling and physical destruction explained simply, with how an electronic archiving system puts each of them to work.",
    h1: "The administrative retention period explained simply",
    category: "Lifecycle",
    summary: "DUA, final disposition, culling and physical destruction: what each term means and how they fit together.",
    intro:
      "How long should a document be kept, and what happens next? That is the question the administrative retention period, often shortened to DUA, answers. The subject looks technical, yet it is simple once the words are set. This article explains the DUA, final disposition, culling and physical destruction, and shows what DocuPro does with them.",
    sections: [
      {
        id: "dua",
        title: "The DUA: how long the document remains useful",
        blocks: [
          { type: "p", text: "The administrative retention period is the time during which a document remains useful to the organisation that produced or received it, for its operations or to justify its actions. It is not the same as a period imposed by a text: it is a management notion, which each organisation sets according to its own needs and obligations." },
          { type: "note", text: "This article deliberately gives no period. The applicable periods depend on your regulatory framework and internal rules: they are defined with your managers and, where needed, a legal professional." },
        ],
      },
      {
        id: "final-disposition",
        title: "Final disposition: what happens after the DUA",
        blocks: [
          { type: "p", text: "When the DUA is reached, you must decide what becomes of the document. That is the final disposition. Depending on your organisation, a document may be kept permanently because it has long-term interest, or be eliminated because it is no longer useful. Final disposition is decided by document type, not item by item, so that the rule stays readable." },
        ],
      },
      {
        id: "culling-destruction",
        title: "Culling and physical destruction: two different things",
        blocks: [
          { type: "p", text: "This is the most frequent confusion. In DocuPro, culling changes a document's documentary status: you declare it “culled”. It is not physical destruction. The two steps can follow one another, but they are not the same." },
          {
            type: "table",
            caption: "Culling and physical destruction",
            head: ["Notion", "What it is", "In DocuPro"],
            rows: [
              ["Culling", "A change in the document's documentary status", "“Culled” declaration, “Culled documents” screen"],
              ["Physical destruction", "Material elimination of the medium", "Destruction method set per document type"],
            ],
          },
          { type: "p", text: "Keeping the two apart lets you trace the decision to cull before any material elimination, and avoids destroying anything that was not decided." },
        ],
      },
      {
        id: "in-docupro",
        title: "What DocuPro does",
        blocks: [
          { type: "p", text: "In Docu-Archives, the retention rule is defined per document type: compliance, administrative retention period, final disposition and destruction method. Final dispositions and destruction methods are lists that you configure." },
          {
            type: "ol",
            items: [
              "You set the retention rule of the document type.",
              "Documents whose DUA has been reached appear on the “Expired DUA” screen.",
              "You select them, several at a time, and declare them “culled”.",
              "Culled documents are found on the “Culled documents” screen.",
            ],
          },
          { type: "p", text: "To see these screens on your own document types, [contact us](/contact) or look at the [pricing](/tarifs)." },
        ],
      },
      {
        id: "example",
        title: "An example without figures",
        blocks: [
          { type: "p", text: "Take a fictitious document type, “Procurement file”. You attach a rule to it: a DUA, a final disposition chosen from your configured final dispositions and a destruction method. For each document of that type loaded into Docu-Archives, the rule applies without re-entry." },
          { type: "p", text: "The day a document's DUA is reached, it appears on the “Expired DUA” screen. A manager goes through the list, selects what should be selected and declares the culling. The decision rests on a written rule, not on someone's memory." },
        ],
      },
      {
        id: "good-habits",
        title: "Three useful habits",
        blocks: [
          {
            type: "ul",
            items: [
              { title: "One rule per type", text: "avoid case-by-case exceptions: they make the collection unreadable." },
              { title: "A traced decision", text: "keep a record of who decided to cull, and when." },
              { title: "A business review", text: "have the producing departments review the schedule before applying it." },
            ],
          },
          { type: "p", text: "The retention rule only works on documents that are filed and described: see our article on [what a folder of PDFs is missing](/blog/numeriser-nest-pas-archiver)." },
        ],
      },
    ],
    faq: [
      { q: "Is the DUA set by law?", a: "The DUA is a management notion set by each organisation. The retention obligations that apply to your sector should be checked with your manager or a legal professional." },
      { q: "Is culling a document the same as destroying it?", a: "No. In DocuPro, culling changes the document's documentary status. Physical destruction is a separate operation." },
      { q: "Can several documents be processed at once?", a: "Yes. The “Expired DUA” screen allows multiple selection before declaring the documents culled." },
      { q: "Where are culled documents found?", a: "On the “Culled documents” screen, which lists those whose culling has been declared." },
    ],
    productLinks: [
      { label: "Contact", href: "/contact", text: "See the lifecycle screens of Docu-Archives." },
      { label: "Pricing", href: "/tarifs", text: "See the DocuPro plans." },
    ],
    cta: { title: "Give your documents a lifecycle", text: "Contact us: we will show you the retention rule, the expired DUA screen and the culling declaration." },
  },
};

/* ------------------------------------------------------------------ Article 5 : retrouver un document */

const retrouverDocument: BlogPost = {
  slug: "retrouver-un-document-recherche-plein-texte-ocr",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: ["intercalaire-qr-code-comment-ca-marche", "numeriser-nest-pas-archiver"],
  fr: {
    metaTitle: "Retrouver un document rapidement : recherche et filtres",
    metaDescription:
      "Recherche plein texte et filtres : comment retrouver rapidement un document numérisé, et pourquoi la qualité du scan et l'indexation comptent.",
    h1: "Retrouver un document rapidement : recherche plein texte et filtres",
    category: "Recherche",
    summary: "Qualité du scan, indexation, texte OCR quand il existe et filtres avancés : ce qui rend un document numérisé vraiment retrouvable.",
    intro:
      "Un document qu'on ne retrouve pas ne sert à rien. Numériser est une première étape, mais c'est la recherche qui fait gagner du temps au quotidien. Cet article explique les éléments qui rendent un document retrouvable : un scan lisible, une indexation soignée et, quand il existe, un texte OCR que la recherche exploite, puis comment les filtres affinent la recherche dans DocuPro. L'acquisition par lot ne lance pas d'OCR à l'écran.",
    sections: [
      {
        id: "qualite-scan",
        title: "Un bon scan, point de départ de tout",
        blocks: [
          { type: "p", text: "Quand un texte OCR existe, il est extrait de l'image de la page : plus la page est nette, mieux il est lu. Quelques gestes simples font la différence :" },
          {
            type: "ul",
            items: [
              { title: "Une page droite", text: "un document de travers ou plié se lit moins bien." },
              { title: "Un contraste suffisant", text: "un texte pâle, une photocopie délavée ou un fond chargé gênent la lecture." },
              { title: "Une vitre propre", text: "les traînées et les poussières du scanner se retrouvent sur chaque page." },
              { title: "Un fichier complet", text: "vérifiez que toutes les pages sont présentes avant de téléverser." },
            ],
          },
          { type: "note", text: "Aucune reconnaissance de texte n'est parfaite. Un mauvais scan donne un texte incomplet, donc des documents plus difficiles à retrouver par leur contenu." },
        ],
      },
      {
        id: "ocr-indexation",
        title: "L'indexation et le texte OCR : deux sources de recherche",
        blocks: [
          { type: "p", text: "Dans DocuPro, deux informations alimentent la recherche. L'indexation fournit la description : libellé, référence et métadonnées propres au type de document, que l'assistant d'acquisition vous aide à renseigner à la main. Le texte OCR, lorsqu'il existe, fournit le texte contenu dans les pages : la recherche l'exploite, mais l'acquisition par lot ne lance pas d'OCR à l'écran." },
          { type: "p", text: "Les deux se complètent. Le texte OCR, lorsqu'il existe, retrouve un mot précis perdu au milieu d'un contrat. Les métadonnées retrouvent un document par sa nature, indépendamment de ce qu'il contient. Pour préparer un lot de façon à faciliter l'indexation, lisez l'article sur les [intercalaires QR](/blog/intercalaire-qr-code-comment-ca-marche)." },
        ],
      },
      {
        id: "plein-texte",
        title: "La recherche plein texte",
        blocks: [
          { type: "p", text: "La recherche plein texte parcourt le libellé, la référence et le texte OCR des documents lorsqu'il existe. Vous tapez quelques mots, vous obtenez une liste triée, paginée, dans laquelle vous ouvrez la fiche du document. Pour aller plus loin, consultez la page [OCR et recherche plein texte](/ocr-recherche-plein-texte)." },
        ],
      },
      {
        id: "filtres",
        title: "Les filtres avancés pour affiner",
        blocks: [
          { type: "p", text: "Quand les résultats sont trop nombreux, les filtres resserrent la recherche. Ils se combinent :" },
          {
            type: "table",
            caption: "Filtres de recherche disponibles",
            head: ["Filtre", "À quoi il sert"],
            rows: [
              ["Type de document", "Se limiter à une nature de document"],
              ["Dossier", "Chercher dans un dossier précis"],
              ["Plan de classement", "Chercher dans une branche du plan"],
              ["Type de fichier", "Distinguer les formats de fichier"],
              ["Plage de dates", "Borner la période"],
            ],
            highlightLast: true,
          },
          { type: "p", text: "Les résultats se trient, et la liste peut s'exporter en Excel, CSV, PDF ou Word, utile pour partager une sélection ou préparer un dossier." },
        ],
      },
      {
        id: "erreurs",
        title: "Cinq erreurs qui rendent un fonds introuvable",
        blocks: [
          {
            type: "ol",
            items: [
              "Numériser en basse qualité pour gagner du temps : le texte extrait sera incomplet.",
              "Laisser des champs d'indexation vides : le document ne se retrouve plus que par son contenu.",
              "Multiplier les types de document sans nécessité : la recherche par type perd son intérêt.",
              "Saisir la même information de façons différentes : préférez les listes de valeurs aux textes libres quand c'est possible.",
              "Ne jamais contrôler le résultat d'un lot : une erreur répétée sur chaque pièce se corrige bien plus facilement à l'indexation que des mois plus tard.",
            ],
          },
          { type: "p", text: "Chacun de ces points se corrige à la source, au moment de la numérisation et de l'indexation. C'est là que le temps passé rapporte le plus." },
        ],
      },
      {
        id: "fiche",
        title: "Du résultat à la fiche document",
        blocks: [
          { type: "p", text: "Un résultat ouvre la fiche du document, avec ses informations, son indexation et son historique. La visionneuse PDF propose des vignettes, un zoom, la rotation, la recherche dans le document, l'impression et le téléchargement. Les droits s'appliquent : on ne voit que ce que l'on a le droit de voir." },
          { type: "p", text: "Pour comprendre pourquoi un bon classement précède toute recherche, voyez l'article [numériser n'est pas archiver](/blog/numeriser-nest-pas-archiver) et le guide [choisir une GED : les critères](/guides/choisir-une-ged-criteres)." },
        ],
      },
    ],
    faq: [
      { q: "Que cherche la recherche plein texte ?", a: "Le libellé, la référence et le texte OCR des documents lorsqu'il existe." },
      { q: "Quels filtres peut-on combiner ?", a: "Le type de document, le dossier, le plan de classement, le type de fichier et une plage de dates." },
      { q: "Pourquoi certains mots ne sont-ils pas trouvés ?", a: "Souvent à cause de la qualité du scan : une page floue, pâle ou de travers donne un texte incomplet. Un meilleur scan améliore la recherche." },
      { q: "Peut-on exporter les résultats ?", a: "Oui, en Excel, CSV, PDF ou Word." },
    ],
    productLinks: [
      { label: "OCR et recherche plein texte", href: "/ocr-recherche-plein-texte", text: "La recherche et les filtres de Docu-Archives en détail." },
      { label: "Tarifs", href: "/tarifs", text: "Consulter les offres DocuPro." },
    ],
    cta: { title: "Retrouvez enfin vos documents", text: "Contactez-nous : nous vous montrons la recherche plein texte et les filtres sur des documents proches des vôtres." },
  },
  en: {
    metaTitle: "Find a document quickly: search and filters",
    metaDescription:
      "Full-text search and filters: how to quickly find a scanned document, and why scan quality and indexing matter.",
    h1: "Find a document quickly: full-text search and filters",
    category: "Search",
    summary: "Scan quality, indexing, OCR text when it exists and advanced filters: what makes a scanned document truly findable.",
    intro:
      "A document you cannot find is of no use. Scanning is a first step, but search is what saves time every day. This article explains what makes a document findable: a readable scan, careful indexing and, when it exists, OCR text that the search uses, then how filters narrow the search in DocuPro. Batch scanning does not run OCR on screen.",
    sections: [
      {
        id: "scan-quality",
        title: "A good scan, the starting point of everything",
        blocks: [
          { type: "p", text: "When OCR text exists, it is extracted from the image of the page: the sharper the page, the better it is read. A few simple habits make the difference:" },
          {
            type: "ul",
            items: [
              { title: "A straight page", text: "a skewed or folded document is harder to read." },
              { title: "Enough contrast", text: "pale text, a faded photocopy or a busy background gets in the way." },
              { title: "A clean glass", text: "streaks and dust on the scanner show up on every page." },
              { title: "A complete file", text: "check that all pages are present before uploading." },
            ],
          },
          { type: "note", text: "No text recognition is perfect. A poor scan gives incomplete text, so documents are harder to find by their content." },
        ],
      },
      {
        id: "ocr-indexing",
        title: "Indexing and OCR text: two sources for search",
        blocks: [
          { type: "p", text: "In DocuPro, two kinds of information feed the search. Indexing provides the description: label, reference and metadata specific to the document type, which the acquisition wizard helps you fill in by hand. OCR text, when it exists, provides the text contained in the pages: the search uses it, but batch scanning does not run OCR on screen." },
          { type: "p", text: "The two complement each other. OCR text, when it exists, finds a precise word lost in the middle of a contract. Metadata finds a document by its nature, regardless of what it contains. To prepare a batch so that indexing is easier, read our article on [QR separator sheets](/blog/intercalaire-qr-code-comment-ca-marche)." },
        ],
      },
      {
        id: "full-text",
        title: "Full-text search",
        blocks: [
          { type: "p", text: "Full-text search scans the label, the reference and the OCR text of documents when it exists. You type a few words and get a sorted, paginated list, from which you open the document record." },
        ],
      },
      {
        id: "filters",
        title: "Advanced filters to narrow down",
        blocks: [
          { type: "p", text: "When there are too many results, filters tighten the search. They can be combined:" },
          {
            type: "table",
            caption: "Available search filters",
            head: ["Filter", "What it is for"],
            rows: [
              ["Document type", "Limit to one kind of document"],
              ["Folder", "Search within a specific folder"],
              ["Classification plan", "Search within one branch of the plan"],
              ["File type", "Tell file formats apart"],
              ["Date range", "Bound the period"],
            ],
            highlightLast: true,
          },
          { type: "p", text: "Results can be sorted, and the list can be exported to Excel, CSV, PDF or Word, which is useful for sharing a selection or preparing a file." },
        ],
      },
      {
        id: "mistakes",
        title: "Five mistakes that make a collection unfindable",
        blocks: [
          {
            type: "ol",
            items: [
              "Scanning at low quality to save time: the extracted text will be incomplete.",
              "Leaving indexing fields empty: the document can then only be found through its content.",
              "Multiplying document types without need: searching by type loses its value.",
              "Entering the same information in different ways: prefer value lists to free text where possible.",
              "Never checking the result of a batch: an error repeated on every item is far easier to fix at indexing than months later.",
            ],
          },
          { type: "p", text: "Each of these points is fixed at the source, at the moment of scanning and indexing. That is where the time spent pays off most." },
        ],
      },
      {
        id: "record",
        title: "From result to document record",
        blocks: [
          { type: "p", text: "A result opens the document record, with its information, indexing and history. The PDF viewer offers thumbnails, zoom, rotation, search within the document, printing and download. Access rights apply: you only see what you are allowed to see." },
          { type: "p", text: "To understand why good filing comes before any search, see our article [scanning is not archiving](/blog/numeriser-nest-pas-archiver)." },
        ],
      },
    ],
    faq: [
      { q: "What does full-text search look through?", a: "The label, the reference and the OCR text of the documents when it exists." },
      { q: "Which filters can be combined?", a: "Document type, folder, classification plan, file type and a date range." },
      { q: "Why are some words not found?", a: "Often because of scan quality: a blurred, pale or skewed page gives incomplete text. A better scan improves the search." },
      { q: "Can results be exported?", a: "Yes, to Excel, CSV, PDF or Word." },
    ],
    productLinks: [
      { label: "Contact", href: "/contact", text: "See search and filters on documents like yours." },
      { label: "Pricing", href: "/tarifs", text: "See the DocuPro plans." },
    ],
    cta: { title: "Find your documents at last", text: "Contact us: we will show you full-text search and filters on documents close to your own." },
  },
};

/** Le plus récent en premier */
export const posts: BlogPost[] = [numeriserPasArchiver, intercalaireQr, courrierDecharge, duaExpliquee, retrouverDocument];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const blogHref = (slug?: string) => (slug ? `/blog/${slug}` : "/blog");
export const postContent = (p: BlogPost, locale: Locale): BlogContent => p[locale];

const plain = (text: string) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
const itemText = (item: string | { title: string; text: string }) => plain(typeof item === "string" ? item : `${item.title} ${item.text}`);
const blockText = (b: GuideBlock): string[] => {
  switch (b.type) {
    case "ul":
    case "ol":
      return b.items.map(itemText);
    case "table":
      return [...b.head, ...b.rows.flat()].map(plain);
    default:
      return [plain(b.text)];
  }
};

/** Temps de lecture en minutes (environ 200 mots par minute), 1 minute au minimum */
export function postReadingMinutes(c: BlogContent) {
  const words = [c.h1, c.intro, ...c.sections.flatMap((s) => [s.title, ...s.blocks.flatMap(blockText)]), ...c.faq.flatMap((f) => [f.q, f.a])]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Les titres de page doivent tenir dans l'affichage de Google : le build échoue sinon.
for (const p of posts) {
  for (const l of ["fr", "en"] as const) {
    if (p[l].metaTitle.length > 60) throw new Error(`Titre trop long (${p[l].metaTitle.length}) : ${p.slug} (${l})`);
    if (p[l].metaDescription.length > 160) throw new Error(`Description trop longue (${p[l].metaDescription.length}) : ${p.slug} (${l})`);
  }
}
