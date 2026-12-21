// Liens internes des textes du wiki : fonctions pures (sans dépendance), partagées par les composants WikiLink et WikiText
// et vérifiées par tests/unit/wiki-links.test.ts.

export type WikiLocale = "fr" | "en";

/** Adresse d'une page du wiki : « /wiki » ou « /wiki/domaine/fonctionnalite », ancre ou paramètres compris. */
export const isWikiPath = (href: string) => /^\/wiki(?=$|[/#?])/.test(href);

/**
 * Adresse à publier pour un lien interne. Le wiki existe dans les deux langues : « /wiki/… » devient « /en/wiki/… » en anglais.
 * Les autres adresses suivent la règle habituelle du site (`fallback`, par exemple `localizeLink`).
 */
export function wikiLinkHref(locale: WikiLocale, href: string, fallback: (href: string) => string = (h) => h) {
  if (!isWikiPath(href)) return fallback(href);
  return locale === "en" ? `/en${href}` : href;
}

export type WikiTextPart = { kind: "text"; text: string } | { kind: "link"; text: string; href: string };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Découpe un texte de contenu en morceaux de texte et en liens « [texte](/chemin) ». */
export function splitWikiText(text: string): WikiTextPart[] {
  const parts: WikiTextPart[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push({ kind: "text", text: text.slice(last, m.index) });
    parts.push({ kind: "link", text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
  return parts;
}
