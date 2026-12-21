// Tout le texte du site est centralisé ici pour pouvoir être modifié sans toucher aux composants.
// Règle éditoriale : le site présente les fonctions réellement disponibles dans l'application DocuPro
// (Docu-Archives et Docu-Courriers). Ne jamais annoncer de date de livraison, de chiffre, de client,
// de partenaire ni de certification qui ne soit pas établi.

import { comparatifHref, domains } from "./comparatif-domains";
import type { Locale } from "./i18n";

export type MockupKind =
  | "intercalaires"
  | "acquisition"
  | "recherche"
  | "cycle-vie"
  | "courrier"
  | "parapheur"
  | "tableau-bord";

export type HeroCard = {
  id: MockupKind;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
  /** Cadrage de l'illustration (classe object-position de Tailwind) */
  imageClass?: string;
  accent: string; // couleur d'accent de la carte (halo, sur-titre)
  /** Liens vers des pages thématiques (en français seulement : elles n'existent pas en anglais). */
  links?: { label: string; href: string }[];
};

type Bi = { fr: string; en: string };

// Partie commune (images, couleurs, ancres) + textes bilingues
type HeroCardSource = Omit<HeroCard, "eyebrow" | "title" | "description" | "cta" | "imageAlt"> & {
  eyebrow: Bi;
  title: Bi;
  description: Bi;
  cta: Bi;
  imageAlt: Bi;
};

