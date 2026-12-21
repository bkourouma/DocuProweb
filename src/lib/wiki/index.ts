// Wiki des fonctionnalités (/wiki) : une page par domaine et une page par fonctionnalité, en français et en anglais.
// Les textes vivent dans deux fichiers par domaine (« <domaine>.fr.ts » et « <domaine>.en.ts », même dossier) ; ce fichier
// les assemble, porte les libellés communs et vérifie au chargement (donc au build) que les adresses sont uniques et que
// les liens entre pages existent, dans chaque langue. Les adresses sont les mêmes en français et en anglais.

import type { Locale } from "../i18n";
import { domain as acquisitionFr } from "./acquisition-et-ocr.fr";
import { domain as acquisitionEn } from "./acquisition-et-ocr.en";
import { domain as administrationFr } from "./administration-et-utilisateurs.fr";
import { domain as administrationEn } from "./administration-et-utilisateurs.en";
import { domain as connecteursFr } from "./connecteurs-workflows-et-ia.fr";
import { domain as connecteursEn } from "./connecteurs-workflows-et-ia.en";
import { domain as courriersFr } from "./courriers-bureau-d-ordre.fr";
import { domain as courriersEn } from "./courriers-bureau-d-ordre.en";
import { domain as cycleDeVieFr } from "./cycle-de-vie-documentaire.fr";
import { domain as cycleDeVieEn } from "./cycle-de-vie-documentaire.en";
import { domain as espacesFr } from "./espaces-et-editeur.fr";
import { domain as espacesEn } from "./espaces-et-editeur.en";
import { domain as gouvernanceFr } from "./gouvernance-et-securite.fr";
import { domain as gouvernanceEn } from "./gouvernance-et-securite.en";
import { domain as imputationFr } from "./imputation-et-parapheur.fr";
import { domain as imputationEn } from "./imputation-et-parapheur.en";
import { domain as intercalairesFr } from "./intercalaires-et-qr.fr";
import { domain as intercalairesEn } from "./intercalaires-et-qr.en";
import { liensEntrants } from "./maillage";
import { domain as pretFr } from "./pret-et-communication.fr";
import { domain as pretEn } from "./pret-et-communication.en";
import { domain as rechercheFr } from "./recherche-et-export.fr";
import { domain as rechercheEn } from "./recherche-et-export.en";
import { domain as tableauxFr } from "./tableaux-de-bord.fr";
import { domain as tableauxEn } from "./tableaux-de-bord.en";
import type { WikiAction, WikiDomain, WikiFeature, WikiModuleId, WikiProfile, WikiStatus } from "./types";

export type * from "./types";

/** Domaines dans l'ordre du wiki : la même liste, texte français puis texte anglais. */
const domainsByLocale: Record<Locale, WikiDomain[]> = {
  fr: [
    intercalairesFr,
    acquisitionFr,
    rechercheFr,
    cycleDeVieFr,
    pretFr,
    courriersFr,
    imputationFr,
    tableauxFr,
    gouvernanceFr,
    administrationFr,
    espacesFr,
    connecteursFr,
  ],
  en: [
    intercalairesEn,
    acquisitionEn,
    rechercheEn,
    cycleDeVieEn,
    pretEn,
    courriersEn,
    imputationEn,
    tableauxEn,
    gouvernanceEn,
    administrationEn,
    espacesEn,
    connecteursEn,
  ],
};

export const wikiHref = (domain?: string, feature?: string) => ["/wiki", domain, feature].filter(Boolean).join("/");

/** Ancre d'une action dans sa page : « Générer des intercalaires » → « generer-des-intercalaires ». */
export const actionAnchor = (a: WikiAction) =>
  a.title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Modules de l'application, dans l'ordre d'affichage. */
export const moduleOrder: WikiModuleId[] = ["docu-archives", "docu-courriers", "docu-ged", "docu-flow", "socle"];

