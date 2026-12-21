"use client";

import { ArrowRight } from "lucide-react";
import { useI18n } from "../locale-provider";
import { useDemo } from "../providers";
import { SmartLink } from "../smart-link";

/** Bloc « Aller plus loin » inséré dans le texte d'une page outil : liens vers les pages DocuPro et appel à la démo. */
export function GoFurther() {
  const { t } = useI18n();
  const { open } = useDemo();
  return (
    <aside className="my-6 rounded-2xl border border-ink-900/[0.08] bg-white p-5">
      <p className="mb-2 font-display text-lg font-bold text-ink-900">{t("Aller plus loin", "Go further")}</p>
      <p className="mb-3 text-sm text-ink-900/65">
        {t(
          "DocuPro est une solution de gestion électronique de documents et d'archivage (GED/SAE) : Docu-Archives pour les archives, Docu-Courriers pour le courrier.",
          "DocuPro is an electronic document management and archiving solution (EDM/records management): Docu-Archives for archives, Docu-Courriers for mail.",
        )}
      </p>
      <ul className="mb-3 space-y-1.5">
        <li>
          <SmartLink href="/tarifs">{t("Tarifs de DocuPro", "DocuPro pricing")}</SmartLink>
        </li>
        <li>
          <SmartLink href="/comparatif">{t("Comparer DocuPro aux autres approches", "Compare DocuPro with other approaches")}</SmartLink>
        </li>
        <li>
          <SmartLink href="/contact">{t("Nous contacter", "Contact us")}</SmartLink>
        </li>
      </ul>
      <button
        type="button"
        onClick={open}
        className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-900"
      >
        {t("Demander une démo", "Request a demo")} <ArrowRight className="size-4" />
      </button>
    </aside>
  );
}
