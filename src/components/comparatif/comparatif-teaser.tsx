"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { comparatifHref, docuproScore, domains, products, rows, rowsOf } from "@/lib/comparatif";
import { useI18n } from "../locale-provider";
import { SmartLink } from "../smart-link";
import { Eyebrow, Reveal, trackSpotlight } from "../ui";

/** Section « Comparatif » de l'accueil : une tuile par domaine, chacune ouvre sa section sur /comparatif. */
export function ComparatifTeaser() {
  const { locale, t } = useI18n();
  const total = docuproScore();
  return (
    <section id="comparatif" className="bg-paper py-16 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>{t("Comparatif", "Comparison")}</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] sm:text-4xl font-bold tracking-tight text-balance md:text-6xl">
              {t("DocuPro face aux", "DocuPro compared with")} <span className="text-gradient-dark">{t("approches courantes.", "common approaches.")}</span>
            </h2>
            <p className="mt-5 text-base text-ink-900/60 md:text-lg">
              {t(
                `${rows.length} fonctions d'archivage et de courrier, face aux dossiers partagés avec Excel, à une GED générique, à un SAE spécialisé et au papier. Seule DocuPro est chiffrée ; les autres approches sont des tendances générales, à valider en démonstration.`,
                `${rows.length} archiving and mail features, compared with shared folders and Excel, a generic DMS, a specialised archiving system and paper. Only DocuPro is counted; the other approaches are general trends, to be validated in a demo.`,
              )}
            </p>
          </Reveal>
          <SmartLink
            href={comparatifHref()}
            className="group inline-flex max-md:min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-ink-900/15 px-5 py-3 text-sm font-semibold transition hover:bg-ink-900 md:w-auto hover:text-white"
          >
            {t("Tout le comparatif", "Full comparison")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>

        <Reveal delay={0.05} className="-mx-5 mt-8 sm:mx-0 sm:mt-10">
          <div tabIndex={0} role="region" aria-label={t("Approches comparées", "Approaches compared")} className="flex snap-x snap-proximity gap-2 overflow-x-auto px-5 max-sm:pt-1 max-sm:pb-1 [mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)] max-sm:[scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none] max-sm:[&::-webkit-scrollbar]:hidden">
          {products.map((p, i) => (
            <span key={p.id} className={`inline-flex shrink-0 snap-start items-center gap-2 rounded-full px-4 py-2 text-sm ${i === 0 ? "bg-ink-900 text-white" : "bg-white text-ink-900/70 ring-1 ring-ink-900/10"}`}>
              <span className="size-2 rounded-full" style={{ background: p.color }} />
              {p.short[locale]}
              {i === 0 && (
                <>
                  <strong className="tabular-nums">{total}</strong>
                  <span className="text-white/50">/ {rows.length}</span>
                </>
              )}
            </span>
          ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d, k) => {
            const list = rowsOf(d.id, locale);
            const n = docuproScore(list);
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.03 * k, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <SmartLink
                  href={comparatifHref(d.id)}
                  onMouseMove={trackSpotlight}
                  className="spotlight group flex h-full flex-col rounded-2xl border border-ink-900/[0.07] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="relative flex items-start justify-between gap-2">
                    <span className="font-semibold">{d.label[locale]}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-ink-900/30 transition group-hover:text-brand-600" />
                  </span>
                  <span className="relative mt-1 text-xs text-ink-900/50">{d.pitch[locale]}</span>
                  <span className="relative mt-auto space-y-1.5 pt-4 text-[11px]">
                    <Bar label="DocuPro" value={n} max={list.length} color={products[0].color} strong />
                    <span className="block text-ink-900/45">{t("Autres approches : pastilles par fonction, dans le détail", "Other approaches: a dot per feature, in the detail")}</span>
                  </span>
                </SmartLink>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Bar({ label, value, max, color, strong }: { label: string; value: number; max: number; color: string; strong?: boolean }) {
  return (
    <span className="block">
      <span className="flex justify-between text-ink-900/55">
        <span className={strong ? "font-semibold text-ink-900/80" : ""}>{label}</span>
        <span className="tabular-nums">
          {value}/{max}
        </span>
      </span>
      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-ink-900/[0.06]">
        <span className="block h-full rounded-full" style={{ width: `${max ? (value / max) * 100 : 0}%`, background: color }} />
      </span>
    </span>
  );
}
