"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, BellRing, FileDown, FileSearch, ScanLine, ShieldCheck, Webhook } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { comparatifHref } from "@/lib/comparatif-domains";
import { useI18n } from "./locale-provider";
import { SmartLink } from "./smart-link";
import { Eyebrow, Logo, trackSpotlight } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Nœuds du circuit, en coordonnées du viewBox 600 × 340
const inputs = [
  { label: { fr: "Poste de scan", en: "Scan station" }, color: "#2EE6A8", x: 70, y: 60 },
  { label: { fr: "Lots de PDF", en: "PDF batches" }, color: "#8B8BFF", x: 70, y: 170 },
  { label: { fr: "Courrier reçu", en: "Incoming mail" }, color: "#FACC15", x: 70, y: 280 },
];
const outputs = [
  { label: { fr: "Recherche", en: "Search" }, color: "#38BDF8", x: 530, y: 60 },
  { label: { fr: "Exports", en: "Exports" }, color: "#34D399", x: 530, y: 170 },
  { label: { fr: "E-mail", en: "Email" }, color: "#FF8A3D", x: 530, y: 280 },
];
const C = { x: 300, y: 170 };

// Tracés « circuit imprimé » à angles droits
const inPaths = inputs.map((n, i) => `M${n.x + 52},${n.y} H${190 + i * 8} V${C.y - 16 + i * 16} H${C.x - 62}`);
const outPaths = outputs.map((n, i) => `M${C.x + 62},${C.y - 16 + i * 16} H${410 - i * 8} V${n.y} H${n.x - 52}`);

