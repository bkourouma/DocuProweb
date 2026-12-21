"use client";

import { Download, Loader2, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Doc } from "@/lib/document";
import { todayISO } from "@/lib/format";
import {
  DEFAULT_QR_PATTERN,
  DIVIDER_MAX_COUNT,
  DIVIDER_MAX_PAD,
  DIVIDER_MAX_QR_LENGTH,
  PER_PAGE_OPTIONS,
  buildRefs,
  clampCount,
  clampPad,
  pageCount,
  qrContent,
  validateDividers,
  type PerPage,
} from "@/lib/tools-logic/dividers";
import {
  SLIP_MAX_LINES,
  buildAckDoc,
  buildSlipDoc,
  emptyLine,
  formatCounter,
  nextLineId,
  slipTotals,
  type SlipKind,
  type SlipLine,
} from "@/lib/tools-logic/slips";
import { useI18n } from "../locale-provider";
import { Card, Choice, DocPreview, DownloadButton, Line, Num, Stat, Text, UpsellCta, Warning } from "./tool-ui";

// Ces composants ne tournent que dans le navigateur : rien n'est envoyé ni stocké.
// Le document généré est dans la langue de l'interface.

function Layout({ form, side }: { form: ReactNode; side: ReactNode }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.05fr]">
      <div className="min-w-0 space-y-6">{form}</div>
      <div className="min-w-0 space-y-4 lg:sticky lg:top-24">{side}</div>
    </div>
  );
}

function PreviewFrame({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="max-h-[70vh] overflow-x-hidden overflow-y-auto rounded-[22px] bg-[#e9eaf3] p-2 sm:p-3 md:p-5">
      <p className="mb-3 text-center text-xs font-semibold tracking-[0.14em] text-ink-900/40 uppercase">
        {t("Aperçu en direct", "Live preview")}
      </p>
      {children}
    </div>
  );
}

const smallBtn =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-medium text-ink-900/70 transition hover:border-ink-900/30 md:min-h-0 md:px-3.5";

/* ================================================================ Intercalaires */

