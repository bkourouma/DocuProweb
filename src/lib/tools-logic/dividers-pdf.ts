// Fabrication du PDF des intercalaires. jsPDF et qrcode sont chargés à la demande.
// Les textes arrivent déjà traduits (la langue est celle de l'interface).

import { cellRects, paginate, type PerPage } from "./dividers.ts";

export type DividerPdfInput = {
  /** Paires référence / contenu du QR. */
  items: { ref: string; content: string }[];
  perPage: PerPage;
  header: string;
  /** Intitulé (type) affiché au-dessus de la référence, ex. « Dossier ». */
  label: string;
  notesLabel: string;
  filename: string;
};

/** Construit le document jsPDF (une page par `perPage` intercalaires), sans le télécharger. */
export async function buildDividersPdfDoc(input: DividerPdfInput) {
  const [{ jsPDF }, QRCode] = await Promise.all([import("jspdf"), import("qrcode")]);
  const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const rects = cellRects(input.perPage);
  const pages = paginate(input.items, input.perPage);

  for (let p = 0; p < pages.length; p++) {
    if (p > 0) pdf.addPage();
    for (let i = 0; i < pages[p].length; i++) {
      const { ref, content } = pages[p][i];
      const r = rects[i];
      const big = input.perPage === 1;
      const small = input.perPage === 4;
      const pad = small ? 5 : 8;
      const x0 = r.x + pad;
      const w = r.w - 2 * pad;

      // Cadre de découpe pointillé
      pdf.setDrawColor(170);
      pdf.setLineWidth(0.25);
      pdf.setLineDashPattern([2, 2], 0);
      pdf.rect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
      pdf.setLineDashPattern([], 0);

      let y = r.y + pad + 2;
      pdf.setTextColor(90);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(small ? 8 : 10);
      if (input.header.trim()) {
        const hs = (pdf.splitTextToSize(input.header, w) as string[]).slice(0, 2);
        pdf.text(hs, x0, y + 2);
        y += hs.length * (small ? 3.6 : 4.4) + 2;
      }

      // QR
      const qrSize = Math.min(big ? 110 : input.perPage === 2 ? 70 : 52, w, r.h * (big ? 0.5 : 0.52));
      const dataUrl = await QRCode.toDataURL(content, { margin: 1, errorCorrectionLevel: "M", width: 600 });
      pdf.addImage(dataUrl, "PNG", r.x + (r.w - qrSize) / 2, y, qrSize, qrSize, undefined, "FAST");
      y += qrSize + (small ? 5 : 8);

      // Intitulé + référence
      pdf.setTextColor(0);
      if (input.label.trim()) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(small ? 9 : 12);
        pdf.text(input.label, r.x + r.w / 2, y, { align: "center", maxWidth: w });
        y += small ? 5 : 7;
      }
      pdf.setFont("helvetica", "bold");
      let size = big ? 34 : small ? 15 : 24;
      pdf.setFontSize(size);
      while (size > 8 && pdf.getTextWidth(ref) > w) {
        size -= 1;
        pdf.setFontSize(size);
      }
      pdf.text(ref, r.x + r.w / 2, y + size * 0.12, { align: "center" });
      y += size * 0.35 + 4;

      // Ligne de notes
      const bottom = r.y + r.h - pad;
      if (y + 8 < bottom) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(small ? 8 : 9);
        pdf.setTextColor(90);
        const ny = Math.min(bottom - 1, y + 6);
        pdf.text(input.notesLabel, x0, ny);
        const lx = x0 + pdf.getTextWidth(input.notesLabel) + 2;
        pdf.setDrawColor(150);
        pdf.setLineWidth(0.2);
        pdf.line(lx, ny, x0 + w, ny);
        pdf.setTextColor(0);
      }
    }
  }
  return pdf;
}

export async function buildDividersPdf(input: DividerPdfInput) {
  const pdf = await buildDividersPdfDoc(input);
  pdf.save(input.filename);
}
