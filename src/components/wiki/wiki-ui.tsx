import { ChevronRight } from "lucide-react";
import { DemoButton } from "@/components/demo-button";
import { WikiLink } from "@/components/wiki/wiki-link";
import { translator, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { moduleLabels, moduleOrder, statusMetas, type WikiModuleId, type WikiStatus } from "@/lib/wiki";

export type Crumb = { label: string; href: string };

/** Fil d'Ariane visible ; le dernier élément est la page courante. */
export function WikiBreadcrumb({ items, locale = "fr" }: { items: Crumb[]; locale?: Locale }) {
  const t = translator(locale);
  return (
    <nav aria-label={t("Fil d'Ariane", "Breadcrumb")} className="text-sm break-words text-ink-900/55">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={c.href} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-ink-900/30" aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-ink-900/80">
                {c.label}
              </span>
            ) : (
              <WikiLink href={c.href} className="inline-block py-3 hover:text-brand-600 md:py-0 hover:underline">
                {c.label}
              </WikiLink>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Données structurées du fil d'Ariane (accueil compris). Les adresses sont celles de la langue demandée. */
export function breadcrumbLd(items: Crumb[], locale: Locale = "fr") {
  const t = translator(locale);
  const prefix = locale === "en" ? "/en" : "";
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ label: t("Accueil", "Home"), href: "/" }, ...items].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href === "/" ? `${SITE_URL}${prefix}` : `${SITE_URL}${prefix}${c.href}`,
    })),
  };
}

export function StatusBadge({ status, locale, className = "" }: { status: WikiStatus; locale: Locale; className?: string }) {
  const meta = statusMetas[locale][status];
  const ready = status === "disponible";
  const dev = status === "developpement";
  return (
    <span
      title={meta.hint}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ring-1 ${
        ready ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20" : dev ? "bg-ink-900/[0.06] text-ink-900/70 ring-ink-900/15" : "bg-sun-500/10 text-[#b45309] ring-sun-500/30"
      } ${className}`}
    >
      <span className={`size-1.5 rounded-full ${ready ? "bg-emerald-500" : dev ? "bg-ink-900/40" : "bg-sun-500"}`} aria-hidden />
      {meta.label}
    </span>
  );
}

/** Modules de l'application concernés (Docu-Archives, Docu-Courriers…), dans l'ordre habituel. */
export function ModuleChips({ modules, locale }: { modules: WikiModuleId[]; locale: Locale }) {
  const list = moduleOrder.filter((m) => modules.includes(m));
  const cls = "rounded-full bg-brand-500/[0.08] px-2.5 py-1 text-xs font-semibold text-brand-600 ring-1 ring-brand-500/15";
  return (
    <span className="flex flex-wrap gap-1.5">
      {list.map((m) => (
        <span key={m} className={cls}>
          {moduleLabels[locale][m]}
        </span>
      ))}
    </span>
  );
}

/** Encadré sombre de fin de page : démonstration et tarifs. */
export function WikiCta({ title, locale }: { title: string; locale: Locale }) {
  const t = translator(locale);
  return (
    <section className="relative isolate overflow-hidden rounded-[28px] bg-ink-950 px-5 py-9 text-center text-white sm:px-6 sm:py-10 md:px-12">
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 -z-10 h-72 w-[640px] -translate-x-1/2"
        style={{ background: "radial-gradient(closest-side, rgba(91,91,247,0.35), transparent)" }}
      />
      <h2 className="font-display text-xl font-bold tracking-tight text-balance sm:text-2xl md:text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-[15px] text-white/65 sm:text-base">
        {t(
          "Un membre de l'équipe vous montre ces écrans avec vos propres cas, et confirme ce qui est disponible pour votre organisation.",
          "A team member walks you through these screens with your own cases, and confirms what is available for your organization.",
        )}
      </p>
      <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <DemoButton label={t("Demander une démonstration", "Request a demo")} />
        <WikiLink
          href="/tarifs"
          className="inline-flex min-h-12 items-center justify-center gap-2 md:min-h-0 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50"
        >
          {t("Voir les tarifs", "See pricing")}
        </WikiLink>
      </div>
    </section>
  );
}
