"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  batchToCsv,
  computeBatch,
  computeRetention,
  isBlankRow,
  localISODate,
  MAX_TOTAL_MONTHS,
  MAX_YEARS,
  parseISODate,
  sortByDeadline,
  type BatchRow,
  type FinalFate,
  type RetentionStatus,
  type Ymd,
} from "@/lib/tools-logic/retention";
import {
  composeName,
  MAX_PLAN_LINES,
  parseTree,
  planToCsv,
  planToText,
  type CaseMode,
  type DateFormat,
  type NamingSegment,
  type NamingWarning,
  type Separator,
  type SegmentKey,
} from "@/lib/tools-logic/naming";
import { BITS_PER_PIXEL, MM_PER_INCH, bytesToGo, computeVolumetry, formatBytes, volumetryWarnings, type ColorMode, type PageFormat, type VolumetryWarning } from "@/lib/tools-logic/volumetry";
import { useI18n } from "../locale-provider";
import { Card, Choice, Line, Num, Stat, Text, UpsellCta, Warning } from "./tool-ui";

const inputCls =
  "w-full rounded-xl border border-ink-900/10 bg-white min-h-11 px-3.5 py-2.5 text-base md:min-h-0 text-ink-900 sm:text-[15px] outline-none transition placeholder:text-ink-900/30 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";
const btnCls =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-medium text-ink-900/70 transition hover:border-ink-900/30 md:min-h-0 disabled:cursor-not-allowed disabled:opacity-40";

function Layout({ inputs, results }: { inputs: ReactNode; results: ReactNode }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
      <div className="min-w-0 space-y-6">{inputs}</div>
      <div className="min-w-0 space-y-4 lg:sticky lg:top-24">{results}</div>
    </div>
  );
}

