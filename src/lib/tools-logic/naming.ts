/**
 * Logique pure du générateur de nomenclature de nommage et de plan de classement.
 * Aucune dépendance (ni React, ni alias) : testable avec `node --test`.
 */

export type SegmentKey = "date" | "service" | "doctype" | "reference" | "subject" | "version";
export type DateFormat = "YYYY-MM-DD" | "YYYYMMDD" | "YYYY";
export type Separator = "_" | "-" | ".";
export type CaseMode = "asis" | "lower" | "upper";

export type NamingSegment = { key: SegmentKey; enabled: boolean };

export type NamingOptions = {
  segments: NamingSegment[];
  values: Record<SegmentKey, string>;
  dateFormat: DateFormat;
  separator: Separator;
  caseMode: CaseMode;
  cleanSpecial: boolean;
  /** Longueur maximale du nom complet (extension comprise) ; 0 ou vide = aucune. */
  maxLength: number;
  extension: string;
};

/** Retire les accents (NFD) et traduit quelques ligatures. */
export function stripAccents(s: string): string {
  return s
    .replace(/œ/g, "oe")
    .replace(/Œ/g, "OE")
    .replace(/æ/g, "ae")
    .replace(/Æ/g, "AE")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

/** Caractère de liaison à l'intérieur d'un segment (différent du séparateur choisi pour rester lisible). */
export function innerJoiner(sep: Separator): string {
  return sep === "_" ? "-" : "_";
}

/** Retrait des accents puis remplacement de tout caractère hors [A-Za-z0-9] par le liant. */
export function slugify(s: string, sep: Separator = "_"): string {
  const joiner = innerJoiner(sep);
  const esc = joiner === "-" ? "-" : "_";
  return stripAccents(s)
    .replace(/[^A-Za-z0-9]+/g, joiner)
    .replace(new RegExp(`^${esc}+|${esc}+$`, "g"), "");
}

export function applyCase(s: string, mode: CaseMode): string {
  if (mode === "lower") return s.toLowerCase();
  if (mode === "upper") return s.toUpperCase();
  return s;
}

/** Formate une date « AAAA-MM-JJ » ; renvoie "" si elle est invalide. */
export function formatDatePart(iso: string, fmt: DateFormat): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return "";
  if (fmt === "YYYY") return m[1];
  if (fmt === "YYYYMMDD") return `${m[1]}${m[2]}${m[3]}`;
  return `${m[1]}-${m[2]}-${m[3]}`;
}

/** Version « v01 » à partir d'un nombre ou d'un texte ; garde le texte tel quel s'il n'est pas numérique. */
export function formatVersion(raw: string): string {
  const v = raw.trim();
  if (!v) return "";
  if (/^\d+$/.test(v)) return `v${v.padStart(2, "0")}`;
  const m = /^v(\d+)$/i.exec(v);
  if (m) return `v${m[1].padStart(2, "0")}`;
  return v;
}

export type NamingWarning =
  | { code: "forbidden-chars"; chars: string }
  | { code: "reserved-name"; name: string }
  | { code: "trailing-dot-space" }
  | { code: "too-long"; length: number; max: number }
  | { code: "empty" }
  | { code: "no-base" };

