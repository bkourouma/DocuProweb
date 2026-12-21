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
    title: t("Offres et devis | DocuPro", "Offers and quotes | DocuPro"),
    description: t(
      "Docu-Archives, Docu-Courriers ou les deux réunis : offres par périmètre, critères de dimensionnement et options. Devis établi après démonstration et cadrage.",
      "Docu-Archives, Docu-Courriers or both together: offers by scope, sizing criteria and options. Quote drawn up after a demo and scoping.",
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
        <PageHero eyebrow={t("Offres", "Offers")} title={t("Une offre sur devis, adaptée à votre besoin.", "A quoted offer, tailored to your needs.")}>
          {t(
            "Choisissez votre périmètre (archives, courrier ou les deux), découvrez comment nous dimensionnons l'offre, puis demandez une démonstration pour obtenir votre devis.",
            "Choose your scope (archives, mail or both), see how we size the offer, then request a demo to get your quote.",
          )}
        </PageHero>
        <Pricing comparisonOpen />
      </main>
      <FinalCta />
    </>
  );
}
