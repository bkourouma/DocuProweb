// Offres DocuPro : aucune grille publique. Les offres sont décrites par périmètre fonctionnel et
// chiffrées sur devis, après démonstration et cadrage. Aucun prix, SLA, engagement ou condition
// n'est publié ici : tout ce qui n'est pas documenté est « à confirmer lors de la démonstration ».
// Source fonctionnelle : documentation de l'application (vue d'ensemble, déploiement, connecteurs).
// Le français fait foi (repris tel quel par l'assistant) ; l'anglais est une surcouche des textes affichés.

import type { Locale } from "./i18n";

/** Tolérance transitoire pour wiki/landings en cours de réécriture : d'anciens identifiants y subsistent. */
export type PackId = "archives" | "courriers" | "archives-courriers" | (string & {});

export type Pack = {
  id: PackId;
  name: string;
  audience: string;
  /** null = sur devis (aucun prix public) */
  monthly: number | null;
  included: string;
  extension: string;
  /** null = sur devis */
  setup: number | null;
  /** périmètre inclus, tiré de la documentation de l'application */
  highlights: string[];
  /** précision à rappeler sur la carte */
  limit?: string;
  featured?: boolean;
  /** false = offre masquée sur le site et pour l'assistant */
  available: boolean;
};

/** @deprecated Plus de facturation annuelle publiée ; valeur neutre conservée pour la compatibilité. */
export const ANNUAL_MONTHS = 12;

/** Mention affichée à la place d'un prix */
export const quoteLabel: Record<Locale, string> = { fr: "Sur devis", en: "On quote" };

/** À reprendre partout où un point n'est pas documenté */
export const toConfirm: Record<Locale, string> = {
  fr: "à confirmer lors de la démonstration",
  en: "to be confirmed during the demo",
};

export const packs: Pack[] = [
  {
    id: "archives",
    name: "Docu-Archives",
    audience: "Organisations qui numérisent, classent et conservent un fonds documentaire",
    monthly: null,
    setup: null,
    included: "Numérisation par lots, recherche, cycle de vie et communication de documents",
    extension: "Dimensionnement, déploiement et options : sur devis, après cadrage",
    available: true,
    highlights: [
      "Intercalaires à QR code : repères papier à générer et imprimer",
      "Acquisition par lot : fusion des PDF en un document, indexation manuelle et validation",
      "Recherche plein texte et filtres combinés, export Excel, CSV, PDF et Word",
      "Cycle de vie : DUA, sort final, épuration",
      "Prêt et communication de documents, avec historique",
      "Plan de classement, dossiers, types de documents et métadonnées paramétrables",
    ],
  },
  {
    id: "courriers",
    name: "Docu-Courriers",
    audience: "Organisations qui gèrent un bureau d'ordre et le circuit de leur courrier",
    monthly: null,
    setup: null,
    included: "Bureau d'ordre, imputation, parapheur, échéances, validation et décharges",
    extension: "Dimensionnement, déploiement et options : sur devis, après cadrage",
    available: true,
    highlights: [
      "Enregistrement du courrier arrivée et départ, numérotation de référence",
      "Imputation, parapheur et suivi des échéances avec rappels",
      "Validation, traitement et intégration des décharges",
      "Documents scannés alimentés par le scan-agent ou par dépôt manuel",
      "Recherche du fonds courrier traité et archivé",
      "Tableau de bord courrier personnalisable",
    ],
  },
  {
    id: "archives-courriers",
    name: "Docu-Archives + Docu-Courriers",
    audience: "Organisations qui veulent archives et courrier dans une seule interface",
    monthly: null,
    setup: null,
    featured: true,
    included: "Tout le périmètre Docu-Archives et Docu-Courriers",
    extension: "Dimensionnement, déploiement et options : sur devis, après cadrage",
    available: true,
    highlights: [
      "Tout Docu-Archives : intercalaires QR, acquisition par lot, recherche, export, cycle de vie, communication",
      "Tout Docu-Courriers : bureau d'ordre, imputation, parapheur, échéances, validation, décharges",
      "Une seule interface, des droits d'accès par rôle communs",
    ],
    limit: "Les conditions de la combinaison des deux domaines sont à confirmer lors de la démonstration.",
  },
];

