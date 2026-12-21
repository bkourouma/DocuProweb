import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const lib = (f: string) => readFileSync(new URL(`../../src/lib/${f}`, import.meta.url), "utf8");
const rowRe = /\{ domain: "([^"]+)", feature: (".*?"), statuses: \[([^\]]*)\], note: (".*?") \}/g;
const parse = (text: string) =>
  [...text.matchAll(rowRe)].map((m) => ({ domain: m[1], feature: JSON.parse(m[2]) as string, statuses: m[3].split(",").map((s) => s.trim().replace(/"/g, "")), note: JSON.parse(m[4]) as string }));

const files = ["comparatif-data.ts", "comparatif-data.en.ts"];
const src = (path: string) => readFileSync(new URL(`../../src/${path}`, import.meta.url), "utf8");
const domainIds = [...lib("comparatif-domains.ts").matchAll(/\{ id: "([^"]+)", label:/g)].map((m) => m[1]);

describe("comparatif", () => {
  for (const f of files) {
    const rows = parse(lib(f));
    it(`${f} : entre 25 et 40 lignes`, () => {
      assert.ok(rows.length >= 25 && rows.length <= 40, `${rows.length} lignes`);
      assert.equal(rows.length, lib(f).split("\n").filter((l) => l.includes("{ domain:")).length);
    });
    it(`${f} : cinq statuts valides par ligne`, () => {
      for (const r of rows) {
        assert.equal(r.statuses.length, 5, r.feature);
        for (const s of r.statuses) assert.ok(["oui", "partiel", "non"].includes(s), `${r.feature} : ${s}`);
      }
    });
    it(`${f} : domaines connus, chacun avec au moins une ligne`, () => {
      for (const r of rows) assert.ok(domainIds.includes(r.domain), r.domain);
      for (const id of domainIds) assert.ok(rows.some((r) => r.domain === id), `domaine vide : ${id}`);
    });
    it(`${f} : aucun mot interdit, aucun chiffre en pourcentage`, () => {
      const banned = /immotopia|immobili|\bagenc|syndic|locataire|\bbail\b|chezvous|logestimmo|wimmo|sharepoint|alfresco|nuxeo|google drive|dropbox|onedrive|salle,? trav|\d\s?%|\d+\s?\/\s?\d+/i;
      for (const r of rows) assert.doesNotMatch(`${r.feature} ${r.note}`, banned, r.feature);
    });
  }
  it("même nombre de lignes et mêmes statuts en français et en anglais", () => {
    const [fr, en] = files.map((f) => parse(lib(f)));
    assert.equal(fr.length, en.length);
    fr.forEach((r, i) => {
      assert.equal(r.domain, en[i].domain);
      assert.deepEqual(r.statuses, en[i].statuses);
    });
  });
  it("aucune ligne n'est identique pour toutes les approches autres que DocuPro", () => {
    for (const r of parse(lib(files[0]))) assert.ok(new Set(r.statuses.slice(1)).size > 1, r.feature);
  });
  it("les approches ne sont pas toutes « couvert » (honnêteté)", () => {
    for (const r of parse(lib(files[0]))) assert.ok(r.statuses.slice(1).some((s) => s !== "oui"), r.feature);
  });
  it("DocuPro couvre au moins 25 lignes ; aucune approche n'a 0 ou toutes les lignes en « couvert »", () => {
    const rows = parse(lib(files[0]));
    assert.ok(rows.filter((r) => r.statuses[0] === "oui").length >= 25);
    for (let i = 1; i < 5; i++) {
      const n = rows.filter((r) => r.statuses[i] === "oui").length;
      assert.ok(n > 0 && n < rows.length, `colonne ${i} : ${n}`);
    }
  });
  it("aucun texte ne présente l'OCR, les intercalaires QR ou le découpage comme fonction courante de l'acquisition", () => {
    // Les notes peuvent dire « sans OCR » ; les libellés, pages et composants ne présentent rien de tout cela.
    const notes = files.flatMap((f) => parse(lib(f)).map((r) => r.note)).join("\n");
    assert.doesNotMatch(notes, /intercalaire|slip sheet|\bQR\b/i);
    const features = files.flatMap((f) => parse(lib(f)).map((r) => r.feature));
    const text = [...features, src("components/comparatif/comparatif-view.tsx"), src("components/comparatif/comparatif-teaser.tsx"), lib("comparatif-domains.ts"), src("app/[lang]/comparatif/page.tsx")].join("\n");
    assert.doesNotMatch(text, /\bOCR\b|intercalaire|slip sheet|\bQR\b|découpage automatique|automatic splitting|salle, travée|room, aisle|demandes d'accès|access requests/i);
  });
  it("seule DocuPro est chiffrée : plus de total pour les autres approches", () => {
    for (const f of ["comparatif.ts", "comparatif-data.ts", "comparatif-data.en.ts"]) assert.doesNotMatch(lib(f), /export function scores|\bscores\(/);
    for (const f of ["coverage-map.tsx", "comparatif-view.tsx", "comparatif-teaser.tsx"]) {
      const code = src(`components/comparatif/${f}`);
      assert.doesNotMatch(code, /\bscores\(|Meilleure autre approche|Best other approach|total\[i\]/, f);
      assert.match(code, /docuproScore/, f);
    }
  });
  it("« Seul DocuPro » reste vrai : DocuPro couvert, aucune autre approche couverte", () => {
    const rows = parse(lib(files[0]));
    const exclusive = rows.filter((r) => r.statuses[0] === "oui" && r.statuses.slice(1).every((s) => s !== "oui"));
    assert.ok(exclusive.length > 0 && exclusive.length < rows.length);
    assert.match(lib("comparatif.ts"), /r\.statuses\[0\] === "oui" && r\.statuses\.slice\(1\)\.every\(\(s\) => s !== "oui"\)/);
  });
});
