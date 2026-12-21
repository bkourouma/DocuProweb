"use client";

import dynamic from "next/dynamic";

// Les outils utilisent la date du jour : ils sont rendus uniquement dans le navigateur.
function Skeleton() {
  return (
    <div className="grid animate-pulse gap-6 lg:grid-cols-[1fr_1.05fr]">
      <div className="h-[520px] rounded-[24px] bg-white" />
      <div className="h-[520px] rounded-[24px] bg-[#e9eaf3]" />
    </div>
  );
}

const calc = () => import("./calculators");
const doc = () => import("./documents");

export const DividerSheetGenerator = dynamic(() => doc().then((m) => m.DividerSheetGenerator), { ssr: false, loading: Skeleton });
export const RetentionCalculator = dynamic(() => calc().then((m) => m.RetentionCalculator), { ssr: false, loading: Skeleton });
export const TransferSlipGenerator = dynamic(() => doc().then((m) => m.TransferSlipGenerator), { ssr: false, loading: Skeleton });
export const MailAckGenerator = dynamic(() => doc().then((m) => m.MailAckGenerator), { ssr: false, loading: Skeleton });
export const NamingPlanGenerator = dynamic(() => calc().then((m) => m.NamingPlanGenerator), { ssr: false, loading: Skeleton });
export const VolumetryEstimator = dynamic(() => calc().then((m) => m.VolumetryEstimator), { ssr: false, loading: Skeleton });