/** Offres actuellement présentées (affichées sur le site et connues de l'assistant) */
export const activePacks = packs.filter((p) => p.available);

/** Textes anglais des offres (l'état de disponibilité reste celui de la version française) */
export const packsEnText: Record<string, Pick<Pack, "name" | "audience" | "included" | "extension" | "highlights" | "limit">> = {
  archives: {
    name: "Docu-Archives",
    audience: "Organizations that scan, classify and keep a document collection",
    included: "Batch scanning, search, document lifecycle and document lending",
    extension: "Sizing, deployment and options: on quote, after scoping",
    highlights: [
      "QR-code divider sheets: paper markers to generate and print",
      "Batch acquisition: PDFs merged into one document, manual indexing and validation",
      "Full-text search and combined filters, export to Excel, CSV, PDF and Word",
      "Lifecycle: retention period (DUA), final disposition, purge",
      "Document lending and release, with history",
      "Configurable classification plan, folders, document types and metadata",
    ],
  },
  courriers: {
    name: "Docu-Courriers",
    audience: "Organizations that run a mail registry and the circuit of their mail",
    included: "Mail registry, assignment, signing folder, due dates, validation and discharges",
    extension: "Sizing, deployment and options: on quote, after scoping",
    highlights: [
      "Incoming and outgoing mail registration, reference numbering",
      "Assignment, signing folder and due-date tracking with reminders",
      "Validation, processing and integration of discharges",
      "Scanned documents fed by the scan agent or by manual upload",
      "Search of the processed and archived mail collection",
      "Customizable mail dashboard",
    ],
  },
  "archives-courriers": {
    name: "Docu-Archives + Docu-Courriers",
    audience: "Organizations that want archives and mail in a single interface",
    included: "The full Docu-Archives and Docu-Courriers scope",
    extension: "Sizing, deployment and options: on quote, after scoping",
    highlights: [
      "All of Docu-Archives: QR dividers, batch acquisition, search, export, lifecycle, lending",
      "All of Docu-Courriers: mail registry, assignment, signing folder, due dates, validation, discharges",
      "One interface, shared role-based access rights",
    ],
    limit: "Terms for combining the two domains are to be confirmed during the demo.",
  },
};

export const packsByLocale: Record<Locale, Pack[]> = {
  fr: packs,
  en: packs.map((p) => ({ ...p, ...packsEnText[p.id] })),
};

/** Offres présentées dans la langue voulue */
export const getActivePacks = (locale: Locale) => packsByLocale[locale].filter((p) => p.available);

/* ------------------------------------------------------------------ dimensionnement */

export type SizingCriterion = { title: string; text: string };

/** Critères qualitatifs qui servent à établir le devis (aucun seuil ni chiffre publié) */
export const sizingCriteria: Record<Locale, SizingCriterion[]> = {
  fr: [
    { title: "Utilisateurs et profils", text: "Nombre d'utilisateurs et rôles à prévoir (administrateurs, agents de numérisation, archivistes, gestionnaires de courrier, lecteurs). Les droits s'attribuent par rôle." },
    { title: "Volumétrie", text: "Documents et pages à numériser, fonds existant à reprendre, courriers traités par la structure." },
    { title: "Hébergement", text: "Serveur chez le client, sous Windows ou avec Docker : documenté. Hébergement par DocuPro : à confirmer lors de la démonstration." },
    { title: "Scanners et postes de numérisation", text: "Le scan-agent, installé sur un poste de numérisation, surveille un dossier et transmet les fichiers. Le parc de scanners et de postes est à préciser au cadrage." },
    { title: "Intégrations", text: "Connecteurs documentés : dossier surveillé, messagerie IMAP, Google Drive, OneDrive/SharePoint, Outlook, WhatsApp Business. Ceux à mettre en place sont à confirmer au cadrage." },
    { title: "Reprise de fonds existants", text: "Étendue et état des fonds papier ou numériques à intégrer, plan de classement existant, métadonnées à reprendre." },
  ],
  en: [
    { title: "Users and profiles", text: "Number of users and roles to plan for (administrators, scanning operators, archivists, mail handlers, readers). Access rights are assigned by role." },
    { title: "Volume", text: "Documents and pages to scan, existing collection to take over, mail handled by the organization." },
    { title: "Hosting", text: "Server at the customer's site, on Windows or with Docker: documented. Hosting by DocuPro: to be confirmed during the demo." },
    { title: "Scanners and scanning workstations", text: "The scan agent, installed on a scanning workstation, watches a folder and forwards files. The scanner and workstation fleet is to be specified during scoping." },
    { title: "Integrations", text: "Documented connectors: watched folder, IMAP mailbox, Google Drive, OneDrive/SharePoint, Outlook, WhatsApp Business. Which ones to set up is to be confirmed during scoping." },
    { title: "Takeover of existing collections", text: "Scope and state of the paper or digital collections to bring in, existing classification plan, metadata to carry over." },
  ],
};

