"use client";

// Écrans animés 1 à 4 de l'accueil : intercalaires, acquisition par lot, recherche, courrier arrivée.
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, FileText, Loader2, ScanLine } from "lucide-react";
import { useI18n } from "./locale-provider";
import { Pill, useCompact, useLoop, Window } from "./mockup-kit";

/* ---------------------------------------------------------------- 1. Intercalaires */

const slipCategories = [
  { fr: "Type de document", en: "Document type" },
  { fr: "Plan de classement", en: "Filing plan" },
  { fr: "Dossier", en: "Folder" },
  { fr: "Séparateur vierge", en: "Blank separator" },
];

const slipItems = [
  { fr: "Marchés publics", en: "Public tenders" },
  { fr: "Contrats", en: "Contracts" },
  { fr: "Courriers entrants", en: "Incoming mail" },
  { fr: "Pièces comptables", en: "Accounting records" },
];

/** QR décoratif : grille déterministe + 3 repères d'angle (ce n'est pas un vrai code). */
function QrDecor({ seed, size }: { seed: number; size: number }) {
  const n = 11;
  const inFinder = (x: number, y: number) =>
    (x < 3 && y < 3) || (x >= n - 3 && y < 3) || (x < 3 && y >= n - 3);
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue;
      if ((x * 7 + y * 13 + seed * 5 + x * y) % 3 === 0) cells.push({ x, y });
    }
  }
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x + 0.25} y={y + 0.25} width="2.5" height="2.5" fill="none" stroke="#0a1230" strokeWidth="0.5" />
      <rect x={x + 1} y={y + 1} width="1" height="1" fill="#0a1230" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} aria-hidden="true" shapeRendering="crispEdges">
      {finder(0, 0)}
      {finder(n - 3, 0)}
      {finder(0, n - 3)}
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1" height="1" fill="#0a1230" />
      ))}
    </svg>
  );
}

