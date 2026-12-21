"use client";

// Briques communes aux écrans animés de l'accueil (mockups-a.tsx, mockups-b.tsx, mockups.tsx).
import { animate, motion, useReducedMotion } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

/** Nombre seul dans la langue voulue (espaces en français, virgules en anglais) */
export function num(n: number, locale: Locale) {
  return locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("fr-FR").replace(/[  ]/g, " ");
}

/** Vrai quand la maquette est rendue dans un petit volet (mobile) : version allégée. */
export const CompactCtx = createContext(false);
export const useCompact = () => useContext(CompactCtx);

/**
 * Fait défiler des étapes en boucle, uniquement quand la carte est active.
 * Avec prefers-reduced-motion : aucune boucle, on fige l'étape `rest` (état final lisible).
 */
export function useLoop(active: boolean, steps: number, ms: number, rest = 0) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), ms);
    return () => {
      clearInterval(id);
      setStep(0);
    };
  }, [active, reduce, steps, ms]);
  if (reduce) return rest;
  return active ? step : 0;
}

export function useCountUp(target: number, active: boolean, duration = 1.4) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!active || reduce) return;
    const c = animate(target * 0.55, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setV,
    });
    return () => c.stop();
  }, [target, active, duration, reduce]);
  return active && !reduce ? v : target;
}

export function Window({ title, children, badge }: { title: string; children: ReactNode; badge?: ReactNode }) {
  const compact = useCompact();
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-[11px] font-medium text-white/50">{title}</span>
        <span className="ml-auto">{badge}</span>
      </div>
      <div className={`relative min-h-0 flex-1 ${compact ? "overflow-hidden p-3" : "p-4"}`}>{children}</div>
    </div>
  );
}

export function Pill({ tone, children }: { tone: "green" | "amber" | "blue" | "violet" | "slate"; children: ReactNode }) {
  const tones = {
    green: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30",
    amber: "bg-amber-400/15 text-amber-300 ring-amber-400/30",
    blue: "bg-sky-400/15 text-sky-300 ring-sky-400/30",
    violet: "bg-violet-400/15 text-violet-300 ring-violet-400/30",
    slate: "bg-white/10 text-white/60 ring-white/15",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Donut({
  slices,
  active,
  size = 132,
  children,
}: {
  slices: { value: number; color: string }[];
  active: boolean;
  size?: number;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const r = 42;
  const c = 2 * Math.PI * r;
  // début de chaque part, en pourcentage cumulé
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((a, s) => a + s.value, 0));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
        {slices.map((s, i) => {
          const len = (s.value / 100) * c;
          const offset = (starts[i] / 100) * c;
          return (
            <motion.circle
              key={i}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="12"
              strokeDasharray={`${len} ${c}`}
              initial={false}
              animate={{ strokeDashoffset: active ? -offset : -offset + len, opacity: active ? 1 : 0.4 }}
              transition={reduce ? { duration: 0 } : { duration: 1.1, delay: active ? 0.15 * i : 0, ease: [0.16, 1, 0.3, 1] }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
