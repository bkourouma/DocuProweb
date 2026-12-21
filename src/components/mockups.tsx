"use client";

// Écrans animés du carrousel d'accueil. Les écrans sont dans mockups-a.tsx (intercalaires, acquisition,
// recherche, courrier) et mockups-b.tsx (parapheur, cycle de vie, tableau de bord) ; les briques communes dans mockup-kit.tsx.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { MockupKind } from "@/lib/content";
import { CompactCtx } from "./mockup-kit";
import { AcquisitionMockup, CourrierMockup, IntercalairesMockup, RechercheMockup } from "./mockups-a";
import { CycleVieMockup, ParapheurMockup, TableauBordMockup } from "./mockups-b";

// Tailles de conception : les interfaces sont dessinées à cette taille puis mises à l'échelle
// pour remplir le volet. Sur petit volet (mobile), la version « compacte » est plus petite et
// plus allégée, ce qui garde un texte lisible une fois réduit.
const DESIGN = { full: { w: 460, h: 390 }, compact: { w: 400, h: 330 } };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Réduit (ou agrandit légèrement) son contenu pour tenir dans le conteneur, sans reflow interne. */
function FitScale({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; compact: boolean } | null>(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (!width || !height) return;
      const compact = height < 300;
      const d = compact ? DESIGN.compact : DESIGN.full;
      const scale = Math.min(width / d.w, height / d.h, 1.2);
      setFit((p) => (p && p.compact === compact && Math.abs(p.scale - scale) < 0.001 ? p : { scale, compact }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = fit?.compact ?? false;
  const d = compact ? DESIGN.compact : DESIGN.full;
  return (
    <div ref={ref} className={`relative size-full ${compact ? "overflow-hidden" : ""}`}>
      <div
        className="absolute top-1/2 left-1/2"
        style={{
          width: d.w,
          height: d.h,
          opacity: fit ? 1 : 0, // masqué tant que l'échelle n'est pas mesurée : pas de saut visible
          transform: `translate(-50%, -50%) scale(${fit?.scale ?? 1})`,
        }}
      >
        <CompactCtx.Provider value={compact}>{children}</CompactCtx.Provider>
      </div>
    </div>
  );
}

export function Mockup({ kind, active }: { kind: MockupKind; active: boolean }) {
  return (
    <FitScale>
      <MockupInner kind={kind} active={active} />
    </FitScale>
  );
}

function MockupInner({ kind, active }: { kind: MockupKind; active: boolean }) {
  switch (kind) {
    case "intercalaires":
      return <IntercalairesMockup active={active} />;
    case "acquisition":
      return <AcquisitionMockup active={active} />;
    case "recherche":
      return <RechercheMockup active={active} />;
    case "cycle-vie":
      return <CycleVieMockup active={active} />;
    case "courrier":
      return <CourrierMockup active={active} />;
    case "parapheur":
      return <ParapheurMockup active={active} />;
    case "tableau-bord":
      return <TableauBordMockup active={active} />;
  }
}
