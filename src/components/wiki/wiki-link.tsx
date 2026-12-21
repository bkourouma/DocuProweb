"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { Fragment } from "react";
import { useLocale } from "@/components/locale-provider";
import { localizeLink } from "@/lib/i18n";
import { splitWikiText, wikiLinkHref } from "@/lib/wiki/links";

/**
 * Lien interne du wiki : le wiki existe en français et en anglais, donc « /wiki/… » prend le préfixe de la langue courante
 * (« /en/wiki/… »), contrairement à SmartLink qui garde en français les rubriques déclarées « français seulement ».
 * Les autres adresses (« /tarifs ») suivent la règle habituelle.
 */
export function WikiLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const locale = useLocale();
  return <Link {...props} href={wikiLinkHref(locale, href, (h) => localizeLink(locale, h))} />;
}

/** Texte de contenu qui contient des liens internes « [texte](/chemin) » (même format que InlineLinks), liens du wiki localisés. */
export function WikiText({ text, linkClassName = "font-medium text-brand-600 underline-offset-2 hover:underline" }: { text: string; linkClassName?: string }) {
  return (
    <>
      {splitWikiText(text).map((p, i) => (
        <Fragment key={i}>
          {p.kind === "text" ? (
            p.text
          ) : (
            <WikiLink href={p.href} className={linkClassName}>
              {p.text}
            </WikiLink>
          )}
        </Fragment>
      ))}
    </>
  );
}
