// Logique pure de la feuille d'intercalaires à QR : références, découpage en pages, validation.
// Aucun import React ni alias "@/" : le fichier est testable directement par `node --test`.

/** Limites d'interface (techniques, pour garder un PDF et un aperçu fluides dans le navigateur). */
export const DIVIDER_MIN_COUNT = 1;
export const DIVIDER_MAX_COUNT = 200;
export const DIVIDER_MAX_PAD = 10;
export const DIVIDER_MAX_START = 999_999_999;
/** Longueur maximale du contenu du QR (après application du motif et du préfixe libre) : au-delà, le QR devient trop dense à imprimer et à lire. */
export const DIVIDER_MAX_QR_LENGTH = 300;

export type PerPage = 1 | 2 | 4;
export const PER_PAGE_OPTIONS: readonly PerPage[] = [1, 2, 4];

export type DividerOptions = {
  prefix: string;
  start: number;
  count: number;
  /** Largeur minimale du numéro (zéros de remplissage). 0 = aucun remplissage. */
  pad: number;
  /** Modèle du contenu du QR, avec le jeton {ref}. */
  qrPattern: string;
  /** Texte libre placé avant le contenu du QR (par exemple une adresse). */
  urlPrefix: string;
};

export const DEFAULT_QR_PATTERN = "{ref}";

export type DividerIssue = "count" | "start" | "pad" | "pattern" | "qr-too-long" | "empty-ref";

function toInt(n: number): number {
  return Number.isFinite(n) ? Math.trunc(n) : 0;
}

export function clampCount(n: number): number {
  return Math.min(DIVIDER_MAX_COUNT, Math.max(DIVIDER_MIN_COUNT, toInt(n)));
}

export function clampPad(n: number): number {
  return Math.min(DIVIDER_MAX_PAD, Math.max(0, toInt(n)));
}

/** Référence d'un intercalaire : préfixe tel que saisi + numéro rempli de zéros. */
export function buildRef(prefix: string, n: number, pad: number): string {
  return `${prefix}${String(Math.max(0, toInt(n))).padStart(clampPad(pad), "0")}`;
}

/** Liste des références (le nombre est borné, le numéro de départ ne descend pas sous 0). */
export function buildRefs(o: Pick<DividerOptions, "prefix" | "start" | "count" | "pad">): string[] {
  const start = Math.max(0, toInt(o.start));
  return Array.from({ length: clampCount(o.count) }, (_, i) => buildRef(o.prefix, start + i, o.pad));
}

/** Contenu encodé dans le QR : préfixe libre + modèle où {ref} est remplacé par la référence. */
export function qrContent(pattern: string, ref: string, urlPrefix = ""): string {
  const p = pattern.trim() ? pattern : DEFAULT_QR_PATTERN;
  return `${urlPrefix.trim()}${p.split("{ref}").join(ref)}`;
}

export function validateDividers(o: DividerOptions): DividerIssue[] {
  const issues: DividerIssue[] = [];
  if (!Number.isInteger(o.count) || o.count < DIVIDER_MIN_COUNT || o.count > DIVIDER_MAX_COUNT) issues.push("count");
  if (!Number.isInteger(o.start) || o.start < 0 || o.start > DIVIDER_MAX_START) issues.push("start");
  if (!Number.isInteger(o.pad) || o.pad < 0 || o.pad > DIVIDER_MAX_PAD) issues.push("pad");
  if (o.qrPattern.trim() && !o.qrPattern.includes("{ref}")) issues.push("pattern");
  if (
    !issues.includes("count") &&
    !issues.includes("start") &&
    !issues.includes("pad") &&
    buildRefs(o).some((r) => qrContent(o.qrPattern, r, o.urlPrefix).length > DIVIDER_MAX_QR_LENGTH)
  ) {
    issues.push("qr-too-long");
  }
  if (!o.prefix.trim() && o.pad === 0 && o.start === 0 && !o.qrPattern.trim()) issues.push("empty-ref");
  return issues;
}

/** Découpe une liste en pages de `perPage` éléments (la dernière peut être incomplète). */
export function paginate<T>(items: readonly T[], perPage: PerPage): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += perPage) pages.push(items.slice(i, i + perPage));
  return pages;
}

export function pageCount(total: number, perPage: PerPage): number {
  return total <= 0 ? 0 : Math.ceil(total / perPage);
}

export type CellRect = { x: number; y: number; w: number; h: number };

/** Cases d'une page A4 portrait (mm) : 1 = pleine page, 2 = deux bandes, 4 = grille 2 x 2. */
export function cellRects(perPage: PerPage, margin = 10): CellRect[] {
  const W = 210 - 2 * margin;
  const H = 297 - 2 * margin;
  if (perPage === 1) return [{ x: margin, y: margin, w: W, h: H }];
  if (perPage === 2) {
    const h = H / 2;
    return [0, 1].map((r) => ({ x: margin, y: margin + r * h, w: W, h }));
  }
  const w = W / 2;
  const h = H / 2;
  return [0, 1, 2, 3].map((i) => ({ x: margin + (i % 2) * w, y: margin + Math.floor(i / 2) * h, w, h }));
}
