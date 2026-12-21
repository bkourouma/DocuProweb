import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { isWikiPath, splitWikiText, wikiLinkHref } from "../../src/lib/wiki/links.ts";
import { liensEntrants } from "../../src/lib/wiki/maillage.ts";

// Contrôle du wiki des fonctionnalités : les liens internes pointent vers des fiches qui existent, les adresses sont uniques,
// le français et l'anglais ont la même structure, et aucun mot de l'ancien contenu immobilier ne subsiste.
// index.ts n'est pas importable tel quel sous `node --test` (imports sans extension) : on charge les fichiers de domaine.

const WIKI_DIR = new URL("../../src/lib/wiki/", import.meta.url);
const COMPONENTS_DIR = new URL("../../src/components/wiki/", import.meta.url);
const LANGS = ["fr", "en"] as const;

type Action = { title: string; goal: string; input?: string; output?: string; prereq?: string; profiles?: string[]; status?: string };
type Feature = {
  slug: string;
  title: string;
  h1?: string;
  metaTitle: string;
  summary: string;
  intro: string;
  enBref?: string;
  sections?: { title: string; body: (string | string[])[] }[];
  modules: string[];
  profiles: string[];
  menu?: string;
  status: string;
  actions: Action[];
  faq?: { q: string; a: string }[];
  related?: string[];
};
type Domain = { slug: string; title: string; metaTitle: string; summary: string; intro: string; features: Feature[] };

const domainFiles = readdirSync(WIKI_DIR)
  .filter((f) => f.endsWith(".fr.ts"))
  .map((f) => f.replace(/\.fr\.ts$/, ""))
  .sort();

async function load(lang: (typeof LANGS)[number]) {
  const domains: Domain[] = [];
  for (const name of domainFiles) {
    const mod = (await import(new URL(`${name}.${lang}.ts`, WIKI_DIR).href)) as { domain: Domain };
    domains.push(mod.domain);
  }
  return domains;
}

const anchor = (title: string) =>
  title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Textes qui acceptent des liens « [texte](/chemin) ». */