const heroCardsSource: HeroCardSource[] = [
  {
    id: "intercalaires",
    eyebrow: { fr: "Intercalaires à QR code", en: "QR code slip sheets" },
    title: {
      fr: "Préparez vos dossiers papier avec des intercalaires à QR.",
      en: "Prepare your paper files with QR code slip sheets.",
    },
    description: {
      fr: "Générez en un clic des feuilles A4 à QR code pour chaque type de document, plan de classement ou dossier, ainsi qu'un séparateur vierge. Elles servent de séparateurs et de repères pour vos dossiers papier.",
      en: "Generate A4 QR code sheets in one click for each document type, classification plan or folder, plus a blank separator. They serve as separators and markers for your paper files.",
    },
    cta: { fr: "Voir le poste de numérisation", en: "See the scanning role" },
    href: "#roles-numerisation",
    image: "/images/hero/intercalaires.jpg",
    imageAlt: {
      fr: "Illustration : pile de feuilles A4 avec un grand QR code sur la feuille du dessus",
      en: "Illustration: stack of A4 sheets with a large QR code on the top sheet",
    },
    accent: "#34D399",
    links: [{ label: "Wiki des fonctionnalités", href: "/wiki" }],
  },
  {
    id: "acquisition",
    eyebrow: { fr: "Acquisition par lot", en: "Batch acquisition" },
    title: {
      fr: "Numérisez par lots, indexez en une seule passe.",
      en: "Scan in batches, index in a single pass.",
    },
    description: {
      fr: "Téléversez vos PDF scannés, y compris les gros lots, envoyés par tronçons. Les PDF du lot sont fusionnés en un seul document, sans OCR ni découpage, puis indexés manuellement : destination pré-remplie selon le type de document, champs de métadonnées adaptés, champs communs appliqués d'un coup, validation du document ou du lot.",
      en: "Upload your scanned PDFs, including large batches, sent in chunks. The PDFs of a batch are merged into a single document, with no OCR or splitting, then indexed manually: destination pre-filled from the document type, metadata fields adapted to it, shared fields applied in one go, and validation of the document or the whole batch.",
    },
    cta: { fr: "Voir l'acquisition par lot", en: "See batch acquisition" },
    href: "#roles-numerisation",
    image: "/images/hero/acquisition.jpg",
    imageAlt: {
      fr: "Illustration : plusieurs fichiers PDF réunis en un document à indexer",
      en: "Illustration: several PDF files brought together into one document to index",
    },
    accent: "#818CF8",
  },
  {
    id: "recherche",
    eyebrow: { fr: "Recherche & export", en: "Search & export" },
    title: {
      fr: "Retrouvez un document en quelques secondes, même dans son texte.",
      en: "Find a document in seconds, even from its text.",
    },
    description: {
      fr: "Recherche plein texte dans le libellé, la référence et le texte OCR, filtres par type, dossier, plan de classement et dates, puis export des résultats en Excel, CSV, PDF ou Word. Chacun ne voit que ce que ses droits autorisent.",
      en: "Full-text search across title, reference and OCR text, filters by type, folder, classification plan and dates, then export results to Excel, CSV, PDF or Word. Everyone sees only what their rights allow.",
    },
    cta: { fr: "Voir la recherche", en: "See search" },
    href: "#roles-demandeur",
    image: "/images/hero/recherche.jpg",
    imageAlt: {
      fr: "Illustration : loupe sur une pile de documents avec un mot surligné",
      en: "Illustration: magnifying glass over a stack of documents with a highlighted word",
    },
    accent: "#38BDF8",
  },
  {
    id: "cycle-vie",
    eyebrow: { fr: "Cycle de vie documentaire", en: "Document lifecycle" },
    title: {
      fr: "Conservez, communiquez, épurez : chaque document suit sa règle.",
      en: "Retain, lend, purge: every document follows its rule.",
    },
    description: {
      fr: "Durée d'utilité administrative (DUA), sort final et mode de destruction se paramètrent par type de document. Les DUA expirés sont signalés, l'épuration est tracée et la communication de documents (prêt) est suivie jusqu'au retour.",
      en: "Administrative retention period (DUA), final fate and destruction mode are set per document type. Expired retention periods are flagged, purging is tracked and document lending is followed until return.",
    },
    cta: { fr: "Voir le poste d'archiviste", en: "See the archivist role" },
    href: "#roles-archiviste",
    image: "/images/hero/cycle-vie.jpg",
    imageAlt: {
      fr: "Illustration : frise du cycle de vie d'un document, de la conservation au sort final",
      en: "Illustration: a document's lifecycle timeline, from retention to final fate",
    },
    accent: "#A78BFA",
  },
  {
    id: "courrier",
    eyebrow: { fr: "Docu-Courriers", en: "Docu-Courriers" },
    title: {
      fr: "Chaque courrier enregistré, imputé et suivi jusqu'à sa réponse.",
      en: "Every letter registered, assigned and tracked through to its reply.",
    },
    description: {
      fr: "Bureau d'ordre numérique : numéro d'enregistrement automatique, courriers arrivée et départ, correspondants, scan rattaché au courrier et imputation aux services (validation, suivi, copie). L'extraction IA du scan est optionnelle.",
      en: "A digital mail registry: automatic registration numbers, incoming and outgoing mail, correspondents, scans attached to each letter and assignment to departments (validation, follow-up, copy). AI extraction from the scan is optional.",
    },
    cta: { fr: "Voir le bureau d'ordre", en: "See the mail registry" },
    href: "#roles-bureau-ordre",
    image: "/images/hero/courrier.jpg",
    imageAlt: {
      fr: "Illustration : enveloppe avec tampon d'enregistrement et chemins vers trois services",
      en: "Illustration: envelope with a registration stamp and paths leading to three departments",
    },
    imageClass: "object-[center_30%]",
    accent: "#F59E0B",
    links: [{ label: "Wiki des fonctionnalités", href: "/wiki" }],
  },
  {
    id: "parapheur",
    eyebrow: { fr: "Parapheur & validation", en: "Signing tray & validation" },
    title: {
      fr: "Des échéances tenues, des validations qui avancent.",
      en: "Deadlines met, validations moving forward.",
    },
    description: {
      fr: "Chaque agent retrouve dans son parapheur les courriers à traiter, répondre ou valider. Les rappels suivent les paliers J-7, J-3, J-1 et J0, puis le retard, par notification dans l'application et par e-mail. La décharge signée se rattache au courrier départ.",
      en: "Each officer finds the mail to handle, answer or approve in their signing tray. Reminders follow the D-7, D-3, D-1 and D0 stages, then overdue, through in-app notifications and email. The signed receipt is attached to the outgoing letter.",
    },
    cta: { fr: "Voir le parapheur", en: "See the signing tray" },
    href: "#roles-agent",
    image: "/images/hero/parapheur.jpg",
    imageAlt: {
      fr: "Illustration : chemise de parapheur ouverte avec zone de signature et sablier",
      en: "Illustration: open signing folder with a signature area and an hourglass",
    },
    accent: "#2EE6A8",
  },
  {
    id: "tableau-bord",
    eyebrow: { fr: "Pilotage", en: "Oversight" },
    title: { fr: "Toute l'activité documentaire, d'un coup d'œil.", en: "All your document activity, at a glance." },
    description: {
      fr: "Tableaux de bord personnalisables : flux d'entrées et de sorties du courrier, retards par palier, charge par agent et par service, répartition du fonds par type et par dossier. Les droits par rôle et le journal d'audit gardent le contrôle.",
      en: "Customizable dashboards: incoming and outgoing mail flow, overdue items by stage, workload per officer and department, archive breakdown by type and folder. Role-based rights and an audit log keep you in control.",
    },
    cta: { fr: "Découvrir le tableau de bord", en: "Explore the dashboard" },
    href: "#roles-directeur",
    image: "/images/hero/tableau-bord.jpg",
    imageAlt: {
      fr: "Illustration : tableau de bord avec tuiles d'indicateurs, histogramme et anneau",
      en: "Illustration: dashboard with indicator tiles, bar chart and ring chart",
    },
    accent: "#8B8BFF",
  },
];

