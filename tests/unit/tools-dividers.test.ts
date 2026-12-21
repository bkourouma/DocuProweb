import assert from "node:assert/strict";
import { describe, it } from "node:test";

const load = (rel: string) => import(new URL(`../../${rel}`, import.meta.url).href);
const d = await load("src/lib/tools-logic/dividers.ts");
const p = await load("src/lib/tools-logic/dividers-pdf.ts");

const base = { prefix: "DOS-", start: 1, count: 3, pad: 4, qrPattern: "{ref}", urlPrefix: "" };

describe("intercalaires : références", () => {
  it("applique le préfixe et les zéros de remplissage", () => {
    assert.deepEqual(d.buildRefs(base), ["DOS-0001", "DOS-0002", "DOS-0003"]);
  });

  it("n'ajoute aucun zéro avec un pas de 0 et garde le préfixe tel quel", () => {
    assert.deepEqual(d.buildRefs({ ...base, prefix: "A/", start: 9, count: 3, pad: 0 }), ["A/9", "A/10", "A/11"]);
  });

  it("ne tronque pas un numéro plus long que le pas", () => {
    assert.equal(d.buildRef("X", 12345, 3), "X12345");
  });

  it("borne le nombre d'intercalaires de 1 à 200", () => {
    assert.equal(d.buildRefs({ ...base, count: 0 }).length, 1);
    assert.equal(d.buildRefs({ ...base, count: 5000 }).length, 200);
    assert.equal(d.buildRefs({ ...base, count: Number.NaN }).length, 1);
  });
});

describe("intercalaires : contenu du QR", () => {
  it("encode la référence telle quelle par défaut", () => {
    assert.equal(d.qrContent("{ref}", "DOS-0001"), "DOS-0001");
    assert.equal(d.qrContent("", "DOS-0001"), "DOS-0001");
  });

  it("applique le modèle et le préfixe libre", () => {
    assert.equal(d.qrContent("doc/{ref}?v=1", "A1", "https://exemple.test/"), "https://exemple.test/doc/A1?v=1");
    assert.equal(d.qrContent("{ref}-{ref}", "A1"), "A1-A1");
  });
});

describe("intercalaires : pages et validation", () => {
  const items = Array.from({ length: 9 }, (_, i) => i);

  it("découpe en pages de 1, 2 ou 4", () => {
    assert.equal(d.paginate(items, 1).length, 9);
    assert.deepEqual(d.paginate(items, 2).map((p: number[]) => p.length), [2, 2, 2, 2, 1]);
    assert.deepEqual(d.paginate(items, 4).map((p: number[]) => p.length), [4, 4, 1]);
    assert.equal(d.pageCount(9, 4), 3);
    assert.equal(d.pageCount(0, 4), 0);
  });

  it("calcule des cases qui tiennent dans la page A4", () => {
    for (const n of [1, 2, 4]) {
      const rects = d.cellRects(n);
      assert.equal(rects.length, n);
      for (const r of rects) assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= 210 + 1e-9 && r.y + r.h <= 297 + 1e-9);
    }
  });

  it("signale les valeurs hors bornes", () => {
    assert.deepEqual(d.validateDividers(base), []);
    assert.ok(d.validateDividers({ ...base, count: 201 }).includes("count"));
    assert.ok(d.validateDividers({ ...base, count: 0 }).includes("count"));
    assert.ok(d.validateDividers({ ...base, start: -1 }).includes("start"));
    assert.ok(d.validateDividers({ ...base, pad: 11 }).includes("pad"));
    assert.ok(d.validateDividers({ ...base, qrPattern: "sans jeton" }).includes("pattern"));
  });
});

describe("intercalaires : borne du contenu du QR", () => {
  it("exporte une borne de 300 caractères", () => {
    assert.equal(d.DIVIDER_MAX_QR_LENGTH, 300);
  });

  it("accepte un contenu à la limite et refuse un caractère de plus", () => {
    // préfixe libre + motif + référence « X1 » (pas 0, 1 chiffre) = longueur exacte
    const limit = d.DIVIDER_MAX_QR_LENGTH;
    const ok = { ...base, prefix: "", start: 1, count: 1, pad: 0, urlPrefix: "a".repeat(limit - 1) };
    assert.equal(d.qrContent(ok.qrPattern, "1", ok.urlPrefix).length, limit);
    assert.deepEqual(d.validateDividers(ok), []);
    const tooLong = { ...ok, urlPrefix: "a".repeat(limit) };
    assert.ok(d.validateDividers(tooLong).includes("qr-too-long"));
  });

  it("tient compte du motif et de la référence la plus longue de la plage", () => {
    const o = { ...base, prefix: "", start: 9, count: 2, pad: 0, urlPrefix: "a".repeat(298) };
    // références « 9 » (299 car.) puis « 10 » (300 car.) : accepté
    assert.deepEqual(d.validateDividers(o), []);
    assert.ok(d.validateDividers({ ...o, urlPrefix: "a".repeat(299) }).includes("qr-too-long"));
    assert.ok(d.validateDividers({ ...base, qrPattern: `${"b".repeat(300)}{ref}` }).includes("qr-too-long"));
  });
});

describe("intercalaires : génération du PDF", () => {
  const make = (n: number, perPage: number) => ({
    items: Array.from({ length: n }, (_, i) => ({ ref: `DOS-${i + 1}`, content: `DOS-${i + 1}` })),
    perPage,
    header: "Service test",
    label: "Dossier",
    notesLabel: "Notes :",
    filename: "test.pdf",
  });

  for (const [perPage, n, pages] of [
    [1, 5, 5],
    [2, 5, 3],
    [4, 5, 2],
    [4, 8, 2],
  ] as const) {
    it(`produit ${pages} pages pour ${n} intercalaires à ${perPage} par page`, async () => {
      const pdf = await p.buildDividersPdfDoc(make(n, perPage));
      assert.equal(pdf.getNumberOfPages(), pages);
    });
  }
});
