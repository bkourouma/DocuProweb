import assert from "node:assert/strict";
import { describe, it } from "node:test";

const load = (rel: string) => import(new URL(`../../${rel}`, import.meta.url).href);
const v = await load("src/lib/tools-logic/volumetry.ts");

const base = {
  directPages: 0,
  documents: 10,
  pagesPerDocument: 20,
  dpi: 300,
  colorMode: "color",
  pageFormat: "A4",
  customWidthMm: 0,
  customHeightMm: 0,
  output: "raw",
  compressionRatio: 1,
  ocrPct: 0,
  mediaCapacityGo: 0,
  pagesPerMinute: 0,
  hoursPerDay: 0,
};

describe("volumétrie : pixels et octets", () => {
  it("A4 à 300 dpi = 2480 × 3508 px (chaque côté arrondi)", () => {
    assert.deepEqual(v.pixelsPerPage(210, 297, 300), { w: 2480, h: 3508, total: 2480 * 3508 });
  });

  it("couleur 24 bits : octets bruts par page = pixels × 3", () => {
    const res = v.computeVolumetry(base);
    assert.equal(res.rawBytesPerPage, 2480 * 3508 * 3);
    assert.equal(res.pages, 200);
    assert.equal(res.totalBytes, 2480 * 3508 * 3 * 200);
  });

  it("noir et blanc 1 bit, niveaux de gris 8 bits", () => {
    assert.equal(v.computeVolumetry({ ...base, colorMode: "bw" }).rawBytesPerPage, (2480 * 3508) / 8);
    assert.equal(v.computeVolumetry({ ...base, colorMode: "gray" }).rawBytesPerPage, 2480 * 3508);
  });

  it("formats A3, A5 et personnalisé", () => {
    assert.equal(v.computeVolumetry({ ...base, pageFormat: "A3" }).widthMm, 297);
    assert.equal(v.computeVolumetry({ ...base, pageFormat: "A5" }).heightMm, 210);
    const c = v.computeVolumetry({ ...base, pageFormat: "custom", customWidthMm: 254, customHeightMm: 254, dpi: 100 });
    assert.deepEqual(c.px, { w: 1000, h: 1000, total: 1000000 });
    assert.equal(v.computeVolumetry({ ...base, pageFormat: "custom" }), null);
  });
});

describe("volumétrie : compression, OCR, total", () => {
  it("le taux saisi divise la taille ; 1 = aucune compression", () => {
    const raw = v.computeVolumetry(base).bytesPerPage;
    assert.equal(v.computeVolumetry({ ...base, output: "compressed", compressionRatio: 1 }).bytesPerPage, raw);
    assert.equal(v.computeVolumetry({ ...base, output: "compressed", compressionRatio: 4 }).bytesPerPage, raw / 4);
    assert.equal(v.computeVolumetry({ ...base, output: "raw", compressionRatio: 4 }).bytesPerPage, raw);
    assert.equal(v.computeVolumetry({ ...base, output: "compressed", compressionRatio: 0 }).bytesPerPage, raw);
  });

  it("surcoût OCR en %, 0 par défaut", () => {
    const a = v.computeVolumetry(base);
    assert.equal(a.ocrBytes, 0);
    const b = v.computeVolumetry({ ...base, ocrPct: 10 });
    assert.equal(b.totalBytes, a.totalBytes * 1.1);
  });

  it("total de pages direct prioritaire", () => {
    assert.equal(v.computeVolumetry({ ...base, directPages: 5 }).pages, 5);
  });

  it("entrées incomplètes : null", () => {
    assert.equal(v.computeVolumetry({ ...base, dpi: 0 }), null);
    assert.equal(v.computeVolumetry({ ...base, documents: 0 }), null);
  });
});