/* ------------------------------------------------------------------ couverture fonctionnelle */

/**
 * Couverture fonctionnelle : [domaine, Docu-Archives, Docu-Courriers, Docu-Archives + Docu-Courriers].
 * « live: false » = domaine non documenté en production, jamais affiché.
 */
type Cells = [boolean, boolean, boolean];
const coverageAll: { label: string; en: string; cells: Cells; live: boolean }[] = [
  { label: "Intercalaires à QR code", en: "QR-code divider sheets", cells: [true, false, true], live: true },
  { label: "Acquisition par lot", en: "Batch acquisition", cells: [true, false, true], live: true },
  { label: "Indexation par métadonnées paramétrables", en: "Indexing with configurable metadata", cells: [true, false, true], live: true },
  { label: "Recherche plein texte du fonds documentaire", en: "Full-text search of the document collection", cells: [true, false, true], live: true },
  { label: "Export Excel, CSV, PDF et Word", en: "Export to Excel, CSV, PDF and Word", cells: [true, false, true], live: true },
  { label: "Cycle de vie : DUA, sort final, épuration", en: "Lifecycle: retention period (DUA), final disposition, purge", cells: [true, false, true], live: true },
  { label: "Prêt et communication de documents", en: "Document lending and release", cells: [true, false, true], live: true },
  { label: "Intégrité et scellement des documents", en: "Document integrity and sealing", cells: [true, false, true], live: true },
  { label: "Enregistrement du courrier arrivée et départ", en: "Incoming and outgoing mail registration", cells: [false, true, true], live: true },
  { label: "Imputation et parapheur", en: "Assignment and signing folder", cells: [false, true, true], live: true },
  { label: "Échéances et rappels automatiques", en: "Due dates and automatic reminders", cells: [false, true, true], live: true },
  { label: "Validation, traitement et décharges", en: "Validation, processing and discharges", cells: [false, true, true], live: true },
  { label: "Documents scannés via scan-agent ou dépôt manuel", en: "Scanned documents via scan agent or manual upload", cells: [false, true, true], live: true },
  { label: "Recherche du fonds courrier", en: "Mail collection search", cells: [false, true, true], live: true },
  { label: "Extraction IA optionnelle des champs d'un courrier", en: "Optional AI extraction of mail fields", cells: [false, true, true], live: true },
  { label: "Droits d'accès par rôle", en: "Role-based access rights", cells: [true, true, true], live: true },
  { label: "Droits par type de document, par document et niveaux de confidentialité", en: "Rights by document type, by document and confidentiality levels", cells: [true, false, true], live: true },
  { label: "Notifications dans l'application et par e-mail (si messagerie configurée)", en: "In-app and email notifications (if mail is configured)", cells: [false, true, true], live: true },
  { label: "Journaux d'audit", en: "Audit logs", cells: [true, true, true], live: true },
  { label: "Tableaux de bord personnalisables", en: "Customizable dashboards", cells: [true, true, true], live: true },
];

