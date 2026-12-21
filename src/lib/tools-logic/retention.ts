/**
 * Logique pure du calculateur de DUA / sort final.
 * Aucune dépendance (ni React, ni alias) : testable avec `node --test`.
 * Toutes les dates sont des dates UTC (minuit) pour éviter les décalages de fuseau.
 * Aucune durée de conservation n'est fournie ici : elles sont toujours saisies par l'utilisateur.
 */

export type FinalFate = "permanent" | "destroy" | "sample" | "tbd";
/** « no-duration » : années et mois à 0, aucune échéance à évaluer (état neutre). */
export type RetentionStatus = "ongoing" | "alert" | "expired" | "no-duration";

/** Plafond de l'interface : 999 ans au total (années et mois confondus). */
export const MAX_YEARS = 999;
export const MAX_TOTAL_MONTHS = MAX_YEARS * 12;
/** Années acceptées pour une date de départ (bornes de saisie raisonnables). */
export const MIN_START_YEAR = 1000;
export const MAX_START_YEAR = 9999;

export const MS_PER_DAY = 86_400_000;

function makeUTC(y: number, m: number, d: number): Date {
  const date = new Date(0);
  date.setUTCFullYear(y, m, d);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}

export function daysInMonth(year: number, monthIndex: number): number {
  return makeUTC(year, monthIndex + 1, 0).getUTCDate();
}

/** Lit « AAAA-MM-JJ » ; renvoie null si le texte n'est pas une vraie date. */
export function parseISODate(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const date = makeUTC(y, mo, d);
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo || date.getUTCDate() !== d) return null;
  return date;
}

