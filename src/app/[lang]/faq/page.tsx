import type { Metadata } from "next";
import { FaqPage } from "@/components/faq-page";
import { alternates, hasLocale, translator } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  return {
    title: { absolute: t("FAQ DocuPro : vos questions sur la GED et l'archivage", "DocuPro FAQ: your questions about EDM and archiving") },
    description: t(
      "Docu-Archives, Docu-Courriers, numérisation par QR, conservation, sécurité, IA, hébergement, reprise des données : les réponses aux questions fréquentes sur DocuPro.",
      "Docu-Archives, Docu-Courriers, QR-code scanning, retention, security, AI, hosting, data migration: answers to frequently asked questions about DocuPro.",
    ),
    alternates: alternates(lang, "/faq"),
  };
}

export default function Page() {
  return <FaqPage />;
}
