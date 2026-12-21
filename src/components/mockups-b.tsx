"use client";

// Écrans animés 5 à 7 de l'accueil : parapheur, cycle de vie, tableau de bord du courrier.
// Données d'exemple génériques : aucune personne, organisation ni chiffre réel.
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Archive, Check, FileSignature, GripVertical, Handshake, Inbox, Plus } from "lucide-react";
import { useI18n } from "./locale-provider";
import { Pill, Window, useCompact, useCountUp, useLoop } from "./mockup-kit";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------------------------------------------------------- 5. Parapheur & validation */

type Tone = "green" | "amber" | "blue" | "violet" | "slate";

const parapheurRows: {
  ref: string;
  subject: { fr: string; en: string };
  from: { fr: string; en: string };
  due: string;
  tone: Tone;
}[] = [
  {
    ref: "2026/0142",
    subject: { fr: "Demande de validation de marché", en: "Contract validation request" },
    from: { fr: "Service Finances", en: "Finance Department" },
    due: "J-3",
    tone: "amber",
  },
  {
    ref: "2026/0138",
    subject: { fr: "Projet de réponse officielle", en: "Draft official reply" },
    from: { fr: "Direction générale", en: "General Management" },
    due: "J-1",
    tone: "amber",
  },
  {
    ref: "2026/0131",
    subject: { fr: "Note de service à signer", en: "Memo awaiting signature" },
    from: { fr: "Ressources humaines", en: "Human Resources" },
    due: "J0",
    tone: "slate",
  },
];