export function toISODate(date: Date): string {
  const y = String(date.getUTCFullYear()).padStart(4, "0");
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Date locale de l'appareil (jour civil) au format AAAA-MM-JJ. */
export function localISODate(now: Date = new Date()): string {
  return toISODate(makeUTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

/** Ajoute des mois (négatifs acceptés) ; le jour est ramené à la fin du mois si besoin (31 janv + 1 mois = fin février). */
export function addMonthsClamped(date: Date, months: number): Date {
  const total = date.getUTCMonth() + Math.trunc(months);
  const year = date.getUTCFullYear() + Math.floor(total / 12);
  const monthIndex = ((total % 12) + 12) % 12;
  const day = Math.min(date.getUTCDate(), daysInMonth(year, monthIndex));
  return makeUTC(year, monthIndex, day);
}

/** Ajoute années + mois (durée = années × 12 + mois). */
export function addDuration(date: Date, years: number, months: number): Date {
  return addMonthsClamped(date, Math.trunc(years) * 12 + Math.trunc(months));
}

/** Nombre de jours entiers entre deux dates (positif si `to` est après `from`). */
export function diffInDays(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
}

export type Ymd = { years: number; months: number; days: number; negative: boolean };

/** Écart en années / mois / jours entre deux dates (toujours positif ; `negative` indique que `to` précède `from`). */
export function diffYMD(from: Date, to: Date): Ymd {
  const negative = to.getTime() < from.getTime();
  const a = negative ? to : from;
  const b = negative ? from : to;
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (addMonthsClamped(a, months).getTime() > b.getTime()) months -= 1;
  const days = diffInDays(addMonthsClamped(a, months), b);
  return { years: Math.floor(months / 12), months: months % 12, days, negative };
}

/**
 * État par rapport à `today` :
 * - « expired » : aujourd'hui est à la date d'échéance ou après ;
 * - « alert » : la date d'alerte (échéance − délai) est atteinte, l'échéance pas encore ;
 * - « ongoing » : sinon.
 */
export function retentionStatus(echeance: Date, alertDate: Date, today: Date): RetentionStatus {
  if (today.getTime() >= echeance.getTime()) return "expired";
  if (today.getTime() >= alertDate.getTime()) return "alert";
  return "ongoing";
}

export type RetentionInput = {
  start: string;
  years: number;
  months: number;
  alertMonths: number;
};

export type RetentionResult = {
  start: Date;
  echeance: Date;
  alertDate: Date;
  /** Jours entre aujourd'hui et l'échéance (négatif = dépassée). */
  daysRemaining: number;
  /** Écart aujourd'hui → échéance en années / mois / jours. */
  ymd: Ymd;
  status: RetentionStatus;
  /** Durée totale en mois, après plafonnement. */
  totalMonths: number;
  /** Vrai si la durée saisie dépasse le plafond (999 ans) et a été ramenée à celui-ci. */
  capped: boolean;
};

const toCount = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0);

/** Durée en mois (années × 12 + mois), plafonnée à 999 ans au total. */
export function clampDuration(years: number, months: number): { totalMonths: number; years: number; months: number; capped: boolean } {
  const raw = toCount(years) * 12 + toCount(months);
  const capped = raw > MAX_TOTAL_MONTHS;
  const totalMonths = Math.min(raw, MAX_TOTAL_MONTHS);
  return { totalMonths, years: Math.floor(totalMonths / 12), months: totalMonths % 12, capped };
}

const validDate = (d: Date | null): d is Date => d !== null && Number.isFinite(d.getTime());

/**
 * Calcule l'échéance. Ne jette jamais : une date de départ vide, invalide ou hors plage
 * (années 1000–9999), ou une date du jour invalide, donne `null` (état « invalide »).
 */
export function computeRetention(input: RetentionInput, today: Date): RetentionResult | null {
  if (!validDate(today)) return null;
  const start = parseISODate(String(input.start ?? ""));
  if (!validDate(start)) return null;
  if (start.getUTCFullYear() < MIN_START_YEAR || start.getUTCFullYear() > MAX_START_YEAR) return null;
  const { totalMonths, capped } = clampDuration(input.years, input.months);
  const alertMonths = Math.min(toCount(input.alertMonths), MAX_TOTAL_MONTHS);
  const echeance = addMonthsClamped(start, totalMonths);
  const alertDate = addMonthsClamped(echeance, -alertMonths);
  return {
    start,
    echeance,
    alertDate,
    daysRemaining: diffInDays(today, echeance),
    ymd: diffYMD(today, echeance),
    status: totalMonths === 0 ? "no-duration" : retentionStatus(echeance, alertDate, today),
    totalMonths,
    capped,
  };
}

export type BatchRow = {
  id: number;
  label: string;
  start: string;
  years: number;
  months: number;
  fate: FinalFate;
};

export type BatchComputed = BatchRow & { result: RetentionResult | null };

export function computeBatch(rows: BatchRow[], alertMonths: number, today: Date): BatchComputed[] {
  return rows.map((r) => ({
    ...r,
    result: computeRetention({ start: r.start, years: r.years, months: r.months, alertMonths }, today),
  }));
}

/** Ligne vide : ni libellé ni date (ignorée du tri et de l'export). */
export function isBlankRow(r: Pick<BatchRow, "label" | "start">): boolean {
  return !r.label.trim() && !r.start.trim();
}

/** Tri par échéance croissante ; les lignes sans échéance calculable passent en dernier (ordre d'origine conservé). */
export function sortByDeadline<T extends { result: RetentionResult | null }>(rows: T[]): T[] {
  return rows
    .map((r, i) => ({ r, i }))
    .sort((a, b) => {
      const ta = a.r.result ? a.r.result.echeance.getTime() : Infinity;
      const tb = b.r.result ? b.r.result.echeance.getTime() : Infinity;
      if (ta === tb) return a.i - b.i;
      return ta < tb ? -1 : 1;
    })
    .map((x) => x.r);
}

/** Échappement CSV (séparateur « ; »), avec neutralisation des débuts de formule pour les tableurs. */
export function csvCell(value: string): string {
  let v = value;
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return /[";\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

export function toCsv(table: string[][]): string {
  return table.map((row) => row.map(csvCell).join(";")).join("\r\n");
}

export type RetentionCsvLabels = {
  headers: [string, string, string, string, string, string];
  fate: Record<FinalFate, string>;
  status: Record<RetentionStatus, string>;
  /** Initiales des unités de durée dans l'export (FR : a/m ; EN : y/m). */
  units: { years: string; months: string };
};

/** CSV du lot : libellé, départ, durée (années/mois), sort final, échéance, état. */
export function batchToCsv(rows: BatchComputed[], labels: RetentionCsvLabels): string {
  const table: string[][] = [labels.headers];
  for (const r of rows) {
    if (isBlankRow(r)) continue;
    const d = clampDuration(r.years, r.months);
    table.push([
      r.label,
      r.start,
      `${d.years}${labels.units.years} ${d.months}${labels.units.months}`,
      labels.fate[r.fate],
      r.result && r.result.status !== "no-duration" ? toISODate(r.result.echeance) : "",
      r.result ? labels.status[r.result.status] : "",
    ]);
  }
  return toCsv(table);
}
