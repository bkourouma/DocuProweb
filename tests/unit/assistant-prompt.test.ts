import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";

const read = (rel: string) => readFileSync(new URL(`../../${rel}`, import.meta.url), "utf8");

const FORBIDDEN = /immotopia|immobili|agence|syndic|\bbail|baux|locataire|loyer|support@immotopia/i;

describe("assistant DocuPro IA : base de connaissances (knowledge.md)", () => {
  const md = read("src/lib/assistant/knowledge.md");

  it("ne contient aucun reste de l'ancien site immobilier", () => {
    assert.doesNotMatch(md, FORBIDDEN);
  });

  it("porte la section de limites, sans domaine ni lien en dur", () => {
    assert.match(md, /Limites connues et points à ne pas promettre/);
    assert.doesNotMatch(md, /docupro\.example|https?:\/\//);
  });
});

// prompt.ts importe des modules sans extension (« ../site ») que node --test ne résout pas :
// on contrôle donc son source plutôt que la valeur exportée.
describe("assistant DocuPro IA : prompt système (source de prompt.ts)", () => {
  const src = read("src/lib/assistant/prompt.ts");
  const site = read("src/lib/site.ts");

  it("ne contient aucun mot interdit", () => {
    assert.doesNotMatch(src, FORBIDDEN);
  });

  it("garde les marqueurs lus par la route et le widget", () => {
    assert.ok(src.includes("[[DEMO]]"));
    assert.ok(src.includes("[[WHATSAPP]]"));
  });

  it("interdit de donner un prix et ne dépend plus de pricing ni de format", () => {
    assert.match(src, /Ne donne jamais de prix/);
    assert.doesNotMatch(src, /from "\.\.\/(pricing|format)"/);
    assert.doesNotMatch(src, /FCFA|grille tarifaire/i);
  });

  it("donne l'e-mail via contact.email, sans adresse en dur", () => {
    assert.ok(src.includes("${contact.email}"));
    assert.doesNotMatch(src, /[a-z0-9._-]+@[a-z0-9-]+\.[a-z]{2,}/i);
    assert.ok(site.includes("email: `support@${SITE_DOMAIN}`"));
  });

  it("liste les outils depuis tools.ts et reste déterministe", () => {
    assert.ok(src.includes('import { tools } from "../tools"'));
    assert.doesNotMatch(src, /new Date|Date\.now/);
  });
});

describe("assistant DocuPro IA : acquisition sans intercalaire", () => {
  const PROMISE = /(intercalaires?|QR)[^.\n]{0,40}(lus?|lecture)[^.\n]{0,30}(à l'acquisition|lors de l'acquisition)|découpage automatique[^.\n]{0,30}(à l'acquisition|par lot)(?![^.\n]*(ne |pas|non))/i;

  it("ne promet plus la lecture des QR ni l'OCR à l'acquisition", () => {
    const md = read("src/lib/assistant/knowledge.md");
    const src = read("src/lib/assistant/prompt.ts");
    assert.doesNotMatch(md, /Deux modes : sans intercalaire/);
    assert.doesNotMatch(md, /numérisation de masse par intercalaires/);
    assert.doesNotMatch(src, /intercalaires à QR, acquisition par lot, OCR/);
    assert.doesNotMatch(src, PROMISE);
    assert.match(md, /non proposés? à l'écran/);
    assert.match(src, /sans intercalaire/);
  });
});
