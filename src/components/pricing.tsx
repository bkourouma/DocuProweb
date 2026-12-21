"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Minus, Sparkles } from "lucide-react";
import { useState } from "react";
import { commercialRules, coverageByLocale, extensions, getActivePacks, quoteLabel, sizingCriteria, type Pack } from "@/lib/pricing";
import { useI18n } from "./locale-provider";
import { useDemo } from "./providers";
import { Eyebrow, MagneticButton, Reveal, trackSpotlight } from "./ui";

export function Pricing({ comparisonOpen = false }: { comparisonOpen?: boolean }) {
  const { open } = useDemo();
  const { locale, t } = useI18n();
  const activePacks = getActivePacks(locale);

  return (
    <section id="tarifs" className="relative bg-paper py-16 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t("Offres", "Offers")}</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl md:text-6xl">
            {t("Une offre par périmètre, ", "One offer per scope, ")}
            <span className="text-gradient-dark">{t("chiffrée sur devis.", "quoted for your needs.")}</span>
          </h2>
          <p className="mt-5 text-base text-ink-900/60 md:text-lg">
            {t(
              "Docu-Archives, Docu-Courriers, ou les deux réunis : nous établissons un devis après une démonstration et un cadrage de votre besoin. Il n'y a pas de prix public.",
              "Docu-Archives, Docu-Courriers, or both together: we draw up a quote after a demo and a scoping of your needs. There is no public pricing.",
            )}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid items-stretch gap-6 md:mt-14 md:gap-5 lg:grid-cols-3">
          {activePacks.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <PackCard pack={p} onCta={open} />
            </Reveal>
          ))}
        </div>

        <Sizing />
        <Options />
        <Rules onCta={open} />
        <Comparison defaultOpen={comparisonOpen} />
      </div>
    </section>
  );
}

function PackCard({ pack, onCta }: { pack: Pack; onCta: () => void }) {
  const dark = !!pack.featured;
  const { locale, t } = useI18n();
  const reduce = useReducedMotion();
  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -6 }}
      onMouseMove={dark ? undefined : trackSpotlight}
      className={`relative flex h-full flex-col rounded-[28px] p-5 sm:p-7 ${
        dark
          ? "glow-border text-white shadow-[0_40px_120px_-30px_rgba(91,91,247,0.8)]"
          : "spotlight border border-ink-900/[0.08] bg-white shadow-sm transition-shadow hover:shadow-xl"
      }`}
    >
      {dark && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-sun-500 px-4 py-1.5 text-xs font-bold whitespace-nowrap">
          <Sparkles className="size-3.5" /> {t("Offre complète", "Complete offer")}
        </span>
      )}
      <div className="relative flex flex-1 flex-col">
        {/* hauteur réservée : les blocs restent alignés même si le nom passe sur deux lignes */}
        <div className="lg:min-h-[112px]">
          <h3 className="font-display text-2xl leading-tight font-bold">{pack.name}</h3>
          <p className={`mt-1.5 text-sm ${dark ? "text-white/60" : "text-ink-900/55"}`}>{pack.audience}</p>
        </div>
        <div className="mt-6">
          <p className="font-display text-[2rem] leading-none font-bold tracking-tight">{pack.monthly === null ? quoteLabel[locale] : pack.monthly}</p>
          <p className={`mt-1.5 text-sm ${dark ? "text-white/50" : "text-ink-900/45"}`}>{t("Devis après démonstration et cadrage", "Quote after a demo and scoping")}</p>
        </div>
        <div className={`mt-4 rounded-xl p-3 text-xs ${dark ? "bg-white/[0.06] text-white/75" : "bg-brand-500/[0.06] text-ink-900/70"}`}>
          <p className="font-semibold">
            {t("Inclus :", "Included:")} {pack.included}
          </p>
          <p className="mt-1 opacity-80">{pack.extension}</p>
        </div>
        <ul className="mt-6 space-y-2.5">
          {pack.highlights.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm">
              <span className={`mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full ${dark ? "bg-mint-400 text-ink-950" : "bg-brand-500/10 text-brand-600"}`}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className={dark ? "text-white/85" : "text-ink-900/75"}>{f}</span>
            </li>
          ))}
        </ul>
        <div className="flex-1">
          {pack.limit && <p className={`mt-5 text-xs italic ${dark ? "text-white/55" : "text-ink-900/55"}`}>{pack.limit}</p>}
        </div>
        <MagneticButton
          onClick={onCta}
          strength={0.18}
          className={`mt-7 max-md:min-h-12 w-full py-3.5 text-sm ${dark ? "bg-white text-ink-950 hover:shadow-[0_0_40px_-6px_rgba(255,255,255,0.6)]" : "bg-ink-900 text-white hover:bg-ink-800"}`}
        >
          {t("Demander une démonstration", "Request a demo")}
        </MagneticButton>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ dimensionnement, options, règles */

