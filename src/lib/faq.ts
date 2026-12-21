/**
 * Contenu de la FAQ DocuPro (GED / SAE : Docu-Archives et Docu-Courriers).
 *
 * Les réponses reposent uniquement sur la documentation fonctionnelle du produit.
 * Ce qui n'y figure pas est renvoyé à la démonstration : « à confirmer lors de la
 * démonstration » (EN : « to be confirmed during the demo »). Aucun prix, aucune
 * performance chiffrée, aucune certification ni référence client n'est annoncé ici.
 */

export type FaqItem = { q: { fr: string; en: string }; a: { fr: string; en: string } };

export type FaqGroup = { title: { fr: string; en: string }; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    title: { fr: "Produit et modules", en: "Product and modules" },
    items: [
      {
        q: { fr: "Qu'est-ce que DocuPro ?", en: "What is DocuPro?" },
        a: {
          fr: "DocuPro est une solution de gestion électronique de documents (GED) et d'archivage électronique (SAE). Elle réunit dans une seule interface deux domaines : Docu-Archives pour le fonds documentaire et Docu-Courriers pour le bureau d'ordre.",
          en: "DocuPro is an electronic document management (EDM) and electronic archiving system. It brings two areas together in a single interface: Docu-Archives for your document holdings and Docu-Courriers for your mailroom.",
        },
      },
      {
        q: {
          fr: "Quelle est la différence entre Docu-Archives et Docu-Courriers ?",
          en: "What is the difference between Docu-Archives and Docu-Courriers?",
        },
        a: {
          fr: "Docu-Archives couvre l'acquisition par lot de PDF numérisés, les intercalaires QR comme repères papier, l'indexation, la recherche plein texte, l'export, le cycle de vie des documents (durée d'utilité administrative, sort final, épuration) et le prêt. Docu-Courriers couvre l'enregistrement du courrier arrivée et départ, l'imputation, le parapheur, le suivi des échéances, la validation et les décharges.",
          en: "Docu-Archives covers batch import of scanned PDFs, QR separator sheets as paper markers, indexing, full-text search, export, the document life cycle (retention period, final disposition, purge) and lending. Docu-Courriers covers registering incoming and outgoing mail, assignment, the signing folder, deadline tracking, validation and discharge receipts.",
        },
      },
      {
        q: {
          fr: "Peut-on commencer par un seul des deux modules ?",
          en: "Can we start with just one of the two modules?",
        },
        a: {
          fr: "Les deux domaines partagent la même interface et les mêmes comptes, et chaque utilisateur ne voit que les écrans que son rôle autorise. Les modalités de mise en service module par module sont à confirmer lors de la démonstration.",
          en: "Both areas share the same interface and the same accounts, and each user only sees the screens their role allows. How a module-by-module rollout works is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Numérisation, QR et OCR", en: "Scanning, QR codes and OCR" },
    items: [
      {
        q: {
          fr: "Comment fonctionne la numérisation par intercalaires QR ?",
          en: "How does scanning with QR separator sheets work?",
        },
        a: {
          fr: "DocuPro génère des feuilles A4 portant un QR code, une par élément choisi : type de document, plan de classement, dossier ou localisation. Une feuille vierge sert de simple séparateur. Vous les glissez dans les liasses papier pour repérer les documents, puis vous numérisez. L'écran d'acquisition actuel ne lit pas les QR : les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage, puis indexés manuellement.",
          en: "DocuPro generates A4 sheets carrying a QR code, one per item you choose: document type, classification plan, folder or location. A blank sheet works as a plain separator. You slip them into the paper bundles to mark the documents, then scan. The current acquisition screen does not read the QR codes: the PDFs of a batch are merged into a single document, with no OCR or splitting, then indexed manually.",
        },
      },
      {
        q: {
          fr: "Quels formats de fichiers sont acceptés ?",
          en: "Which file formats are accepted?",
        },
        a: {
          fr: "L'acquisition par lot traite des PDF numérisés. Pour le courrier numérisé, les formats acceptés sont PDF, JPG, PNG et TIFF. Les connecteurs de sources externes acceptent en plus plusieurs formats bureautiques courants ; la liste complète est à confirmer lors de la démonstration.",
          en: "Batch import handles scanned PDFs. For scanned mail, the accepted formats are PDF, JPG, PNG and TIFF. Connectors to external sources also accept several common office formats; the full list is to be confirmed during the demo.",
        },
      },
      {
        q: {
          fr: "Dans quelle langue se fait la reconnaissance de texte (OCR) ?",
          en: "Which languages does text recognition (OCR) support?",
        },
        a: {
          fr: "Par défaut, la reconnaissance de texte est réglée pour le français et l'anglais. Quand un PDF contient déjà du texte, ce texte est lu en priorité ; la reconnaissance sur l'image n'intervient qu'en second. L'écran d'acquisition actuel ne lance pas d'OCR ; la recherche affiche « texte OCR » quand il existe. Les autres langues sont à confirmer lors de la démonstration.",
          en: "By default, text recognition is set for French and English. When a PDF already contains text, that text is read first, and image recognition only comes second. The current acquisition screen does not run OCR; search shows “OCR text” when it exists. Other languages are to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Recherche et export", en: "Search and export" },
    items: [
      {
        q: { fr: "Comment retrouver un document ?", en: "How do I find a document?" },
        a: {
          fr: "La recherche plein texte porte sur le libellé, la référence et le texte reconnu dans le document. Vous pouvez la combiner avec des filtres : type de document, dossier, plan de classement, type de fichier et plage de dates. Les résultats se trient et se paginent, et un clic ouvre le détail du document avec sa visionneuse.",
          en: "Full-text search covers the title, the reference and the text recognized in the document. You can combine it with filters: document type, folder, classification plan, file type and date range. Results can be sorted and paged, and one click opens the document with its viewer.",
        },
      },
      {
        q: {
          fr: "Peut-on exporter les résultats d'une recherche ?",
          en: "Can I export search results?",
        },
        a: {
          fr: "Oui, les résultats s'exportent aux formats Excel, CSV, PDF et Word depuis l'écran de recherche.",
          en: "Yes. Results can be exported to Excel, CSV, PDF and Word from the search screen.",
        },
      },
      {
        q: {
          fr: "Peut-on poser une question en langage courant et obtenir une réponse sourcée ?",
          en: "Can I ask a question in plain language and get a sourced answer?",
        },
        a: {
          fr: "Quand l'IA est activée, une recherche par le sens et des questions-réponses sont prévues : la réponse cite ses sources (document, version, pages) et ne s'appuie que sur les documents que l'utilisateur a le droit de voir. Si l'IA est désactivée, la recherche plein texte reste disponible. La disponibilité dans votre offre est à confirmer lors de la démonstration.",
          en: "When AI is turned on, meaning-based search and question answering are provided: the answer cites its sources (document, version, pages) and only draws on documents the user is allowed to see. If AI is turned off, full-text search remains available. Availability in your plan is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Conservation et cycle de vie", en: "Retention and life cycle" },
    items: [
      {
        q: {
          fr: "Comment DocuPro gère-t-il la durée d'utilité administrative (DUA) ?",
          en: "How does DocuPro handle the retention period (DUA)?",
        },
        a: {
          fr: "Pour chaque type de document, vous définissez une règle de conservation : durée de conformité, durée d'utilité administrative, sort final et mode de destruction. Ces référentiels (sorts finaux, modes de destruction) sont paramétrables. Chaque règle appliquée est visible dans l'onglet « Cycle de vie » du document.",
          en: "For each document type you define a retention rule: compliance period, administrative retention period (DUA), final disposition and destruction method. These reference lists (final dispositions, destruction methods) are configurable. The rule applied is visible in the document's \"Life cycle\" tab.",
        },
      },
      {
        q: {
          fr: "Que se passe-t-il quand la DUA d'un document est atteinte ?",
          en: "What happens when a document reaches the end of its retention period?",
        },
        a: {
          fr: "Le document apparaît dans l'écran « DUA expirés », avec ses échéances, son sort final et son mode de destruction. L'archiviste sélectionne les documents concernés et les déclare épurés. Rien n'est supprimé automatiquement sans cette décision.",
          en: "The document shows up in the \"Expired DUA\" screen, with its deadlines, final disposition and destruction method. The archivist selects the documents concerned and declares them purged. Nothing is removed automatically without that decision.",
        },
      },
      {
        q: {
          fr: "L'épuration est-elle une destruction physique ?",
          en: "Is purging the same as physical destruction?",
        },
        a: {
          fr: "Non. L'épuration change l'état du document dans DocuPro, et les documents épurés restent consultables dans une liste dédiée. Elle n'est pas la destruction physique, qui reste une opération distincte, selon le mode de destruction prévu pour le type de document.",
          en: "No. Purging changes the document's status in DocuPro, and purged documents remain viewable in a dedicated list. It is not physical destruction, which remains a separate operation according to the destruction method set for the document type.",
        },
      },
      {
        q: {
          fr: "Comment prouver qu'un document n'a pas été altéré ?",
          en: "How can I show that a document has not been altered?",
        },
        a: {
          fr: "L'onglet « Sécurité et conformité » de chaque document affiche son empreinte d'intégrité. Le document peut aussi être scellé par une signature numérique, puis vérifié à tout moment avec la clé publique du site. La valeur juridique de ce scellement n'est pas annoncée ici : elle est à confirmer lors de la démonstration.",
          en: "The \"Security and compliance\" tab of each document shows its integrity fingerprint. A document can also be sealed with a digital signature and verified at any time with the site's public key. The legal value of this seal is not claimed here: it is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Prêt et communication", en: "Lending and release" },
    items: [
      {
        q: {
          fr: "Comment communiquer ou prêter un document à un collègue ?",
          en: "How do I lend or release a document to a colleague?",
        },
        a: {
          fr: "Vous choisissez le dossier, puis le document dans la liste des documents communicables, le bénéficiaire, le motif de prêt et la durée. Les documents déjà sortis, épurés ou gelés ne sont pas proposés. Les motifs de prêt se paramètrent.",
          en: "You choose the folder, then the document from the list of documents that can be released, the recipient, the lending reason and the duration. Documents already out, purged or frozen are not offered. Lending reasons are configurable.",
        },
      },
      {
        q: {
          fr: "Comment suivre les documents sortis et leur retour ?",
          en: "How do I track documents that are out and their return?",
        },
        a: {
          fr: "Un écran liste tous les documents communiqués et non rendus, avec la possibilité d'enregistrer le retour. Chaque bénéficiaire retrouve ses propres documents dans une vue personnelle, et l'historique des communications terminées est consultable en lecture seule.",
          en: "One screen lists every document that has been released and not yet returned, where you can record the return. Each recipient finds their own documents in a personal view, and the history of completed releases can be browsed in read-only mode.",
        },
      },
    ],
  },
  {
    title: { fr: "Docu-Courriers", en: "Docu-Courriers (mail management)" },
    items: [
      {
        q: {
          fr: "Comment enregistre-t-on un courrier arrivé ?",
          en: "How is incoming mail registered?",
        },
        a: {
          fr: "Le formulaire reprend l'objet, les dates, l'expéditeur, le destinataire principal, les destinataires en copie et la pièce jointe numérisée. Le numéro d'enregistrement est calculé automatiquement. Les courriers numérisés arrivent dans une file « Documents scannés » : un agent installé sur le poste de scan peut les y déposer, et un bouton ouvre l'enregistrement déjà rattaché au scan.",
          en: "The form captures the subject, dates, sender, main recipient, copied recipients and the scanned attachment. The registration number is calculated automatically. Scanned mail lands in a \"Scanned documents\" queue: an agent installed on the scanning workstation can drop files there, and one button opens the registration form already linked to the scan.",
        },
      },
      {
        q: {
          fr: "Comment fonctionnent l'imputation et le parapheur ?",
          en: "How do assignment and the signing folder work?",
        },
        a: {
          fr: "Un courrier est imputé à des personnes ou à des rôles, avec un type d'imputation (par exemple pour suivi, pour validation ou en copie). Chaque personne retrouve dans son parapheur les courriers confiés pour traitement, réponse ou avis. Une fiche d'imputation peut être exportée en PDF.",
          en: "A mail item is assigned to people or roles with an assignment type (for example for follow-up, for validation or for information). Each person finds the items entrusted to them for handling, reply or opinion in their signing folder. An assignment sheet can be exported as a PDF.",
        },
      },
      {
        q: {
          fr: "Comment sont gérées les échéances et les relances ?",
          en: "How are deadlines and reminders handled?",
        },
        a: {
          fr: "Les courriers en cours affichent leurs échéances et une alerte quand la date approche ou est dépassée. Des rappels automatiques sont envoyés à plusieurs paliers dans l'application et, si une messagerie est configurée, par e-mail. Un tableau de bord montre les retards, les délais de traitement et la charge par agent et par service.",
          en: "Mail items in progress show their deadlines and an alert when the date is near or has passed. Automatic reminders are sent at several stages inside the application and, if a mail server is configured, by e-mail. A dashboard shows delays, processing times and workload per agent and per department.",
        },
      },
      {
        q: {
          fr: "Comment suit-on les validations et les décharges ?",
          en: "How are validations and discharge receipts tracked?",
        },
        a: {
          fr: "Les courriers à valider passent par un écran de contrôle puis de validation, et vous pouvez marquer plusieurs courriers comme traités d'un coup. Pour un courrier de départ, vous rattachez le scan de la décharge signée : le courrier passe alors à l'état « Déchargé » avant d'être archivé. Le fonds traité reste interrogeable par recherche plein texte.",
          en: "Mail to be validated goes through a review screen and then a validation screen, and you can mark several items as handled at once. For outgoing mail, you attach the scan of the signed discharge receipt: the item then moves to \"Discharged\" before being archived. The processed mail collection stays searchable in full text.",
        },
      },
      {
        q: {
          fr: "L'IA peut-elle lire un courrier et pré-remplir le formulaire ?",
          en: "Can AI read a mail item and pre-fill the form?",
        },
        a: {
          fr: "Oui, en option. L'extraction assistée pré-remplit les champs à partir du scan et les signale comme remplis par l'IA. Un champ illisible reste vide plutôt que d'être inventé, vous relisez et corrigez avant d'enregistrer, et la saisie manuelle reste toujours possible. La fonction disparaît si l'IA est désactivée.",
          en: "Yes, as an option. Assisted extraction pre-fills the fields from the scan and flags them as filled by AI. An unreadable field stays empty rather than being guessed, you review and correct before saving, and manual entry is always possible. The feature is hidden when AI is turned off.",
        },
      },
    ],
  },
  {
    title: { fr: "Sécurité et droits", en: "Security and permissions" },
    items: [
      {
        q: { fr: "Qui peut voir et faire quoi ?", en: "Who can see and do what?" },
        a: {
          fr: "Les droits se combinent à trois niveaux. Le rôle d'un utilisateur détermine les écrans qu'il voit. Des droits par type de document, attribués à un utilisateur ou à un rôle, fixent son niveau d'action : consultation, modification, administration ou archivistique. Des droits peuvent aussi être posés sur un document précis.",
          en: "Permissions combine at three levels. A user's role determines which screens they see. Rights per document type, granted to a user or a role, set their level of action: view, edit, administer or archival. Rights can also be set on one specific document.",
        },
      },
      {
        q: {
          fr: "Comment est gérée la confidentialité des documents ?",
          en: "How is document confidentiality handled?",
        },
        a: {
          fr: "Vous définissez des niveaux de confidentialité ordonnés, du plus ouvert au plus fermé, et chaque utilisateur est habilité jusqu'à un niveau. La recherche applique réellement ce filtre : un document au-dessus de votre niveau n'apparaît pas dans vos résultats.",
          en: "You define confidentiality levels in order, from most open to most restricted, and each user is cleared up to a given level. Search really applies this filter: a document above your level does not appear in your results.",
        },
      },
      {
        q: {
          fr: "Les actions des utilisateurs sont-elles tracées ?",
          en: "Are user actions logged?",
        },
        a: {
          fr: "Chaque document a un onglet « Historique » listant les actions réalisées. Les modifications de données, la navigation et les actions sur les courriers sont également journalisées. La durée de conservation des journaux et leur exploitation sont à confirmer lors de la démonstration.",
          en: "Each document has a \"History\" tab listing the actions performed. Data changes, navigation and actions on mail items are also logged. How long logs are kept and how they can be used is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Hébergement, déploiement et données", en: "Hosting, deployment and data" },
    items: [
      {
        q: {
          fr: "Où DocuPro peut-il être installé ?",
          en: "Where can DocuPro be installed?",
        },
        a: {
          fr: "Un guide de déploiement existe pour une installation sur un serveur Windows chez le client, et une mise en production avec Docker est également documentée. Vos fichiers sont conservés dans un espace de stockage sur disque, en dehors de la base de données. L'hébergement par DocuPro lui-même est à confirmer lors de la démonstration.",
          en: "A deployment guide exists for installing on a Windows server at your premises, and a production setup with Docker is also documented. Your files are kept in a disk storage area, outside the database. Hosting by DocuPro itself is to be confirmed during the demo.",
        },
      },
      {
        q: {
          fr: "Plusieurs organisations peuvent-elles utiliser la même installation ?",
          en: "Can several organizations share the same installation?",
        },
        a: {
          fr: "Le produit comporte un socle multi-organisations : chaque organisation dispose d'un espace cloisonné, avec sa propre administration. Les modalités d'activation et d'exploitation sont à confirmer lors de la démonstration.",
          en: "The product includes a multi-organization foundation: each organization has its own separate space with its own administration. How it is enabled and operated is to be confirmed during the demo.",
        },
      },
      {
        q: {
          fr: "Comment sont gérées les sauvegardes et la disponibilité ?",
          en: "How are backups and availability handled?",
        },
        a: {
          fr: "Les sauvegardes, la reprise après incident et les engagements de disponibilité ne sont pas détaillés ici : ils sont à confirmer lors de la démonstration.",
          en: "Backups, disaster recovery and availability commitments are not detailed here: they are to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
    items: [
      {
        q: {
          fr: "L'IA est-elle obligatoire ?",
          en: "Is AI mandatory?",
        },
        a: {
          fr: "Non. L'IA a trois modes réglables par un administrateur : désactivée, locale (modèle hébergé chez vous) ou cloud (fournisseur externe). En mode désactivé, aucune donnée ne sort, aucun appel n'est fait et le reste de DocuPro fonctionne normalement.",
          en: "No. AI has three modes that an administrator can set: off, local (a model hosted on your side) or cloud (an external provider). When it is off, no data leaves your system, no call is made and the rest of DocuPro works as usual.",
        },
      },
      {
        q: {
          fr: "Quelles données partent chez un fournisseur cloud ?",
          en: "What data is sent to a cloud provider?",
        },
        a: {
          fr: "En mode cloud, le masquage est obligatoire : seul du texte part, après remplacement des données sensibles (e-mails, téléphones, IBAN, numéros de carte, montants, identifiants) selon des règles. Les fichiers eux-mêmes, PDF ou images, ne sont jamais envoyés au cloud. Chaque appel est consigné dans un journal.",
          en: "In cloud mode, masking is mandatory: only text is sent, after sensitive data (e-mails, phone numbers, IBANs, card numbers, amounts, ID numbers) is replaced according to rules. The files themselves, PDFs or images, are never sent to the cloud. Every call is recorded in a log.",
        },
      },
      {
        q: {
          fr: "L'IA décide-t-elle à notre place ?",
          en: "Does AI make decisions for us?",
        },
        a: {
          fr: "Non, elle propose et un humain valide. Pour la détection de doublons et de données personnelles, rien n'est supprimé ni appliqué automatiquement. L'assistant propose des actions sur les courriers, mais elles ne s'appliquent qu'après votre confirmation, avec vos propres droits.",
          en: "No, it proposes and a person validates. For detecting duplicates and personal data, nothing is deleted or applied automatically. The assistant suggests actions on mail items, but they only take effect after you confirm, with your own permissions.",
        },
      },
    ],
  },
  {
    title: { fr: "Migration et reprise de l'existant", en: "Migration and taking over existing data" },
    items: [
      {
        q: {
          fr: "Comment reprendre un fonds papier ou un existant numérisé ?",
          en: "How do we bring in a paper collection or existing scans?",
        },
        a: {
          fr: "L'acquisition par lot sert à cela : dépôt de PDF numérisés (fusionnés en un seul document par lot, sans OCR ni découpage), puis indexation manuelle avec des champs communs applicables à tout un lot. Les intercalaires QR restent des repères papier pour préparer la pile. Le plan de classement, les dossiers et les types de document se paramètrent avant la reprise.",
          en: "Batch import is made for this: upload of scanned PDFs (merged into a single document per batch, with no OCR or splitting), then manual indexing, with shared fields that can be applied to a whole batch. The classification plan, folders and document types are set up before the import. QR separator sheets remain paper markers to prepare the pile.",
        },
      },
      {
        q: {
          fr: "Peut-on migrer depuis une ancienne GED ou d'autres sources ?",
          en: "Can we migrate from a legacy EDM system or other sources?",
        },
        a: {
          fr: "Des connecteurs de sources permettent de reprendre des documents depuis un dossier accessible au serveur ou une boîte de messagerie dédiée, et, selon configuration, depuis Google Drive, OneDrive, SharePoint ou Outlook. Trois modes existent : copie, indexation en place ou synchronisation. La reprise depuis une GED précise, avec ses métadonnées, est à confirmer lors de la démonstration.",
          en: "Source connectors can bring in documents from a folder the server can reach or a dedicated mailbox and, depending on configuration, from Google Drive, OneDrive, SharePoint or Outlook. Three modes exist: copy, in-place indexing or synchronization. Migrating from a specific EDM system, with its metadata, is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Langues et accès mobile", en: "Languages and mobile access" },
    items: [
      {
        q: {
          fr: "Dans quelles langues l'interface est-elle disponible ?",
          en: "Which languages is the interface available in?",
        },
        a: {
          fr: "L'interface est traduite en français, anglais, espagnol et arabe, ce dernier s'affichant de droite à gauche.",
          en: "The interface is translated into French, English, Spanish and Arabic, with Arabic displayed right to left.",
        },
      },
      {
        q: {
          fr: "Peut-on utiliser DocuPro depuis un téléphone ou une tablette ?",
          en: "Can I use DocuPro from a phone or tablet?",
        },
        a: {
          fr: "L'interface web a été auditée et corrigée pour les écrans mobiles : le menu latéral devient un tiroir et les tableaux restent consultables. Une application native n'est pas documentée : elle est à confirmer lors de la démonstration.",
          en: "The web interface has been audited and adjusted for mobile screens: the side menu becomes a drawer and tables remain usable. A native app is not documented: it is to be confirmed during the demo.",
        },
      },
    ],
  },
  {
    title: { fr: "Tarifs et démonstration", en: "Pricing and demo" },
    items: [
      {
        q: { fr: "Combien coûte DocuPro ?", en: "How much does DocuPro cost?" },
        a: {
          fr: "Cette FAQ ne publie aucun prix : l'offre se construit sur devis, selon votre périmètre (modules, utilisateurs, volumes, mode d'hébergement). La page Tarifs présente le cadre, et le chiffrage précis est à confirmer lors de la démonstration.",
          en: "This FAQ does not publish any price: the offer is quoted according to your scope (modules, users, volumes, hosting mode). The Pricing page gives the general framework, and exact pricing is to be confirmed during the demo.",
        },
      },
      {
        q: {
          fr: "Comment demander une démonstration ?",
          en: "How do I request a demo?",
        },
        a: {
          fr: "Écrivez-nous depuis la page Contact en décrivant votre besoin : archives, courrier, ou les deux. Une démonstration sur vos cas d'usage permet aussi de confirmer les points laissés ouverts dans cette FAQ, dont la formation et l'accompagnement au démarrage.",
          en: "Write to us from the Contact page and describe your need: archives, mail, or both. A demo on your own use cases also lets us confirm the points left open in this FAQ, including training and onboarding support.",
        },
      },
    ],
  },
];
