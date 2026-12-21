import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/page-hero";
import { localizeHref } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("Page introuvable | DocuPro", "Page not found | DocuPro"), robots: { index: false } };
}

export default async function NotFound() {
  const { locale, t } = await getI18n();
  const links = [
    { href: "/", label: t("Accueil", "Home"), text: t("Découvrir la GED / SAE", "Discover the document management suite") },
    { href: "/tarifs", label: t("Tarifs", "Pricing"), text: t("Les offres, sur devis", "Our offers, on quote") },
    { href: "/outils", label: t("Outils gratuits", "Free tools"), text: t("Intercalaires, durée d'utilité, bordereaux, plan de classement", "Divider sheets, retention periods, transfer slips, filing plans") },
    { href: "/contact", label: "Contact", text: t("Réserver une démonstration", "Book a demo") },
  ];
  return (
    <>
      <Navbar />
      <main className="bg-paper">
        <PageHero eyebrow={t("Erreur 404", "Error 404")} title={t("Cette page n'existe pas (ou plus).", "This page doesn't exist (anymore).")}>
          {t(
            "Elle a peut-être été déplacée lors de la refonte du site. Voici par où continuer :",
            "It may have moved during the website redesign. Here's where to go next:",
          )}
        </PageHero>
        <section className="mx-auto grid max-w-4xl gap-3 px-5 py-10 sm:grid-cols-2 sm:gap-4 sm:py-14">
          {links.map((l) => (
            <Link
              key={l.href}
              href={localizeHref(locale, l.href)}
              className="group flex min-h-11 items-center justify-between gap-3 md:min-h-0 md:gap-0 rounded-[22px] border border-ink-900/[0.07] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="min-w-0">
                <span className="block font-display text-lg font-bold">{l.label}</span>
                <span className="block text-sm text-ink-900/60">{l.text}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </section>
      </main>
      <FinalCta />
    </>
  );
}
