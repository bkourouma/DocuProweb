import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, it } from "node:test";
import { posts } from "../../src/lib/blog.ts";
import { guides } from "../../src/lib/guides.ts";
import { landingsArchives } from "../../src/lib/landings-archives.ts";
import { landingsCourriers } from "../../src/lib/landings-courriers.ts";

// Contrôle de tous les liens internes écrits en dur dans le code et les contenus (src/lib, src/components, src/app) :
// chacun doit pointer vers une route qui existe. Les routes sont déduites du code (arborescence des pages, contenus,
// wiki, redirections de next.config.ts). Le test liste tous les liens morts d'un coup (fichier:ligne -> lien).
// Hors périmètre : liens externes, ancres seules, mailto/tel, assets (/images/, /_next/, /api/, fichiers avec extension),
// href dynamiques (gabarits ${...}, concaténations) et href écrits dans des expressions (ternaires, appels de fonction).

const ROOT = new URL("../../", import.meta.url);
const rootPath = (p: string) => join(new URL(p, ROOT).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const WIKI_DIR = new URL("src/lib/wiki/", ROOT);

// --- Routes valides -------------------------------------------------------------------------------------------------

/** Pages statiques : dossiers de src/app/[lang] qui contiennent un page.tsx, sans segment dynamique. */
function staticPages(dir: string, prefix = ""): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory() || name.startsWith("[")) continue;
    const route = `${prefix}/${name}`;
    if (existsSync(join(full, "page.tsx"))) out.push(route);
    out.push(...staticPages(full, route));
  }
  return out;
}

const pageRoot = rootPath("src/app/[lang]");
const routes = new Set<string>(["/", ...staticPages(pageRoot)]);

// Redirections de next.config.ts : sources valides (anciennes adresses, /login, /connexion).
const nextConfig = readFileSync(rootPath("next.config.ts"), "utf8");
const redirectsBlock = nextConfig.match(/legacyRedirects[^=]*=\s*\[([\s\S]*?)\n\];/)?.[1] ?? "";
for (const m of redirectsBlock.matchAll(/\[\s*"(\/[^"]*)"\s*,/g)) routes.add(m[1]);

for (const l of [...landingsArchives, ...landingsCourriers]) routes.add(`/${l.slug}`);
for (const g of guides) routes.add(`/guides/${g.slug}`);
for (const p of posts) routes.add(`/blog/${p.slug}`);

// index.ts du wiki n'est pas importable sous `node --test` (imports sans extension) : on charge les fichiers de domaine.
type WikiDomain = { slug: string; features: { slug: string }[] };
for (const f of readdirSync(WIKI_DIR).filter((n) => n.endsWith(".fr.ts"))) {
  const { domain } = (await import(new URL(f, WIKI_DIR).href)) as { domain: WikiDomain };
  routes.add(`/wiki/${domain.slug}`);
  for (const feat of domain.features) routes.add(`/wiki/${domain.slug}/${feat.slug}`);
}

/** Les routes dynamiques ouvertes : /evenements/<slug> (et ses sous-pages, ex. /presence). */
const isValidRoute = (path: string) =>
  routes.has(path) || path.startsWith("/evenements/") || path === "/admin/evenements" || path.startsWith("/admin/evenements/");

// --- Extraction -----------------------------------------------------------------------------------------------------

const SKIPPED_DIRS = ["src/app/admin", "src/app/api"];
const SOURCE_EXT = /\.(?:ts|tsx|mts|mjs)$/;

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(rootPath("."), full).replaceAll("\\", "/");
    if (SKIPPED_DIRS.includes(rel)) continue;
    if (statSync(full).isDirectory()) sourceFiles(full, out);
    else if (SOURCE_EXT.test(name) || rel === "src/lib/assistant/knowledge.md") out.push(full);
  }
  return out;
}

type Link = { file: string; line: number; raw: string; path: string };