export function IntercalairesMockup({ active }: { active: boolean }) {
  const { t, locale } = useI18n();
  const compact = useCompact();
  // 0: rien, 1 à 4: éléments cochés, 5: génération en cours, 6: PDF généré
  const step = useLoop(active, 7, 1000, 6);
  const checked = Math.min(step, 4);
  const current = Math.max(checked - 1, 0);
  const generating = step === 5;
  const done = step >= 6;
  const sheetW = compact ? 92 : 118;
  const cats = compact ? slipCategories.slice(0, 2) : slipCategories.slice(0, 3);

  return (
    <Window title={t("Intercalaires · Génération", "Slip sheets · Generation")} badge={<Pill tone="violet">QR</Pill>}>
      <div className="flex h-full flex-col gap-2.5">
        <div className="flex min-h-0 flex-1 gap-3">
          {/* Volet gauche : catégories puis éléments */}
          <div className="min-w-0 flex-1">
            <div className="space-y-1">
              {cats.map((c, i) => (
                <div
                  key={c.fr}
                  className={`truncate rounded-lg px-2.5 py-1 text-[11px] ring-1 ${
                    i === 0
                      ? "bg-brand-500/20 font-semibold text-white ring-brand-400/40"
                      : "bg-white/[0.03] text-white/55 ring-white/[0.05]"
                  }`}
                >
                  {c[locale]}
                </div>
              ))}
            </div>
            <p className="mb-1 mt-2 text-[9px] font-semibold uppercase tracking-wider text-white/40">
              {t("Éléments", "Items")}
            </p>
            <div className="space-y-1">
              {slipItems.map((it, i) => {
                const on = i < checked;
                return (
                  <div
                    key={it.fr}
                    className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1 ring-1 ring-white/[0.05]"
                  >
                    <motion.span
                      animate={{
                        backgroundColor: on ? "rgba(129,140,248,1)" : "rgba(255,255,255,0.06)",
                        scale: on && i === checked - 1 ? [1, 1.25, 1] : 1,
                      }}
                      transition={{ duration: 0.35 }}
                      className="grid size-3.5 shrink-0 place-items-center rounded border border-white/20"
                    >
                      {on && <Check className="size-2.5 text-ink-950" strokeWidth={3} />}
                    </motion.span>
                    <span className={`truncate text-[11px] ${on ? "text-white" : "text-white/55"}`}>{it[locale]}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Volet droit : aperçu de feuille A4 */}
          <div className="flex shrink-0 flex-col items-center justify-start">
            <p className="mb-1.5 self-start text-[9px] font-semibold uppercase tracking-wider text-white/40">
              {t("Aperçu A4", "A4 preview")}
            </p>
            <div
              className="flex flex-col items-center rounded-md bg-white p-2 shadow-lg shadow-black/40"
              style={{ width: sheetW, aspectRatio: "1 / 1.414" }}
            >
              <div className="mb-1 h-1 w-full rounded-full bg-ink-900/15" />
              <div className="mb-1.5 h-1 w-2/3 self-start rounded-full bg-ink-900/10" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-1 flex-col items-center justify-center gap-1.5"
                >
                  <QrDecor seed={current + 1} size={compact ? 52 : 70} />
                  <p className="text-center text-[8px] font-bold uppercase leading-tight tracking-wide text-ink-900">
                    {slipItems[current][locale]}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-1 h-1 w-full rounded-full bg-ink-900/10" />
            </div>
          </div>
        </div>

        {/* Barre basse */}
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.06]">
          <span className="truncate text-[11px] text-white/60 tabular-nums">
            {locale === "en"
              ? `${checked} item${checked > 1 ? "s" : ""} selected`
              : `${checked} élément${checked > 1 ? "s" : ""} sélectionné${checked > 1 ? "s" : ""}`}
          </span>
          <motion.span
            animate={{
              backgroundColor: done ? "rgba(52,211,153,0.18)" : checked === 4 ? "rgba(82,84,232,1)" : "rgba(255,255,255,0.08)",
              scale: generating ? [1, 0.94, 1] : 1,
            }}
            transition={{ duration: 0.4 }}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold ${
              done ? "text-emerald-300" : checked === 4 ? "text-white" : "text-white/45"
            }`}
          >
            {generating && <Loader2 className="size-3 motion-safe:animate-spin" aria-hidden="true" />}
            {done && <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />}
            {done ? t("PDF généré", "PDF generated") : t("Générer le PDF", "Generate PDF")}
          </motion.span>
        </div>
      </div>
    </Window>
  );
}

/* ---------------------------------------------------------------- 2. Acquisition par lot */

const acqSteps = [
  { fr: "Destination", en: "Destination" },
  { fr: "Fichiers", en: "Files" },
  { fr: "Traitement", en: "Processing" },
  { fr: "Indexation", en: "Indexing" },
];

const acqPhases = [
  { fr: "Envoi des fichiers", en: "Sending files" },
  { fr: "Traitement du lot", en: "Batch processing" },
  { fr: "Création du document", en: "Creating the document" },
  { fr: "Prêt à indexer", en: "Ready to index" },
];

// Fichiers PDF d'un même lot : ils sont réunis en un seul document à indexer
const acqDocs = [
  { name: "scan_001.pdf", pages: 12 },
  { name: "scan_002.pdf", pages: 8 },
  { name: "scan_003.pdf", pages: 2 },
];

export function AcquisitionMockup({ active }: { active: boolean }) {
  const { t, locale } = useI18n();
  const compact = useCompact();
  const reduce = useReducedMotion();
  // 0: fichiers, 1 à 4: phases l'une après l'autre, 5: document créé, 6: prêt pour l'indexation
  const step = useLoop(active, 8, 1000, 6);
  const stepper = step < 1 ? 1 : step < 5 ? 2 : 3;
  const docCount = step < 1 ? 0 : Math.min(step, 3);
  const ready = step >= 6;
  const docs = acqDocs.slice(0, compact ? 2 : 3);
  const totalPages = docs.reduce((n, d) => n + d.pages, 0);

  return (
    <Window title={t("Acquisition · Lot en cours", "Acquisition · Batch in progress")} badge={<Pill tone="blue">PDF</Pill>}>
      <div className="flex h-full flex-col gap-2.5">
        {/* Stepper */}
        <div className="flex items-center">
          {acqSteps.map((s, i) => {
            const state = i < stepper ? "done" : i === stepper ? "now" : "todo";
            return (
              <div key={s.fr} className="flex flex-1 items-center last:flex-none">
                <div className="flex items-center gap-1.5">
                  <motion.span
                    animate={{
                      backgroundColor:
                        state === "done" ? "rgba(52,211,153,1)" : state === "now" ? "rgba(82,84,232,1)" : "rgba(255,255,255,0.08)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white"
                  >
                    {state === "done" ? <Check className="size-3 text-ink-950" strokeWidth={3} /> : i + 1}
                  </motion.span>
                  <span className={`text-[10px] ${state === "todo" ? "text-white/40" : "font-semibold text-white"}`}>
                    {s[locale]}
                  </span>
                </div>
                {i < acqSteps.length - 1 && (
                  <span className="mx-1.5 h-px min-w-1.5 flex-1 overflow-hidden bg-white/10">
                    <motion.span
                      className="block h-full bg-emerald-400"
                      animate={{ width: i < stepper ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Pipeline de traitement */}
        <div className="grid grid-cols-2 gap-1.5">
          {acqPhases.map((p, i) => {
            const cur = step >= 1 && step <= 4 ? step - 1 : -1;
            const isDone = step >= 5 || (cur > -1 && i < cur);
            const isNow = i === cur;
            return (
              <div key={p.fr} className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 ring-1 ring-white/[0.06]">
                <div className="mb-1 flex items-center justify-between gap-1">
                  <span className={`truncate text-[10px] font-medium ${isDone || isNow ? "text-white" : "text-white/45"}`}>
                    {p[locale]}
                  </span>
                  {isDone ? (
                    <Check className="size-3 shrink-0 text-emerald-300" strokeWidth={3} aria-hidden="true" />
                  ) : isNow ? (
                    <motion.span
                      className="size-1.5 shrink-0 rounded-full bg-brand-400"
                      animate={{ opacity: reduce ? 1 : [1, 0.3, 1] }}
                      transition={{ duration: 0.9, repeat: Infinity }}
                    />
                  ) : null}
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className={`h-full rounded-full ${isDone ? "bg-emerald-400" : "bg-brand-400"}`}
                    initial={false}
                    animate={{ width: isDone ? "100%" : isNow ? "100%" : "0%" }}
                    transition={{ duration: isNow ? 0.9 : 0.3, ease: "easeOut" }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Documents produits */}
        <div className="min-h-0 flex-1 overflow-hidden rounded-xl bg-white/[0.03] ring-1 ring-white/[0.06]">
          <div className="grid grid-cols-[1.1fr_1fr_0.5fr_1fr] gap-2 border-b border-white/[0.06] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/40">
            <span>{t("Fichier", "File")}</span>
            <span>{t("Lot", "Batch")}</span>
            <span>{t("Pages", "Pages")}</span>
            <span>{t("Statut", "Status")}</span>
          </div>
          {docs.map((d, i) => (
            <div key={d.name} className="h-[22px] border-b border-white/[0.04] last:border-0">
              <AnimatePresence initial={false}>
                {i < docCount && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid h-full grid-cols-[1.1fr_1fr_0.5fr_1fr] items-center gap-2 px-2.5 text-[10px]"
                  >
                    <span className="truncate font-mono text-white/80">{d.name}</span>
                    <span className="truncate text-white/60">{t("Lot n° 12", "Batch #12")}</span>
                    <span className="text-white/60 tabular-nums">{d.pages}</span>
                    <span>
                      <Pill tone="blue">{t("Reçu", "Received")}</Pill>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <div className="h-[26px]">
            <AnimatePresence initial={false}>
              {step >= 5 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mx-1.5 mt-1 grid h-[22px] grid-cols-[1.1fr_1fr_0.5fr_1fr] items-center gap-2 rounded-md bg-emerald-400/10 px-1 text-[10px] ring-1 ring-emerald-400/25"
                >
                  <span className="truncate font-semibold text-white">{t("1 document", "1 document")}</span>
                  <span className="truncate text-white/60">{t("fichiers réunis", "files merged")}</span>
                  <span className="text-white/70 tabular-nums">{totalPages}</span>
                  <span>
                    <Pill tone="amber">{t("À indexer", "To index")}</Pill>
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Message final (hauteur réservée) */}
        <div className="h-6">
          <AnimatePresence>
            {ready && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-[11px] font-semibold text-mint-400"
              >
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                {t("Lot prêt pour l'indexation", "Batch ready for indexing")}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Window>
  );
}

/* ---------------------------------------------------------------- 3. Recherche & export */

type Hit = [string, string, string];

const searchResults: {
  title: { fr: string; en: string };
  folder: { fr: string; en: string };
  excerpt: { fr: Hit; en: Hit };
}[] = [
  {
    title: { fr: "Contrat de maintenance · Parc informatique", en: "Maintenance contract · IT equipment" },
    folder: { fr: "Marchés / 2025", en: "Tenders / 2025" },
    excerpt: {
      fr: ["… entretien et ", "maintenance", " préventive du parc, article 4 …"],
      en: ["… upkeep and preventive ", "maintenance", " of the equipment, article 4 …"],
    },
  },
  {
    title: { fr: "Avenant n° 2 · Contrat de maintenance", en: "Amendment no. 2 · Maintenance contract" },
    folder: { fr: "Marchés / 2026", en: "Tenders / 2026" },
    excerpt: {
      fr: ["… prolongation du contrat de ", "maintenance", " jusqu'au terme …"],
      en: ["… extension of the ", "maintenance", " contract until its term …"],
    },
  },
  {
    title: { fr: "Contrat de maintenance · Ascenseurs", en: "Maintenance contract · Lifts" },
    folder: { fr: "Services généraux / 2024", en: "General services / 2024" },
    excerpt: {
      fr: ["… visites trimestrielles de ", "maintenance", " des installations …"],
      en: ["… quarterly ", "maintenance", " visits of the installations …"],
    },
  },
];

const exportFormats = ["Excel", "CSV", "PDF", "Word"];

export function RechercheMockup({ active }: { active: boolean }) {
  const { t, locale } = useI18n();
  const compact = useCompact();
  const reduce = useReducedMotion();
  const query = t("contrat de maintenance", "maintenance contract");
  // 0 à 22 : saisie lettre par lettre ; 23 à 25 : résultats ; 28 et + : export en surbrillance
  const step = useLoop(active, 40, 130, 32);
  const typed = Math.min(step, query.length);
  const shown = step < 23 ? 0 : Math.min(step - 22, 3);
  const exporting = step >= 28;
  const rows = searchResults.slice(0, compact ? 2 : 3);
  const nb = Math.min(shown, rows.length);

  return (
    <Window title={t("Recherche · Fonds documentaire", "Search · Document archive")} badge={<Pill tone="blue">{t("Plein texte", "Full text")}</Pill>}>
      <div className="flex h-full flex-col gap-2">
        {/* Barre de recherche */}
        <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2.5 ring-1 ring-brand-400/40">
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-white/50" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <span className="min-w-0 truncate text-[13px] text-white">
            {query.slice(0, typed)}
            <motion.span
              className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-brand-300"
              animate={{ opacity: reduce || !active ? 1 : [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Filtres et compteur */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-brand-500/20 px-2 py-0.5 text-[10px] font-semibold text-brand-300 ring-1 ring-brand-400/30">
            {t("Type : Contrat", "Type: Contract")}
          </span>
          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-white/55 ring-1 ring-white/10">
            {t("Texte OCR inclus", "OCR text included")}
          </span>
          <span className="ml-auto">
            <AnimatePresence>
              {nb > 0 && (
                <motion.span initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-block">
                  <Pill tone="green">
                    {locale === "en" ? `${rows.length} results` : `${rows.length} résultats`}
                  </Pill>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>

        {/* Résultats */}
        <div className="min-h-0 flex-1 space-y-1.5">
          {rows.map((r, i) => {
            const [a, hit, b] = r.excerpt[locale];
            return (
              <div key={r.title.fr} className="h-[54px]">
                <AnimatePresence initial={false}>
                  {i < shown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="h-full rounded-xl bg-white/[0.04] px-3 py-1.5 ring-1 ring-white/[0.06]"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="size-3 shrink-0 text-brand-300" aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-white">{r.title[locale]}</span>
                        <Pill tone="violet">{t("Contrat", "Contract")}</Pill>
                      </div>
                      <p className="mt-0.5 text-[9px] text-white/40">{r.folder[locale]}</p>
                      <p className="truncate text-[10px] text-white/60">
                        <span className="mr-1 text-white/35">{t("Texte OCR :", "OCR text:")}</span>
                        {a}
                        <mark className="rounded-sm bg-sun-400/30 px-0.5 text-mint-400">{hit}</mark>
                        {b}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Export */}
        <div className="flex items-center gap-1.5">
          <span className="mr-0.5 text-[10px] text-white/45">{t("Exporter", "Export")}</span>
          {exportFormats.map((f, i) => {
            const on = exporting && i === 0;
            return (
              <motion.span
                key={f}
                animate={{
                  backgroundColor: on ? "rgba(82,84,232,1)" : "rgba(255,255,255,0.06)",
                  scale: on ? 1.06 : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold ring-1 ${
                  on ? "text-white ring-brand-300/60" : "text-white/60 ring-white/10"
                }`}
              >
                {f}
              </motion.span>
            );
          })}
        </div>
      </div>
    </Window>
  );
}

