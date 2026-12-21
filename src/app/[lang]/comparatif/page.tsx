import type { Metadata } from "next";
import { ComparatifView } from "@/components/comparatif/comparatif-view";
import { FinalCta } from "@/components/final-cta";
import { Navbar } from "@/components/navbar";
import { rows } from "@/lib/comparatif";
import { alternates, hasLocale, ogLocale, translator } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/comparatif">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  const title = t(
    "Comparatif DocuPro : face aux approches courantes d'archivage et de courrier",
    "DocuPro comparison: against common archiving and mail approaches",
  );
  const description = t(
    `${rows.length} fonctions comparées par domaine : acquisition, recherche, cycle de vie, courrier, sécurité. Dossiers partagés, GED générique, SAE, papier : des tendances, à valider en démonstration.`,
    `${rows.length} features compared by domain: acquisition, search, life cycle, mail, security. Shared folders, generic DMS, archiving system, paper: general trends, to be validated in a demo.`,
  );
  return {
    title,
    description,
    alternates: alternates(lang, "/comparatif"),
    openGraph: { title, description, locale: ogLocale[lang] },
  };
}

export default function ComparatifPage() {
  return (
    <>
      <Navbar />
      <main className="bg-paper">
        <ComparatifView />
      </main>
      <FinalCta />
    </>
  );
}