export function DividerSheetGenerator() {
  const { t } = useI18n();
  const [prefix, setPrefix] = useState("");
  const [start, setStart] = useState(1);
  const [count, setCount] = useState(8);
  const [pad, setPad] = useState(4);
  const [kind, setKind] = useState("");
  const [header, setHeader] = useState("");
  const [pattern, setPattern] = useState(DEFAULT_QR_PATTERN);
  const [urlPrefix, setUrlPrefix] = useState("");
  const [perPage, setPerPage] = useState<PerPage>(4);
  const [busy, setBusy] = useState(false);
  const [qrUrl, setQrUrl] = useState("");

  const opts = { prefix, start, count, pad, qrPattern: pattern, urlPrefix };
  const issues = validateDividers(opts);
  const refs = useMemo(() => buildRefs(opts), [prefix, start, count, pad]); // eslint-disable-line react-hooks/exhaustive-deps
  const first = refs[0] ?? "";
  const firstContent = qrContent(pattern, first, urlPrefix);
  const pages = pageCount(refs.length, perPage);

  // Aperçu du premier QR, recalculé à chaque changement de champ.
  useEffect(() => {
    let cancelled = false;
    if (!firstContent) return;
    import("qrcode")
      .then((QR) => QR.toDataURL(firstContent, { margin: 1, errorCorrectionLevel: "M", width: 360 }))
      .then((url) => !cancelled && setQrUrl(url))
      .catch(() => !cancelled && setQrUrl(""));
    return () => {
      cancelled = true;
    };
  }, [firstContent]);

  const download = async () => {
    setBusy(true);
    try {
      const { buildDividersPdf } = await import("@/lib/tools-logic/dividers-pdf");
      await buildDividersPdf({
        items: refs.map((r) => ({ ref: r, content: qrContent(pattern, r, urlPrefix) })),
        perPage,
        header,
        label: kind,
        notesLabel: t("Notes :", "Notes:"),
        filename: "intercalaires-qr.pdf",
      });
    } finally {
      setBusy(false);
    }
  };

  const issueText: Record<string, string> = {
    count: t(`Le nombre d'intercalaires doit être compris entre 1 et ${DIVIDER_MAX_COUNT}.`, `The number of dividers must be between 1 and ${DIVIDER_MAX_COUNT}.`),
    start: t("Le numéro de départ doit être un entier positif ou nul.", "The starting number must be a whole number, zero or more."),
    pad: t(`Le pas de numérotation va de 0 à ${DIVIDER_MAX_PAD}.`, `The numbering width goes from 0 to ${DIVIDER_MAX_PAD}.`),
    pattern: t("Le motif du QR doit contenir le jeton {ref}.", "The QR pattern must contain the {ref} token."),
    "qr-too-long": t(
      `Le contenu du QR dépasse ${DIVIDER_MAX_QR_LENGTH} caractères : raccourcissez le préfixe, le motif ou le préfixe libre.`,
      `The QR content exceeds ${DIVIDER_MAX_QR_LENGTH} characters: shorten the prefix, the pattern or the free prefix.`,
    ),
    "empty-ref": t("Saisissez au moins un préfixe ou un motif de QR.", "Enter at least a prefix or a QR pattern."),
  };

  return (
    <div className="space-y-6">
      <Layout
        form={
          <>
            <Card title={t("Numérotation", "Numbering")}>
              <Text label={t("Préfixe de cote ou de référence", "Reference prefix")} value={prefix} onChange={setPrefix} placeholder="DOS-" />
              <Text label={t("Intitulé du type (libre)", "Type label (free text)")} value={kind} onChange={setKind} placeholder={t("Dossier", "File")} />
              <Num label={t("Numéro de départ", "Starting number")} value={start} onChange={setStart} suffix="" />
              <Num
                label={t("Nombre d'intercalaires", "Number of dividers")}
                value={count}
                onChange={(n) => setCount(clampCount(n))}
                suffix=""
                hint={t(`De 1 à ${DIVIDER_MAX_COUNT} par feuille générée (limite d'interface).`, `From 1 to ${DIVIDER_MAX_COUNT} per generated sheet (interface limit).`)}
              />
              <Num
                label={t("Pas de numérotation (zéros de remplissage)", "Numbering width (zero padding)")}
                value={pad}
                onChange={(n) => setPad(clampPad(n))}
                suffix={t("chiffres", "digits")}
                hint={t("0 pour aucun zéro ajouté.", "0 for no padding.")}
                wide
              />
            </Card>
            <Card title={t("Contenu du QR et mise en page", "QR content and layout")}>
              <Text label={t("En-tête (service ou organisation)", "Header (department or organization)")} value={header} onChange={setHeader} wide />
              <Text
                label={t("Motif du contenu du QR", "QR content pattern")}
                value={pattern}
                onChange={setPattern}
                placeholder={DEFAULT_QR_PATTERN}
              />
              <Text label={t("Préfixe libre devant le QR (optionnel)", "Free prefix before the QR content (optional)")} value={urlPrefix} onChange={setUrlPrefix} />
              <p className="text-xs text-ink-900/50 sm:col-span-2">
                {t(
                  "Le jeton {ref} est remplacé par la référence : avec « {ref} », le QR encode la référence telle quelle.",
                  "The {ref} token is replaced by the reference: with “{ref}”, the QR encodes the reference as is.",
                )}
              </p>
              <Choice
                wide
                label={t("Intercalaires par page A4", "Dividers per A4 page")}
                value={String(perPage)}
                onChange={(v) => setPerPage(Number(v) as PerPage)}
                options={PER_PAGE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
              />
            </Card>
            <p className="text-sm text-ink-900/60">
              {t(
                "Le contenu du QR est libre : vous l'utilisez avec votre propre organisation. Tout se passe dans votre navigateur, rien n'est envoyé ni stocké.",
                "The QR content is free: you use it with your own organisation. Everything happens in your browser, nothing is sent or stored.",
              )}
            </p>
          </>
        }
        side={
          <>
            {issues.length > 0 && (
              <Warning>
                {issues.map((i) => (
                  <span key={i} className="block">
                    {issueText[i]}
                  </span>
                ))}
              </Warning>
            )}
            <button
              type="button"
              onClick={download}
              disabled={busy || issues.length > 0}
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-4 font-semibold text-white shadow-[0_14px_40px_-12px_rgba(91,91,247,0.9)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? <Loader2 className="size-5 animate-spin" /> : <Download className="size-5" />}
              {t("Télécharger le PDF", "Download PDF")}
            </button>
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t("Intercalaires", "Dividers")} value={String(refs.length)} />
              <Stat label={t("Pages A4", "A4 pages")} value={String(pages)} />
            </div>
            <PreviewFrame>
              <div
                role="region"
                aria-label={t("Aperçu du premier intercalaire", "Preview of the first divider")}
                className="rounded-[20px] bg-white p-6 text-center text-ink-900 ring-1 ring-ink-900/[0.06]"
              >
                {header.trim() && <p className="mb-3 text-xs text-ink-900/60">{header}</p>}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {qrUrl && <img src={qrUrl} alt={t(`QR de la référence ${first}`, `QR code for reference ${first}`)} className="mx-auto size-44" />}
                {kind.trim() && <p className="mt-3 text-sm">{kind}</p>}
                <p className="mt-1 font-display text-2xl font-bold break-words">{first || "…"}</p>
                <p className="mt-4 border-b border-ink-900/20 pb-1 text-left text-xs text-ink-900/50">{t("Notes :", "Notes:")}</p>
                <p className="mt-3 text-[11px] break-all text-ink-900/40">{t("Contenu du QR", "QR content")} : {firstContent}</p>
              </div>
            </PreviewFrame>
            <UpsellCta
              text={t(
                "Une fois vos documents numérisés, DocuPro sert à les gérer, les retrouver et les conserver. Le mode de traitement par QR existe côté serveur mais n'est pas proposé à l'écran actuel : à voir en démonstration.",
                "Once your documents are scanned, DocuPro helps you manage, find and preserve them. The QR processing mode exists on the server side but is not offered on the current screen: ask about it in a demo.",
              )}
            />
          </>
        }
      />
    </div>
  );
}

