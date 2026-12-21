"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { docuproScore, domains, products, rowsOf, statusesOf } from "@/lib/comparatif";
import { useI18n } from "../locale-provider";
import { SmartLink } from "../smart-link";
import { StatusStrip } from "./status";

/**
 * Carte de couverture : un domaine par ligne, une approche par colonne.
 * Seule DocuPro est chiffrée (bulle remplie selon la part de ses fonctions, avec « n/N »).
 * Les autres approches sont des tendances : une pastille par fonction du domaine, sans total.
 * On lit en trois secondes où chacun est présent, puis on clique pour le détail.
 */
export function CoverageMap({ hrefFor }: { hrefFor: (domain: string) => string }) {
  const { locale, t } = useI18n();
  return (
    <div className="min-w-0 rounded-[28px] border border-white/10 bg-white/[0.035] p-3 backdrop-blur-sm sm:p-4 md:p-6">
      {/* Mobile : une carte par domaine, 5 cellules en grille 2 colonnes (pas de défilement horizontal) */}
      <ul className="grid gap-2 md:hidden">
        {domains.map((d, row) => {
          const list = rowsOf(d.id, locale);
          const n = docuproScore(list);
          return (
            <li key={d.id} className="rounded-2xl bg-white/[0.04] p-3">
              <SmartLink href={hrefFor(d.id)} className="flex min-h-11 items-center justify-between gap-2 text-white/85 hover:text-white">
                <span className="min-w-0 text-sm font-semibold">{d.label[locale]}</span>
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-white/45">
                  {list.length} {t("fonctions", "features")}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </SmartLink>
              <div className="mt-1 grid grid-cols-2 gap-2">
                {products.map((pr, i) => {
                  const strip = <StatusStrip statuses={statusesOf(list, i)} label={t(`${pr.short.fr} : une pastille par fonction du domaine`, `${pr.short.en}: one dot per feature in the domain`)} className="mt-1 max-w-[7rem]" />;
                  return (
                    <SmartLink
                      key={i}
                      href={hrefFor(d.id)}
                      aria-label={i === 0 ? t(`DocuPro : ${n} sur ${list.length} en ${d.label.fr}`, `DocuPro: ${n} of ${list.length} in ${d.label.en}`) : undefined}
                      className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl px-2 py-1 hover:bg-white/[0.06]"
                    >
                      {i === 0 && (
                        <span className="relative grid size-9 shrink-0 place-items-center">
                          <span className="absolute inset-0 rounded-full ring-1 ring-white/15" />
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: Math.max(list.length ? n / list.length : 0, 0.001) }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.03 * row, type: "spring", stiffness: 160, damping: 18 }}
                            className="absolute inset-0 rounded-full"
                            style={{ background: pr.color, boxShadow: `0 0 14px ${pr.color}` }}
                          />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className={`block truncate text-[11px] ${i === 0 ? "font-semibold text-white" : "text-white/55"}`}>{pr.short[locale]}</span>
                        {i === 0 ? (
                          <span className="block text-xs font-bold tabular-nums text-white">
                            {n}/{list.length}
                          </span>
                        ) : (
                          strip
                        )}
                      </span>
                    </SmartLink>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[600px] border-separate border-spacing-y-1.5 text-left">
        <caption className="sr-only">{t("Couverture de DocuPro par domaine, et pastilles par fonction pour les autres approches", "DocuPro coverage by domain, and a dot per feature for the other approaches")}</caption>
        <thead>
          <tr className="text-xs text-white/55">
            <th className="pb-2 font-medium">{t("Domaine", "Domain")}</th>
            {products.map((p) => (
              <th key={p.id} className="pb-2 text-center font-semibold" style={{ color: p.id === products[0].id ? "#fff" : undefined }}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: p.color }} />
                  {p.short[locale]}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {domains.map((d, row) => {
            const list = rowsOf(d.id, locale);
            const n = docuproScore(list);
            return (
              <tr key={d.id} className="group">
                <th scope="row" className="rounded-l-xl py-1.5 pr-3 font-normal group-hover:bg-white/[0.04]">
                  <SmartLink href={hrefFor(d.id)} className="inline-flex items-center gap-1.5 pl-2 text-sm font-semibold text-white/85 hover:text-white">
                    {d.label[locale]}
                    <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </SmartLink>
                  <span className="block pl-2 text-[11px] text-white/40">{list.length} {t("fonctions", "features")}</span>
                </th>
                {products.map((pr, i) => (
                  <td key={i} className={`py-1.5 text-center group-hover:bg-white/[0.04] ${i === products.length - 1 ? "rounded-r-xl" : ""}`}>
                    {i === 0 ? (
                      <SmartLink href={hrefFor(d.id)} aria-label={t(`DocuPro : ${n} sur ${list.length} en ${d.label.fr}`, `DocuPro: ${n} of ${list.length} in ${d.label.en}`)} className="inline-flex flex-col items-center gap-1">
                        <span className="relative grid size-10 place-items-center">
                          <span className="absolute inset-0 rounded-full ring-1 ring-white/15" />
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: Math.max(list.length ? n / list.length : 0, 0.001) }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.03 * row, type: "spring", stiffness: 160, damping: 18 }}
                            className="absolute inset-0 rounded-full"
                            style={{ background: pr.color, boxShadow: `0 0 18px ${pr.color}` }}
                          />
                        </span>
                        <span className="text-[11px] font-bold tabular-nums text-white">
                          {n}/{list.length}
                        </span>
                      </SmartLink>
                    ) : (
                      <SmartLink href={hrefFor(d.id)} className="inline-flex justify-center">
                        <StatusStrip statuses={statusesOf(list, i)} label={t(`${pr.short.fr} : une pastille par fonction du domaine`, `${pr.short.en}: one dot per feature in the domain`)} className="mx-auto max-w-[5.5rem] justify-center" />
                      </SmartLink>
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}