export const moduleLabels: Record<Locale, Record<WikiModuleId, string>> = {
  fr: {
    "docu-archives": "Docu-Archives",
    "docu-courriers": "Docu-Courriers",
    "docu-ged": "Docu-GED",
    "docu-flow": "Docu-Flow",
    socle: "Socle commun",
  },
  en: {
    "docu-archives": "Docu-Archives",
    "docu-courriers": "Docu-Courriers",
    "docu-ged": "Docu-GED",
    "docu-flow": "Docu-Flow",
    socle: "Common platform",
  },
};

export const profileLabels: Record<Locale, Record<WikiProfile, string>> = {
  fr: {
    administrateur: "Administrateur de l'organisation",
    archiviste: "Archiviste",
    utilisateur: "Utilisateurs habilités",
    "bureau-ordre": "Bureau d'ordre",
    destinataire: "Destinataire du courrier",
    direction: "Direction",
    "agent-numerisation": "Poste de numérisation",
    "operateur-plateforme": "Opérateur de la plateforme",
  },
  en: {
    administrateur: "Organization administrator",
    archiviste: "Records manager",
    utilisateur: "Authorized users",
    "bureau-ordre": "Mail registry",
    destinataire: "Mail recipient",
    direction: "Management",
    "agent-numerisation": "Scanning workstation",
    "operateur-plateforme": "Platform operator",
  },
};

export const statusMetas: Record<Locale, Record<WikiStatus, { label: string; hint: string }>> = {
  fr: {
    disponible: { label: "Disponible", hint: "Fonction établie de l'application." },
    deploiement: {
      label: "En cours de déploiement",
      hint: "Présente dans l'application et en cours de déploiement : sa disponibilité pour votre organisation se confirme en démonstration.",
    },
    developpement: {
      label: "En développement",
      hint: "Fonction en cours de développement : pas encore en production. Elle figure ici pour information, sans date.",
    },
  },
  en: {
    disponible: { label: "Available", hint: "Established feature of the application." },
    deploiement: {
      label: "Being rolled out",
      hint: "Present in the application and being rolled out: its availability for your organization is confirmed in a demo.",
    },
    developpement: {
      label: "In development",
      hint: "Feature under development: not yet in production. It is listed here for information, with no date.",
    },
  },
};

export const actionStatus = (f: WikiFeature, a: WikiAction): WikiStatus => a.status ?? f.status;

export type WikiSearchEntry = { title: string; context: string; href: string; kind: "fonctionnalite" | "action" };

function buildWiki(locale: Locale) {
  const domains = domainsByLocale[locale];
  const domainBySlug = (slug: string) => domains.find((d) => d.slug === slug);
  function featureBySlug(domain: string, feature: string) {
    const d = domainBySlug(domain);
    const f = d?.features.find((x) => x.slug === feature);
    return d && f ? { domain: d, feature: f } : undefined;
  }
  /** « domaine/fonctionnalite » → fonctionnalité et domaine. */
  const featureByRef = (ref: string) => featureBySlug(...(ref.split("/") as [string, string]));
  const allFeatures = domains.flatMap((domain) => domain.features.map((feature) => ({ domain, feature })));
  return {
    domains,
    domainBySlug,
    featureBySlug,
    featureByRef,
    allFeatures,
    stats: {
      domains: domains.length,
      features: allFeatures.length,
      actions: allFeatures.reduce((n, { feature }) => n + feature.actions.length, 0),
    },
    /** Modules qui concernent au moins une fonctionnalité du domaine. */
    domainModules: (d: WikiDomain) => moduleOrder.filter((m) => d.features.some((f) => f.modules.includes(m))),
    /** Fonctionnalités précédente et suivante dans l'ordre du wiki (navigation en bas de page). */
    neighbours(domain: string, feature: string) {
      const i = allFeatures.findIndex((x) => x.domain.slug === domain && x.feature.slug === feature);
      return { prev: allFeatures[i - 1], next: allFeatures[i + 1] };
    },
    /** Index léger pour la recherche côté navigateur (titres seulement, pas les textes). */
    searchEntries(): WikiSearchEntry[] {
      return allFeatures.flatMap(({ domain, feature }) => {
        const href = wikiHref(domain.slug, feature.slug);
        return [
          { title: feature.title, context: domain.title, href, kind: "fonctionnalite" as const },
          ...feature.actions.map((a) => ({
            title: a.title,
            context: `${domain.title} › ${feature.title}`,
            href: `${href}#${actionAnchor(a)}`,
            kind: "action" as const,
          })),
        ];
      });
    },
  };
}

