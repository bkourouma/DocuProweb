// Logique pure des bordereaux (versement / élimination) et de l'accusé de réception de courrier.
// Aucun import React ni alias "@/" : testable par `node --test`. Les textes arrivent traduits (labels).
// Le type Doc est décrit ici de façon structurelle (identique à src/lib/document.ts, import de type effacé).

import type { Block, Doc } from "../document.ts";

export type SlipKind = "transfer" | "disposal";

export type SlipLine = {
  id: number;
  ref: string;
  title: string;
  dates: string;
  /** Nombre de pièces ou d'unités ; 0 = non renseigné (aucune valeur par défaut). */
  qty: number;
  note: string;
  /** Fondement / référence de la décision (élimination), texte libre. */
  basis: string;
};

export const SLIP_MAX_LINES = 200;

export function emptyLine(id: number): SlipLine {
  return { id, ref: "", title: "", dates: "", qty: 0, note: "", basis: "" };
}

export function nextLineId(lines: readonly SlipLine[]): number {
  return lines.reduce((m, l) => Math.max(m, l.id), 0) + 1;
}

/** Lignes ayant au moins un champ renseigné ; le n° d'ordre suit l'ordre d'affichage (1, 2, 3…). */
export function numberedLines(lines: readonly SlipLine[]): (SlipLine & { order: number })[] {
  return lines
    .filter((l) => l.ref.trim() || l.title.trim() || l.dates.trim() || l.qty > 0 || l.note.trim() || l.basis.trim())
    .map((l, i) => ({ ...l, order: i + 1 }));
}

export function slipTotals(lines: readonly SlipLine[]): { lines: number; qty: number } {
  const n = numberedLines(lines);
  return { lines: n.length, qty: n.reduce((s, l) => s + (l.qty > 0 ? Math.trunc(l.qty) : 0), 0) };
}

/** « préfixe » + numéro rempli de zéros ; le préfixe est saisi tel quel, sans règle imposée. */
export function formatCounter(prefix: string, n: number, pad: number): string {
  const num = String(Math.max(0, Math.trunc(Number.isFinite(n) ? n : 0))).padStart(Math.min(10, Math.max(0, Math.trunc(pad) || 0)), "0");
  return `${prefix}${num}`;
}

/** Date lisible dans la langue de l'interface (UTC pour éviter tout décalage de fuseau). */
export function formatDate(iso: string, locale: "fr" | "en"): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "…";
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime())) return "…";
  return d.toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function slugify(s: string, fallback = "document"): string {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase() || fallback
  );
}

const or = (v: string, fallback: string) => (v.trim() ? v.trim() : fallback);

export type SlipLabels = {
  titleTransfer: string;
  titleDisposal: string;
  number: string;
  date: string;
  producer: string;
  recipientTransfer: string;
  recipientDisposal: string;
  producerPlaceholder: string;
  recipientPlaceholder: string;
  itemsHeading: string;
  noItems: string;
  order: string;
  reference: string;
  dates: string;
  quantity: string;
  basis: string;
  observation: string;
  totalLines: string;
  totalQty: string;
  remarks: string;
  signProducer: string;
  signArchives: string;
  signVisa: string;
  place: string;
  footnote: string;
};

export type SlipInput = {
  kind: SlipKind;
  producer: string;
  recipient: string;
  date: string;
  number: string;
  remarks: string;
  lines: SlipLine[];
};

/** Un article du bordereau, sur un paragraphe (le bloc "table" du modèle Doc n'a que deux colonnes). */
export function describeLine(l: SlipLine & { order: number }, kind: SlipKind, L: Pick<SlipLabels, "dates" | "quantity" | "basis" | "observation">): string {
  const head = [l.ref.trim(), l.title.trim()].filter(Boolean).join(" - ");
  const parts: string[] = [];
  if (l.dates.trim()) parts.push(`${L.dates} : ${l.dates.trim()}`);
  if (l.qty > 0) parts.push(`${L.quantity} : ${Math.trunc(l.qty)}`);
  if (kind === "disposal" && l.basis.trim()) parts.push(`${L.basis} : ${l.basis.trim()}`);
  if (l.note.trim()) parts.push(`${L.observation} : ${l.note.trim()}`);
  return [`${l.order}. ${head || "…"}`, parts.join(" | ")].filter(Boolean).join("\n");
}