export function Ecosystem() {
  const root = useRef<HTMLElement>(null);
  const { locale, t } = useI18n();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Mouvement réduit : pistes statiques, pas d'impulsions
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-pulse]", { opacity: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Impulsions lumineuses qui parcourent les pistes
        gsap.utils.toArray<SVGPathElement>("[data-pulse]").forEach((p, i) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: `36 ${len}`, strokeDashoffset: 36 });
          gsap.to(p, {
            strokeDashoffset: -len,
            duration: 2.2,
            ease: "none",
            repeat: -1,
            delay: i * 0.37,
            repeatDelay: 0.6,
          });
        });

        // Tracé progressif des pistes à l'entrée dans l'écran
        gsap.utils.toArray<SVGPathElement>("[data-track]").forEach((p) => {
          const len = p.getTotalLength();
          gsap.fromTo(
            p,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 1.6,
              ease: "power2.out",
              scrollTrigger: { trigger: "[data-circuit]", start: "top 80%", once: true },
            },
          );
        });
      });

      // Apparition en cascade des cartes du bento
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.batch("[data-bento]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 50, opacity: 0, scale: 0.97 },
              { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.1, ease: "expo.out" },
            ),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="ecosysteme" className="relative overflow-hidden bg-ink-950 py-16 text-white md:py-32">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_65%)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-[500px] w-[700px] max-md:max-w-full -translate-x-1/2 md:-top-60 md:h-[800px] md:w-[1300px]" style={{ background: "radial-gradient(closest-side, rgba(91,91,247,0.22), transparent)" }} />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow dark>{t("Écosystème connecté", "Connected ecosystem")}</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl md:text-6xl">
            {t(
              <>
                Du scanner à l&apos;archive, <span className="text-gradient">un seul flux.</span>
              </>,
              <>
                From scanner to archive, <span className="text-gradient">a single flow.</span>
              </>,
            )}
          </h2>
          <p className="mt-5 text-base text-white/60 md:text-lg">
            {t(
              "Agent de numérisation, lots de PDF, recherche, exports et notifications : chaque document et chaque courrier passent par la même plateforme, sans ressaisie.",
              "Scanning agent, PDF batches, search, exports and notifications: every document and every letter runs through one platform, with no double entry.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold">
            {[
              [comparatifHref(), t("Comparer DocuPro aux autres solutions", "Compare DocuPro with other solutions")],
              ...(locale === "fr" ? [["/wiki", "Explorer le wiki des fonctionnalités"]] : []),
            ].map(([href, label]) => (
              <SmartLink
                key={href}
                href={href}
                className="group inline-flex max-md:min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-white/80 transition hover:border-white/30 hover:text-white"
              >
                {label} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </SmartLink>
            ))}
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[minmax(0,auto)] md:mt-14 md:auto-rows-[minmax(200px,auto)] gap-4 md:grid-cols-6">
          {/* Grande carte : le circuit */}
          <Bento className="md:col-span-6 lg:col-span-4 lg:row-span-2" spot="rgba(91,91,247,0.25)">
            <CardHead
              icon={<Webhook className="size-5" />}
              title={t("Toutes les sources, un seul flux", "Every source, one flow")}
              text={t(
                "Les scans du poste, les lots de PDF et le courrier reçu arrivent dans DocuPro ; la recherche, les exports et les notifications en sortent.",
                "Scans from the workstation, PDF batches and incoming mail flow into DocuPro; search, exports and notifications flow out of it.",
              )}
            />
            <div data-circuit className="relative mt-6 aspect-[600/340] w-full">
              <svg viewBox="0 0 600 340" className="absolute inset-0 size-full" fill="none" aria-hidden>
                <defs>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {[...inPaths, ...outPaths].map((d, i) => (
                  <path key={`t${i}`} data-track d={d} stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
                ))}
                {inPaths.map((d, i) => (
                  <path key={`pi${i}`} data-pulse d={d} stroke={inputs[i].color} strokeWidth="2.5" strokeLinecap="round" filter="url(#glow)" />
                ))}
                {outPaths.map((d, i) => (
                  <path key={`po${i}`} data-pulse d={d} stroke={outputs[i].color} strokeWidth="2.5" strokeLinecap="round" filter="url(#glow)" />
                ))}
              </svg>
              {[...inputs, ...outputs].map((n) => (
                <Node key={n.label.fr} x={n.x} y={n.y} color={n.color}>
                  {n.label[locale]}
                </Node>
              ))}
              <div
                className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/20 bg-ink-900/90 px-3 py-3 shadow-[0_0_60px_-10px_rgba(91,91,247,0.9)] backdrop-blur-md sm:px-5 sm:py-4"
                style={{ left: `${(C.x / 600) * 100}%`, top: `${(C.y / 340) * 100}%` }}
              >
                <Logo className="scale-75 text-white sm:scale-100" />
                <span className="absolute inset-0 -z-10 animate-ping rounded-2xl bg-brand-500/20 motion-reduce:hidden [animation-duration:2.5s]" />
              </div>
            </div>
          </Bento>

          <Bento className="md:col-span-3 lg:col-span-2" spot="rgba(46,230,168,0.2)">
            <CardHead
              icon={<ScanLine className="size-5" />}
              title={t("Agent de numérisation", "Scanning agent")}
              text={t("Un service sur le poste de scan surveille un dossier et envoie chaque fichier stable vers DocuPro.", "A service on the scan workstation watches a folder and sends each stable file to DocuPro.")}
            />
            <pre tabIndex={0} role="region" aria-label={t("Fonctionnement de l'agent de numérisation", "How the scanning agent works")} className="mt-5 overflow-x-auto rounded-xl bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-white/70 ring-1 ring-white/10">
              <span className="text-mint-400">{t("surveille", "watch")}</span> ./scans{"\n"}
              <span className="text-brand-300">{t("fichier stable", "file stable")}</span> <span className="text-sun-400">ok</span>{"\n"}
              <span className="text-mint-400">{t("envoi", "send")}</span> → {t("documents scannés", "scanned documents")}{"\n"}
              <span className="text-brand-300">{t("réussi", "success")}</span> → SENT · <span className="text-brand-300">{t("échec", "failure")}</span> → FAILED
            </pre>
          </Bento>

          <Bento className="md:col-span-3 lg:col-span-2" spot="rgba(37,211,102,0.2)">
            <CardHead
              icon={<BellRing className="size-5" />}
              title={t("Rappels d'échéance", "Deadline reminders")}
              text={t(
                "Alertes planifiées avant l'échéance d'un courrier ou d'une imputation, puis en cas de retard : dans l'application et par e-mail.",
                "Scheduled alerts ahead of a mail or assignment deadline, then when it is overdue: in the app and by email.",
              )}
            />
            <div className="mt-5 flex items-center justify-between">
              {(locale === "en" ? ["D-7", "D-3", "D-1", "D0"] : ["J-7", "J-3", "J-1", "J0"]).map((j, i) => (
                <div key={j} className="flex flex-1 items-center">
                  <span className={`grid size-10 place-items-center rounded-full text-xs font-bold ${i < 2 ? "bg-mint-400 text-ink-950" : "bg-white/10 text-white/70"}`}>
                    {j}
                  </span>
                  {i < 3 && <span className="h-px flex-1 bg-gradient-to-r from-white/30 to-white/5" />}
                </div>
              ))}
            </div>
          </Bento>

          <Bento className="md:col-span-2" spot="rgba(255,138,61,0.2)">
            <CardHead
              icon={<FileDown className="size-5" />}
              title={t("Exports", "Exports")}
              text={t(
                "Résultats de recherche et fiches d'imputation exportés dans les formats de votre administration.",
                "Search results and assignment sheets exported in the formats your organization uses.",
              )}
            />
            <div className="mt-5 flex flex-wrap gap-2">
              {["Excel", "CSV", "PDF", "Word"].map((tag, i) => (
                <span key={tag} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${i === 2 ? "bg-sun-500 text-ink-950" : "bg-white/10 text-white/80"}`}>
                  {tag}
                </span>
              ))}
            </div>
          </Bento>

          <Bento className="md:col-span-2" spot="rgba(29,200,255,0.2)">
            <CardHead
              icon={<FileSearch className="size-5" />}
              title={t("QR code et recherche plein texte", "QR codes and full-text search")}
              text={t(
                "Intercalaires à QR pour vos dossiers papier, recherche plein texte dans le libellé, la référence et le texte OCR. L'extraction IA des courriers est optionnelle.",
                "QR slip sheets for your paper files, full-text search across title, reference and OCR text. AI extraction for mail is optional.",
              )}
            />
            <div className="mt-5 flex flex-wrap gap-2">
              {["QR", "PDF", "TIFF", "PNG"].map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          </Bento>

          <Bento className="md:col-span-2" spot="rgba(167,139,250,0.22)">
            <CardHead
              icon={<ShieldCheck className="size-5" />}
              title={t("Rôles & journal d'audit", "Roles & audit log")}
              text={t(
                "Droits par menu, par type de document et par document, niveaux de confidentialité et trace des actions : qui, quoi, quand.",
                "Rights per menu, per document type and per document, confidentiality levels and an action trail: who, what, when.",
              )}
            />
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              {[t("Administrateur", "Administrator"), t("Archiviste", "Archivist"), t("Bureau d'ordre", "Mail registry"), t("Demandeur", "Requester")].map((s) => (
                <span key={s} className="max-md:min-w-[5rem] flex-1 rounded-lg bg-white/[0.06] py-2 text-center font-semibold text-white/80 ring-1 ring-white/10">
                  ✓ {s}
                </span>
              ))}
            </div>
          </Bento>
        </div>
      </div>
    </section>
  );
}

function Bento({ children, className = "", spot }: { children: ReactNode; className?: string; spot: string }) {
  return (
    <div
      data-bento
      onMouseMove={trackSpotlight}
      style={{ ["--spot" as string]: spot }}
      className={`spotlight group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm md:p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-white/20 ${className}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

function CardHead({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div>
      <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
        {icon}
      </span>
      <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
      <p className="mt-1.5 text-sm text-white/55">{text}</p>
    </div>
  );
}

function Node({ x, y, color, children }: { x: number; y: number; color: string; children: ReactNode }) {
  return (
    <span
      className="absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-ink-800/90 px-2 py-1 text-[9px] font-semibold whitespace-nowrap text-white shadow-lg sm:px-3 sm:py-1.5 sm:text-xs"
      style={{ left: `${(x / 600) * 100}%`, top: `${(y / 340) * 100}%` }}
    >
      <span className="size-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
      {children}
    </span>
  );
}