describe("volumétrie : unités, supports, durée", () => {
  it("conversions base 1024", () => {
    assert.deepEqual(v.formatBytes(512), { value: 512, unit: "o" });
    assert.deepEqual(v.formatBytes(1024), { value: 1, unit: "Ko" });
    assert.deepEqual(v.formatBytes(1024 ** 2 * 1.5), { value: 1.5, unit: "Mo" });
    assert.deepEqual(v.formatBytes(1024 ** 3), { value: 1, unit: "Go" });
    assert.equal(v.formatBytes(1024 ** 4).unit, "To");
    assert.equal(v.bytesToGo(1024 ** 3 * 2), 2);
    assert.deepEqual(v.formatBytes(-1), { value: 0, unit: "o" });
  });

  it("nombre de supports arrondi au supérieur", () => {
    const res = v.computeVolumetry({ ...base, colorMode: "gray", directPages: 1024 ** 3 / (2480 * 3508) * 2.5, mediaCapacityGo: 1 });
    assert.equal(res.media, 3);
    assert.equal(v.computeVolumetry(base).media, null);
  });

  it("temps de numérisation en heures et jours", () => {
    const res = v.computeVolumetry({ ...base, directPages: 1200, pagesPerMinute: 20, hoursPerDay: 6 });
    assert.equal(res.minutes, 60);
    assert.equal(res.hours, 1);
    assert.equal(res.days, 1 / 6);
    const noDay = v.computeVolumetry({ ...base, directPages: 1200, pagesPerMinute: 20 });
    assert.equal(noDay.days, null);
  });
});

describe("volumétrie : bornes et avertissements", () => {
  const codes = (i: object) => v.volumetryWarnings({ ...base, ...i }).map((w: { code: string }) => w.code);

  it("résolution hors 1–1200 : avertit et ramène à la borne", () => {
    assert.deepEqual(codes({}), []);
    assert.deepEqual(codes({ dpi: 5000 }), ["dpi-range"]);
    const hi = v.computeVolumetry({ ...base, dpi: 5000 });
    const at = v.computeVolumetry({ ...base, dpi: 1200 });
    assert.equal(hi.totalBytes, at.totalBytes);
    assert.equal(hi.dpiApplied, 1200);
    assert.deepEqual(codes({ dpi: 1200 }), []);
    assert.deepEqual(codes({ dpi: 1 }), []);
  });

  it("pages et documents plafonnés, calcul toujours défini", () => {
    assert.deepEqual(codes({ documents: 1e12 }), ["pages-capped"]);
    const res = v.computeVolumetry({ ...base, documents: 1e12, pagesPerDocument: 1e12 });
    assert.equal(res.pages, v.MAX_TOTAL_PAGES);
    assert.ok(Number.isFinite(res.totalBytes));
    assert.deepEqual(codes({ directPages: 5e9, documents: 0 }), ["pages-capped"]);
    assert.equal(v.computeVolumetry({ ...base, directPages: 5e9 }).pages, v.MAX_TOTAL_PAGES);
  });

  it("taux de compression < 1 : avertissement et taux ramené à 1", () => {
    assert.deepEqual(codes({ output: "compressed", compressionRatio: 0.5 }), ["ratio-low"]);
    const res = v.computeVolumetry({ ...base, output: "compressed", compressionRatio: 0.5 });
    assert.equal(res.ratioApplied, 1);
    assert.deepEqual(codes({ output: "raw", compressionRatio: 0.5 }), []);
    assert.deepEqual(codes({ output: "compressed", compressionRatio: 1e6 }), ["ratio-capped"]);
    assert.equal(v.computeVolumetry({ ...base, output: "compressed", compressionRatio: 1e6 }).ratioApplied, 1000);
  });

  it("dimensions personnalisées et surcoût plafonnés", () => {
    assert.deepEqual(codes({ pageFormat: "custom", customWidthMm: 99999, customHeightMm: 100 }), ["dimensions-capped"]);
    assert.equal(v.computeVolumetry({ ...base, pageFormat: "custom", customWidthMm: 99999, customHeightMm: 100 }).widthMm, 5000);
    assert.deepEqual(codes({ ocrPct: 5000 }), ["ocr-capped"]);
  });

  it("l'avertissement est aussi renvoyé dans le résultat", () => {
    assert.equal(v.computeVolumetry({ ...base, dpi: 2000 }).warnings[0].code, "dpi-range");
  });

  it("MM_PER_INCH s'écrit 25,4 en FR et 25.4 en EN (formatage Intl)", () => {
    assert.equal(v.MM_PER_INCH.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), "25,4");
    assert.equal(v.MM_PER_INCH.toLocaleString("en-GB", { maximumFractionDigits: 2 }), "25.4");
  });
});
