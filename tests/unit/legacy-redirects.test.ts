import assert from "node:assert/strict";
import { it } from "node:test";

const config = (await import(new URL("../../next.config.ts", import.meta.url).href)).default;

it("les pages d'accès clients redirigent en 301 vers l'application", async () => {
  const redirects = await config.redirects();
  for (const source of ["/login", "/connexion"]) {
    const rule = redirects.find((r: { source: string }) => r.source === source);
    assert.deepEqual(rule, { source, destination: "https://app.docupro.example/login", statusCode: 301 });
  }
});
