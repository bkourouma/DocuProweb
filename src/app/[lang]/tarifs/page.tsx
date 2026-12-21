import type { Metadata } from "next";
import { FinalCta } from "@/components/final-cta";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/page-hero";
import { Pricing } from "@/components/pricing";
import { SoftwareJsonLd } from "@/components/json-ld";
import { alternates, hasLocale, translator } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";

export async function generateMetadata({ params }: PageProps<"/[lang]/tarifs">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  return {
    title: t("Tarifs | DocuPro", "Pricing | DocuPro"),
    description: t(
      "Les tarifs DocuPro en FCFA HT/mois pour Docu-Archives et Docu-Courriers : estimez votre abonnement et réservez une démonstration.",
      "DocuPro pricing in FCFA excl. VAT/month for Docu-Archives and Docu-Courriers: estimate your subscription and book a demo.",
    ),
    alternates: alternates(lang, "/tarifs"),
  };
}

export default async function TarifsPage() {
  const { t } = await getI18n();
  return (
    <>
      <Navbar />
      <SoftwareJsonLd />
      <main>
        <PageHero eyebrow={t("Tarifs", "Pricing")} title={t("Des tarifs clairs, en FCFA.", "Clear pricing, in FCFA.")}>
          {t(
            "Organisations, administrations ou cabinets : choisissez votre formule, estimez votre abonnement en quelques secondes, et réservez une démonstration.",
            "Organizations, administrations or firms: pick your plan, estimate your subscription in seconds, and book a demo.",
          )}
        </PageHero>
        <Pricing comparisonOpen />
      </main>
      <FinalCta />
    </>
  );
}