const liveRows = coverageAll.filter((r) => r.live);
const activeIdx = packs.map((p, i) => (p.available ? i : -1)).filter((i) => i >= 0);

/** Lignes du tableau comparatif, limitées aux domaines documentés et aux offres présentées */
export const coverage: [string, ...boolean[]][] = liveRows.map((r) => [r.label, ...activeIdx.map((i) => r.cells[i])]);

/** Même tableau, libellés dans la langue voulue */
export const coverageByLocale: Record<Locale, [string, ...boolean[]][]> = {
  fr: coverage,
  en: liveRows.map((r) => [r.en, ...activeIdx.map((i) => r.cells[i])]),
};

/* ------------------------------------------------------------------ options et règles */

/** Options, toutes sur devis. Affichées sous les offres et connues de l'assistant. */
export const extensions: { name: Record<Locale, string>; price: Record<Locale, string>; note: Record<Locale, string> }[] = [
  {
    name: { fr: "Déploiement sur serveur client", en: "Deployment on the customer's server" },
    price: { fr: "Sur devis", en: "On quote" },
    note: {
      fr: "Installation sur un serveur Windows ou avec Docker, chez le client. Hébergement par DocuPro : à confirmer lors de la démonstration.",
      en: "Installation on a Windows server or with Docker, at the customer's site. Hosting by DocuPro: to be confirmed during the demo.",
    },
  },
  {
    name: { fr: "Formation", en: "Training" },
    price: { fr: "Sur devis", en: "On quote" },
    note: {
      fr: "Prise en main par profil d'utilisateur. Format et durée : à confirmer lors de la démonstration.",
      en: "Hands-on training by user profile. Format and length: to be confirmed during the demo.",
    },
  },
  {
    name: { fr: "Migration de fonds (reprise de l'existant)", en: "Collection migration (takeover of existing data)" },
    price: { fr: "Sur devis", en: "On quote" },
    note: {
      fr: "Reprise de fonds papier ou numériques existants. Périmètre et méthode : à confirmer lors de la démonstration.",
      en: "Takeover of existing paper or digital collections. Scope and method: to be confirmed during the demo.",
    },
  },
  {
    name: { fr: "Accompagnement de mise en route", en: "Onboarding support" },
    price: { fr: "Sur devis", en: "On quote" },
    note: {
      fr: "Paramétrage initial (plan de classement, types de documents, rôles) et démarrage. Contenu : à confirmer lors de la démonstration.",
      en: "Initial setup (classification plan, document types, roles) and kick-off. Content: to be confirmed during the demo.",
    },
  },
];

/** Règles commerciales affichées sous les offres et reprises par l'assistant */
export const commercialRules: Record<Locale, string[]> = {
  fr: [
    "Pas de prix public : chaque offre fait l'objet d'un devis.",
    "Le devis est établi après une démonstration et un cadrage de votre besoin.",
    "Le périmètre retenu est confirmé par écrit avant tout engagement.",
    "Conditions de facturation, durée et modalités de support : à confirmer lors de la démonstration.",
  ],
  en: [
    "No public pricing: each offer is quoted individually.",
    "The quote is drawn up after a demo and a scoping of your needs.",
    "The agreed scope is confirmed in writing before any commitment.",
    "Billing terms, duration and support arrangements: to be confirmed during the demo.",
  ],
};

/**
 * Offre schema.org d'un pack. Aucun prix public : `price` et `priceSpecification` ne sont émis que si le pack
 * porte un montant (monthly non nul). `description` et `url` sont fournis par l'appelant (langue, domaine).
 */
export function offerJsonLd(p: Pack, description: string, url: string) {
  return {
    "@type": "Offer",
    name: p.name,
    description,
    ...(p.monthly !== null && {
      price: p.monthly,
      priceCurrency: "XOF",
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.monthly, priceCurrency: "XOF", unitCode: "MON", valueAddedTaxIncluded: false },
    }),
    url,
    availability: "https://schema.org/InStock",
  };
}