export function buildSlipDoc(i: SlipInput, L: SlipLabels, locale: "fr" | "en"): Doc {
  const disposal = i.kind === "disposal";
  const lines = numberedLines(i.lines);
  const totals = slipTotals(i.lines);
  const blocks: Block[] = [
    {
      t: "title",
      text: disposal ? L.titleDisposal : L.titleTransfer,
      sub: [i.number.trim() ? `${L.number} ${i.number.trim()}` : "", formatDate(i.date, locale)].filter((s) => s && s !== "…").join(" - ") || undefined,
    },
    {
      t: "parties",
      left: { label: L.producer, lines: [or(i.producer, L.producerPlaceholder)] },
      right: { label: disposal ? L.recipientDisposal : L.recipientTransfer, lines: [or(i.recipient, L.recipientPlaceholder)] },
    },
    { t: "h", text: L.itemsHeading },
  ];
  if (lines.length === 0) blocks.push({ t: "note", text: L.noItems });
  for (const l of lines) blocks.push({ t: "p", text: describeLine(l, i.kind, L) });
  blocks.push({
    t: "table",
    rows: [[L.totalLines, String(totals.lines)]],
    total: totals.qty > 0 ? [L.totalQty, String(totals.qty)] : undefined,
  });
  if (i.remarks.trim()) {
    blocks.push({ t: "h", text: L.remarks });
    blocks.push({ t: "p", text: i.remarks.trim() });
  }
  blocks.push({ t: "sign", place: `${L.place} ${formatDate(i.date, locale)}`, left: L.signProducer, right: L.signArchives });
  if (disposal) blocks.push({ t: "sign", place: "", left: L.signVisa, plain: true });
  if (disposal && L.footnote.trim()) blocks.push({ t: "note", text: L.footnote });
  const base = disposal ? "bordereau-elimination" : "bordereau-versement";
  return { filename: `${base}-${slugify(i.number, i.date || "document")}.pdf`, blocks, locale };
}

/* ------------------------------------------------------------ accusé de réception */

export type AckInput = {
  issuer: string;
  sender: string;
  subject: string;
  receivedOn: string;
  regNumber: string;
  attachments: number;
  mode: string;
  service: string;
  remarks: string;
};

export type AckLabels = {
  title: string;
  issuer: string;
  issuerPlaceholder: string;
  sender: string;
  senderPlaceholder: string;
  intro: string;
  subject: string;
  receivedOn: string;
  regNumber: string;
  attachments: string;
  mode: string;
  service: string;
  remarks: string;
  signIssuer: string;
  place: string;
  footnote: string;
};

export function buildAckDoc(i: AckInput, L: AckLabels, locale: "fr" | "en"): Doc {
  const rows: [string, string][] = [
    [L.subject, or(i.subject, "…")],
    [L.receivedOn, formatDate(i.receivedOn, locale)],
  ];
  if (i.regNumber.trim()) rows.push([L.regNumber, i.regNumber.trim()]);
  if (i.mode.trim()) rows.push([L.mode, i.mode.trim()]);
  if (i.attachments > 0) rows.push([L.attachments, String(Math.trunc(i.attachments))]);
  if (i.service.trim()) rows.push([L.service, i.service.trim()]);
  const blocks: Block[] = [
    { t: "title", text: L.title, sub: i.regNumber.trim() ? `${L.regNumber} ${i.regNumber.trim()}` : undefined },
    {
      t: "parties",
      left: { label: L.issuer, lines: [or(i.issuer, L.issuerPlaceholder)] },
      right: { label: L.sender, lines: [or(i.sender, L.senderPlaceholder)] },
    },
    { t: "p", text: L.intro },
    { t: "table", rows },
  ];
  if (i.remarks.trim()) {
    blocks.push({ t: "h", text: L.remarks });
    blocks.push({ t: "p", text: i.remarks.trim() });
  }
  blocks.push({ t: "sign", place: `${L.place} ${formatDate(i.receivedOn, locale)}`, left: L.signIssuer });
  if (L.footnote.trim()) blocks.push({ t: "note", text: L.footnote });
  return { filename: `accuse-reception-${slugify(i.regNumber, i.receivedOn || "courrier")}.pdf`, blocks, locale };
}