const WIN_FORBIDDEN = /[<>:"/\\|?*\u0000-\u001f]/g;
const WIN_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;

/** Contrôles du nom complet (interdits Windows, noms réservés, point/espace final, longueur saisie). */
export function validateFilename(filename: string, maxLength: number): NamingWarning[] {
  const out: NamingWarning[] = [];
  if (!filename) {
    out.push({ code: "empty" });
    return out;
  }
  const bad = Array.from(new Set(filename.match(WIN_FORBIDDEN) ?? []));
  if (bad.length) out.push({ code: "forbidden-chars", chars: bad.map((c) => (c < " " ? "?" : c)).join(" ") });
  const stem = filename.split(".")[0];
  if (WIN_RESERVED.test(stem)) out.push({ code: "reserved-name", name: stem });
  if (/[. ]$/.test(filename)) out.push({ code: "trailing-dot-space" });
  if (maxLength > 0 && filename.length > maxLength) out.push({ code: "too-long", length: filename.length, max: maxLength });
  return out;
}

export type NamingResult = { base: string; filename: string; parts: string[]; warnings: NamingWarning[] };

export function composeName(o: NamingOptions): NamingResult {
  const parts: string[] = [];
  for (const seg of o.segments) {
    if (!seg.enabled) continue;
    const raw = o.values[seg.key] ?? "";
    let part: string;
    if (seg.key === "date") part = formatDatePart(raw, o.dateFormat);
    else if (seg.key === "version") part = formatVersion(raw);
    else part = raw.trim();
    if (o.cleanSpecial && seg.key !== "date" && seg.key !== "version") part = slugify(part, o.separator);
    part = applyCase(part, o.caseMode);
    if (part) parts.push(part);
  }
  const base = parts.join(o.separator);
  let ext = o.extension.trim().replace(/^\.+/, "");
  if (o.cleanSpecial) ext = stripAccents(ext).replace(/[^A-Za-z0-9]/g, "");
  ext = applyCase(ext, o.caseMode);
  const filename = ext ? `${base}.${ext}` : base;
  const warnings = validateFilename(filename, o.maxLength);
  // Nom sans base (tous les segments vides) mais avec extension : « .pdf » seul.
  if (!base && filename) warnings.push({ code: "no-base" });
  return { base, filename, parts, warnings };
}

/* ------------------------------------------------------------------ plan de classement */

export type PlanNode = { cote: string; title: string; level: number; line: number };
/** Nombre maximal de lignes lues dans le plan de classement (les suivantes sont ignorées). */
export const MAX_PLAN_LINES = 500;

export type PlanWarning = { line: number; code: "indent-odd" | "level-jump" };

/** Largeur d'une tabulation, en espaces, pour le calcul du niveau. */
const TAB_WIDTH = 2;

/**
 * Lit une arborescence indentée (2 espaces par niveau) et numérote : 1, 1.1, 1.2, 2…
 * Un saut de niveau (ex. 0 → 2) est ramené au niveau suivant immédiat et signalé.
 */
export function parseTree(text: string): { nodes: PlanNode[]; warnings: PlanWarning[]; ignored: number } {
  const nodes: PlanNode[] = [];
  const warnings: PlanWarning[] = [];
  const counters: number[] = [];
  let prevLevel = -1;
  let ignored = 0;
  text.split(/\r?\n/).forEach((rawLine, idx) => {
    const expanded = rawLine.replace(/\t/g, " ".repeat(TAB_WIDTH));
    const title = expanded.trim();
    if (!title) return;
    if (nodes.length >= MAX_PLAN_LINES) {
      ignored++;
      return;
    }
    const indent = expanded.length - expanded.trimStart().length;
    let level = Math.floor(indent / 2);
    if (indent % 2 !== 0) warnings.push({ line: idx + 1, code: "indent-odd" });
    if (level > prevLevel + 1) {
      warnings.push({ line: idx + 1, code: "level-jump" });
      level = prevLevel + 1;
    }
    counters.length = level + 1;
    counters[level] = (counters[level] ?? 0) + 1;
    for (let i = 0; i < level; i++) counters[i] = counters[i] ?? 1;
    nodes.push({ cote: counters.slice(0, level + 1).join("."), title, level, line: idx + 1 });
    prevLevel = level;
  });
  return { nodes, warnings, ignored };
}

export function csvCell(value: string): string {
  let v = value;
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return /[";\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

/** CSV du plan (séparateur « ; ») : cote, intitulé, niveau (1 = premier niveau). */
export function planToCsv(nodes: PlanNode[], headers: [string, string, string]): string {
  const rows = [headers, ...nodes.map((n) => [n.cote, n.title, String(n.level + 1)])];
  return rows.map((r) => r.map(csvCell).join(";")).join("\r\n");
}

/** Texte brut pour le presse-papiers : « cote<TAB>intitulé » indenté par niveau. */
export function planToText(nodes: PlanNode[]): string {
  return nodes.map((n) => `${"  ".repeat(n.level)}${n.cote}\t${n.title}`).join("\n");
}
