// Vérifie les pages thématiques de src/lib/landings.ts : slugs et titres uniques, longueur des balises,
// pages déclarées en français seulement, pages liées existantes, liens internes valides (landings, wiki, guides),
// et règles éditoriales communes (mots hérités, année, prix, promesse datée, FAQ, liens /tarifs et /contact).
// Aucun appel réseau. À lancer : node scripts/check-landings.mjs
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const lib = (f) => fileURLToPath(new URL(`../src/lib/${f}`, import.meta.url));

// Transpile les modules TypeScript nécessaires vers un dossier temporaire (imports relatifs réécrits en .mjs)
const out = mkdtempSync(join(tmpdir(), "landings-"));
for (const f of ["landings", "landings-archives", "landings-courriers", "french-only"]) {
  const js = ts.transpileModule(readFileSync(lib(`${f}.ts`), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText.replace(/from "\.\/([\w-]+)"/g, 'from "./$1.mjs"');
  writeFileSync(join(out, `${f}.mjs`), js);
}
const { landings } = await import(pathToFileURL(join(out, "landings.mjs")).href);
const { frenchOnlyPaths } = await import(pathToFileURL(join(out, "french-only.mjs")).href);

let errors = 0;
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  errors++;
};

const slugs = landings.map((l) => l.slug);
const guideSlugs = [...readFileSync(lib("guides.ts"), "utf8").matchAll(/^\s+slug: "([\w-]+)"/gm)].map((m) => m[1]);
const toolSlugs = [...readFileSync(lib("tools.ts"), "utf8").matchAll(/^\s+slug: "([\w-]+)"/gm)].map((m) => m[1]);
const staticRoutes = ["/", "/tarifs", "/contact", "/faq", "/comparatif", "/outils", "/versions", "/wiki", "/guides", "/blog"];

const textsOf = (l) => [
  l.intro,
  ...l.sections.flatMap((s) => [
    s.intro,
    s.note,
    ...(s.paragraphs ?? []),
    ...(s.bullets ?? []),
    ...(s.items ?? []).map((i) => i.text),
    ...(s.table ? s.table.rows.flat() : []),
  ]),
  ...l.faq.map((f) => f.a),
];

const wikiLinkOk = (domain, feature) => {
  const file = lib(`wiki/${domain}.ts`);
  if (!existsSync(file)) return false;
  return !feature || readFileSync(file, "utf8").includes(`slug: "${feature}"`);
};

for (const l of landings) {
  const at = `/${l.slug}`;
  if (slugs.filter((s) => s === l.slug).length > 1) fail(`${at} : slug en double`);
  if (!frenchOnlyPaths.includes(at)) fail(`${at} : absent de src/lib/french-only.ts`);
  if (landings.filter((o) => o.metaTitle === l.metaTitle).length > 1) fail(`${at} : titre en double`);
  if (landings.filter((o) => o.h1 === l.h1).length > 1) fail(`${at} : h1 en double`);
  if (landings.filter((o) => o.metaDescription === l.metaDescription).length > 1) fail(`${at} : description en double`);
  if (l.metaTitle.length > 66) fail(`${at} : titre trop long (${l.metaTitle.length})`);
  if (l.metaDescription.length < 110 || l.metaDescription.length > 165) fail(`${at} : description de ${l.metaDescription.length} caractères (110 à 165 attendus)`);
  if (!l.h1.trim() || !l.intro.trim() || l.sections.length === 0) fail(`${at} : h1, intro ou sections vides`);
  for (const r of l.related) if (!slugs.includes(r)) fail(`${at} : page liée inconnue « ${r} »`);
  const texts = textsOf(l).filter(Boolean);
  for (const t of texts) {
    for (const m of t.matchAll(/\]\((\/[^)]*)\)/g)) {
      const path = m[1];
      const [, a, b, c] = path.split("/");
      if (a === "wiki") {
        if (b && !wikiLinkOk(b, c)) fail(`${at} : lien wiki cassé ${path}`);
      } else if (a === "guides") {
        if (b && !guideSlugs.includes(b)) fail(`${at} : lien guide cassé ${path}`);
      } else if (a === "outils" && b) {
        if (!toolSlugs.includes(b)) fail(`${at} : lien outil cassé ${path}`);
      } else if (!staticRoutes.includes(path) && !slugs.includes(path.slice(1))) fail(`${at} : lien interne inconnu ${path}`);
    }
  }
}

// Règles éditoriales communes à toutes les pages : pas de mot hérité de l'ancienne vitrine, pas de date ni de prix,
// pas de promesse floue, FAQ de 5 à 8 questions, liens vers /tarifs et /contact.
const forbidden = /immotopia|immobili|agence|syndic|\bbail|locataire/i;
for (const l of landings) {
  const at = `/${l.slug}`;
  const all = [l.metaTitle, l.metaDescription, l.eyebrow, l.h1, ...textsOf(l), ...l.faq.map((f) => f.q)].filter(Boolean).join("\n");
  const bad = all.match(forbidden);
  if (bad) fail(`${at} : mot hérité de l'ancienne vitrine « ${bad[0]} »`);
  if (l.faq.length < 5 || l.faq.length > 8) fail(`${at} : FAQ de ${l.faq.length} questions (5 à 8 attendues)`);
  if (/\b20[2-3]\d\b/.test(all)) fail(`${at} : une année figure dans le texte`);
  if (/\bFCFA\b|\bXOF\b|€|\$/.test(all)) fail(`${at} : un prix figure dans le texte`);
  if (/prochainement|d'ici|bientôt disponible/i.test(all)) fail(`${at} : formule de livraison datée ou floue`);
  if (!/\/tarifs\)/.test(all)) fail(`${at} : pas de lien vers /tarifs`);
  if (!/\/contact\)/.test(all)) fail(`${at} : pas de lien vers /contact`);
}

rmSync(out, { recursive: true, force: true });
console.log(`${landings.length} pages thématiques contrôlées.`);
if (errors) {
  console.error(`${errors} écart(s).`);
  process.exit(1);
}
console.log("✓ Pages thématiques conformes.");