/* ================================================================ Bordereau */

export function TransferSlipGenerator() {
  const { t, locale } = useI18n();
  const [kind, setKind] = useState<SlipKind>("transfer");
  const [producer, setProducer] = useState("");
  const [recipient, setRecipient] = useState("");
  const [date, setDate] = useState(todayISO);
  const [number, setNumber] = useState("");
  const [remarks, setRemarks] = useState("");
  const [lines, setLines] = useState<SlipLine[]>([emptyLine(1)]);

  const disposal = kind === "disposal";
  const patch = (id: number, p: Partial<SlipLine>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));
  const totals = slipTotals(lines);

  const doc: Doc = buildSlipDoc(
    { kind, producer, recipient, date, number, remarks, lines },
    {
      titleTransfer: t("Bordereau de versement", "Transfer slip"),
      titleDisposal: t("Bordereau d'élimination", "Disposal slip"),
      number: t("N°", "No."),
      date: t("Date", "Date"),
      producer: t("Service producteur", "Producing department"),
      recipientTransfer: t("Service d'archives destinataire", "Receiving archives"),
      recipientDisposal: t("Destinataire", "Recipient"),
      producerPlaceholder: t("Service producteur", "Producing department"),
      recipientPlaceholder: t("Destinataire", "Recipient"),
      itemsHeading: t("Articles", "Items"),
      noItems: t("Aucun article saisi.", "No item entered."),
      order: t("N° d'ordre", "Item no."),
      reference: t("Référence / cote", "Reference"),
      dates: t("Dates extrêmes", "Date range"),
      quantity: t("Pièces / unités", "Pieces / units"),
      basis: t("Fondement de la décision", "Basis of the decision"),
      observation: t("Observation", "Remark"),
      totalLines: t("Nombre d'articles", "Number of items"),
      totalQty: t("Total pièces / unités", "Total pieces / units"),
      remarks: t("Observations", "Remarks"),
      signProducer: t("Le service producteur", "The producing department"),
      signArchives: t("Le service d'archives", "The archives"),
      signVisa: t("Visa", "Approval"),
      place: t("Date :", "Date:"),
      footnote: disposal
        ? t(
            "Les mentions de fondement sont saisies par l'utilisateur, qui reste responsable de leur exactitude.",
            "Basis entries are typed by the user, who remains responsible for their accuracy.",
          )
        : "",
    },
    locale === "en" ? "en" : "fr",
  );

  return (
    <Layout
      form={
        <>
          <Card title={t("Le bordereau", "The slip")}>
            <Choice
              wide
              label={t("Type de bordereau", "Slip type")}
              value={kind}
              onChange={setKind}
              options={[
                { value: "transfer", label: t("Versement", "Transfer") },
                { value: "disposal", label: t("Élimination", "Disposal") },
              ]}
            />
            <Text label={t("Service producteur", "Producing department")} value={producer} onChange={setProducer} />
            <Text label={t("Destinataire / service d'archives", "Recipient / archives")} value={recipient} onChange={setRecipient} />
            <Text label={t("Date", "Date")} type="date" value={date} onChange={setDate} />
            <Text label={t("Numéro de bordereau", "Slip number")} value={number} onChange={setNumber} />
            <Text label={t("Observations", "Remarks")} value={remarks} onChange={setRemarks} wide />
          </Card>
          {lines.map((l, idx) => (
            <Card key={l.id} title={t(`Article ${idx + 1}`, `Item ${idx + 1}`)}>
              <Text label={t("Référence / cote", "Reference")} value={l.ref} onChange={(v) => patch(l.id, { ref: v })} />
              <Text label={t("Intitulé", "Title")} value={l.title} onChange={(v) => patch(l.id, { title: v })} />
              <Text label={t("Dates extrêmes", "Date range")} value={l.dates} onChange={(v) => patch(l.id, { dates: v })} />
              <Num label={t("Pièces ou unités", "Pieces or units")} value={l.qty} onChange={(v) => patch(l.id, { qty: v })} suffix="" />
              {disposal && (
                <Text
                  label={t("Fondement / référence de la décision", "Basis / decision reference")}
                  value={l.basis}
                  onChange={(v) => patch(l.id, { basis: v })}
                  wide
                />
              )}
              <Text label={t("Observation", "Remark")} value={l.note} onChange={(v) => patch(l.id, { note: v })} wide />
              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setLines((ls) => (ls.length > 1 ? ls.filter((x) => x.id !== l.id) : [emptyLine(l.id)]))}
                  className={smallBtn}
                  aria-label={t(`Supprimer l'article ${idx + 1}`, `Delete item ${idx + 1}`)}
                >
                  <Trash2 className="size-4" aria-hidden /> {t("Supprimer", "Delete")}
                </button>
              </div>
            </Card>
          ))}
          <button
            type="button"
            disabled={lines.length >= SLIP_MAX_LINES}
            onClick={() => setLines((ls) => [...ls, emptyLine(nextLineId(ls))])}
            className={`${smallBtn} disabled:opacity-50`}
          >
            <Plus className="size-4" aria-hidden /> {t("Ajouter un article", "Add an item")}
          </button>
        </>
      }
      side={
        <>
          <DownloadButton doc={doc} />
          <div className="divide-y divide-ink-900/[0.07] rounded-2xl bg-white px-4 ring-1 ring-ink-900/[0.07]">
            <Line label={t("Articles renseignés", "Items filled in")} value={String(totals.lines)} />
            <Line label={t("Total pièces / unités", "Total pieces / units")} value={String(totals.qty)} strong />
          </div>
          <PreviewFrame>
            <DocPreview blocks={doc.blocks} />
          </PreviewFrame>
          <UpsellCta
            text={t(
              "Dans DocuPro, la sortie des archives (DUA, sort final, épuration) est suivie document par document. Demandez une démonstration.",
              "In DocuPro, archive disposal (retention periods, final disposition, purging) is tracked document by document. Request a demo.",
            )}
          />
        </>
      }
    />
  );
}

