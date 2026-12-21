"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, Archive, ArrowRight, FileText, Layers, Mail, ScanLine, Send, Stamp } from "lucide-react";
import { useEffect, useState } from "react";
import { roles, type RoleId } from "@/lib/content";
import { comparatifHref } from "@/lib/comparatif-domains";
import { ROLE_EVENT } from "@/lib/nav";
import { useI18n } from "./locale-provider";
import { SmartLink } from "./smart-link";
import { Eyebrow, Reveal, trackSpotlight } from "./ui";

export function Roles() {
  const [tab, setTab] = useState<RoleId>("directeur");
  const { locale, t } = useI18n();
  const list = roles[locale];
  const reduce = useReducedMotion();

  useEffect(() => {
    const onSelect = (e: Event) => setTab((e as CustomEvent<RoleId>).detail);
    window.addEventListener(ROLE_EVENT, onSelect);
    return () => window.removeEventListener(ROLE_EVENT, onSelect);
  }, []);

  const role = list.find((r) => r.id === tab)!;

  return (
    <section id="roles" className="relative bg-paper py-16 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t("Une interface par métier", "One interface per job")}</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl md:text-6xl">
            {t(
              <>
                À chaque rôle, <span className="text-gradient-dark">son interface.</span>
              </>,
              <>
                Every role, <span className="text-gradient-dark">its own interface.</span>
              </>,
            )}
          </h2>
          <p className="mt-5 text-base text-ink-900/60 md:text-lg">
            {t(
              "Direction, archiviste, agent de numérisation, bureau d'ordre, agent traitant, demandeur ou administrateur : chacun voit les écrans et les documents qui le concernent, rien de plus.",
              "Management, archivist, scanning clerk, mail registry, case handler, requester or administrator: everyone sees the screens and documents that concern them, nothing more.",
            )}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex justify-center md:mt-12">
          <div role="tablist" aria-label={t("Rôles", "Roles")} className="[mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)] md:[mask-image:none] inline-flex max-w-full snap-x snap-mandatory overflow-x-auto rounded-full border border-ink-900/10 bg-white p-1.5 shadow-sm max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
            {list.map((r) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={tab === r.id}
                onClick={() => setTab(r.id)}
                className={`relative max-md:min-h-11 shrink-0 cursor-pointer snap-center rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors md:px-6 ${
                  tab === r.id ? "text-white" : "text-ink-900/60 hover:text-ink-900"
                }`}
              >
                {tab === r.id && (
                  <motion.span
                    layoutId="role-pill"
                    className="absolute inset-0 rounded-full bg-ink-900"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{r.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 min-h-[560px] md:mt-12 md:min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-10"
            >
              <div>
                <h3 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl">{role.headline}</h3>
                <p className="mt-4 text-ink-900/65 md:text-lg">{role.pitch}</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                  {role.features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                      onMouseMove={trackSpotlight}
                      whileHover={{ y: -4 }}
                      className="spotlight rounded-2xl border border-ink-900/[0.07] bg-white p-4 shadow-sm transition-shadow hover:shadow-lg"
                    >
                      <p className="relative font-semibold">{f.title}</p>
                      <p className="relative mt-1 text-sm text-ink-900/55">{f.text}</p>
                    </motion.div>
                  ))}
                </div>
                <SmartLink
                  href={comparatifHref()}
                  className="group mt-6 inline-flex max-md:min-h-11 items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-500"
                >
                  {t("Comparer DocuPro aux autres solutions", "Compare DocuPro with other solutions")}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </SmartLink>
              </div>
              <RoleVisual id={tab} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-w-0 rounded-[28px] border border-ink-900/[0.07] bg-gradient-to-br from-white to-[#eef0ff] p-3 shadow-[0_30px_80px_-30px_rgba(40,40,120,0.35)] sm:p-4 md:p-6">
      {children}
    </div>
  );
}

function RoleVisual({ id }: { id: RoleId }) {
  const { t } = useI18n();
  if (id === "directeur") {
    const bars = [42, 55, 48, 66, 72, 61, 84, 90];
    const kpis = [
      { Icon: Mail, label: t("Courriers en cours", "Mail in progress"), value: "18", note: t("dont 4 à échéance J-3", "4 due in 3 days"), tone: "text-brand-600" },
      { Icon: AlertTriangle, label: t("En retard", "Overdue"), value: "3", note: t("à relancer", "to follow up"), tone: "text-rose-700" },
      { Icon: Archive, label: t("Documents archivés", "Archived documents"), value: t("1 284", "1,284"), note: t("tous services", "all departments"), tone: "text-emerald-700" },
    ];
    return (
      <Panel>
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
          {kpis.map(({ Icon, label, value, note, tone }) => (
            <div key={label} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink-900/5">
              <p className="text-[11px] text-ink-900/65">{label}</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums">{value}</p>
              <p className={`flex items-center gap-1 text-[11px] font-semibold ${tone}`}>
                <Icon className="size-3" aria-hidden="true" /> {note}
              </p>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-3 flex h-36 items-end gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink-900/5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.2 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex-1 rounded-t-lg ${i === bars.length - 1 ? "bg-gradient-to-t from-brand-600 to-brand-400" : "bg-brand-500/15"}`}
            />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 20 }}
          className="mt-3 flex items-center gap-3 rounded-2xl bg-ink-900 p-3 text-white shadow-xl"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun-500">
            <Stamp className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 text-sm">
            <p className="font-semibold">{t("Courrier en attente de validation DG", "Mail awaiting DG approval")}</p>
            <p className="truncate text-xs text-white/60">{t("Réf. 2026/0142 · Service Finances", "Ref. 2026/0142 · Finance department")}</p>
          </div>
          <button className="shine max-md:min-h-11 shrink-0 cursor-pointer rounded-full bg-mint-400 px-4 py-2 text-xs font-bold text-ink-950">{t("Valider", "Approve")}</button>
        </motion.div>
      <p className="mt-2 text-center text-[11px] text-ink-900/55">{t("Illustration : données fictives", "Illustration: sample data")}</p>
      </Panel>
    );
  }

  if (id === "numerisation") {
    type Status = "indexed" | "toIndex" | "validated" | "processing";
    const rows: [string, string, string, Status][] = [
      ["2026-0001", t("Marché", "Contract award"), "12", "indexed"],
      ["2026-0002", t("Contrat", "Contract"), "8", "toIndex"],
      ["2026-0003", t("Bulletin", "Payslip"), "3", "validated"],
      ["2026-0004", t("Marché", "Contract award"), "27", "processing"],
    ];
    const status: Record<Status, { label: string; tone: string }> = {
      indexed: { label: t("Indexé", "Indexed"), tone: "bg-emerald-50 text-emerald-700" },
      toIndex: { label: t("À indexer", "To index"), tone: "bg-amber-50 text-amber-700" },
      validated: { label: t("Validé", "Validated"), tone: "bg-sky-50 text-sky-700" },
      processing: { label: t("Traitement en cours", "Processing"), tone: "bg-slate-100 text-slate-600" },
    };
    const actions = [
      { Icon: Layers, title: t("Intercalaires A4 à QR", "A4 QR separator sheets"), sub: t("Repères papier par type, plan de classement ou dossier", "Paper markers by type, classification plan or folder") },
      { Icon: FileText, title: t("Appliquer les champs communs", "Apply shared fields"), sub: t("Service, type, date pour tout le lot", "Department, type, date for the whole batch") },
    ];
    return (
      <Panel>
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-900/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/5 px-4 py-3">
            <p className="text-sm font-semibold">{t("Lots d'acquisition", "Acquisition batches")}</p>
            <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-[11px] font-semibold text-brand-600">{t("Indexation en cours", "Indexing in progress")}</span>
          </div>
          <div tabIndex={0} role="region" aria-label={t("Lots d'acquisition", "Acquisition batches")} className="[mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)] md:[mask-image:none] overflow-x-auto max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead className="text-ink-900/45">
                <tr>
                  <th className="px-4 py-2 font-medium">{t("N° pièce", "Item no.")}</th>
                  <th className="px-2 py-2 font-medium">{t("Type", "Type")}</th>
                  <th className="px-2 py-2 text-right font-medium">{t("Pages", "Pages")}</th>
                  <th className="px-4 py-2 text-right font-medium">{t("Statut", "Status")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <motion.tr
                    key={r[0]}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="border-t border-ink-900/5"
                  >
                    <td className="px-4 py-2.5 font-mono font-semibold text-brand-600">{r[0]}</td>
                    <td className="px-2 py-2.5 text-ink-900/70">{r[1]}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{r[2]}</td>
                    <td className="px-4 py-2.5 text-right">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${status[r[3]].tone}`}>{status[r[3]].label}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-3 grid gap-3 min-[480px]:grid-cols-2">
          {actions.map(({ Icon, title, sub }) => (
            <motion.button
              key={title}
              whileHover={{ y: -3 }}
              className="flex max-md:min-h-11 cursor-pointer items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-ink-900/5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-ink-900/50">{sub}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </Panel>
    );
  }

  if (id === "archiviste" || id === "agent" || id === "demandeur" || id === "administrateur") {
    return <ListVisual id={id} />;
  }

  // Bureau d'ordre : enregistrement d'un courrier arrivée et documents scannés reçus
  const scans = [
    ["08:42", t("Courrier_scan_001.pdf", "Mail_scan_001.pdf")],
    ["09:15", t("Courrier_scan_002.pdf", "Mail_scan_002.pdf")],
    ["10:03", t("Courrier_scan_003.pdf", "Mail_scan_003.pdf")],
  ];
  return (
    <Panel>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="min-w-0 flex-1 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink-900/5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Mail className="size-4 text-brand-600" aria-hidden="true" /> {t("Courrier arrivée", "Incoming mail")}
            </p>
            <span className="rounded-full bg-brand-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-600">ARR-2026-0142</span>
          </div>
          <dl className="mt-3 space-y-2 text-xs">
            {[
              [t("Objet", "Subject"), t("Demande de pièces complémentaires", "Request for additional documents")],
              [t("Expéditeur", "Sender"), t("Direction régionale", "Regional directorate")],
              [t("Destinataire", "Recipient"), t("Direction générale", "General management")],
            ].map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="rounded-xl bg-ink-900/[0.03] px-3 py-2"
              >
                <dt className="text-[11px] text-ink-900/50">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </motion.div>
            ))}
          </dl>
          <div className="mt-3">
            <p className="text-[11px] text-ink-900/50">{t("Imputation", "Assignment")}</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700"
              >
                {t("Pour suivi", "For follow-up")}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700"
              >
                {t("Validation DG", "DG approval")}
              </motion.span>
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:max-w-[260px]">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <ScanLine className="size-4 text-brand-600" aria-hidden="true" /> {t("Documents scannés", "Scanned documents")}
          </p>
          {scans.map(([h, name], i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink-900/5"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-brand-600">{h}</p>
                <p className="truncate text-xs font-semibold">{name}</p>
                <p className="text-[11px] text-ink-900/50">{t("Reçu de l'agent de numérisation", "Received from scanning agent")}</p>
              </div>
              <button className="max-md:min-h-11 flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-ink-900 px-3 py-1.5 text-[11px] font-bold text-white">
                <Send className="size-3" aria-hidden="true" /> {t("Enregistrer", "Register")}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

type ListId = "archiviste" | "agent" | "demandeur" | "administrateur";

// Aperçu d'un écran de travail : liste d'éléments avec statut
function ListVisual({ id }: { id: ListId }) {
  const { t } = useI18n();
  const views: Record<ListId, { title: string; rows: [string, string, string, string][] }> = {
    archiviste: {
      title: t("À traiter aujourd'hui", "To do today"),
      rows: [
        [t("DUA expirée", "Retention period expired"), t("Dossier de marché", "Contract award file"), t("À examiner", "To review"), "bg-amber-50 text-amber-700"],
        [t("Épuration", "Disposal"), t("Lot de pièces", "Batch of items"), t("En cours", "In progress"), "bg-sky-50 text-sky-700"],
        [t("Communication", "Communication"), t("Communiquer un document · Dossier de marché", "Lend a document · Contract award file"), t("À communiquer", "To lend"), "bg-rose-50 text-rose-700"],
        [t("Plan de classement", "Classification plan"), t("Nouvelle rubrique", "New heading"), t("Modifiée", "Modified"), "bg-emerald-50 text-emerald-700"],
      ],
    },
    agent: {
      title: t("Mon parapheur", "My work tray"),
      rows: [
        [t("Courrier à traiter", "Mail to process"), t("Réf. 2026/0142 · échéance J-3", "Ref. 2026/0142 · due in 3 days"), t("J-3", "D-3"), "bg-amber-50 text-amber-700"],
        [t("Réponse à rédiger", "Reply to draft"), t("Réf. 2026/0138 · échéance J-1", "Ref. 2026/0138 · due tomorrow"), t("J-1", "D-1"), "bg-rose-50 text-rose-700"],
        [t("Avis demandé", "Opinion requested"), t("Service Finances", "Finance department"), t("En attente", "Pending"), "bg-sky-50 text-sky-700"],
        [t("Courrier traité", "Mail processed"), t("Réf. 2026/0121", "Ref. 2026/0121"), t("Traité", "Done"), "bg-emerald-50 text-emerald-700"],
      ],
    },
    demandeur: {
      title: t("Mes documents communiqués", "My shared documents"),
      rows: [
        [t("Document communiqué", "Document shared"), t("Contrat · retour attendu", "Contract · return expected"), t("Retour attendu", "Return expected"), "bg-amber-50 text-amber-700"],
        [t("Document communiqué", "Document shared"), t("Bulletin · Ressources humaines", "Payslip · Human resources"), t("Consultable", "Available"), "bg-sky-50 text-sky-700"],
        [t("Document restitué", "Document returned"), t("Marché · Service Finances", "Contract award · Finance department"), t("Restitué", "Returned"), "bg-emerald-50 text-emerald-700"],
        [t("Historique", "History"), t("Communications précédentes", "Previous communications"), t("À consulter", "To view"), "bg-slate-100 text-slate-600"],
      ],
    },
    administrateur: {
      title: t("Rôles et droits", "Roles and rights"),
      rows: [
        [t("Rôle", "Role"), t("Archiviste · menus autorisés", "Archivist · allowed menus"), t("Actif", "Active"), "bg-emerald-50 text-emerald-700"],
        [t("Droit par type de document", "Right per document type"), t("Contrat · Consultation", "Contract · View"), t("Consultation", "View"), "bg-sky-50 text-sky-700"],
        [t("Droit par type de document", "Right per document type"), t("Marché · Modification", "Contract award · Edit"), t("Modification", "Edit"), "bg-amber-50 text-amber-700"],
        [t("Confidentialité", "Confidentiality"), t("Niveau de confidentialité · habilitation", "Confidentiality level · clearance"), t("Habilitation", "Clearance"), "bg-rose-50 text-rose-700"],
        [t("Journal d'audit", "Audit log"), t("Actions des utilisateurs", "User actions"), t("À consulter", "To view"), "bg-slate-100 text-slate-600"],
      ],
    },
  };
  const view = views[id];
  return (
    <Panel>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-900/5">
        <p className="border-b border-ink-900/5 px-4 py-3 text-sm font-semibold">{view.title}</p>
        <ul>
          {view.rows.map(([kind, label, status, tone], i) => (
            <motion.li
              key={`${kind}-${label}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="flex items-center justify-between gap-3 border-t border-ink-900/5 px-4 py-3 first:border-t-0"
            >
              <span className="min-w-0">
                <span className="block text-[11px] text-ink-900/50">{kind}</span>
                <span className="block truncate text-sm font-semibold">{label}</span>
              </span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${tone}`}>{status}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