/** Barre empilée animée */
function StackBar({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full bg-ink-900/5">
        {parts.map((p) => (
          <motion.div
            key={p.label}
            className="h-full"
            style={{ background: p.color }}
            initial={false}
            animate={{ width: `${(p.value / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-900/60">
        {parts.map((p) => (
          <span key={p.label} className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: p.color }} />
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ champs locaux */

function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  wide?: boolean;
}) {
  const id = useId();
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-900/70">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as T)} className={inputCls}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Check({ label, checked, onChange, wide }: { label: string; checked: boolean; onChange: (v: boolean) => void; wide?: boolean }) {
  const id = useId();
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium text-ink-900/70 md:min-h-0">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-brand-500" />
        {label}
      </label>
    </div>
  );
}

/** Nombre décimal saisi librement (« 1, » ou « 0.5 » restent intacts pendant la frappe). */
function Dec({ label, value, onChange, suffix, hint, wide }: { label: string; value: number; onChange: (v: number) => void; suffix: string; hint?: string; wide?: boolean }) {
  const id = useId();
  const [text, setText] = useState(value ? String(value) : "");
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-900/70">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          inputMode="decimal"
          value={text}
          placeholder="0"
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9.,]/g, "");
            setText(raw);
            const n = parseFloat(raw.replace(",", "."));
            onChange(Number.isFinite(n) ? Math.max(0, n) : 0);
          }}
          className={`${inputCls} pr-24 tabular-nums md:pr-20`}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-medium whitespace-nowrap text-ink-900/40">{suffix}</span>
      </div>
      {hint && <p className="mt-1 text-xs text-ink-900/45">{hint}</p>}
    </div>
  );
}

function TextArea({ label, value, onChange, hint, rows = 8 }: { label: string; value: string; onChange: (v: string) => void; hint?: string; rows?: number }) {
  const id = useId();
  return (
    <div className="min-w-0 sm:col-span-2">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-900/70">
        {label}
      </label>
      <textarea id={id} value={value} rows={rows} spellCheck={false} onChange={(e) => onChange(e.target.value)} className={`${inputCls} font-mono text-sm leading-relaxed`} />
      {hint && <p className="mt-1 text-xs text-ink-900/45">{hint}</p>}
    </div>
  );
}

function downloadCsv(filename: string, csv: string) {
  const blob = new Blob(["﻿", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const subscribeNever = () => () => {};
/** Date du jour (appareil) ; vide au rendu serveur pour éviter un écart d'hydratation. */
function useToday(): string {
  return useSyncExternalStore(subscribeNever, () => localISODate(), () => "");
}

function useFmt() {
  const { locale } = useI18n();
  const loc = locale === "fr" ? "fr-FR" : "en-GB";
  return {
    date: (d: Date) => d.toLocaleDateString(loc, { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" }),
    int: (n: number) => Math.round(n).toLocaleString(loc),
    dec: (n: number, max = 2) => n.toLocaleString(loc, { maximumFractionDigits: max }),
  };
}

/* ================================================================ DUA / sort final */

export function RetentionCalculator() {
  const { t } = useI18n();
  const f = useFmt();
  const todayIso = useToday();
  const [startInput, setStartInput] = useState<string | null>(null);
  const [trigger, setTrigger] = useState("");
  const [years, setYears] = useState(0);
  const [months, setMonths] = useState(0);
  const [fate, setFate] = useState<FinalFate>("tbd");
  const [alertMonths, setAlertMonths] = useState(0);
  const [rows, setRows] = useState<BatchRow[]>([{ id: 1, label: "", start: "", years: 0, months: 0, fate: "tbd" }]);
  const [nextId, setNextId] = useState(2);

  const start = startInput ?? todayIso;
  const today = parseISODate(todayIso);
  const res = today ? computeRetention({ start, years, months, alertMonths }, today) : null;

  const fateLabel: Record<FinalFate, string> = {
    permanent: t("Conservation définitive", "Permanent preservation"),
    destroy: t("Élimination", "Disposal"),
    sample: t("Tri-échantillonnage", "Sorting / sampling"),
    tbd: t("À décider", "To be decided"),
  };
  const statusLabel: Record<RetentionStatus, string> = {
    ongoing: t("En cours", "Ongoing"),
    alert: t("Alerte : échéance proche", "Alert: deadline approaching"),
    expired: t("Échue", "Expired"),
    "no-duration": t("Saisissez une durée", "Enter a period"),
  };
  const fateOptions = (Object.keys(fateLabel) as FinalFate[]).map((v) => ({ value: v, label: fateLabel[v] }));
  const fmtYmd = (y: Ymd) =>
    [
      y.years ? `${y.years} ${t(y.years > 1 ? "ans" : "an", y.years > 1 ? "years" : "year")}` : "",
      y.months ? `${y.months} ${t("mois", y.months > 1 ? "months" : "month")}` : "",
      `${y.days} ${t(y.days > 1 ? "jours" : "jour", y.days > 1 ? "days" : "day")}`,
    ]
      .filter(Boolean)
      .join(", ");

  const batch = today ? sortByDeadline(computeBatch(rows, alertMonths, today)) : [];
  const exportable = batch.filter((r) => !isBlankRow(r));
  const capYears = (v: number) => Math.min(v, MAX_YEARS);
  const durationCapped = (res?.capped ?? false) || years * 12 + months > MAX_TOTAL_MONTHS;
  const startInvalid = start.trim() !== "" && !res && !!today;
  const updateRow = (id: number, patch: Partial<BatchRow>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const exportCsv = () =>
    downloadCsv(
      "dua-echeances.csv",
      batchToCsv(exportable, {
        headers: [t("Libellé", "Label"), t("Date de départ", "Start date"), t("Durée DUA", "Retention period"), t("Sort final", "Final fate"), t("Échéance DUA", "Retention end"), t("État", "Status")],
        fate: fateLabel,
        status: statusLabel,
        units: { years: t("a", "y"), months: "m" },
      }),
    );

  return (
    <div className="space-y-6">
      <Layout
        inputs={
          <>
            <Card title={t("Un dossier", "One file")}>
              <Text label={t("Événement déclencheur (libellé libre)", "Triggering event (free label)")} value={trigger} onChange={setTrigger} placeholder={t("ex. clôture du dossier, dernière pièce…", "e.g. file closure, last item…")} wide />
              <Text label={t("Date de départ", "Start date")} type="date" value={start} onChange={setStartInput} />
              <Num label={t("Délai d'alerte avant échéance", "Alert delay before deadline")} value={alertMonths} onChange={setAlertMonths} suffix={t("mois", "months")} hint={t("0 = pas d'alerte avant l'échéance.", "0 = no alert before the deadline.")} />
              <Num label={t("Durée de la DUA : années", "Retention period: years")} value={years} onChange={(v) => setYears(capYears(v))} suffix={t("ans", "years")} hint={t(`Maximum ${MAX_YEARS} ans au total.`, `Maximum ${MAX_YEARS} years in total.`)} />
              <Num label={t("Durée de la DUA : mois", "Retention period: months")} value={months} onChange={setMonths} suffix={t("mois", "months")} />
              <Select label={t("Sort final après la DUA", "Final fate after the period")} value={fate} options={fateOptions} onChange={setFate} wide />
            </Card>
            {durationCapped && (
              <Warning>
                {t(
                  `Durée plafonnée à ${MAX_YEARS} ans au total (années et mois confondus) : le calcul utilise ce plafond.`,
                  `Period capped at ${MAX_YEARS} years in total (years and months combined): the calculation uses this cap.`,
                )}
              </Warning>
            )}
            <Warning>
              {t(
                "Outil d'aide au calcul : la durée et le sort final relèvent de votre calendrier de conservation / de la réglementation applicable à votre organisation.",
                "Calculation aid only: the period and final fate come from your retention schedule / the regulations that apply to your organisation.",
              )}
            </Warning>
          </>
        }
        results={
          res && res.status === "no-duration" ? (
            <Warning>{t("Saisissez une durée (années et/ou mois) pour calculer l'échéance.", "Enter a period (years and/or months) to compute the deadline.")}</Warning>
          ) : res ? (
            <>
              <Stat
                highlight
                label={t("Échéance de la DUA", "End of the retention period")}
                value={f.date(res.echeance)}
                sub={`${trigger ? trigger + " : " : ""}${f.date(res.start)} + ${res.totalMonths} ${t("mois", "months")}`}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Stat label={t("État", "Status")} value={statusLabel[res.status]} />
                <Stat
                  label={t("Date d'alerte", "Alert date")}
                  value={alertMonths > 0 ? f.date(res.alertDate) : "—"}
                  sub={alertMonths > 0 ? `${t("échéance", "deadline")} − ${alertMonths} ${t("mois", "months")}` : undefined}
                />
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-ink-900/[0.07]">
                <Line label={res.daysRemaining >= 0 ? t("Temps restant", "Time remaining") : t("Délai dépassé de", "Overdue by")} value={fmtYmd(res.ymd)} strong />
                <Line label={t("En jours", "In days")} value={`${f.int(Math.abs(res.daysRemaining))} ${t("j", "d")}`} />
                <Line label={t("Sort final prévu", "Planned final fate")} value={fateLabel[fate]} />
                <p className="mt-2 text-xs text-ink-900/45">
                  {t(
                    "Calcul : échéance = date de départ + (années × 12 + mois) ; si le jour n'existe pas dans le mois d'arrivée, on retient le dernier jour du mois (31 janv. + 1 mois = fin février). Échue dès le jour de l'échéance.",
                    "Calculation: end = start date + (years × 12 + months); if the day does not exist in the target month, the last day of that month is used (31 Jan + 1 month = end of February). Expired from the deadline day.",
                  )}
                </p>
              </div>
            </>
          ) : (
            <Warning>
              {startInvalid
                ? t("Date invalide : saisissez une date de départ réelle (années 1000 à 9999).", "Invalid date: enter a real start date (years 1000 to 9999).")
                : t("Renseignez une date de départ valide pour calculer l'échéance.", "Enter a valid start date to compute the deadline.")}
            </Warning>
          )
        }
      />

      <Card title={t("Lot de dossiers", "Batch of files")}>
        <div className="min-w-0 space-y-3 sm:col-span-2">
          <p className="text-sm text-ink-900/60">
            {t(
              "Chaque ligne a sa propre durée. Le délai d'alerte ci-dessus s'applique à tout le lot. Rien n'est enregistré : l'export se fait dans votre navigateur.",
              "Each row has its own period. The alert delay above applies to the whole batch. Nothing is stored: the export happens in your browser.",
            )}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="text-xs text-ink-900/50">
                  <th className="pr-2 pb-2 font-medium">{t("Libellé", "Label")}</th>
                  <th className="pr-2 pb-2 font-medium">{t("Date de départ", "Start date")}</th>
                  <th className="pr-2 pb-2 font-medium">{t("Années", "Years")}</th>
                  <th className="pr-2 pb-2 font-medium">{t("Mois", "Months")}</th>
                  <th className="pr-2 pb-2 font-medium">{t("Sort final", "Final fate")}</th>
                  <th className="pr-2 pb-2 font-medium">{t("Échéance", "Deadline")}</th>
                  <th className="pb-2 font-medium">{t("Supprimer", "Delete")}</th>
                </tr>
              </thead>
              <tbody>
                {batch.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="py-1 pr-2">
                      <input aria-label={t("Libellé", "Label")} className={inputCls} maxLength={160} value={r.label} onChange={(e) => updateRow(r.id, { label: e.target.value })} />
                    </td>
                    <td className="py-1 pr-2">
                      <input aria-label={t("Date de départ", "Start date")} type="date" className={inputCls} value={r.start} onChange={(e) => updateRow(r.id, { start: e.target.value })} />
                    </td>
                    <td className="w-20 py-1 pr-2">
                      <input
                        aria-label={t("Années", "Years")}
                        inputMode="numeric"
                        className={`${inputCls} tabular-nums`}
                        value={r.years || ""}
                        placeholder="0"
                        onChange={(e) => updateRow(r.id, { years: Math.min(parseInt(e.target.value.replace(/\D/g, "").slice(0, 4), 10) || 0, MAX_YEARS) })}
                      />
                    </td>
                    <td className="w-20 py-1 pr-2">
                      <input
                        aria-label={t("Mois", "Months")}
                        inputMode="numeric"
                        className={`${inputCls} tabular-nums`}
                        value={r.months || ""}
                        placeholder="0"
                        onChange={(e) => updateRow(r.id, { months: Math.min(parseInt(e.target.value.replace(/\D/g, "").slice(0, 6), 10) || 0, MAX_TOTAL_MONTHS) })}
                      />
                    </td>
                    <td className="py-1 pr-2">
                      <select aria-label={t("Sort final", "Final fate")} className={inputCls} value={r.fate} onChange={(e) => updateRow(r.id, { fate: e.target.value as FinalFate })}>
                        {fateOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 pr-2 whitespace-nowrap tabular-nums">
                      {r.result && r.result.status !== "no-duration" ? (
                        <>
                          <span className="font-semibold">{f.date(r.result.echeance)}</span>
                          <span className="block text-xs text-ink-900/50">
                            {statusLabel[r.result.status]}
                            {r.result.capped ? ` · ${t(`plafonné à ${MAX_YEARS} ans`, `capped at ${MAX_YEARS} years`)}` : ""}
                          </span>
                        </>
                      ) : r.result ? (
                        <span className="text-xs text-ink-900/50">{statusLabel["no-duration"]}</span>
                      ) : r.start.trim() ? (
                        <span className="text-xs text-red-700">{t("Date invalide", "Invalid date")}</span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="py-1">
                      <button type="button" aria-label={t("Supprimer la ligne", "Delete row")} className={btnCls} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}>
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={btnCls}
              onClick={() => {
                setRows((rs) => [...rs, { id: nextId, label: "", start: startInput ?? "", years, months, fate }]);
                setNextId((n) => n + 1);
              }}
            >
              <Plus className="size-4" aria-hidden /> {t("Ajouter une ligne", "Add a row")}
            </button>
            <button type="button" className={btnCls} disabled={exportable.length === 0} onClick={exportCsv}>
              {t("Exporter en CSV", "Export as CSV")}
            </button>
          </div>
        </div>
      </Card>

      <UpsellCta
        text={t(
          "Vous gérez beaucoup de dossiers ? Demandez une démonstration de DocuPro pour voir comment suivre les DUA, les sorts finaux et l'épuration de vos fonds.",
          "Managing many files? Request a DocuPro demo to see how retention periods, final fates and disposal of your records can be tracked.",
        )}
      />
    </div>
  );
}

/* ================================================================ Nomenclature de nommage */

const DEFAULT_SEGMENTS: NamingSegment[] = [
  { key: "date", enabled: true },
  { key: "service", enabled: true },
  { key: "doctype", enabled: true },
  { key: "reference", enabled: true },
  { key: "subject", enabled: true },
  { key: "version", enabled: true },
];

export function NamingPlanGenerator() {
  const { t } = useI18n();
  const todayIso = useToday();
  const [segments, setSegments] = useState<NamingSegment[]>(DEFAULT_SEGMENTS);
  const [values, setValues] = useState<Record<SegmentKey, string | null>>({
    date: null,
    service: "Service",
    doctype: "Type",
    reference: "REF-001",
    subject: "Objet du document",
    version: "1",
  });
  const [dateFormat, setDateFormat] = useState<DateFormat>("YYYY-MM-DD");
  const [separator, setSeparator] = useState<Separator>("_");
  const [caseMode, setCaseMode] = useState<CaseMode>("asis");
  const [cleanSpecial, setCleanSpecial] = useState(false);
  const [maxLength, setMaxLength] = useState(0);
  const [extension, setExtension] = useState("pdf");
  const [tree, setTree] = useState("Rubrique A\n  Sous-rubrique A1\n  Sous-rubrique A2\nRubrique B\n  Sous-rubrique B1");
  const [copied, setCopied] = useState(false);

  const labels: Record<SegmentKey, string> = {
    date: t("Date", "Date"),
    service: t("Service / code", "Department / code"),
    doctype: t("Type de document", "Document type"),
    reference: t("Référence / cote", "Reference / call number"),
    subject: t("Objet libre", "Free subject"),
    version: t("Version (v01)", "Version (v01)"),
  };
  const resolved = { ...values, date: values.date ?? todayIso } as Record<SegmentKey, string>;
  const result = composeName({ segments, values: resolved, dateFormat, separator, caseMode, cleanSpecial, maxLength, extension });

  const move = (i: number, dir: -1 | 1) =>
    setSegments((s) => {
      const j = i + dir;
      if (j < 0 || j >= s.length) return s;
      const c = [...s];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });
  const setValue = (k: SegmentKey) => (v: string) => setValues((s) => ({ ...s, [k]: v }));
  const warnText = (w: NamingWarning): string => {
    switch (w.code) {
      case "forbidden-chars":
        return t(`Caractères interdits sous Windows : ${w.chars}`, `Characters not allowed on Windows: ${w.chars}`);
      case "reserved-name":
        return t(`Nom réservé sous Windows : ${w.name}`, `Reserved name on Windows: ${w.name}`);
      case "trailing-dot-space":
        return t("Le nom se termine par un point ou une espace.", "The name ends with a dot or a space.");
      case "too-long":
        return t(`Nom trop long : ${w.length} caractères pour une limite saisie de ${w.max}.`, `Name too long: ${w.length} characters for an entered limit of ${w.max}.`);
      case "empty":
        return t("Aucun segment ne produit de texte : le nom est vide.", "No segment produces text: the name is empty.");
      case "no-base":
        return t("Le nom n'a pas de base : tous les segments sont vides, il ne reste que l'extension.", "The name has no base: every segment is empty, only the extension is left.");
    }
  };

  const plan = parseTree(tree);
  const planCsv = () => downloadCsv("plan-de-classement.csv", planToCsv(plan.nodes, [t("Cote", "Reference"), t("Intitulé", "Title"), t("Niveau", "Level")]));
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planToText(plan.nodes));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <Layout
        inputs={
          <>
            <Card title={t("Segments du nom (ordre et activation)", "Name segments (order and on/off)")}>
              <ul className="min-w-0 space-y-2 sm:col-span-2">
                {segments.map((s, i) => (
                  <li key={s.key} className="flex flex-wrap items-center gap-2 rounded-xl bg-ink-900/[0.03] p-2">
                    <Check label={labels[s.key]} checked={s.enabled} onChange={(v) => setSegments((all) => all.map((x) => (x.key === s.key ? { ...x, enabled: v } : x)))} />
                    <span className="ml-auto flex gap-1.5">
                      <button type="button" className={btnCls} disabled={i === 0} aria-label={t(`Monter : ${labels[s.key]}`, `Move up: ${labels[s.key]}`)} onClick={() => move(i, -1)}>
                        <ArrowUp className="size-4" aria-hidden />
                      </button>
                      <button type="button" className={btnCls} disabled={i === segments.length - 1} aria-label={t(`Descendre : ${labels[s.key]}`, `Move down: ${labels[s.key]}`)} onClick={() => move(i, 1)}>
                        <ArrowDown className="size-4" aria-hidden />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              <Choice label={t("Séparateur", "Separator")} value={separator} onChange={setSeparator} options={[{ value: "_", label: "_" }, { value: "-", label: "-" }, { value: ".", label: "." }]} />
              <Choice
                label={t("Casse", "Case")}
                value={caseMode}
                onChange={setCaseMode}
                options={[{ value: "asis", label: t("Tel quel", "As typed") }, { value: "lower", label: t("minuscules", "lowercase") }, { value: "upper", label: t("MAJUSCULES", "UPPERCASE") }]}
              />
              <Choice
                wide
                label={t("Format de la date", "Date format")}
                value={dateFormat}
                onChange={setDateFormat}
                options={[{ value: "YYYY-MM-DD", label: t("AAAA-MM-JJ", "YYYY-MM-DD") }, { value: "YYYYMMDD", label: t("AAAAMMJJ", "YYYYMMDD") }, { value: "YYYY", label: t("AAAA", "YYYY") }]}
              />
              <Check wide label={t("Retirer les accents et caractères spéciaux", "Remove accents and special characters")} checked={cleanSpecial} onChange={setCleanSpecial} />
              <Num
                label={t("Longueur maximale du nom (extension comprise)", "Maximum name length (extension included)")}
                value={maxLength}
                onChange={setMaxLength}
                suffix={t("caractères", "characters")}
                hint={t("Laissez vide : aucune limite.", "Leave empty: no limit.")}
              />
              <Text label={t("Extension", "Extension")} value={extension} onChange={setExtension} placeholder="pdf" />
            </Card>
            <Card title={t("Valeurs d'exemple (modifiables)", "Sample values (editable)")}>
              <Text label={labels.date} type="date" value={resolved.date} onChange={setValue("date")} />
              <Text label={labels.service} value={values.service ?? ""} onChange={setValue("service")} />
              <Text label={labels.doctype} value={values.doctype ?? ""} onChange={setValue("doctype")} />
              <Text label={labels.reference} value={values.reference ?? ""} onChange={setValue("reference")} />
              <Text label={labels.subject} value={values.subject ?? ""} onChange={setValue("subject")} wide />
              <Text label={t("Version (numéro)", "Version (number)")} value={values.version ?? ""} onChange={setValue("version")} placeholder="1" />
            </Card>
          </>
        }
        results={
          <>
            <Stat highlight label={t("Nom de fichier obtenu", "Resulting file name")} value={result.filename || "—"} sub={`${result.filename.length} ${t("caractères", "characters")}`} />
            {result.warnings.map((w, i) => (
              <Warning key={i}>{warnText(w)}</Warning>
            ))}
            <div className="rounded-2xl bg-white p-4 ring-1 ring-ink-900/[0.07]">
              {result.parts.map((p, i) => (
                <Line key={i} label={`${t("Segment", "Segment")} ${i + 1}`} value={p} />
              ))}
              <p className="mt-2 text-xs text-ink-900/45">
                {t(
                  "Les segments actifs sont assemblés dans l'ordre, avec le séparateur choisi ; un segment vide est ignoré. Rien n'est tronqué : seule une alerte est affichée.",
                  "Active segments are joined in order with the chosen separator; an empty segment is skipped. Nothing is truncated: only a warning is shown.",
                )}
              </p>
            </div>
          </>
        }
      />

      <Layout
        inputs={
          <Card title={t("Plan de classement", "Classification plan")}>
            <TextArea
              label={t("Arborescence (une rubrique par ligne)", "Tree (one heading per line)")}
              value={tree}
              onChange={setTree}
              rows={10}
              hint={t("Deux espaces par niveau. Le texte ci-dessus est un exemple modifiable.", "Two spaces per level. The text above is an editable example.")}
            />
          </Card>
        }
        results={
          <div className="space-y-3">
            {plan.ignored > 0 && (
              <Warning>
                {t(
                  `Plan limité à ${MAX_PLAN_LINES} lignes : ${plan.ignored} ligne(s) en trop ignorée(s).`,
                  `Plan limited to ${MAX_PLAN_LINES} lines: ${plan.ignored} extra line(s) ignored.`,
                )}
              </Warning>
            )}
            {plan.warnings.length > 0 && (
              <Warning>
                {plan.warnings
                  .map((w) =>
                    w.code === "level-jump"
                      ? t(`Ligne ${w.line} : saut de niveau, ramené au niveau suivant.`, `Line ${w.line}: level jump, moved to the next level.`)
                      : t(`Ligne ${w.line} : indentation impaire (2 espaces par niveau).`, `Line ${w.line}: odd indentation (2 spaces per level).`),
                  )
                  .join(" ")}
              </Warning>
            )}
            <div className="rounded-2xl bg-white p-4 ring-1 ring-ink-900/[0.07]">
              {plan.nodes.length === 0 ? (
                <p className="text-sm text-ink-900/50">{t("Saisissez au moins une rubrique.", "Enter at least one heading.")}</p>
              ) : (
                <ul className="space-y-1 text-sm">
                  {plan.nodes.map((n) => (
                    <li key={n.line} style={{ paddingLeft: `${n.level * 1.25}rem` }} className="flex gap-2">
                      <span className="shrink-0 font-mono font-semibold tabular-nums">{n.cote}</span>
                      <span className="min-w-0 break-words text-ink-900/70">{n.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={btnCls} disabled={plan.nodes.length === 0} onClick={planCsv}>
                {t("Exporter en CSV", "Export as CSV")}
              </button>
              <button type="button" className={btnCls} disabled={plan.nodes.length === 0} onClick={copyPlan}>
                {copied ? t("Copié", "Copied") : t("Copier dans le presse-papiers", "Copy to clipboard")}
              </button>
            </div>
          </div>
        }
      />

      <UpsellCta text={t("Besoin de classer et retrouver vos documents sans effort ? Demandez une démonstration de DocuPro.", "Need to file and find your documents effortlessly? Request a DocuPro demo.")} />
    </div>
  );
}

/* ================================================================ Volumétrie de numérisation */

export function VolumetryEstimator() {
  const { t } = useI18n();
  const f = useFmt();
  const [mode, setMode] = useState<"count" | "direct">("count");
  const [documents, setDocuments] = useState(0);
  const [pagesPerDocument, setPagesPerDocument] = useState(0);
  const [directPages, setDirectPages] = useState(0);
  const [dpi, setDpi] = useState(0);
  const [colorMode, setColorMode] = useState<ColorMode>("color");
  const [pageFormat, setPageFormat] = useState<PageFormat>("A4");
  const [customWidthMm, setCustomWidthMm] = useState(0);
  const [customHeightMm, setCustomHeightMm] = useState(0);
  const [output, setOutput] = useState<"raw" | "compressed">("raw");
  const [compressionRatio, setCompressionRatio] = useState(1);
  const [ocrOn, setOcrOn] = useState(false);
  const [ocrPct, setOcrPct] = useState(0);
  const [mediaCapacityGo, setMediaCapacityGo] = useState(0);
  const [pagesPerMinute, setPagesPerMinute] = useState(0);
  const [hoursPerDay, setHoursPerDay] = useState(0);

  const input = {
    directPages: mode === "direct" ? directPages : 0,
    documents: mode === "count" ? documents : 0,
    pagesPerDocument,
    dpi,
    colorMode,
    pageFormat,
    customWidthMm,
    customHeightMm,
    output,
    compressionRatio,
    ocrPct: ocrOn ? ocrPct : 0,
    mediaCapacityGo,
    pagesPerMinute,
    hoursPerDay,
  };
  const res = computeVolumetry(input);
  const warns = volumetryWarnings(input);
  const warnText = (w: VolumetryWarning): string => {
    switch (w.code) {
      case "dpi-range":
        return t(`Résolution hors de la plage ${w.min} à ${f.int(w.max)} dpi : le calcul utilise la borne.`, `Resolution outside the ${w.min} to ${f.int(w.max)} dpi range: the calculation uses the limit.`);
      case "pages-capped":
        return t(`Volume limité à ${f.int(w.max)} pages au maximum dans cet outil : le calcul utilise cette limite.`, `Volume limited to ${f.int(w.max)} pages in this tool: the calculation uses that limit.`);
      case "dimensions-capped":
        return t(`Dimensions limitées à ${f.int(w.max)} mm par côté : le calcul utilise cette limite.`, `Dimensions limited to ${f.int(w.max)} mm per side: the calculation uses that limit.`);
      case "ratio-low":
        return t("Un taux inférieur à 1 augmenterait la taille : le calcul utilise 1 (aucune compression). Vérifiez votre saisie.", "A ratio below 1 would increase the size: the calculation uses 1 (no compression). Check your entry.");
      case "ratio-capped":
        return t(`Taux de compression limité à ${f.int(w.max)} dans cet outil.`, `Compression ratio limited to ${f.int(w.max)} in this tool.`);
      case "ocr-capped":
        return t(`Surcoût limité à ${f.int(w.max)} % dans cet outil.`, `Overhead limited to ${f.int(w.max)}% in this tool.`);
    }
  };
  const size = (bytes: number) => {
    const b = formatBytes(bytes);
    return `${f.dec(b.value)} ${t(b.unit, b.unit === "o" ? "B" : b.unit.replace("o", "B"))}`;
  };
  const colorLabel: Record<ColorMode, string> = { bw: t("Noir et blanc", "Black and white"), gray: t("Niveaux de gris", "Greyscale"), color: t("Couleur", "Colour") };

  return (
    <Layout
      inputs={
        <>
          <Card title={t("Volume à numériser", "Volume to scan")}>
            <Choice
              wide
              label={t("Comment compter ?", "How to count?")}
              value={mode}
              onChange={setMode}
              options={[{ value: "count", label: t("Documents × pages moyennes", "Documents × average pages") }, { value: "direct", label: t("Total de pages direct", "Direct page total") }]}
            />
            {mode === "count" ? (
              <>
                <Num label={t("Nombre de documents", "Number of documents")} value={documents} onChange={setDocuments} suffix="" />
                <Num label={t("Pages moyennes par document", "Average pages per document")} value={pagesPerDocument} onChange={setPagesPerDocument} suffix={t("pages", "pages")} />
              </>
            ) : (
              <Num label={t("Total de pages", "Total pages")} value={directPages} onChange={setDirectPages} suffix={t("pages", "pages")} wide />
            )}
          </Card>
          <Card title={t("Paramètres de numérisation", "Scan settings")}>
            <Num label={t("Résolution", "Resolution")} value={dpi} onChange={setDpi} suffix="dpi" hint={t("À saisir selon votre besoin.", "Enter according to your need.")} />
            <Select
              label={t("Format de page", "Page format")}
              value={pageFormat}
              onChange={setPageFormat}
              options={[{ value: "A4", label: "A4" }, { value: "A3", label: "A3" }, { value: "A5", label: "A5" }, { value: "custom", label: t("Dimensions personnalisées", "Custom size") }]}
            />
            {pageFormat === "custom" && (
              <>
                <Num label={t("Largeur", "Width")} value={customWidthMm} onChange={setCustomWidthMm} suffix="mm" />
                <Num label={t("Hauteur", "Height")} value={customHeightMm} onChange={setCustomHeightMm} suffix="mm" />
              </>
            )}
            <Choice
              wide
              label={t("Mode couleur", "Colour mode")}
              value={colorMode}
              onChange={setColorMode}
              options={(Object.keys(colorLabel) as ColorMode[]).map((v) => ({ value: v, label: `${colorLabel[v]} (${BITS_PER_PIXEL[v]} bit${BITS_PER_PIXEL[v] > 1 ? "s" : ""})` }))}
            />
            <Choice
              wide
              label={t("Format de sortie", "Output format")}
              value={output}
              onChange={setOutput}
              options={[{ value: "raw", label: t("Non compressé (indicatif)", "Uncompressed (indicative)") }, { value: "compressed", label: t("PDF-image compressé", "Compressed image PDF") }]}
            />
            {output === "compressed" && (
              <Dec
                wide
                label={t("Taux de compression (taille divisée par)", "Compression ratio (size divided by)")}
                value={compressionRatio}
                onChange={setCompressionRatio}
                suffix="×"
                hint={t(
                  "1 = aucune compression. Une valeur de 4 divise la taille par 4. Ce taux dépend de vos documents et de votre outil : mesurez-le sur un échantillon.",
                  "1 = no compression. A value of 4 divides the size by 4. It depends on your documents and tool: measure it on a sample.",
                )}
              />
            )}
            <Check wide label={t("Ajouter un fichier OCR / texte", "Add an OCR / text file")} checked={ocrOn} onChange={setOcrOn} />
            {ocrOn && (
              <Dec
                wide
                label={t("Surcoût du fichier OCR / texte", "OCR / text file overhead")}
                value={ocrPct}
                onChange={setOcrPct}
                suffix="%"
                hint={t("En % de la taille des images. 0 = aucun surcoût.", "As a % of the image size. 0 = no overhead.")}
              />
            )}
          </Card>
          <Card title={t("Supports et temps (facultatif)", "Media and time (optional)")}>
            <Dec label={t("Capacité d'un support de stockage", "Capacity of one storage medium")} value={mediaCapacityGo} onChange={setMediaCapacityGo} suffix={t("Go", "GB")} />
            <Dec label={t("Cadence de numérisation", "Scanning speed")} value={pagesPerMinute} onChange={setPagesPerMinute} suffix={t("pages/min", "pages/min")} />
            <Dec label={t("Heures de numérisation par jour", "Scanning hours per day")} value={hoursPerDay} onChange={setHoursPerDay} suffix={t("h/jour", "h/day")} wide />
          </Card>
          <UpsellCta
            text={t(
              "DocuPro aide à indexer, retrouver et conserver vos documents numérisés : demandez une démonstration.",
              "DocuPro helps you index, find and preserve your scanned documents: request a demo.",
            )}
          />
        </>
      }
      results={
        <>
          {warns.map((w) => (
            <Warning key={w.code}>{warnText(w)}</Warning>
          ))}
          {res ? (
          <>
            <Stat highlight label={t("Volume total estimé", "Estimated total volume")} value={size(res.totalBytes)} sub={`${f.int(res.pages)} ${t("pages", "pages")}`} />
            {res.ocrBytes > 0 && (
              <div className="rounded-2xl bg-white p-4 ring-1 ring-ink-900/[0.07]">
                <StackBar
                  parts={[
                    { label: `${t("Images", "Images")} : ${size(res.imageBytes)}`, value: res.imageBytes, color: "#5b5bf7" },
                    { label: `${t("OCR / texte", "OCR / text")} : ${size(res.ocrBytes)}`, value: res.ocrBytes, color: "#f59e0b" },
                  ]}
                />
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {res.media !== null && <Stat label={t("Supports nécessaires", "Media needed")} value={f.int(res.media)} sub={`${f.dec(bytesToGo(res.totalBytes), 3)} ${t("Go", "GB")} / ${f.dec(mediaCapacityGo)} ${t("Go", "GB")}`} />}
              {res.hours !== null && (
                <Stat
                  label={t("Temps de numérisation", "Scanning time")}
                  value={`${f.dec(res.hours)} ${t("h", "h")}`}
                  sub={
                    res.days !== null
                      ? `${f.dec(res.days)} ${t("jour(s) à", "day(s) at")} ${f.dec(hoursPerDay)} h/${t("jour", "day")}`
                      : t("Saisissez les heures par jour pour avoir des jours.", "Enter hours per day to get days.")
                  }
                />
              )}
            </div>
            <div className="rounded-2xl bg-white p-4 ring-1 ring-ink-900/[0.07]">
              <p className="mb-1 text-sm font-semibold">{t("Détail du calcul", "Calculation steps")}</p>
              <Line label={t("1. Pixels par page", "1. Pixels per page")} value={`${f.int(res.px.w)} × ${f.int(res.px.h)} = ${f.int(res.px.total)}`} />
              <p className="pb-1 text-xs text-ink-900/45">{`(${f.dec(res.widthMm)} mm ÷ ${f.dec(MM_PER_INCH)} × ${f.int(res.dpiApplied)}) × (${f.dec(res.heightMm)} mm ÷ ${f.dec(MM_PER_INCH)} × ${f.int(res.dpiApplied)}), ${t("chaque côté arrondi", "each side rounded")}`}</p>
              <Line label={t("2. Octets bruts par page", "2. Raw bytes per page")} value={size(res.rawBytesPerPage)} />
              <p className="pb-1 text-xs text-ink-900/45">{`${t("pixels", "pixels")} × ${res.bitsPerPixel} bit${res.bitsPerPixel > 1 ? "s" : ""} ÷ 8`}</p>
              <Line label={t("3. Taille par page", "3. Size per page")} value={size(res.bytesPerPage)} />
              <p className="pb-1 text-xs text-ink-900/45">{res.ratioApplied === 1 ? t("Aucune compression (taux = 1).", "No compression (ratio = 1).") : `${t("octets bruts", "raw bytes")} ÷ ${f.dec(res.ratioApplied)}`}</p>
              <Line label={t("4. Images", "4. Images")} value={size(res.imageBytes)} />
              <p className="pb-1 text-xs text-ink-900/45">{`${t("taille par page", "size per page")} × ${f.int(res.pages)} ${t("pages", "pages")}`}</p>
              <Line label={t("5. Total", "5. Total")} value={size(res.totalBytes)} strong />
              <p className="pb-1 text-xs text-ink-900/45">{`${t("images", "images")} + ${t("OCR / texte", "OCR / text")} (${f.dec(ocrOn ? ocrPct : 0)} %)`}</p>
              <p className="mt-1 text-xs text-ink-900/45">
                {t(
                  "Unités en base 1024 : 1 Ko = 1 024 o ; 1 Mo = 1 024 Ko ; 1 Go = 1 024 Mo. Estimation indicative : la taille réelle dépend du scanner et du format de fichier.",
                  "Units use base 1024: 1 KB = 1,024 B; 1 MB = 1,024 KB; 1 GB = 1,024 MB. Indicative estimate: the actual size depends on the scanner and file format.",
                )}
              </p>
            </div>
          </>
        ) : (
          <Warning>
            {t(
              "Renseignez le volume de pages, la résolution et, pour un format personnalisé, les dimensions pour obtenir l'estimation.",
              "Enter the page volume, the resolution and, for a custom format, the dimensions to get the estimate.",
            )}
          </Warning>
          )}
        </>
      }
    />
  );
}
