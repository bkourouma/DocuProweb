import assert from "node:assert/strict";
import { describe, it } from "node:test";

const load = (rel: string) => import(new URL(`../../${rel}`, import.meta.url).href);
const s = await load("src/lib/tools-logic/slips.ts");

const line = (id: number, over: Record<string, unknown> = {}) => ({ ...s.emptyLine(id), ...over });

const L = new Proxy({}, { get: (_t, k) => `[${String(k)}]` });

describe("bordereau : numérotation et totaux", () => {
  it("numérote les lignes renseignées dans l'ordre et ignore les lignes vides", () => {
    const lines = [line(1, { ref: "A" }), line(2), line(3, { title: "Pièces" })];
    assert.deepEqual(s.numberedLines(lines).map((l: { order: number }) => l.order), [1, 2]);
  });

  it("additionne les quantités sans valeur par défaut", () => {
    const lines = [line(1, { ref: "A", qty: 12 }), line(2, { ref: "B" }), line(3, { ref: "C", qty: 3 })];
    assert.deepEqual(s.slipTotals(lines), { lines: 3, qty: 15 });
    assert.deepEqual(s.slipTotals([]), { lines: 0, qty: 0 });
    assert.equal(s.emptyLine(1).qty, 0);
  });

  it("donne un identifiant suivant unique", () => {
    assert.equal(s.nextLineId([]), 1);
    assert.equal(s.nextLineId([line(4), line(2)]), 5);
  });

  it("construit le document : fondement seulement pour l'élimination, visa en plus", () => {
    const input = { kind: "disposal", producer: "P", recipient: "R", date: "2026-03-05", number: "B 01", remarks: "", lines: [line(1, { ref: "A", basis: "Décision X", qty: 2 })] };
    const doc = s.buildSlipDoc(input, L, "fr");
    const text = JSON.stringify(doc.blocks);
    assert.ok(text.includes("Décision X"));
    assert.equal(doc.blocks.filter((b: { t: string }) => b.t === "sign").length, 2);
    assert.match(doc.filename, /^bordereau-elimination-b-01\.pdf$/);

    const transfer = s.buildSlipDoc({ ...input, kind: "transfer" }, L, "fr");
    assert.ok(!JSON.stringify(transfer.blocks).includes("Décision X"));
    assert.equal(transfer.blocks.filter((b: { t: string }) => b.t === "sign").length, 1);
  });
  it("le visa est un bloc sans mention « Lu et approuvé » et le pied de fondement ne vaut que pour l'élimination", () => {
    const input = { kind: "disposal", producer: "P", recipient: "R", date: "2026-03-05", number: "", remarks: "", lines: [line(1, { ref: "A" })] };
    const signs = s.buildSlipDoc(input, L, "fr").blocks.filter((b: { t: string }) => b.t === "sign");
    assert.equal(signs[0].plain, undefined);
    assert.equal(signs[1].plain, true);
    const hasNote = (doc: { blocks: { t: string }[] }) => doc.blocks.some((b) => b.t === "note" && (b as unknown as { text: string }).text === "[footnote]");
    assert.ok(hasNote(s.buildSlipDoc(input, L, "fr")));
    assert.ok(!hasNote(s.buildSlipDoc({ ...input, kind: "transfer" }, L, "fr")));
  });
});

describe("accusé de réception", () => {
  it("formate le compteur simple préfixe + numéro", () => {
    assert.equal(s.formatCounter("CR-", 7, 4), "CR-0007");
    assert.equal(s.formatCounter("", 12, 0), "12");
  });

  it("formate les dates dans les deux langues", () => {
    assert.equal(s.formatDate("2026-03-05", "fr"), "5 mars 2026");
    assert.equal(s.formatDate("2026-03-05", "en"), "5 March 2026");
    assert.equal(s.formatDate("", "fr"), "…");
  });

  it("omet les lignes non renseignées", () => {
    const base = { issuer: "", sender: "", subject: "Objet", receivedOn: "2026-03-05", regNumber: "", attachments: 0, mode: "", service: "", remarks: "" };
    const doc = s.buildAckDoc(base, L, "fr");
    const table = doc.blocks.find((b: { t: string }) => b.t === "table");
    assert.equal(table.rows.length, 2);
    const full = s.buildAckDoc({ ...base, regNumber: "N1", attachments: 2, mode: "m", service: "S" }, L, "fr");
    assert.equal(full.blocks.find((b: { t: string }) => b.t === "table").rows.length, 6);
  });
});
