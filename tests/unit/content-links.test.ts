import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { posts } from "../../src/lib/blog.ts";
import { guides } from "../../src/lib/guides.ts";
import { landingsArchives } from "../../src/lib/landings-archives.ts";
import { landingsCourriers } from "../../src/lib/landings-courriers.ts";
import { frenchOnlyPaths } from "../../src/lib/french-only.ts";

// Contrôle des contenus éditoriaux : parité FR/EN du blog et validité des liens internes
// (guides, blog, pages thématiques). Les textes anglais ne doivent pas viser de page en français seulement.

const landings = [...landingsArchives, ...landingsCourriers];
const landingSlugs = landings.map((l) => l.slug);
const guideSlugs = guides.map((g) => g.slug);
const postSlugs = posts.map((p) => p.slug);
const staticRoutes = ["/", "/tarifs", "/contact", "/faq", "/comparatif", "/guides", "/blog", "/wiki"];
const bilingualRoutes = ["/", "/tarifs", "/contact", "/faq", "/comparatif", "/blog"];

/** Tous les liens internes d'une valeur : « [texte](/chemin) » dans les chaînes, et champs `href`. */
function linksOf(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    for (const m of value.matchAll(/\]\((\/[^)\s]*)\)/g)) out.push(m[1]);
  } else if (Array.isArray(value)) {
    for (const v of value) linksOf(v, out);
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "href" && typeof v === "string") out.push(v);
      else linksOf(v, out);
    }
  }
  return out;
}

// Outils et wiki : bilingues ; leurs routes exactes sont contrôlées par tests/unit/internal-links.test.ts.
const isToolOrWiki = (path: string) => /^\/outils(\/[a-z-]+)?$/.test(path) || /^\/wiki(\/[a-z-]+){0,2}$/.test(path);

const isValid = (path: string) => {
  const [, a, b] = path.split("/");
  if (staticRoutes.includes(path) || isToolOrWiki(path)) return true;
  if (a === "guides") return guideSlugs.includes(b);
  if (a === "blog") return postSlugs.includes(b);
  return landingSlugs.includes(path.slice(1));
};

const shape = (blocks: { type: string; items?: unknown[]; rows?: unknown[][]; head?: unknown[] }[]) =>
  blocks.map((b) => [b.type, b.items?.length ?? "", b.rows?.length ?? "", b.head?.length ?? ""].join(":"));

describe("blog : parité FR/EN", () => {
  for (const p of posts) {
    it(`${p.slug} a la même structure en français et en anglais`, () => {
      assert.equal(p.en.sections.length, p.fr.sections.length);
      p.fr.sections.forEach((s, i) => assert.deepEqual(shape(p.en.sections[i].blocks), shape(s.blocks), `section ${s.id}`));
      assert.equal(p.en.faq.length, p.fr.faq.length);
      assert.equal(p.en.productLinks.length, p.fr.productLinks.length);
    });
    it(`${p.slug} : dates cohérentes`, () => {
      assert.ok(p.updated >= p.published);
      assert.ok(p.updated <= "2026-12-21");
    });
  }
});

describe("liens internes", () => {
  it("les pages thématiques sont déclarées en français seulement", () => {
    for (const l of landings) assert.ok(frenchOnlyPaths.includes(`/${l.slug}`), l.slug);
  });

  it("les pages thématiques, guides et textes français du blog ne contiennent que des liens valides", () => {
    const sources: [string, unknown][] = [
      ...landings.map((l) => [`landing ${l.slug}`, l] as [string, unknown]),
      ...guides.map((g) => [`guide ${g.slug}`, g] as [string, unknown]),
      ...posts.map((p) => [`blog ${p.slug} (fr)`, p.fr] as [string, unknown]),
    ];
    for (const [name, value] of sources) {
      for (const link of linksOf(value)) assert.ok(isValid(link), `${name} : lien inconnu ${link}`);
    }
  });

  it("les pages liées (related) existent", () => {
    for (const l of landings) for (const r of l.related) assert.ok(landingSlugs.includes(r), `${l.slug} -> ${r}`);
    for (const g of guides) for (const r of g.related) assert.ok(guideSlugs.includes(r), `${g.slug} -> ${r}`);
    for (const p of posts) for (const r of p.related) assert.ok(postSlugs.includes(r), `${p.slug} -> ${r}`);
  });

  it("les textes anglais du blog ne visent aucune page en français seulement", () => {
    for (const p of posts) {
      for (const link of linksOf(p.en)) {
        const ok = bilingualRoutes.includes(link) || isToolOrWiki(link) || (link.startsWith("/blog/") && postSlugs.includes(link.slice(6)));
        assert.ok(ok, `blog ${p.slug} (en) : lien vers une page non bilingue ${link}`);
      }
    }
  });
});