/* ================================================================ Accusé de réception */

export function MailAckGenerator() {
  const { t, locale } = useI18n();
  const [issuer, setIssuer] = useState("");
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [receivedOn, setReceivedOn] = useState(todayISO);
  const [regNumber, setRegNumber] = useState("");
  const [counterPrefix, setCounterPrefix] = useState("");
  const [counter, setCounter] = useState(0);
  const [attachments, setAttachments] = useState(0);
  const [mode, setMode] = useState("mail");
  const [service, setService] = useState("");
  const [remarks, setRemarks] = useState("");

  const modeLabels: Record<string, string> = {
    mail: t("Courrier postal", "Postal mail"),
    hand: t("Remis en main propre", "Delivered by hand"),
    email: t("E-mail", "Email"),
    other: t("Autre", "Other"),
  };

  const doc = buildAckDoc(
    { issuer, sender, subject, receivedOn, regNumber, attachments, mode: modeLabels[mode], service, remarks },
    {
      title: t("Accusé de réception", "Acknowledgement of receipt"),
      issuer: t("Organisme", "Organization"),
      issuerPlaceholder: t("Organisme émetteur", "Issuing organization"),
      sender: t("Expéditeur", "Sender"),
      senderPlaceholder: t("Expéditeur du courrier", "Sender of the mail"),
      intro: t("Nous accusons réception du courrier dont les références figurent ci-dessous.", "We acknowledge receipt of the mail described below."),
      subject: t("Objet", "Subject"),
      receivedOn: t("Date de réception", "Date received"),
      regNumber: t("N° d'enregistrement", "Registration no."),
      attachments: t("Pièces jointes", "Attachments"),
      mode: t("Mode de réception", "Received by"),
      service: t("Service destinataire", "Receiving department"),
      remarks: t("Observations", "Remarks"),
      signIssuer: t("Pour l'organisme", "For the organization"),
      place: t("Date :", "Date:"),
      footnote: "",
    },
    locale === "en" ? "en" : "fr",
  );

  return (
    <Layout
      form={
        <>
          <Card title={t("Le courrier", "The mail")}>
            <Text label={t("Organisme émetteur de l'accusé", "Organization issuing the acknowledgement")} value={issuer} onChange={setIssuer} />
            <Text label={t("Expéditeur du courrier", "Sender of the mail")} value={sender} onChange={setSender} />
            <Text label={t("Objet du courrier", "Subject of the mail")} value={subject} onChange={setSubject} wide />
            <Text label={t("Date de réception", "Date received")} type="date" value={receivedOn} onChange={setReceivedOn} />
            <Num label={t("Pièces jointes", "Attachments")} value={attachments} onChange={setAttachments} suffix="" />
            <Choice
              wide
              label={t("Mode de réception", "How it was received")}
              value={mode}
              onChange={setMode}
              options={Object.entries(modeLabels).map(([value, label]) => ({ value, label }))}
            />
            <Text label={t("Service destinataire / imputé", "Receiving / assigned department")} value={service} onChange={setService} wide />
          </Card>
          <Card title={t("Enregistrement", "Registration")}>
            <Text
              label={t("Numéro d'enregistrement", "Registration number")}
              value={regNumber}
              onChange={setRegNumber}
              wide
            />
            <Text label={t("Compteur : préfixe (optionnel)", "Counter: prefix (optional)")} value={counterPrefix} onChange={setCounterPrefix} />
            <Num label={t("Compteur : numéro", "Counter: number")} value={counter} onChange={setCounter} suffix="" />
            <div className="sm:col-span-2">
              <button type="button" className={smallBtn} onClick={() => setRegNumber(formatCounter(counterPrefix, counter, 0))}>
                {t("Utiliser le compteur", "Use the counter")}
              </button>
              <button type="button" className={`${smallBtn} ml-2`} onClick={() => setCounter((c) => c + 1)}>
                {t("Numéro suivant", "Next number")}
              </button>
              <p className="mt-2 text-xs text-ink-900/50">
                {t(
                  "Le numéro est libre : aucune règle officielle n'est appliquée, saisissez celui de votre registre.",
                  "The number is free text: no official rule is applied, enter the one from your register.",
                )}
              </p>
            </div>
            <Text label={t("Observations", "Remarks")} value={remarks} onChange={setRemarks} wide />
          </Card>
        </>
      }
      side={
        <>
          <DownloadButton doc={doc} />
          <PreviewFrame>
            <DocPreview blocks={doc.blocks} />
          </PreviewFrame>
          <UpsellCta
            text={t(
              "Dans DocuPro, le bureau d'ordre enregistre, impute et suit les courriers jusqu'à leur échéance. Demandez une démonstration.",
              "In DocuPro, the registry office logs, assigns and tracks mail up to its due date. Request a demo.",
            )}
          />
        </>
      }
    />
  );
}