const heroCardsFor = (locale: Locale): HeroCard[] =>
  heroCardsSource.map((c) => ({
    ...c,
    eyebrow: c.eyebrow[locale],
    title: c.title[locale],
    description: c.description[locale],
    cta: c.cta[locale],
    imageAlt: c.imageAlt[locale],
    links: locale === "fr" ? c.links : undefined,
  }));

export const heroCards: Record<Locale, HeroCard[]> = { fr: heroCardsFor("fr"), en: heroCardsFor("en") };

export type Partner = { name: string; color: string; badge?: boolean };

// Bandeau : technologies et capacités réellement présentes dans l'application (aucun partenaire ni client)
const techPartners: Partner[] = [
  { name: "QR code", color: "#818CF8" },
  { name: "Excel", color: "#22C55E" },
  { name: "PDF", color: "#F87171" },
  { name: "Word", color: "#38BDF8" },
  { name: "CSV", color: "#FACC15" },
];

export const partners: Record<Locale, Partner[]> = {
  fr: [
    ...techPartners,
    { name: "E-mail SMTP", color: "#FF8A3D" },
    { name: "Recherche plein texte", color: "#5B5BF7", badge: true },
    { name: "Agent de numérisation", color: "#34D399", badge: true },
    { name: "Rôles & journal d'audit", color: "#8B8BFF", badge: true },
  ],
  en: [
    ...techPartners,
    { name: "SMTP email", color: "#FF8A3D" },
    { name: "Full-text search", color: "#5B5BF7", badge: true },
    { name: "Scanning agent", color: "#34D399", badge: true },
    { name: "Roles & audit log", color: "#8B8BFF", badge: true },
  ],
};

// Les identifiants de rôle sont figés (ils servent d'ancres : #roles-<id>, voir nav.ts) ; leur sens est celui de DocuPro :
// directeur = direction, archiviste, numerisation = agent de numérisation, bureau-ordre = bureau d'ordre,
// agent = agent traitant, demandeur = demandeur de documents, administrateur = administrateur.
export type RoleId =
  | "directeur"
  | "archiviste"
  | "numerisation"
  | "bureau-ordre"
  | "agent"
  | "demandeur"
  | "administrateur";

export type Role = {
  id: RoleId;
  label: string;
  headline: string;
  pitch: string;
  features: { title: string; text: string }[];
};

