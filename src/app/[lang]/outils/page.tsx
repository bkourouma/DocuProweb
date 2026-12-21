import type { Metadata } from "next";
import { Lock, Sparkles, Zap } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { Navbar } from "@/components/navbar";
import { SmartLink } from "@/components/smart-link";
import { ToolsGrid } from "@/components/tools/tools-grid";
import { alternates, hasLocale, ogLocale, translator } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  const title = t(
    "Outils gratuits pour l'archivage et le courrier",
    "Free tools for archiving and mail",
  );
  const description = t(
    "Intercalaires à QR, échéance de conservation, bordereau de versement, accusé de réception, plan de classement, volumétrie : outils gratuits, sans inscription.",
    "QR dividers, retention deadline, transfer slip, acknowledgement of receipt, filing plan, digitisation volume: free tools, no sign-up.",
  );
  return {
    title,
    description,
    alternates: alternates(lang, "/outils"),
    openGraph: { title, description, locale: ogLocale[lang], type: "website" },
  };
}

export default async function OutilsPage() {
  const { t } = await getI18n();
  const badges = [
    { Icon: Sparkles, label: t("100 % gratuit", "100% free") },
    { Icon: Zap, label: t("Sans inscription", "No sign-up") },
    { Icon: Lock, label: t("Aucune donnée conservée", "No data stored") },
  ];
  return (
    <>
      <Navbar />
      <main className="bg-paper">
        <section className="relative isolate overflow-hidden bg-ink-950 pt-28 pb-16 text-center sm:pt-36 sm:pb-20 text-white md:pb-28">
          <div className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]" />
          <div
            aria-hidden
            className="absolute -top-40 left-1/2 -z-10 h-[800px] w-[1300px] -translate-x-1/2"
            style={{
              background: "radial-gradient(closest-side, rgba(91,91,247,0.32), rgba(255,138,61,0.12) 55%, transparent)",
            }}
          />
          <div className="mx-auto max-w-4xl px-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-white/80 uppercase backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-mint-400" /> {t("Outils gratuits", "Free tools")}
            </span>
            <h1 className="mt-6 font-display text-[2rem] leading-[1.08] sm:text-4xl sm:leading-[1.03] font-bold tracking-tight text-balance md:text-7xl">
              {t("La boîte à outils ", "The toolbox for ")}
              <span className="text-gradient">{t("de l'archivage et du courrier.", "archiving and mail.")}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-white/65 sm:text-lg">
              {t(
                "Intercalaires à QR, échéances de conservation, bordereaux, accusés de réception, plan de classement, volumétrie de numérisation : préparez vos documents et faites vos calculs en quelques secondes. Et pour gérer tout cela dans la durée, DocuPro prend le relais.",
                "QR dividers, retention deadlines, transfer slips, acknowledgements of receipt, filing plans, digitisation volumes: prepare your documents and run your numbers in seconds. And to manage all of it over time, DocuPro takes over.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-white/70">
              {badges.map(({ Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 ring-1 ring-white/10 md:py-2">
                  <Icon className="size-4 text-mint-400" /> {label}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="mx-auto -mt-10 max-w-6xl px-4 pb-16 sm:px-5 md:pb-24">
          <ToolsGrid />
        </section>
        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            {t("Des outils simples, utilisables tout de suite", "Simple tools, ready to use right away")}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: t("Gratuits et sans inscription", "Free, no sign-up"),
                text: t(
                  "Ouvrez l'outil, remplissez les champs, c'est tout : pas de compte à créer.",
                  "Open the tool, fill in the fields, that's it: no account to create.",
                ),
              },
              {
                title: t("Calculs et PDF dans votre navigateur", "Calculations and PDFs in your browser"),
                text: t(
                  "Les calculs et la génération des documents PDF se font dans votre navigateur ; aucune donnée n'est conservée.",
                  "Calculations and PDF generation run in your browser; no data is stored.",
                ),
              },
              {
                title: t("Vos règles, pas les nôtres", "Your rules, not ours"),
                text: t(
                  "Durées, préfixes, hypothèses : vous paramétrez tout et les calculs restent visibles. Aucune règle légale n'est imposée par les outils.",
                  "Periods, prefixes, assumptions: you set everything and the calculations stay visible. The tools impose no legal rule.",
                ),
              },
            ].map(({ title, text }) => (
              <div key={title} className="rounded-[22px] bg-white p-6 ring-1 ring-ink-900/[0.07]">
                <h3 className="font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm text-ink-900/65">{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="flex flex-col gap-5 rounded-[28px] bg-white p-8 ring-1 ring-ink-900/[0.07] md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                {t("Vos archives et votre courrier méritent mieux qu'un tableur", "Your archives and your mail deserve better than a spreadsheet")}
              </h2>
              <p className="mt-3 text-ink-900/65">
                {t(
                  "Les outils gratuits règlent un besoin ponctuel. Pour gérer vos archives et votre courrier au quotidien, découvrez DocuPro : Docu-Archives pour l'archivage, Docu-Courriers pour le courrier.",
                  "The free tools cover a one-off need. To manage your archives and your mail day to day, discover DocuPro: Docu-Archives for archiving, Docu-Courriers for mail.",
                )}
              </p>
            </div>
            <SmartLink
              href="/tarifs"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-800"
            >
              {t("Voir les tarifs", "See pricing")}
            </SmartLink>
          </div>
        </section>
      </main>
      <FinalCta />
    </>
  );
}
