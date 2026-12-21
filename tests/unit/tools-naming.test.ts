import assert from "node:assert/strict";
import { describe, it } from "node:test";

const load = (rel: string) => import(new URL(`../../${rel}`, import.meta.url).href);
const n = await load("src/lib/tools-logic/naming.ts");

const base = {
  segments: [
    { key: "date", enabled: true },
    { key: "service", enabled: true },
    { key: "doctype", enabled: true },
    { key: "reference", enabled: false },
    { key: "subject", enabled: true },
    { key: "version", enabled: true },
  ],
  values: { date: "2025-03-07", service: "RH", doctype: "Contrat", reference: "R-1", subject: "Dossier Élodie Noël", version: "1" },
  dateFormat: "YYYY-MM-DD",
  separator: "_",
  caseMode: "asis",
  cleanSpecial: false,
  maxLength: 0,
  extension: "pdf",
};

describe("nommage : composition", () => {
  it("compose dans l'ordre, segments désactivés ignorés", () => {
    const res = n.composeName(base);
    assert.equal(res.filename, "2025-03-07_RH_Contrat_Dossier Élodie Noël_v01.pdf");
  });

  it("formats de date", () => {
    assert.equal(n.formatDatePart("2025-03-07", "YYYYMMDD"), "20250307");
    assert.equal(n.formatDatePart("2025-03-07", "YYYY"), "2025");
    assert.equal(n.formatDatePart("pas une date", "YYYY"), "");
  });

  it("retrait des accents et caractères spéciaux", () => {
    const res = n.composeName({ ...base, cleanSpecial: true });
    assert.equal(res.filename, "2025-03-07_RH_Contrat_Dossier-Elodie-Noel_v01.pdf");
    assert.equal(n.stripAccents("Œuvre déjà-vu ç"), "OEuvre deja-vu c");
    assert.equal(n.slugify("  À l'été !! ", "-"), "A_l_ete");
  });

  it("casse", () => {
    assert.equal(n.composeName({ ...base, caseMode: "lower" }).filename, "2025-03-07_rh_contrat_dossier élodie noël_v01.pdf");
    assert.ok(n.composeName({ ...base, caseMode: "upper" }).filename.endsWith("_V01.PDF"));
  });

  it("séparateur point et extension avec point", () => {
    const res = n.composeName({ ...base, separator: ".", extension: ".pdf", cleanSpecial: true });
    assert.equal(res.filename, "2025-03-07.RH.Contrat.Dossier_Elodie_Noel.v01.pdf");
  });

  it("version déjà formatée", () => {
    assert.equal(n.formatVersion("V3"), "v03");
    assert.equal(n.formatVersion(""), "");
  });
});

describe("nommage : avertissements", () => {
  it("caractères interdits Windows", () => {
    const w = n.validateFilename('a:b?c.pdf', 0);
    assert.equal(w[0].code, "forbidden-chars");
    assert.ok(w[0].chars.includes(":") && w[0].chars.includes("?"));
  });

  it("longueur au-delà de la limite saisie, aucune limite si 0", () => {
    assert.deepEqual(n.validateFilename("abcdef.pdf", 5), [{ code: "too-long", length: 10, max: 5 }]);
    assert.deepEqual(n.validateFilename("abcdef.pdf", 0), []);
  });

  it("nom réservé, point final, vide", () => {
    assert.equal(n.validateFilename("CON.txt", 0)[0].code, "reserved-name");
    assert.equal(n.validateFilename("abc.", 0)[0].code, "trailing-dot-space");
    assert.equal(n.validateFilename("", 0)[0].code, "empty");
  });
});

describe("plan de classement : arborescence → cotes", () => {
  it("numérote hiérarchiquement", () => {
    const { nodes, warnings } = n.parseTree("Administration\n  Finances\n  Personnel\n    Dossiers\nTechnique\n\n  Projets");
    assert.deepEqual(nodes.map((x: { cote: string }) => x.cote), ["1", "1.1", "1.2", "1.2.1", "2", "2.1"]);
    assert.deepEqual(nodes.map((x: { level: number }) => x.level), [0, 1, 1, 2, 0, 1]);
    assert.equal(warnings.length, 0);
  });

  it("signale un saut de niveau et une indentation impaire", () => {
    const { nodes, warnings } = n.parseTree("A\n      B\n C");
    assert.equal(nodes[1].cote, "1.1");
    assert.deepEqual(warnings.map((w: { code: string }) => w.code), ["level-jump", "indent-odd"]);
  });

  it("démarre par un retrait : traité comme niveau 1", () => {
    const { nodes } = n.parseTree("  A\nB");
    assert.deepEqual(nodes.map((x: { cote: string }) => x.cote), ["1", "2"]);
  });

  it("CSV et texte", () => {
    const { nodes } = n.parseTree("A; b\n  C");
    assert.equal(n.planToCsv(nodes, ["cote", "intitulé", "niveau"]), 'cote;intitulé;niveau\r\n1;"A; b";1\r\n1.1;C;2');
    assert.equal(n.planToText(nodes), "1\tA; b\n  1.1\tC");
  });
});

describe("nommage : nom sans base et plafond du plan", () => {
  const opts = (values: Record<string, string>, extension = "pdf") => ({
    segments: [
      { key: "service", enabled: true },
      { key: "subject", enabled: true },
    ],
    values: { date: "", service: "", doctype: "", reference: "", subject: "", version: "", ...values },
    dateFormat: "YYYY-MM-DD",
    separator: "_",
    caseMode: "asis",
    cleanSpecial: false,
    maxLength: 0,
    extension,
  });

  it("avertit quand seule l'extension reste", () => {
    const res = n.composeName(opts({}));
    assert.equal(res.filename, ".pdf");
    assert.ok(res.warnings.some((w: { code: string }) => w.code === "no-base"));
  });

  it("nom vide sans extension : « empty », pas « no-base »", () => {
    const codes = n.composeName(opts({}, "")).warnings.map((w: { code: string }) => w.code);
    assert.deepEqual(codes, ["empty"]);
  });

  it("pas d'avertissement quand une base existe", () => {
    const res = n.composeName(opts({ service: "RH" }));
    assert.ok(!res.warnings.some((w: { code: string }) => w.code === "no-base"));
  });

  it("plafonne le plan à 500 lignes et compte les lignes ignorées", () => {
    const text = Array.from({ length: 503 }, (_, i) => `Rubrique ${i + 1}`).join("\n");
    const { nodes, ignored } = n.parseTree(text);
    assert.equal(n.MAX_PLAN_LINES, 500);
    assert.equal(nodes.length, 500);
    assert.equal(ignored, 3);
    assert.equal(n.parseTree("A\nB").ignored, 0);
  });
});