const linkedTexts = (f: Feature) => [f.intro, f.enBref ?? "", ...(f.sections ?? []).flatMap((s) => s.body.flat()), ...(f.faq ?? []).map((x) => x.a)];
const targetsOf = (text: string) => [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
const refsOf = (f: Feature) => linkedTexts(f).flatMap(targetsOf);

const data = { fr: await load("fr"), en: await load("en") };

describe("wiki : fichiers et index", () => {
  it("chaque domaine existe en français et en anglais, et index.ts les importe", () => {
    const index = readFileSync(new URL("index.ts", WIKI_DIR), "utf8");
    assert.ok(domainFiles.length > 0);
    for (const name of domainFiles) {
      for (const lang of LANGS) {
        assert.ok(index.includes(`"./${name}.${lang}"`), `index.ts n'importe pas ${name}.${lang}`);
      }
    }
    const enFiles = readdirSync(WIKI_DIR).filter((f) => f.endsWith(".en.ts")).length;
    assert.equal(enFiles, domainFiles.length);
  });
});

for (const lang of LANGS) {
  const domains = data[lang];
  const refs = new Set(domains.flatMap((d) => d.features.map((f) => `${d.slug}/${f.slug}`)));

  describe(`wiki (${lang}) : adresses`, () => {
    it("les domaines ont des adresses uniques", () => {
      const slugs = domains.map((d) => d.slug);
      assert.equal(new Set(slugs).size, slugs.length);
      for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
    });

    it("les fonctionnalités ont des adresses uniques dans leur domaine, et les actions des ancres uniques", () => {
      for (const d of domains) {
        const slugs = d.features.map((f) => f.slug);
        assert.equal(new Set(slugs).size, slugs.length, `adresse en double dans ${d.slug}`);
        for (const f of d.features) {
          assert.match(f.slug, /^[a-z0-9-]+$/);
          const anchors = f.actions.map((a) => anchor(a.title));
          assert.equal(new Set(anchors).size, anchors.length, `action en double dans ${d.slug}/${f.slug}`);
        }
      }
    });

    it("chaque fiche a une adresse complète unique (domaine/fonctionnalité)", () => {
      const all = domains.flatMap((d) => d.features.map((f) => `${d.slug}/${f.slug}`));
      assert.equal(new Set(all).size, all.length);
    });
  });

  describe(`wiki (${lang}) : liens internes`, () => {
    it("les liens des textes pointent vers une fiche du wiki qui existe", () => {
      for (const d of domains) {
        const texts = [d.intro];
        for (const t of texts) {
          for (const target of targetsOf(t)) {
            assert.match(target, /^\/wiki(\/[a-z0-9-]+){0,2}$/, `lien inattendu dans ${d.slug} : ${target}`);
            const [, , dom, feat] = target.split("/");
            if (feat) assert.ok(refs.has(`${dom}/${feat}`), `lien cassé dans ${d.slug} : ${target}`);
            else if (dom) assert.ok(domains.some((x) => x.slug === dom), `lien cassé dans ${d.slug} : ${target}`);
          }
        }
        for (const f of d.features) {
          for (const target of refsOf(f)) {
            assert.match(target, /^\/wiki\/[a-z0-9-]+\/[a-z0-9-]+$/, `lien inattendu dans ${d.slug}/${f.slug} : ${target}`);
            assert.ok(refs.has(target.replace(/^\/wiki\//, "")), `lien cassé dans ${d.slug}/${f.slug} : ${target}`);
            assert.notEqual(target, `/wiki/${d.slug}/${f.slug}`, `${d.slug}/${f.slug} se cite elle-même`);
          }
        }
      }
    });

    it("les fiches liées (related) existent et ne sont pas la fiche elle-même", () => {
      for (const d of domains) {
        for (const f of d.features) {
          for (const r of f.related ?? []) {
            assert.ok(refs.has(r), `related introuvable dans ${d.slug}/${f.slug} : ${r}`);
            assert.notEqual(r, `${d.slug}/${f.slug}`);
          }
        }
      }
    });

    it("la table de maillage entrant ne contient que des fiches existantes, sans auto-lien", () => {
      for (const [cible, sources] of Object.entries(liensEntrants)) {
        assert.ok(refs.has(cible), `cible inconnue : ${cible}`);
        for (const s of sources) {
          assert.ok(refs.has(s), `source inconnue pour ${cible} : ${s}`);
          assert.notEqual(s, cible);
        }
      }
    });

    it("chaque fiche est citée par au moins une autre fiche", () => {
      const cited = new Set<string>(Object.keys(liensEntrants));
      for (const d of domains) {
        for (const f of d.features) {
          for (const r of f.related ?? []) cited.add(r);
          for (const target of refsOf(f)) cited.add(target.replace(/^\/wiki\//, ""));
        }
      }
      for (const r of refs) assert.ok(cited.has(r), `fiche jamais citée : ${r}`);
    });
  });

  describe(`wiki (${lang}) : champs de référencement`, () => {
    it("les titres de balise et les descriptions respectent les longueurs du wiki", () => {
      for (const d of domains) {
        assert.ok(d.metaTitle.length <= 70, `metaTitle trop long : ${d.slug}`);
        assert.ok(d.summary.length >= 100 && d.summary.length <= 165, `summary hors limites : ${d.slug} (${d.summary.length})`);
        for (const f of d.features) {
          assert.ok(f.metaTitle.length <= 60, `metaTitle trop long : ${d.slug}/${f.slug} (${f.metaTitle.length})`);
          assert.ok(f.summary.length >= 100 && f.summary.length <= 165, `summary hors limites : ${d.slug}/${f.slug} (${f.summary.length})`);
        }
      }
    });
  });
}

describe("wiki : parité français / anglais", () => {
  it("même structure dans les deux langues", () => {
    assert.equal(data.fr.length, data.en.length);
    data.fr.forEach((dfr, i) => {
      const den = data.en[i];
      assert.equal(den.slug, dfr.slug);
      assert.deepEqual(
        den.features.map((f) => f.slug),
        dfr.features.map((f) => f.slug),
        `fonctionnalités différentes dans ${dfr.slug}`,
      );
      dfr.features.forEach((ffr, j) => {
        const fen = den.features[j];
        const where = `${dfr.slug}/${ffr.slug}`;
        assert.deepEqual(fen.modules, ffr.modules, `modules : ${where}`);
        assert.deepEqual(fen.profiles, ffr.profiles, `profiles : ${where}`);
        assert.equal(fen.status, ffr.status, `status : ${where}`);
        assert.deepEqual(fen.related ?? [], ffr.related ?? [], `related : ${where}`);
        assert.equal(Boolean(fen.h1), Boolean(ffr.h1), `h1 : ${where}`);
        assert.equal(Boolean(fen.enBref), Boolean(ffr.enBref), `enBref : ${where}`);
        assert.equal(Boolean(fen.menu), Boolean(ffr.menu), `menu : ${where}`);
        assert.equal((fen.sections ?? []).length, (ffr.sections ?? []).length, `sections : ${where}`);
        assert.equal((fen.faq ?? []).length, (ffr.faq ?? []).length, `faq : ${where}`);
        assert.equal(fen.actions.length, ffr.actions.length, `actions : ${where}`);
        assert.deepEqual(refsOf(fen), refsOf(ffr), `liens des textes : ${where}`);
        ffr.actions.forEach((afr, k) => {
          const aen = fen.actions[k];
          for (const key of ["input", "output", "prereq", "profiles", "status"] as const) {
            assert.equal(Boolean(aen[key]), Boolean(afr[key]), `${key} de l'action « ${afr.title} » : ${where}`);
          }
          assert.deepEqual(aen.profiles ?? [], afr.profiles ?? [], `profils de l'action « ${afr.title} » : ${where}`);
          assert.equal(aen.status, afr.status, `statut de l'action « ${afr.title} » : ${where}`);
        });
      });
    });
  });

  it("l'anglais est bien traduit (aucun titre de fiche identique au français hors noms propres)", () => {
    const same: string[] = [];
    data.fr.forEach((dfr, i) => {
      dfr.features.forEach((ffr, j) => {
        if (ffr.summary === data.en[i].features[j].summary) same.push(`${dfr.slug}/${ffr.slug}`);
      });
    });
    assert.deepEqual(same, []);
  });
});

describe("wiki : vocabulaire", () => {
  const forbidden = /immotopia|immobili|agence|syndic|\bbail|locataire/i;
  const scan = (dir: URL) =>
    readdirSync(dir)
      .filter((f) => /\.(ts|tsx)$/.test(f))
      .map((f) => ({ f, text: readFileSync(new URL(f, dir), "utf8") }));

  it("aucun mot de l'ancien contenu immobilier dans src/lib/wiki ni dans src/components/wiki", () => {
    for (const { f, text } of [...scan(WIKI_DIR), ...scan(COMPONENTS_DIR)]) {
      const hit = text.match(forbidden);
      assert.equal(hit, null, `${f} contient « ${hit?.[0]} »`);
    }
  });
});

describe("wiki : localisation des liens (WikiLink et WikiText)", () => {
  it("un lien /wiki prend le préfixe /en en anglais et reste inchangé en français", () => {
    assert.equal(wikiLinkHref("en", "/wiki"), "/en/wiki");
    assert.equal(wikiLinkHref("en", "/wiki/recherche-et-export"), "/en/wiki/recherche-et-export");
    assert.equal(wikiLinkHref("en", "/wiki/recherche-et-export/fiche-d-un-document#onglets"), "/en/wiki/recherche-et-export/fiche-d-un-document#onglets");
    assert.equal(wikiLinkHref("fr", "/wiki/recherche-et-export/fiche-d-un-document"), "/wiki/recherche-et-export/fiche-d-un-document");
    assert.equal(wikiLinkHref("fr", "/wiki"), "/wiki");
  });

  it("les adresses hors wiki passent par la règle habituelle du site", () => {
    const fallback = (h: string) => `fallback:${h}`;
    assert.equal(wikiLinkHref("en", "/tarifs", fallback), "fallback:/tarifs");
    assert.equal(wikiLinkHref("en", "/wikipedia", fallback), "fallback:/wikipedia");
    assert.equal(wikiLinkHref("fr", "/tarifs"), "/tarifs");
  });

  it("splitWikiText sépare le texte et les liens", () => {
    assert.deepEqual(splitWikiText("Voir [la recherche](/wiki/a/b), puis [l'export](/wiki/a/c)."), [
      { kind: "text", text: "Voir " },
      { kind: "link", text: "la recherche", href: "/wiki/a/b" },
      { kind: "text", text: ", puis " },
      { kind: "link", text: "l'export", href: "/wiki/a/c" },
      { kind: "text", text: "." },
    ]);
    assert.deepEqual(splitWikiText("Sans lien."), [{ kind: "text", text: "Sans lien." }]);
  });

  it("tous les liens des textes anglais sont publiés sous /en/wiki, tous les liens français sous /wiki", () => {
    for (const lang of LANGS) {
      for (const d of data[lang]) {
        for (const f of d.features) {
          for (const text of linkedTexts(f)) {
            for (const part of splitWikiText(text)) {
              if (part.kind !== "link") continue;
              const href = wikiLinkHref(lang, part.href);
              assert.ok(isWikiPath(part.href), `lien hors wiki dans ${d.slug}/${f.slug} : ${part.href}`);
              assert.equal(href, lang === "en" ? `/en${part.href}` : part.href);
              assert.ok(href.startsWith(lang === "en" ? "/en/wiki/" : "/wiki/"));
            }
          }
        }
      }
    }
  });

  it("les composants utilisent ces fonctions (et non SmartLink, qui garde /wiki en français)", () => {
    const source = readFileSync(new URL("wiki-link.tsx", COMPONENTS_DIR), "utf8");
    assert.ok(source.includes("wikiLinkHref"));
    assert.ok(source.includes("splitWikiText"));
    assert.ok(!source.includes("smart-link"));
  });
});
