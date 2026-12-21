/**
 * Logique pure de l'estimateur de volumétrie de numérisation.
 * Aucune dépendance (ni React, ni alias) : testable avec `node --test`.
 * Seules des définitions techniques sont codées (profondeur de bits, pouces, formats ISO) ;
 * résolution, taux de compression, surcoût, capacité et cadence sont toujours saisis.
 */

export type ColorMode = "bw" | "gray" | "color";
export type PageFormat = "A4" | "A3" | "A5" | "custom";

/** Bits par pixel : définitions techniques (1 bit, 8 bits, 3 × 8 bits). */
export const BITS_PER_PIXEL: Record<ColorMode, number> = { bw: 1, gray: 8, color: 24 };

/** Dimensions des formats ISO 216 en millimètres (largeur, hauteur). */
export const PAGE_SIZES_MM: Record<Exclude<PageFormat, "custom">, { w: number; h: number }> = {
  A4: { w: 210, h: 297 },
  A3: { w: 297, h: 420 },
  A5: { w: 148, h: 210 },
};

export const MM_PER_INCH = 25.4;

/** Pixels d'une page : chaque côté est arrondi à l'entier le plus proche. */
export function pixelsPerPage(widthMm: number, heightMm: number, dpi: number) {
  const w = Math.round((widthMm / MM_PER_INCH) * dpi);
  const h = Math.round((heightMm / MM_PER_INCH) * dpi);
  return { w, h, total: w * h };
}

export const BYTE_UNITS = ["o", "Ko", "Mo", "Go", "To"] as const;

/** Convertit des octets dans l'unité la plus lisible (base 1024 : 1 Ko = 1024 o). */
export function formatBytes(bytes: number): { value: number; unit: (typeof BYTE_UNITS)[number] } {
  if (!Number.isFinite(bytes) || bytes < 0) return { value: 0, unit: "o" };
  let value = bytes;
  let i = 0;
  while (value >= 1024 && i < BYTE_UNITS.length - 1) {
    value /= 1024;
    i++;
  }
  return { value, unit: BYTE_UNITS[i] };
}

export const bytesToGo = (bytes: number) => bytes / 1024 ** 3;

export type VolumetryInput = {
  /** Total de pages saisi directement (> 0) ; sinon documents × pages moyennes. */
  directPages: number;
  documents: number;
  pagesPerDocument: number;
  dpi: number;
  colorMode: ColorMode;
  pageFormat: PageFormat;
  customWidthMm: number;
  customHeightMm: number;
  /** « compressed » : on divise la taille brute par le taux saisi ; « raw » : non compressé indicatif. */
  output: "raw" | "compressed";
  /** Facteur de réduction saisi (1 = aucune compression). */
  compressionRatio: number;
  /** Surcoût OCR/texte en % de la taille (0 par défaut). */
  ocrPct: number;
  /** Capacité d'un support en Go (0 = non renseignée). */
  mediaCapacityGo: number;
  /** Cadence en pages/minute (0 = non renseignée). */
  pagesPerMinute: number;
  /** Heures de numérisation par jour (0 = non renseigné). */
  hoursPerDay: number;
};

/* Bornes de l'interface (limites techniques de saisie, pas des recommandations). */
export const DPI_MIN = 1;
export const DPI_MAX = 1200;
export const MAX_DOCUMENTS = 10_000_000;
export const MAX_PAGES_PER_DOCUMENT = 100_000;
export const MAX_TOTAL_PAGES = 1_000_000_000;
export const MAX_DIMENSION_MM = 5000;
export const MAX_COMPRESSION_RATIO = 1000;
export const MAX_OCR_PCT = 1000;

export type VolumetryWarning =
  | { code: "dpi-range"; min: number; max: number }
  | { code: "pages-capped"; max: number }
  | { code: "dimensions-capped"; max: number }
  | { code: "ratio-low" }
  | { code: "ratio-capped"; max: number }
  | { code: "ocr-capped"; max: number };

export type VolumetryResult = {
  pages: number;
  widthMm: number;
  heightMm: number;
  dpiApplied: number;
  px: { w: number; h: number; total: number };
  bitsPerPixel: number;
  rawBytesPerPage: number;
  ratioApplied: number;
  bytesPerPage: number;
  imageBytes: number;
  ocrBytes: number;
  totalBytes: number;
  media: number | null;
  minutes: number | null;
  hours: number | null;
  days: number | null;
  warnings: VolumetryWarning[];
};

const num = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
const cap = (n: number, max: number) => Math.min(num(n), max);