/* ---------------------------------------------------------------- 4. Courrier arrivée */

const mailImputations = [
  { fr: "Validation DG", en: "DG approval" },
  { fr: "Pour suivi", en: "For follow-up" },
  { fr: "En copie", en: "Copy" },
];

function MailField({ label, value, on }: { label: string; value: string; on: boolean }) {
  return (
    <div className="min-w-0">
      <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/40">{label}</p>
      <div className="flex h-7 items-center rounded-lg bg-white/[0.04] px-2.5 ring-1 ring-white/[0.07]">
        <AnimatePresence mode="wait" initial={false}>
          {on ? (
            <motion.span
              key="v"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="truncate text-[11px] text-white"
            >
              {value}
            </motion.span>
          ) : (
            <motion.span key="s" exit={{ opacity: 0 }} className="h-1.5 w-1/2 rounded-full bg-white/10" />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function CourrierMockup({ active }: { active: boolean }) {
  const { t, locale } = useI18n();
  // 0-1 : notification ; 1 à 5 : champs ; 6 à 8 : imputations ; 9 : enregistrement ; 10-11 : pause
  const step = useLoop(active, 12, 800, 10);
  const notif = active && step <= 1;
  const saved = step >= 9;

  return (
    <Window title={t("Courrier · Enregistrement", "Mail · Registration")} badge={<Pill tone="blue">{t("Arrivée", "Incoming")}</Pill>}>
      <div className="flex h-full flex-col gap-2">
        {/* N° d'enregistrement et pièce jointe */}
        <div className="grid grid-cols-2 gap-2">
          <div className="min-w-0">
            <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/40">
              {t("N° d'enregistrement", "Registration no.")}
            </p>
            <div className="flex h-7 items-center rounded-lg bg-white/[0.04] px-2.5 ring-1 ring-white/[0.07]">
              <AnimatePresence initial={false}>
                {step >= 1 && (
                  <motion.span
                    key="n"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.35, 1] }}
                    transition={{ duration: 0.7 }}
                    className="truncate font-mono text-[11px] font-semibold text-brand-300"
                  >
                    ARR-2026-0142
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="min-w-0">
            <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/40">
              {t("Pièce jointe", "Attachment")}
            </p>
            <div className="flex h-7 items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 ring-1 ring-white/[0.07]">
              {step >= 5 ? (
                <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex min-w-0 items-center gap-1.5">
                  <FileText className="size-3.5 shrink-0 text-rose-300" aria-hidden="true" />
                  <span className="truncate text-[11px] text-white">scan_courrier.pdf</span>
                </motion.span>
              ) : (
                <span className="h-1.5 w-1/2 rounded-full bg-white/10" />
              )}
            </div>
          </div>
        </div>

        <MailField
          label={t("Objet", "Subject")}
          value={t("Demande de renouvellement de contrat", "Contract renewal request")}
          on={step >= 2}
        />
        <div className="grid grid-cols-2 gap-2">
          <MailField label={t("Expéditeur", "Sender")} value={t("Direction régionale", "Regional directorate")} on={step >= 3} />
          <MailField label={t("Destinataire principal", "Main recipient")} value={t("Direction générale", "General management")} on={step >= 4} />
        </div>

        {/* Imputations */}
        <div className="min-h-0 flex-1">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-white/40">{t("Imputations", "Assignments")}</p>
          <div className="flex flex-wrap gap-1.5">
            <AnimatePresence initial={false}>
              {mailImputations.map(
                (m, i) =>
                  step >= 6 + i && (
                    <motion.span
                      key={m.fr}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${
                        i === 0
                          ? "bg-brand-500/25 text-brand-300 ring-brand-400/40"
                          : i === 1
                            ? "bg-amber-400/15 text-amber-300 ring-amber-400/30"
                            : "bg-white/10 text-white/65 ring-white/15"
                      }`}
                    >
                      {m[locale]}
                    </motion.span>
                  ),
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Barre basse : enregistrement */}
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.06]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={saved ? "s" : "d"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-center gap-1 text-[11px] font-semibold ${saved ? "text-mint-400" : "text-white/45"}`}
            >
              {saved && <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />}
              {saved ? t("Enregistré", "Registered") : t("Brouillon", "Draft")}
            </motion.span>
          </AnimatePresence>
          <motion.span
            animate={{
              backgroundColor: saved ? "rgba(255,255,255,0.08)" : "rgba(82,84,232,1)",
              scale: step === 9 ? [1, 0.94, 1] : 1,
            }}
            transition={{ duration: 0.35 }}
            className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold ${saved ? "text-white/45" : "text-white"}`}
          >
            {t("Enregistrer", "Register")}
          </motion.span>
        </div>
      </div>

      {/* Notification de l'agent de numérisation */}
      <AnimatePresence>
        {notif && (
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="absolute inset-x-4 top-3 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-700/95 p-3 shadow-xl backdrop-blur-md"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
              <ScanLine className="size-4" aria-hidden="true" />
            </span>
            <div className="text-[11px]">
              <p className="font-semibold text-white">{t("Document scanné reçu de l'agent de numérisation", "Scanned document received from the scanning agent")}</p>
              <p className="text-white/55">scan_courrier.pdf</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Window>
  );
}
