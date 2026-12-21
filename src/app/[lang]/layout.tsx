import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { GoogleAnalytics } from "@/components/consent/google-analytics";
import { OrganizationJsonLd } from "@/components/json-ld";
import { Providers } from "@/components/providers";
import { TrackingGuard } from "@/components/tracking-guard";
import { alternates, hasLocale, htmlLang, locales, ogLocale, translator } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const inter = localFont({
  src: "../fonts/inter-latin-100-900.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});
const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-500-800.woff2",
  weight: "500 800",
  display: "swap",
  variable: "--font-bricolage",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  return {
    metadataBase: new URL(SITE_URL),
    alternates: alternates(lang, "/"),
    // Titre ≤ 60 caractères et description ≤ 155 : au-delà, Google tronque l'extrait dans les résultats
    title: t("DocuPro, GED et archivage électronique (SAE)", "DocuPro, document management and electronic archiving"),
    description: t(
      "Docu-Archives (GED, archivage) et Docu-Courriers (gestion du courrier) dans une seule interface, avec l'assistant DocuPro IA.",
      "Docu-Archives (document management, archiving) and Docu-Courriers (mail management) in one interface, with the DocuPro IA assistant.",
    ),
    openGraph: {
      title: t("DocuPro — GED et archivage électronique pour les organisations", "DocuPro — Document management and electronic archiving for organizations"),
      description: t(
        "Numérisation par lot, indexation, recherche plein texte, cycle de vie documentaire, bureau d'ordre et suivi des échéances du courrier.",
        "Batch scanning, indexing, full-text search, document lifecycle, mail registry and tracking of mail due dates.",
      ),
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      type: "website",
      siteName: "DocuPro",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070f",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    // data-scroll-behavior : Next 16 coupe le défilement fluide (globals.css) pendant un changement de page ;
    // sans lui, la remontée en haut de la nouvelle page est interrompue et on arrive en bas.
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth" className={`${inter.variable} ${bricolage.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <OrganizationJsonLd />
        <Providers locale={lang}>
          {children}
          <TrackingGuard>
            <CookieConsent />
          </TrackingGuard>
        </Providers>
        <TrackingGuard>
          <Analytics />
        </TrackingGuard>
        {/* Google Analytics 4 : seulement en production, sur le vrai site et après « Accepter » (Umami reste ci-dessus, sans cookie) */}
        <TrackingGuard>
          <GoogleAnalytics />
        </TrackingGuard>
      </body>
    </html>
  );
}