export const roles: Record<Locale, Role[]> = {
  fr: [
    {
      id: "directeur",
      label: "Direction",
      headline: "Pilotez l'activité documentaire, sans courir après l'information.",
      pitch:
        "Un tableau de bord personnalisable : flux du courrier, retards par palier d'échéance, charge par agent et par service, répartition du fonds. Des droits par rôle et un journal d'audit pour garder le contrôle, et des exports Excel, CSV, PDF ou Word.",
      features: [
        { title: "Tableau de bord", text: "Courriers en cours, retards et fonds archivé en un écran." },
        { title: "Rôles et permissions", text: "Chacun voit uniquement les écrans et documents qui le concernent." },
        { title: "Journal d'audit", text: "Qui a fait quoi, quand, sur quelle donnée." },
      ],
    },
    {
      id: "archiviste",
      label: "Archiviste",
      headline: "Le cycle de vie des documents sous contrôle.",
      pitch:
        "Plan de classement, dossiers, règles de conservation, DUA expirés, épuration et communication de documents : l'archiviste applique la politique d'archivage depuis un seul endroit, avec une trace de chaque opération.",
      features: [
        { title: "DUA et sort final", text: "Règle de conservation par type, échéances et mode de destruction." },
        { title: "Épuration tracée", text: "Les documents arrivés à échéance se déclarent épurés, avec historique." },
        { title: "Communication de documents", text: "Prêt avec motif, bénéficiaire, durée et suivi des retours." },
      ],
    },
    {
      id: "numerisation",
      label: "Agent de numérisation",
      headline: "De la liasse papier au document indexé.",
      pitch:
        "L'agent numérise, téléverse le lot (fusionné en un seul document, sans OCR ni découpage), puis indexe manuellement : champs de métadonnées adaptés au type, champs communs appliqués d'un coup, validation du document ou du lot entier.",
      features: [
        { title: "Intercalaires A4 à QR", text: "Repères papier par type, plan de classement ou dossier, plus un séparateur vierge." },
        { title: "Acquisition par lot", text: "Gros lots envoyés par tronçons, suivi du traitement et relance en cas d'échec." },
        { title: "Indexation guidée", text: "Visionneuse PDF, champs dynamiques et garde « modifications non enregistrées »." },
      ],
    },
    {
      id: "bureau-ordre",
      label: "Bureau d'ordre",
      headline: "Chaque courrier reçu, enregistré et imputé.",
      pitch:
        "Le scan arrive de l'agent de numérisation du poste, le courrier s'enregistre avec son numéro automatique et ses correspondants, puis s'impute aux services avec le bon type d'imputation. Une extraction IA optionnelle peut pré-remplir les champs.",
      features: [
        { title: "Numéro automatique", text: "Numérotation propre à l'arrivée et par type de courrier départ." },
        { title: "Documents scannés", text: "File des scans reçus, à enregistrer en un clic (PDF, JPG, PNG, TIFF)." },
        { title: "Imputations", text: "Validation DG, pour suivi, validation Direction, en copie." },
      ],
    },
    {
      id: "agent",
      label: "Agent traitant",
      headline: "Votre parapheur, vos échéances.",
      pitch:
        "L'agent retrouve dans sa boîte de travail les courriers confiés pour traitement, réponse ou avis, avec leurs échéances. Les rappels l'alertent avant le retard, et chaque action est horodatée dans le journal du courrier.",
      features: [
        { title: "Boîte de travail", text: "Courriers imputés, à traiter, à répondre ou à valider." },
        { title: "Rappels d'échéance", text: "Paliers J-7, J-3, J-1, J0, puis retard, dans l'application et par e-mail." },
        { title: "Fiche d'imputation", text: "Consultable et exportable en PDF." },
      ],
    },
    {
      id: "demandeur",
      label: "Demandeur",
      headline: "Les documents dont il a besoin, quand il y a droit.",
      pitch:
        "Le demandeur recherche dans le fonds ce que son niveau d'habilitation autorise, consulte les documents qui lui ont été communiqués par l'archiviste et suit leur restitution.",
      features: [
        { title: "Recherche plein texte", text: "Dans le libellé, la référence et le texte OCR, selon ses droits." },
        { title: "Mes documents communiqués", text: "Ce qui lui a été remis, avec le retour attendu." },
        { title: "Historique", text: "Les communications terminées, en consultation seule." },
      ],
    },
    {
      id: "administrateur",
      label: "Administrateur",
      headline: "Les droits et les référentiels, maîtrisés.",
      pitch:
        "L'administrateur crée les utilisateurs et les rôles, choisit les menus accessibles, attribue les droits par type de document et fixe les niveaux de confidentialité. Les référentiels se modifient en place, avec confirmation avant toute suppression.",
      features: [
        { title: "Rôles et menus", text: "Chaque rôle détermine ce que l'utilisateur voit dans le menu." },
        { title: "Droits par type et par document", text: "Consultation, modification, administration, archivistique." },
        { title: "Confidentialité", text: "Niveaux ordonnés et habilitation de chaque utilisateur." },
      ],
    },
  ],
  en: [
    {
      id: "directeur",
      label: "Management",
      headline: "Steer document activity without chasing information.",
      pitch:
        "A customizable dashboard: mail flow, overdue items by deadline stage, workload per officer and department, archive breakdown. Role-based rights and an audit log keep you in control, with exports to Excel, CSV, PDF or Word.",
      features: [
        { title: "Dashboard", text: "Mail in progress, overdue items and archived holdings on one screen." },
        { title: "Roles & permissions", text: "Everyone sees only the screens and documents that concern them." },
        { title: "Audit log", text: "Who did what, when, and to which record." },
      ],
    },
    {
      id: "archiviste",
      label: "Archivist",
      headline: "Document lifecycles under control.",
      pitch:
        "Classification plan, folders, retention rules, expired retention periods, purging and document lending: the archivist applies the archiving policy from a single place, with a trace of every operation.",
      features: [
        { title: "DUA & final fate", text: "Retention rule per type, deadlines and destruction mode." },
        { title: "Tracked purging", text: "Documents past their deadline are declared purged, with history." },
        { title: "Document lending", text: "Loans with reason, borrower, duration and return tracking." },
      ],
    },
    {
      id: "numerisation",
      label: "Scanning clerk",
      headline: "From paper batch to indexed document.",
      pitch:
        "The clerk scans, uploads the batch (merged into a single document, with no OCR or splitting), then indexes manually: metadata fields adapted to the type, shared fields applied in one go, validation of one document or the entire batch.",
      features: [
        { title: "A4 QR slip sheets", text: "Paper markers by type, classification plan or folder, plus a blank separator." },
        { title: "Batch acquisition", text: "Large batches sent in chunks, processing follow-up and retry on failure." },
        { title: "Guided indexing", text: "PDF viewer, dynamic fields and an “unsaved changes” guard." },
      ],
    },
    {
      id: "bureau-ordre",
      label: "Mail registry",
      headline: "Every letter received, registered and assigned.",
      pitch:
        "The scan arrives from the workstation scanning agent, the letter is registered with its automatic number and correspondents, then assigned to departments with the right assignment type. Optional AI extraction can pre-fill the fields.",
      features: [
        { title: "Automatic numbering", text: "Dedicated numbering for incoming mail and per outgoing mail type." },
        { title: "Scanned documents", text: "Queue of received scans, registered in one click (PDF, JPG, PNG, TIFF)." },
        { title: "Assignments", text: "DG approval, for follow-up, Management approval, copied." },
      ],
    },
    {
      id: "agent",
      label: "Case handler",
      headline: "Your signing tray, your deadlines.",
      pitch:
        "The officer finds in their workbox the mail entrusted for handling, reply or opinion, with its deadlines. Reminders alert them before it is late, and every action is time-stamped in the mail's log.",
      features: [
        { title: "Workbox", text: "Assigned mail to handle, answer or approve." },
        { title: "Deadline reminders", text: "D-7, D-3, D-1, D0 stages, then overdue, in the app and by email." },
        { title: "Assignment sheet", text: "Viewable and exportable as PDF." },
      ],
    },
    {
      id: "demandeur",
      label: "Requester",
      headline: "The documents they need, when they are entitled to them.",
      pitch:
        "The requester searches the archive for whatever their clearance level allows, consults the documents the archivist has lent to them and follows their return.",
      features: [
        { title: "Full-text search", text: "Across title, reference and OCR text, according to their rights." },
        { title: "My lent documents", text: "What was handed over to them, with the expected return." },
        { title: "History", text: "Completed communications, read-only." },
      ],
    },
    {
      id: "administrateur",
      label: "Administrator",
      headline: "Rights and reference data, under control.",
      pitch:
        "The administrator creates users and roles, chooses accessible menus, grants rights per document type and sets confidentiality levels. Reference tables are edited in place, with confirmation before any deletion.",
      features: [
        { title: "Roles & menus", text: "Each role determines what the user sees in the menu." },
        { title: "Rights per type and per document", text: "Read, edit, administer, archival." },
        { title: "Confidentiality", text: "Ordered levels and clearance for every user." },
      ],
    },
  ],
};

