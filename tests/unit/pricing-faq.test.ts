import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqGroups } from "../../src/lib/faq.ts";
import { offerJsonLd, packs, packsByLocale, packsEnText, type Pack } from "../../src/lib/pricing.ts";
import { releases } from "../../src/lib/releases.ts";

describe("FAQ", () => {
  it("chaque question et chaque réponse existe en français et en anglais", () => {
    assert.ok(faqGroups.length > 0);
    for (const g of faqGroups) {
      assert.ok(g.title.fr.trim() && g.title.en.trim(), "titre de groupe");
      assert.ok(g.items.length > 0);
      for (const f of g.items) {
        for (const v of [f.q.fr, f.q.en, f.a.fr, f.a.en]) assert.ok(v.trim().length > 0, `texte vide : ${f.q.fr}`);
      }
    }
  });
});

describe("offres", () => {
  it("le texte anglais couvre tous les packs, sans pack en trop", () => {
    assert.deepEqual(Object.keys(packsEnText).sort(), packs.map((p) => p.id).sort());
    for (const p of packsByLocale.en) assert.ok(p.name.trim() && p.audience.trim() && p.included.trim());
  });

  it("aucun pack n'a de prix public", () => {
    for (const p of packs) assert.equal(p.monthly, null);
  });

  it("l'offre JSON-LD n'émet ni price ni priceSpecification quand monthly est null", () => {
    for (const p of packs) {
      const offer = offerJsonLd(p, "d", "https://exemple.test/tarifs");
      assert.ok(!("price" in offer) && !("priceSpecification" in offer) && !("priceCurrency" in offer));
      assert.equal(offer.name, p.name);
    }
  });

  it("l'offre JSON-LD émet le prix quand le pack en porte un", () => {
    const offer = offerJsonLd({ ...packs[0], monthly: 1 } as Pack, "d", "u") as Record<string, unknown>;
    assert.equal(offer.price, 1);
    assert.ok("priceSpecification" in offer);
  });
});

describe("journal des versions", () => {
  it("dates ISO valides, décroissantes, jamais dans le futur", () => {
    const now = Date.now();
    let prev = Infinity;
    for (const r of releases) {
      assert.match(r.date, /^\d{4}-\d{2}-\d{2}$/);
      const t = Date.parse(r.date);
      assert.ok(Number.isFinite(t), r.date);
      assert.ok(t <= now, `date future : ${r.date}`);
      assert.ok(t <= prev, `ordre croissant à ${r.date}`);
      prev = t;
    }
  });
});
