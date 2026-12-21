import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/page-hero";
import { WikiLink } from "@/components/wiki/wiki-link";
import { WikiSearch } from "@/components/wiki/wiki-search";
import { breadcrumbLd, ModuleChips, StatusBadge } from "@/components/wiki/wiki-ui";
import { alternates, hasLocale, localizeHref, ogLocale, translator } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { moduleLabels, moduleOrder, profileLabels, statusMetas, wikiFor, wikiHref } from "@/lib/wiki";

export async function generateMetadata({ params }: PageProps<"/[lang]/wiki">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = translator(lang);
  const { stats } = wikiFor(lang);
  const title = t("Wiki des fonctionnalités DocuPro : GED et archivage", "DocuPro feature wiki: document and mail management");
  const description = t(
    `Les ${stats.features} fonctionnalités et ${stats.actions} actions de DocuPro expliquées une à une : Docu-Archives, Docu-Courriers, espaces, IA et workflows.`,
    `DocuPro's ${stats.features} features and ${stats.actions} actions explained one by one: Docu-Archives, Docu-Courriers, workspaces, AI and workflows.`,
  );
  return {
    title: { absolute: title },
    description,
    alternates: alternates(lang, "/wiki"),
    openGraph: { title, description, url: localizeHref(lang, "/wiki"), locale: ogLocale[lang] },
  };
}

export default async function WikiPage({ params }: PageProps<"/[lang]/wiki">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = translator(lang);
  const wiki = wikiFor(lang);
  const { domains, allFeatures, stats } = wiki;

  const crumbs = [{ label: "Wiki", href: "/wiki" }];
  const name = t("Wiki des fonctionnalités DocuPro", "DocuPro feature wiki");
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbLd(crumbs, lang),
            {
              "@type": "CollectionPage",
              name,
              description: t(
                "Fonctionnalités de DocuPro, la GED et le système d'archivage électronique : Docu-Archives, Docu-Courriers, espaces, IA et workflows.",
                "DocuPro features, the document and electronic archiving system: Docu-Archives, Docu-Courriers, workspaces, AI and workflows.",
              ),
              url: `${SITE_URL}${localizeHref(lang, "/wiki")}`,
              inLanguage: lang === "en" ? "en" : "fr-CI",
              hasPart: domains.map((d) => ({ "@type": "WebPage", name: d.title, url: `${SITE_URL}${localizeHref(lang, wikiHref(d.slug))}` })),
            },
          ],
        }}
      />
      <main className="bg-paper">
        <PageHero eyebrow={t("Wiki des fonctionnalités", "Feature wiki")} title={t("Tout ce que fait DocuPro, action par action.", "Everything DocuPro does, action by action.")}>
          <p>
            {t(
              `${stats.features} fonctionnalités, ${stats.actions} actions : ce que vous pouvez faire dans l'application, qui peut le faire et où le trouver.`,
              `${stats.features} features, ${stats.actions} actions: what you can do in the application, who can do it and where to find it.`,
            )}
          </p>
          <WikiSearch entries={wiki.searchEntries()} />
        </PageHero>

        <div className="mx-auto max-w-6xl px-5 py-12 md:py-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl">{t("Parcourir par domaine", "Browse by domain")}</h2>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {domains.map((d) => {
              const actions = d.features.reduce((n, f) => n + f.actions.length, 0);
              return (
                <section key={d.slug} className="flex min-w-0 flex-col rounded-[22px] bg-white p-5 ring-1 ring-ink-900/[0.07] sm:p-6 md:p-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      <WikiLink href={wikiHref(d.slug)} className="hover:text-brand-600">
                        {d.title}
                      </WikiLink>
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-ink-900/45">
                      {d.features.length} {t("pages", "pages")} · {actions} {t("actions", "actions")}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-900/65">{d.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-0.5 md:mt-4 md:gap-y-1.5">
                    {d.features.map((f) => (
                      <li key={f.slug}>
                        <WikiLink href={wikiHref(d.slug, f.slug)} className="inline-block py-3 text-sm font-medium break-words md:py-0 text-brand-600 hover:underline">
                          {f.title}
                        </WikiLink>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <ModuleChips modules={wiki.domainModules(d)} locale={lang} />
                    <WikiLink href={wikiHref(d.slug)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold md:min-h-0 text-ink-900 hover:text-brand-600">
                      {t("Voir le domaine", "See the domain")} <ArrowRight className="size-4" aria-hidden />
                    </WikiLink>
                  </div>
                </section>
              );
            })}
          </div>

          <section className="mt-14 sm:mt-20">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl">{t("Les modules de DocuPro", "DocuPro modules")}</h2>
            <p className="mt-4 max-w-3xl text-base text-ink-900/65 sm:text-lg">
              {t(
                "Chaque fonctionnalité indique les modules de l'application qu'elle concerne. Les formules d'abonnement sont détaillées sur la page des tarifs.",
                "Each feature lists the application modules it belongs to. Subscription plans are detailed on the pricing page.",
              )}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moduleOrder.map((m) => {
                const list = allFeatures.filter(({ feature }) => feature.modules.includes(m));
                const inDomains = domains.filter((d) => d.features.some((f) => f.modules.includes(m)));
                return (
                  <div key={m} className="rounded-[22px] bg-white p-5 ring-1 ring-ink-900/[0.07] sm:p-6">
                    <p className="text-xs font-semibold tracking-[0.14em] text-ink-900/45 uppercase">{t("Module", "Module")}</p>
                    <h3 className="mt-1 font-display text-xl font-bold">{moduleLabels[lang][m]}</h3>
                    <p className="mt-1 text-sm text-ink-900/60">
                      {list.length} {t("fonctionnalités", "features")}
                    </p>
                    <ul className="mt-3 md:mt-4 md:space-y-1.5">
                      {inDomains.map((d) => (
                        <li key={d.slug}>
                          <WikiLink href={wikiHref(d.slug)} className="inline-block py-3 text-sm text-ink-900/75 md:py-0 hover:text-brand-600">
                            {d.title}
                          </WikiLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <WikiLink href="/tarifs" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-600 md:min-h-0 hover:underline">
              {t("Voir les tarifs", "See pricing")} <ArrowRight className="size-4" aria-hidden />
            </WikiLink>
          </section>

          <section className="mt-14 grid gap-4 sm:mt-20 sm:gap-5 md:grid-cols-2">
            <div className="rounded-[22px] bg-white p-5 ring-1 ring-ink-900/[0.07] sm:p-6 md:p-7">
              <h2 className="font-display text-xl font-bold">{t("Comment lire ce wiki", "How to read this wiki")}</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-900/70">
                {(["disponible", "deploiement", "developpement"] as const).map((s) => (
                  <li key={s} className="flex flex-col items-start gap-1.5">
                    <StatusBadge status={s} locale={lang} />
                    {statusMetas[lang][s].hint}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] bg-white p-5 ring-1 ring-ink-900/[0.07] sm:p-6 md:p-7">
              <h2 className="font-display text-xl font-bold">{t("Qui fait quoi", "Who does what")}</h2>
              <p className="mt-4 text-sm text-ink-900/70">
                {t(
                  "Chaque page indique les profils qui utilisent la fonctionnalité dans la configuration de départ : ",
                  "Each page lists the profiles that use the feature in the default setup: ",
                )}
                {Object.values(profileLabels[lang]).join(", ").toLowerCase()}
                {t(
                  ". Votre organisation peut ensuite réattribuer les droits à ses propres rôles.",
                  ". Your organization can then reassign rights to its own roles.",
                )}
              </p>
            </div>
          </section>
        </div>
      </main>
      <FinalCta />
    </>
  );
}