export type Wiki = ReturnType<typeof buildWiki>;
const wikis: Record<Locale, Wiki> = { fr: buildWiki("fr"), en: buildWiki("en") };

/** Le wiki dans la langue demandée. */
export const wikiFor = (locale: Locale): Wiki => wikis[locale];

/** Fiches que la fiche « domaine/fonctionnalite » doit citer dans « À lire aussi » (maillage entrant, table maillage.ts). */
export const wikiLiensSortants = (ref: string) =>
  Object.entries(liensEntrants)
    .filter(([, sources]) => sources.includes(ref))
    .map(([cible]) => cible);

// Exports en français, conservés pour le plan du site (src/app/sitemap.ts) : les adresses sont les mêmes dans les deux langues.
export const wikiDomains = wikis.fr.domains;
export const allFeatures = wikis.fr.allFeatures;

// Contrôles au chargement (donc au build) : une erreur ici casse `next build` plutôt qu'une page.
for (const locale of ["fr", "en"] as const) {
  const w = wikis[locale];
  for (const d of w.domains) {
    const seen = new Set<string>();
    for (const f of d.features) {
      if (seen.has(f.slug)) throw new Error(`Wiki (${locale}) : fonctionnalité en double « ${d.slug}/${f.slug} »`);
      seen.add(f.slug);
      const anchors = new Set<string>();
      for (const a of f.actions) {
        const id = actionAnchor(a);
        if (anchors.has(id)) throw new Error(`Wiki (${locale}) : action en double « ${a.title} » dans ${d.slug}/${f.slug}`);
        anchors.add(id);
      }
      for (const r of f.related ?? []) {
        if (!w.featureByRef(r)) throw new Error(`Wiki (${locale}) : lien « ${r} » introuvable dans ${d.slug}/${f.slug}`);
      }
      // Liens « [texte](/wiki/domaine/fonctionnalite) » écrits dans l'introduction, le résumé « En bref » et les sections.
      const texts = [f.intro, f.enBref ?? "", ...(f.sections ?? []).flatMap((s) => s.body.flat())];
      for (const t of texts) {
        for (const m of t.matchAll(/\]\(\/wiki\/([a-z0-9-]+)\/([a-z0-9-]+)\)/g)) {
          if (!w.featureBySlug(m[1], m[2])) throw new Error(`Wiki (${locale}) : lien « /wiki/${m[1]}/${m[2]} » introuvable dans ${d.slug}/${f.slug}`);
        }
      }
    }
  }
  if (new Set(w.domains.map((d) => d.slug)).size !== w.domains.length) throw new Error(`Wiki (${locale}) : domaine en double`);
}

// Table de maillage entrant : cibles et sources doivent exister, et une fiche ne se cite pas elle-même.
for (const [cible, sources] of Object.entries(liensEntrants)) {
  if (!wikis.fr.featureByRef(cible)) throw new Error(`Wiki : cible de maillage « ${cible} » introuvable`);
  for (const s of sources) {
    if (s === cible) throw new Error(`Wiki : maillage « ${cible} » se cite elle-même`);
    if (!wikis.fr.featureByRef(s)) throw new Error(`Wiki : source de maillage « ${s} » introuvable (pour ${cible})`);
  }
}