function Sizing() {
  const { locale, t } = useI18n();
  return (
    <div className="mt-12 md:mt-14">
      <h3 className="font-display text-2xl font-bold sm:text-3xl">{t("Comment nous dimensionnons votre offre", "How we size your offer")}</h3>
      <p className="mt-2 max-w-3xl text-ink-900/60">
        {t("Le devis dépend de critères que nous précisons ensemble lors du cadrage.", "The quote depends on criteria we define together during scoping.")}
      </p>
      <dl className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sizingCriteria[locale].map((c) => (
          <div key={c.title} className="rounded-2xl bg-white p-5 ring-1 ring-ink-900/[0.07]">
            <dt className="font-semibold">{c.title}</dt>
            <dd className="mt-1.5 text-sm text-ink-900/65">{c.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Options() {
  const { locale, t } = useI18n();
  return (
    <div className="mt-12 rounded-[28px] bg-white p-5 ring-1 ring-ink-900/[0.07] sm:p-7 md:mt-14 md:p-9">
      <h3 className="font-display text-2xl font-bold">{t("Options", "Options")}</h3>
      <dl className="mt-5 grid gap-5 md:grid-cols-2">
        {extensions.map((e) => (
          <div key={e.name.fr} className="rounded-xl bg-brand-500/[0.05] p-4">
            <dt className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold">{e.name[locale]}</span>
              <span className="font-display font-bold">{e.price[locale]}</span>
            </dt>
            <dd className="mt-1.5 text-sm text-ink-900/65">{e.note[locale]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Rules({ onCta }: { onCta: () => void }) {
  const { locale, t } = useI18n();
  return (
    <div className="mt-12 rounded-[28px] bg-ink-950 p-5 text-white sm:p-7 md:mt-14 md:p-9">
      <h3 className="font-display text-2xl font-bold">{t("Règles commerciales", "Commercial rules")}</h3>
      <ul className="mt-5 space-y-2 text-sm text-white/75">
        {commercialRules[locale].map((r) => (
          <li key={r} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-mint-400" strokeWidth={3} />
            {r}
          </li>
        ))}
      </ul>
      <MagneticButton onClick={onCta} strength={0.18} className="mt-7 max-md:min-h-12 bg-white px-6 py-3.5 text-sm text-ink-950">
        {t("Demander une démonstration / un devis", "Request a demo / a quote")}
      </MagneticButton>
    </div>
  );
}

/* ------------------------------------------------------------------ tableau comparatif */

function Comparison({ defaultOpen }: { defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const { locale, t } = useI18n();
  const activePacks = getActivePacks(locale);
  return (
    <div className="mt-12 md:mt-14">
      <div className="flex justify-center">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex max-md:min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink-900/15 bg-white px-5 py-3 sm:w-auto text-sm font-semibold transition hover:border-ink-900/40"
        >
          {t("Comparer les offres en détail", "Compare offers in detail")}
          <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div tabIndex={0} role="region" aria-label={t("Comparatif détaillé des offres", "Detailed offer comparison")} className="mt-6 snap-x overflow-x-auto rounded-[24px] bg-white ring-1 ring-ink-900/[0.07] [mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)] max-md:[scrollbar-width:none] md:[mask-image:none] max-md:[&::-webkit-scrollbar]:hidden">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-ink-900/[0.07] text-left">
                    <th className="max-md:sticky left-0 z-10 max-md:min-w-[9rem] max-md:bg-white p-3 font-medium text-ink-900/50 md:p-4">{t("Domaine fonctionnel", "Functional area")}</th>
                    {activePacks.map((p) => (
                      <th key={p.id} className={`p-4 text-center font-display font-bold ${p.featured ? "text-brand-600" : ""}`}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageByLocale[locale].map(([label, ...cells]) => (
                    <tr key={label} className="border-b border-ink-900/[0.05] last:border-0 hover:bg-brand-500/[0.03]">
                      <td className="max-md:sticky left-0 z-10 max-md:min-w-[9rem] max-md:bg-white p-3 text-ink-900/75 md:p-4">{label}</td>
                      {cells.map((ok, i) => (
                        <td key={i} className={`p-4 text-center ${activePacks[i]?.featured ? "bg-brand-500/[0.04]" : ""}`}>
                          {ok ? (
                            <Check className="mx-auto size-4.5 text-emerald-600" strokeWidth={3} aria-label={t("Inclus", "Included")} />
                          ) : (
                            <Minus className="mx-auto size-4 text-ink-900/20" aria-label={t("Non inclus", "Not included")} />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