export function totalPages(i: Pick<VolumetryInput, "directPages" | "documents" | "pagesPerDocument">): number {
  const direct = cap(i.directPages, MAX_TOTAL_PAGES);
  if (direct > 0) return direct;
  return Math.min(cap(i.documents, MAX_DOCUMENTS) * cap(i.pagesPerDocument, MAX_PAGES_PER_DOCUMENT), MAX_TOTAL_PAGES);
}

export function pageDimensions(i: Pick<VolumetryInput, "pageFormat" | "customWidthMm" | "customHeightMm">) {
  if (i.pageFormat === "custom") return { w: cap(i.customWidthMm, MAX_DIMENSION_MM), h: cap(i.customHeightMm, MAX_DIMENSION_MM) };
  return PAGE_SIZES_MM[i.pageFormat];
}

/** Avertissements de saisie hors bornes ; les calculs restent définis (valeurs ramenées dans les bornes). */
export function volumetryWarnings(i: VolumetryInput): VolumetryWarning[] {
  const w: VolumetryWarning[] = [];
  const dpi = num(i.dpi);
  if (dpi > 0 && (dpi < DPI_MIN || dpi > DPI_MAX)) w.push({ code: "dpi-range", min: DPI_MIN, max: DPI_MAX });
  const direct = num(i.directPages);
  const overPages =
    direct > MAX_TOTAL_PAGES ||
    num(i.documents) > MAX_DOCUMENTS ||
    num(i.pagesPerDocument) > MAX_PAGES_PER_DOCUMENT ||
    (direct <= 0 && num(i.documents) * num(i.pagesPerDocument) > MAX_TOTAL_PAGES);
  if (overPages) w.push({ code: "pages-capped", max: MAX_TOTAL_PAGES });
  if (i.pageFormat === "custom" && (num(i.customWidthMm) > MAX_DIMENSION_MM || num(i.customHeightMm) > MAX_DIMENSION_MM)) {
    w.push({ code: "dimensions-capped", max: MAX_DIMENSION_MM });
  }
  if (i.output === "compressed") {
    const r = num(i.compressionRatio);
    if (r > 0 && r < 1) w.push({ code: "ratio-low" });
    if (r > MAX_COMPRESSION_RATIO) w.push({ code: "ratio-capped", max: MAX_COMPRESSION_RATIO });
  }
  if (num(i.ocrPct) > MAX_OCR_PCT) w.push({ code: "ocr-capped", max: MAX_OCR_PCT });
  return w;
}

/** Renvoie null tant que pages, dpi ou dimensions ne sont pas renseignés. */
export function computeVolumetry(i: VolumetryInput): VolumetryResult | null {
  const pages = totalPages(i);
  const dim = pageDimensions(i);
  const dpi = Math.min(Math.max(num(i.dpi), 0), DPI_MAX);
  if (!pages || !dim.w || !dim.h || !dpi) return null;
  const px = pixelsPerPage(dim.w, dim.h, dpi);
  const bitsPerPixel = BITS_PER_PIXEL[i.colorMode];
  const rawBytesPerPage = (px.total * bitsPerPixel) / 8;
  const ratioApplied = i.output === "compressed" && num(i.compressionRatio) > 0 ? Math.min(Math.max(num(i.compressionRatio), 1), MAX_COMPRESSION_RATIO) : 1;
  const bytesPerPage = rawBytesPerPage / ratioApplied;
  const imageBytes = bytesPerPage * pages;
  const ocrBytes = (imageBytes * cap(i.ocrPct, MAX_OCR_PCT)) / 100;
  const totalBytes = imageBytes + ocrBytes;
  const capGo = num(i.mediaCapacityGo);
  const media = capGo > 0 ? Math.ceil(bytesToGo(totalBytes) / capGo) : null;
  const ppm = cap(i.pagesPerMinute, 100_000);
  const minutes = ppm > 0 ? pages / ppm : null;
  const hours = minutes === null ? null : minutes / 60;
  const hpd = cap(i.hoursPerDay, 24);
  const days = hours !== null && hpd > 0 ? hours / hpd : null;
  return {
    pages,
    widthMm: dim.w,
    heightMm: dim.h,
    dpiApplied: dpi,
    px,
    bitsPerPixel,
    rawBytesPerPage,
    ratioApplied,
    bytesPerPage,
    imageBytes,
    ocrBytes,
    totalBytes,
    media,
    minutes,
    hours,
    days,
    warnings: volumetryWarnings(i),
  };
}