// href: "/x", href="/x", href={"/x"} (guillemets simples, doubles ou accent grave sans ${}).
const HREF = /\bhref\s*[:=]\s*\{?\s*(["'`])(\/(?:(?!\1)[^\\$\n])*)\1(?!\s*[+.?])/g;
// Liens markdown : [texte](/chemin)
const MARKDOWN = /\]\((\/[^)\s]*)\)/g;

const lineOf = (text: string, index: number) => text.slice(0, index).split("\n").length;

/** Vrai si la correspondance est dans un commentaire de ligne (// ou bloc JSDoc), où les exemples « (/chemin) » abondent. */
function inComment(text: string, index: number): boolean {
  const start = text.lastIndexOf("\n", index - 1) + 1;
  const before = text.slice(start, index);
  return /^\s*(?:\/\/|\/?\*)/.test(before) || /\s\/\/\s/.test(before);
}

/** Retire ?query et #ancre, puis le préfixe /en. Renvoie null pour un lien hors périmètre. */
function normalize(raw: string): string | null {
  if (raw.startsWith("//")) return null;
  let path = raw.split(/[?#]/)[0];
  if (/^\/(?:images|_next|api)(?:\/|$)/.test(path) || /\.[a-z0-9]{2,5}$/i.test(path)) return null;
  if (path === "/en") path = "/";
  else if (path.startsWith("/en/")) path = path.slice(3);
  if (path.length > 1) path = path.replace(/\/$/, "");
  return path || "/";
}

export function extractLinks(file: string, text: string): Link[] {
  const links: Link[] = [];
  const add = (raw: string, index: number) => {
    if (file.endsWith(".ts") || file.endsWith(".tsx") || file.endsWith(".mjs") || file.endsWith(".mts")) {
      if (inComment(text, index)) return;
    }
    const path = normalize(raw);
    if (path !== null) links.push({ file, line: lineOf(text, index), raw, path });
  };
  for (const m of text.matchAll(HREF)) add(m[2], m.index);
  for (const m of text.matchAll(MARKDOWN)) add(m[1], m.index);
  return links;
}

const allLinks = sourceFiles(rootPath("src")).flatMap((f) =>
  extractLinks(relative(rootPath("."), f).replaceAll("\\", "/"), readFileSync(f, "utf8")),
);

// --- Tests ----------------------------------------------------------------------------------------------------------

describe("liens internes : extracteur", () => {
  const sample = [
    'a: { href: "/tarifs" }',
    '<Link href="/en/faq#q1">x</Link>',
    "<a href={'/contact?x=1'}>",
    "<a href={`/blog`}>",
    '<a href={`/blog/${slug}`}>',
    'href: "/guides/" + slug',
    'href="https://exemple.fr/x"',
    'href="#haut"',
    'href="mailto:a@b.c"',
    'href="/images/logo.png"',
    'href="/api/lead"',
    'href="/docs/fiche.pdf"',
    "// [exemple](/chemin) en commentaire",
    " * href=\"/chemin\"",
    "texte [Tarifs](/tarifs) et [Wiki](/wiki/x/y#a)",
    "[externe](https://x.fr) [ancre](#a)",
  ].join("\n");
  const found = extractLinks("x.ts", sample).map((l) => `${l.line}:${l.path}`);

  it("extrait les href littéraux et les liens markdown, sans ?query ni #ancre ni préfixe /en", () => {
    assert.deepEqual(found, ["1:/tarifs", "2:/faq", "3:/contact", "4:/blog", "15:/tarifs", "15:/wiki/x/y"]);
  });
});

describe("liens internes : routes", () => {
  it("les routes de référence sont déduites du code", () => {
    for (const r of ["/", "/tarifs", "/faq", "/contact", "/comparatif", "/outils", "/guides", "/blog", "/wiki", "/login", "/connexion"]) {
      assert.ok(routes.has(r), `route attendue absente : ${r}`);
    }
    assert.ok(routes.size > 40, `trop peu de routes (${routes.size})`);
    assert.ok(allLinks.length > 50, `trop peu de liens extraits (${allLinks.length})`);
  });

  it("tous les liens internes pointent vers une route existante", () => {
    const dead = allLinks.filter((l) => !isValidRoute(l.path));
    const report = dead.map((l) => `  ${l.file}:${l.line} -> ${l.raw}`).join("\n");
    assert.equal(dead.length, 0, `${dead.length} lien(s) mort(s) sur ${allLinks.length} :\n${report}`);
  });
});
