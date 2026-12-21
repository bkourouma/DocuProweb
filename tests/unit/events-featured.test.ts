import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";

// featured.ts ne contient que des types et une constante : lecture du source, sans dépendre de la résolution des imports.
const src = readFileSync(new URL("../../src/lib/events/featured.ts", import.meta.url), "utf8");

describe("événement mis en avant", () => {
  it("est null par défaut : aucun bandeau sur l'accueil", () => {
    assert.match(src, /export const featuredEvent: FeaturedEvent \| null = null;/);
  });
});