export function ParapheurMockup({ active }: { active: boolean }) {
  // 0 rédaction, 1 rédigé, 2 déchargé, 3 validation, 4 traité, 5 pause ; figé sur "traité" en mouvement réduit
  const step = useLoop(active, 6, 1300, 4);
  const { locale, t } = useI18n();
  const compact = useCompact();
  const reduce = useReducedMotion();

  const stages = [
    t("Rédaction", "Drafting"),
    t("Rédigé", "Drafted"),
    t("Déchargé", "Discharged"),
    t("Traité", "Processed"),
  ];
  const stage = step <= 2 ? step : step === 3 ? 2 : 3;
  const validating = step === 3;
  const done = step >= 4;
  const pending = done ? 2 : 3;
  const rows = parapheurRows.slice(0, compact ? 2 : 3);

  return (
    <Window title={t("Parapheur · Ma boîte de travail", "Signing tray · My workbox")} badge={<Pill tone="blue">Docu-Courriers</Pill>}>
      <div className="flex items-center gap-2 text-[11px]">
        <span className="font-semibold text-white/80">{t("À traiter", "To process")}</span>
        <span className="relative grid min-w-5 place-items-center rounded-full bg-brand-500 px-1.5 text-[10px] font-bold text-white tabular-nums">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={pending}
              initial={{ y: reduce ? 0 : -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: reduce ? 0 : 8, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="block"
            >
              {pending}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="ml-auto text-[10px] text-white/40">{t("Circuit de validation", "Approval workflow")}</span>
      </div>

      {/* Stepper du courrier en vedette */}
      <div className="mt-3 rounded-xl bg-white/[0.03] px-3 pt-2.5 pb-2 ring-1 ring-white/[0.05]">
        <div className="flex items-center">
          {stages.map((label, i) => (
            <div key={i} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <motion.span
                  initial={false}
                  animate={{
                    backgroundColor: i <= stage ? "rgba(46,230,168,1)" : "rgba(255,255,255,0.08)",
                    scale: i === stage && !reduce ? 1.15 : 1,
                  }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                  className="grid size-4 place-items-center rounded-full text-ink-950"
                >
                  {i < stage || (i === 3 && done) ? <Check className="size-2.5" strokeWidth={3.5} aria-hidden /> : null}
                </motion.span>
                <span className={`text-[9px] ${i <= stage ? "text-white/80" : "text-white/35"}`}>{label}</span>
              </div>
              {i < stages.length - 1 && (
                <div className="relative mx-1.5 mb-4 h-0.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-mint-400"
                    initial={false}
                    animate={{ width: i < stage ? "100%" : "0%" }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Liste des courriers */}
      <div className="mt-3 space-y-1.5">
        {rows.map((r, i) => {
          const featured = i === 0;
          const isDone = featured && done;
          return (
            <motion.div
              key={r.ref}
              initial={false}
              animate={{ opacity: isDone ? 0.85 : 1 }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] ring-1 ${
                featured ? "bg-brand-500/10 ring-brand-400/30" : "bg-white/[0.03] ring-white/[0.05]"
              }`}
            >
              <motion.span
                initial={false}
                animate={{ backgroundColor: isDone ? "rgba(46,230,168,1)" : "rgba(255,255,255,0.08)" }}
                className="grid size-4 shrink-0 place-items-center rounded-full text-ink-950"
              >
                {isDone && <Check className="size-3" strokeWidth={3} aria-hidden />}
              </motion.span>
              <div className="min-w-0 flex-1">
                <p className="truncate leading-tight text-white/85">
                  <span className="font-semibold tabular-nums text-white">{r.ref}</span> · {r.subject[locale]}
                </p>
                <p className="truncate text-[10px] leading-tight text-white/40">{r.from[locale]}</p>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDone ? "done" : "due"}
                  initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                  className="shrink-0"
                >
                  {isDone ? <Pill tone="green">{t("Traité", "Processed")}</Pill> : <Pill tone={r.tone}>{r.due}</Pill>}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Barre d'action : s'illumine à l'étape de validation */}
      <div className="mt-2.5 flex items-center gap-2">
        <motion.span
          initial={false}
          animate={{
            backgroundColor: validating ? "rgba(99,102,241,1)" : "rgba(255,255,255,0.06)",
            color: validating ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.5)",
            boxShadow: validating ? "0 0 0 3px rgba(99,102,241,0.3)" : "0 0 0 0px rgba(99,102,241,0)",
          }}
          transition={{ duration: reduce ? 0 : 0.3 }}
          className="rounded-lg px-3 py-1.5 text-[10px] font-semibold"
        >
          {t("Valider", "Approve")}
        </motion.span>
        <motion.span
          initial={false}
          animate={{
            backgroundColor: done ? "rgba(46,230,168,0.18)" : "rgba(255,255,255,0.06)",
            color: done ? "rgb(110,231,183)" : "rgba(255,255,255,0.5)",
          }}
          transition={{ duration: reduce ? 0 : 0.3 }}
          className="rounded-lg px-3 py-1.5 text-[10px] font-semibold"
        >
          {t("Marquer comme traité", "Mark as processed")}
        </motion.span>
      </div>

      {/* Décharge rattachée, visible une fois l'étape "Déchargé" atteinte */}
      <motion.div
        initial={false}
        animate={{ opacity: stage >= 2 ? 1 : 0.25 }}
        transition={{ duration: reduce ? 0 : 0.4 }}
        className="mt-2 flex items-center gap-1.5 text-[10px] text-white/55"
      >
        <FileSignature className="size-3.5 text-mint-400" aria-hidden />
        <span className="truncate">{t("Décharge signée rattachée au courrier départ", "Signed discharge attached to the outgoing mail")}</span>
      </motion.div>
    </Window>
  );
}

/* ---------------------------------------------------------------- 6. Cycle de vie documentaire */

const expired: { ref: string; label: { fr: string; en: string } }[] = [
  { ref: "ARC-2016-0415", label: { fr: "Dossier de marché · Travaux", en: "Contract file · Works" } },
  { ref: "ARC-2016-0388", label: { fr: "Dossier de marché · Fournitures", en: "Contract file · Supplies" } },
  { ref: "ARC-2015-0902", label: { fr: "Dossier de marché · Études", en: "Contract file · Studies" } },
];

export function CycleVieMockup({ active }: { active: boolean }) {
  // 0 frise vide, 1 échéance DUA, 2 sort final, 3 sélection, 4 épuré, 5 pause ; figé sur "épuré" en mouvement réduit
  const step = useLoop(active, 6, 1300, 4);
  const { locale, t } = useI18n();
  const compact = useCompact();
  const reduce = useReducedMotion();

  const progress = [4, 50, 100, 100, 100, 100][step];
  const selected = step >= 3;
  const purged = step >= 4;
  const milestones = [
    { at: 0, label: t("Conservation active", "Active retention"), hint: t("DUA en cours", "DUA running"), reached: true },
    { at: 50, label: t("Échéance DUA", "DUA expiry"), hint: t("Durée d'utilité administrative", "Administrative use period"), reached: step >= 1 },
    { at: 100, label: t("Sort final", "Final disposition"), hint: t("Élimination ou conservation", "Disposal or permanent keep"), reached: step >= 2 },
  ];
  const rows = expired.slice(0, compact ? 2 : 3);

  return (
    <Window title={t("Cycle de vie · Règle de conservation", "Lifecycle · Retention rule")} badge={<Pill tone="violet">DUA</Pill>}>
      {/* Frise */}
      <div className="px-2 pt-1">
        <div className="relative h-1.5 rounded-full bg-white/10">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 to-mint-400"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reduce ? 0 : 1, ease: EASE }}
          />
          {milestones.map((m) => (
            <motion.span
              key={m.at}
              initial={false}
              animate={{
                backgroundColor: m.reached ? "rgba(46,230,168,1)" : "rgb(30,33,48)",
                scale: m.reached && !reduce ? 1.15 : 1,
              }}
              transition={{ duration: reduce ? 0 : 0.35 }}
              style={{ left: `${m.at}%` }}
              className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white/25"
            />
          ))}
        </div>
        <div className="relative mt-2 h-8 text-[10px]">
          {milestones.map((m) => (
            <div
              key={m.at}
              style={{ left: `${m.at}%` }}
              className={`absolute top-0 w-28 ${m.at === 0 ? "" : m.at === 100 ? "-translate-x-full text-right" : "-translate-x-1/2 text-center"}`}
            >
              <p className={`font-semibold ${m.reached ? "text-white/85" : "text-white/40"}`}>{m.label}</p>
              <p className={`truncate text-[9px] text-white/35 ${compact ? "hidden" : ""}`}>{m.hint}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Règle du type de document */}
      <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[10px]">
        {[
          { k: t("Type", "Type"), v: t("Dossier de marché", "Contract file") },
          { k: t("Sort final", "Final disposition"), v: t("Élimination", "Disposal") },
          { k: t("Mode de destruction", "Destruction method"), v: t("Broyage", "Shredding") },
        ].map((c) => (
          <div key={c.k} className="min-w-0 rounded-lg bg-white/[0.04] px-2 py-1.5 ring-1 ring-white/[0.06]">
            <p className="truncate text-white/45">{c.k}</p>
            <p className="truncate font-semibold text-white/90">{c.v}</p>
          </div>
        ))}
      </div>

      {/* DUA expirés */}
      <div className="mt-3 mb-1.5 flex items-center gap-2">
        <span className="text-[10px] font-semibold tracking-wide text-white/45 uppercase">{t("DUA expirés", "Expired DUA")}</span>
        <motion.span
          initial={false}
          animate={{
            backgroundColor: selected && !purged ? "rgba(99,102,241,1)" : "rgba(255,255,255,0.06)",
            color: selected && !purged ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.5)",
            boxShadow: selected && !purged ? "0 0 0 3px rgba(99,102,241,0.3)" : "0 0 0 0px rgba(99,102,241,0)",
          }}
          transition={{ duration: reduce ? 0 : 0.3 }}
          className="ml-auto rounded-lg px-2.5 py-1 text-[10px] font-semibold"
        >
          {t("Déclarer épuré", "Declare purged")}
        </motion.span>
      </div>
      <div className="space-y-1.5">
        {rows.map((r, i) => {
          const first = i === 0;
          return (
            <div
              key={r.ref}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[11px] ring-1 ${
                first && selected ? "bg-brand-500/10 ring-brand-400/30" : "bg-white/[0.03] ring-white/[0.05]"
              }`}
            >
              <motion.span
                initial={false}
                animate={{
                  backgroundColor: first && selected ? "rgba(99,102,241,1)" : "rgba(255,255,255,0.08)",
                }}
                className="grid size-4 shrink-0 place-items-center rounded text-white"
              >
                {first && selected && <Check className="size-3" strokeWidth={3} aria-hidden />}
              </motion.span>
              <span className="font-semibold tabular-nums text-white/90">{r.ref}</span>
              <span className="truncate text-white/55">{r.label[locale]}</span>
              <span className="ml-auto shrink-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={first && purged ? "purged" : "expired"}
                    initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                    transition={{ duration: reduce ? 0 : 0.2 }}
                    className="block"
                  >
                    {first && purged ? <Pill tone="green">{t("Épuré", "Purged")}</Pill> : <Pill tone="amber">{t("DUA expirée", "DUA expired")}</Pill>}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 flex items-start gap-1.5 text-[9px] leading-snug text-white/40">
        <Archive className="mt-px size-3 shrink-0" aria-hidden />
        {t(
          "L'épuration change l'état du document, elle ne détruit pas le fichier physique.",
          "Purging changes the document's state; it does not physically destroy the file.",
        )}
      </p>

      {/* Communication de documents (prêt) */}
      <div className={`mt-2 flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-1.5 text-[10px] ring-1 ring-white/[0.05] ${compact ? "hidden" : ""}`}>
        <Handshake className="size-3.5 shrink-0 text-sky-300" aria-hidden />
        <span className="truncate text-white/65">{t("Communiqué à Service Juridique", "Lent to Legal Department")}</span>
        <span className="ml-auto shrink-0">
          <Pill tone="blue">{t("Retour attendu", "Return expected")}</Pill>
        </span>
      </div>
    </Window>
  );
}

/* ---------------------------------------------------------------- 7. Tableau de bord du courrier */

// Flux entrées / sorties sur 7 jours (hauteurs relatives, en %)
const flowIn = [46, 62, 54, 78, 66, 38, 58];
const flowOut = [30, 42, 48, 52, 60, 24, 44];

export function TableauBordMockup({ active }: { active: boolean }) {
  // 0 repos, 1 carte soulevée, 2 carte déplacée, 3 carte déposée
  const step = useLoop(active, 4, 1500, 0);
  const { t } = useI18n();
  const compact = useCompact();
  const reduce = useReducedMotion();

  const registered = useCountUp(128, active, 1.4);
  const inProgress = useCountUp(37, active, 1.4);
  const late = useCountUp(6, active, 1.4);

  const editing = step >= 1;
  const lifted = step === 1 || step === 2;
  const swapped = step >= 2;
  const layoutTransition = reduce ? { duration: 0 } : { duration: 0.6, ease: EASE };

  const kpis = [
    { label: t("Enregistrés", "Registered"), value: Math.round(registered), tone: "text-white" },
    { label: t("En cours", "In progress"), value: Math.round(inProgress), tone: "text-sky-300" },
    { label: t("En retard", "Overdue"), value: Math.round(late), tone: "text-rose-300" },
  ];
  const levels: { k: string; n: number; tone: string }[] = [
    { k: "J-7", n: 9, tone: "bg-sky-400/15 text-sky-300 ring-sky-400/30" },
    { k: "J-3", n: 5, tone: "bg-amber-400/15 text-amber-300 ring-amber-400/30" },
    { k: "J-1", n: 3, tone: "bg-amber-400/20 text-amber-200 ring-amber-400/40" },
    { k: "J0", n: 2, tone: "bg-rose-400/15 text-rose-300 ring-rose-400/30" },
  ];

  return (
    <Window title={t("Tableau de bord · Courriers", "Dashboard · Mail")} badge={<Pill tone="violet">{t("Personnalisable", "Customizable")}</Pill>}>
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.06]">
            <p className="truncate text-white/50">{k.label}</p>
            <p className={`mt-0.5 font-display text-lg leading-none font-bold tabular-nums ${k.tone}`}>{k.value}</p>
          </div>
        ))}
      </div>

      {/* Barre du mode édition */}
      <div className="mt-2.5 flex h-6 items-center gap-2 text-[10px]">
        <AnimatePresence initial={false}>
          {editing && (
            <motion.span
              key="edit"
              initial={{ opacity: 0, x: reduce ? 0 : -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="inline-flex items-center gap-2"
            >
              <Pill tone="blue">{t("Mode édition", "Edit mode")}</Pill>
              <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-white/25 px-1.5 py-0.5 text-white/60">
                <Plus className="size-3" aria-hidden />
                {t("Ajouter un widget", "Add widget")}
              </span>
            </motion.span>
          )}
        </AnimatePresence>
        {!editing && (
          <span className="flex items-center gap-1.5 text-white/40">
            <Inbox className="size-3.5" aria-hidden />
            {t("Mes widgets", "My widgets")}
          </span>
        )}
      </div>

      {/* Widgets : leur ordre s'inverse pour évoquer le glisser-déposer */}
      <div className="mt-1 flex flex-col gap-2">
        {!compact && (
          <motion.div
            layout
            transition={layoutTransition}
            style={{ order: swapped ? 2 : 1 }}
            className="rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.06]"
          >
            <div className="flex items-center gap-1.5 text-[10px]">
              <GripVertical className="size-3 text-white/30" aria-hidden />
              <span className="font-semibold text-white/75">{t("Flux entrées / sorties", "Inflow / outflow")}</span>
              <span className="ml-auto flex items-center gap-2 text-[9px] text-white/45">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-sm bg-brand-400" />
                  {t("Entrées", "In")}
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-sm bg-mint-400" />
                  {t("Sorties", "Out")}
                </span>
              </span>
            </div>
            <div className="mt-2 flex h-14 items-end gap-2" aria-hidden>
              {flowIn.map((h, i) => (
                <div key={i} className="flex h-full flex-1 items-end gap-0.5">
                  <motion.div
                    className="flex-1 rounded-t bg-brand-400/80"
                    initial={false}
                    animate={{ height: active || reduce ? `${h}%` : "8%" }}
                    transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : i * 0.06, ease: EASE }}
                  />
                  <motion.div
                    className="flex-1 rounded-t bg-mint-400/80"
                    initial={false}
                    animate={{ height: active || reduce ? `${flowOut[i]}%` : "8%" }}
                    transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : i * 0.06 + 0.04, ease: EASE }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          layout
          transition={layoutTransition}
          style={{ order: swapped ? 1 : 2 }}
          animate={{
            scale: lifted && !reduce ? 1.025 : 1,
            boxShadow: lifted ? "0 12px 28px rgba(0,0,0,0.45), 0 0 0 1px rgba(129,140,248,0.6)" : "0 0 0 1px rgba(255,255,255,0.06)",
          }}
          className="relative rounded-xl bg-ink-900 p-2.5"
        >
          <div className="flex items-center gap-1.5 text-[10px]">
            <GripVertical className={`size-3 ${editing ? "text-brand-400" : "text-white/30"}`} aria-hidden />
            <span className="font-semibold text-white/75">{t("Retards par palier", "Overdue by level")}</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {levels.map((l) => (
              <div key={l.k} className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-[10px] font-semibold ring-1 ${l.tone}`}>
                <span>{l.k}</span>
                <span className="tabular-nums">{l.n}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Window>
  );
}