// Aucun tarif n'est affiché sur l'accueil : voir src/lib/pricing.ts (sur devis)

// Les tarifs sont dans src/lib/pricing.ts

export type NavChild = { label: string; href: string; text: string };
export type NavLink = {
  label: string;
  /** Adresse du libellé lui-même (clic sur « Produit », « Comparatif »…) */
  href: string;
  /** Sous-menu : ouvert au survol sur ordinateur, en accordéon sur mobile */
  children?: NavChild[];
  /** Lien mis en avant en bas du sous-menu */
  footer?: { label: string; href: string };
  /** Sous-menu sur deux colonnes (listes longues) */
  wide?: boolean;
  /** Colonne du pied de page : « Produit » par défaut */
  footerColumn?: "resources";
};

// Adresses sans préfixe de langue : SmartLink les localise.
// La FAQ n'existe qu'en français : absente du menu anglais (le wiki est bilingue).
export const navLinks: Record<Locale, NavLink[]> = {
  fr: [
    {
      label: "Produit",
      href: "#top",
      children: [
        { label: "Fonctionnalités", href: "#top", text: "Docu-Archives et Docu-Courriers en un coup d'œil" },
        { label: "Rôles", href: "#roles", text: "Une interface pour chaque métier de l'organisation" },
        { label: "Écosystème", href: "#ecosysteme", text: "Numérisation, archives et courrier reliés" },
        { label: "Wiki des fonctionnalités", href: "/wiki", text: "Chaque fonction détaillée, écran par écran" },
      ],
    },
    {
      label: "Comparatif",
      href: comparatifHref(),
      wide: true,
      children: domains.map((d) => ({ label: d.label.fr, href: comparatifHref(d.id), text: d.pitch.fr })),
      footer: { label: "Voir tout le comparatif, avec les sources", href: comparatifHref() },
    },
    {
      label: "Ressources",
      href: "/wiki",
      footerColumn: "resources",
      children: [
        { label: "Wiki des fonctionnalités", href: "/wiki", text: "Tout ce que fait DocuPro, fonction par fonction" },
        { label: "Outils gratuits", href: "/outils", text: "Outils pratiques pour vos archives et votre courrier" },
        { label: "Blog", href: "/blog", text: "Conseils et méthodes pour l'archivage et la gestion du courrier" },
        { label: "Guides", href: "/guides", text: "Guides pratiques pour archiver et organiser le courrier" },
        { label: "Événements", href: "/evenements", text: "Rencontres et démonstrations DocuPro" },
        { label: "FAQ", href: "/faq", text: "Les réponses aux questions fréquentes" },
        { label: "Historique des versions", href: "/versions", text: "Les nouveautés de DocuPro, version par version" },
        { label: "Contact", href: "/contact", text: "Parler à l'équipe, réserver une démonstration" },
      ],
    },
    { label: "Événements", href: "/evenements" },
    { label: "Tarifs", href: "/tarifs" },
  ],
  en: [
    {
      label: "Product",
      href: "#top",
      children: [
        { label: "Features", href: "#top", text: "Docu-Archives and Docu-Courriers at a glance" },
        { label: "Roles", href: "#roles", text: "An interface for every job in the organization" },
        { label: "Ecosystem", href: "#ecosysteme", text: "Scanning, archives and mail, connected" },
        { label: "Feature wiki", href: "/wiki", text: "Everything DocuPro does, feature by feature" },
      ],
    },
    {
      label: "Comparison",
      href: comparatifHref(),
      wide: true,
      children: domains.map((d) => ({ label: d.label.en, href: comparatifHref(d.id), text: d.pitch.en })),
      footer: { label: "See the full comparison, with sources", href: comparatifHref() },
    },
    {
      label: "Resources",
      href: "/outils",
      footerColumn: "resources",
      children: [
        { label: "Feature wiki", href: "/wiki", text: "Everything DocuPro does, feature by feature" },
        { label: "Free tools", href: "/outils", text: "Practical tools for your archives and mail" },
        { label: "Blog", href: "/blog", text: "Tips and methods for archiving and mail management" },
        { label: "Version history", href: "/versions", text: "What's new in DocuPro, release by release" },
        { label: "Contact", href: "/contact", text: "Talk to the team, book a demo" },
      ],
    },
    { label: "Pricing", href: "/tarifs" },
  ],
};

type FooterLink = { label: string; href: string };

/**
 * Colonnes « Produit » et « Ressources » du pied de page : le menu à plat, sans doublon ni Contact (colonne « Entreprise »).
 * Les ressources passent en premier : un lien présent dans les deux menus (le wiki) reste dans « Ressources ».
 */
export const footerColumns = (locale: Locale): { product: FooterLink[]; resources: FooterLink[] } => {
  const seen = new Set<string>(["/contact"]);
  const flatten = (links: NavLink[]) =>
    links
      .flatMap((l): FooterLink[] => (l.footer ? [{ label: l.label, href: l.href }] : (l.children ?? [l]).map(({ label, href }) => ({ label, href }))))
      .filter((l) => !seen.has(l.href) && seen.add(l.href));
  const resources = flatten(navLinks[locale].filter((l) => l.footerColumn === "resources"));
  const product = flatten(navLinks[locale].filter((l) => l.footerColumn !== "resources"));
  return { product, resources };
};
