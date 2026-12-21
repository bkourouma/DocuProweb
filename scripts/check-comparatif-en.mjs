// Vérifie que la traduction anglaise (src/lib/comparatif-data.en.ts) suit bien comparatif-data.ts :
// même nombre de lignes et, ligne par ligne, mêmes domaine et statuts ; les domaines de chaque ligne
// doivent exister dans comparatif-domains.ts. À lancer après chaque retouche : node scripts/check-comparatif-en.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const lib = (f) => readFileSync(fileURLToPath(new URL(`../src/lib/${f}`, import.meta.url)), "utf8");

const rowRe = /\{ domain: "([^"]+)", feature: .*?, statuses: (\[[^\]]*\]), note: .*? \}/g;
const parse = (text) => [...text.matchAll(rowRe)].map((m) => m.slice(1).join(" | "));

const ids = new Set([...lib("comparatif-domains.ts").matchAll(/\{ id: "([^"]+)", label:/g)].map((m) => m[1]));
const fr = parse(lib("comparatif-data.ts"));
const en = parse(lib("comparatif-data.en.ts"));
let errors = 0;
if (fr.length !== en.length) {
  console.error(`✗ lignes : ${fr.length} en français, ${en.length} en anglais`);
  errors++;
}
for (let i = 0; i < Math.min(fr.length, en.length); i++) {
  if (fr[i] !== en[i]) {
    console.error(`✗ ligne n° ${i + 1} :\n  fr ${fr[i]}\n  en ${en[i]}`);
    errors++;
  }
  const domain = fr[i].split(" | ")[0];
  if (!ids.has(domain)) {
    console.error(`✗ ligne n° ${i + 1} : domaine inconnu « ${domain} »`);
    errors++;
  }
}
for (const id of ids) {
  if (!fr.some((r) => r.startsWith(`${id} | `))) {
    console.error(`✗ domaine sans ligne : ${id}`);
    errors++;
  }
}
console.log(`lignes : ${fr.length} (fr) / ${en.length} (en), ${ids.size} domaines`);
if (errors) {
  console.error(`${errors} écart(s).`);
  process.exit(1);
}
console.log("✓ Traduction alignée.");
