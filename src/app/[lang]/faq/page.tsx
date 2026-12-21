import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqPage } from "@/components/faq-page";

export const metadata: Metadata = {
  title: { absolute: "FAQ DocuPro : vos questions sur la GED et l'archivage" },
  description:
    "Docu-Archives, Docu-Courriers, DocuPro IA, tarifs, sécurité, reprise des données : les réponses aux questions fréquentes sur DocuPro.",
  alternates: { canonical: "/faq" },
};

export default async function Page({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (lang !== "fr") notFound();
  return <FaqPage />;
}
