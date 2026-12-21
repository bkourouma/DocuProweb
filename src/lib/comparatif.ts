// Comparatif « DocuPro face aux approches courantes ».
// Les lignes sont rédigées à la main à partir de la documentation fonctionnelle de DocuPro (comparatif-data.ts,
// traduction dans comparatif-data.en.ts). Les quatre autres colonnes décrivent des approches, pas des produits :
// des tendances générales, à valider en démonstration. Vérifier la traduction : node scripts/check-comparatif-en.mjs

import { compareRows } from "./comparatif-data";
import { compareRowsEn } from "./comparatif-data.en";
import type { DomainId } from "./comparatif-domains";
import type { Locale } from "./i18n";

/** couvert, partiel (ou « selon le produit »), non couvert. */
export type Status = "oui" | "partiel" | "non";

export type CompareRow = {
  domain: DomainId;
  feature: string;
  /** DocuPro, dossiers partagés + Excel, GED générique, SAE spécialisé, solution papier */
  statuses: [Status, Status, Status, Status, Status];
  note: string;
};

type Bilingual = { fr: string; en: string };

/** Les cinq colonnes. Couleurs neutres, hors marques tierces ; seule la première reprend la couleur de la charte. */
export const products: readonly { id: string; name: Bilingual; short: Bilingual; color: string }[] = [
  { id: "docupro", name: { fr: "DocuPro", en: "DocuPro" }, short: { fr: "DocuPro", en: "DocuPro" }, color: "#5B5BF7" },
  { id: "partages", name: { fr: "Dossiers partagés + Excel", en: "Shared folders + Excel" }, short: { fr: "Partagés + Excel", en: "Shared + Excel" }, color: "#64748B" },
  { id: "ged", name: { fr: "GED générique", en: "Generic DMS" }, short: { fr: "GED générique", en: "Generic DMS" }, color: "#0D9488" },
  { id: "sae", name: { fr: "SAE spécialisé", en: "Specialised archiving system" }, short: { fr: "SAE spécialisé", en: "Archiving system" }, color: "#B7791F" },
  { id: "papier", name: { fr: "Solution papier", en: "Paper-based" }, short: { fr: "Papier", en: "Paper" }, color: "#A8A29E" },
];

export { comparatifHref, domains, type DomainId } from "./comparatif-domains";

type StatusInfo = { label: string; short: string; hint: string };

/** Libellés des statuts par langue : `statusMeta[locale][status]`. */
export const statusMeta: Record<Locale, Record<Status, StatusInfo>> = {
  fr: {
    oui: { label: "Couvert", short: "Couvert", hint: "Fonction présente. Pour DocuPro : décrite dans sa documentation fonctionnelle. Pour une approche : ce qu'elle fait typiquement." },
    partiel: { label: "Partiel", short: "Partiel", hint: "Fonction partielle, manuelle, ou variable selon le produit." },
    non: { label: "Non couvert", short: "Non", hint: "Fonction généralement absente de cette approche." },
  },
  en: {
    oui: { label: "Covered", short: "Covered", hint: "Feature present. For DocuPro: described in its functional documentation. For an approach: what it typically does." },
    partiel: { label: "Partial", short: "Partial", hint: "Partial or manual feature, or one that varies by product." },
    non: { label: "Not covered", short: "No", hint: "Feature generally absent from this approach." },
  },
};

/** Lignes en français (ordre et statuts identiques dans les deux langues). */
export const rows = compareRows;

export const rowsFor = (locale: Locale): CompareRow[] => (locale === "en" ? compareRowsEn : compareRows);

export const rowsOf = (domain: DomainId, locale: Locale = "fr") => rowsFor(locale).filter((r) => r.domain === domain);

/**
 * Nombre de fonctions « couvertes » par DocuPro (comptage réel des lignes).
 * Seule DocuPro est chiffrée : les lignes viennent de ses fonctions, les autres colonnes sont des tendances.
 */
export function docuproScore(list: CompareRow[] = rows) {
  return list.filter((r) => r.statuses[0] === "oui").length;
}

/** Statuts d'une approche (index de `products`) sur un ensemble de lignes : pour afficher des pastilles, jamais un total. */
export const statusesOf = (list: CompareRow[], index: number): Status[] => list.map((r) => r.statuses[index]);

/** Couvert par DocuPro et par aucune des quatre autres approches : aucune n'a « couvert » (un « partiel » n'enlève pas l'exclusivité). */
export const isExclusive = (r: CompareRow) => r.statuses[0] === "oui" && r.statuses.slice(1).every((s) => s !== "oui");
