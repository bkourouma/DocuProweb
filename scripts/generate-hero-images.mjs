// Génère les 7 illustrations du carrousel d'accueil (public/images/hero/*.jpg).
// Usage : node scripts/generate-hero-images.mjs   (utilise `sharp`, livré avec Next.js)
//
// Illustrations vectorielles construites en code (SVG 1000 x 1200 rasterisé en JPEG 1333 x 1600 (densité 96 x 1,333)).
// Le sujet reste dans la moitié haute : le bas est recouvert par le texte de l'interface.
// Aucun texte : uniquement des formes, donc aucune dépendance à une police.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/images/hero");
mkdirSync(outDir, { recursive: true });

const W = 1000;
const H = 1200;

// ---------- Briques communes ----------

// Générateur pseudo-aléatoire déterministe (rendu identique à chaque exécution)
const rng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

const defs = `
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1">
    <stop offset="0" stop-color="#101b40"/>
    <stop offset="0.45" stop-color="#0a1230"/>
    <stop offset="1" stop-color="#050a1a"/>
  </linearGradient>
  <radialGradient id="haloIndigo" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#5254e8" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#5254e8" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="haloMint" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#34d399" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#34d399" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f4f6ff"/>
    <stop offset="1" stop-color="#c7d0f5"/>
  </linearGradient>
  <linearGradient id="paperDim" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9aa6dd"/>
    <stop offset="1" stop-color="#5f6bb0"/>
  </linearGradient>
  <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#26376e"/>
    <stop offset="1" stop-color="#16224d"/>
  </linearGradient>
  <linearGradient id="indigo" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#818cf8"/>
    <stop offset="1" stop-color="#4338ca"/>
  </linearGradient>
  <linearGradient id="mint" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6ee7b7"/>
    <stop offset="1" stop-color="#059669"/>
  </linearGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#34d399" stop-opacity="0"/>
    <stop offset="0.5" stop-color="#6ee7b7" stop-opacity="0.95"/>
    <stop offset="1" stop-color="#34d399" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="fadeBottom" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.5" stop-color="#050a1a" stop-opacity="0"/>
    <stop offset="1" stop-color="#050a1a" stop-opacity="0.75"/>
  </linearGradient>
  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
    <path d="M50 0H0V50" fill="none" stroke="#a5b4fc" stroke-opacity="0.07" stroke-width="1"/>
  </pattern>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
    <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000010" flood-opacity="0.55"/>
  </filter>
  <filter id="shadowS" x="-30%" y="-30%" width="160%" height="170%">
    <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000010" flood-opacity="0.5"/>
  </filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="9"/>
  </filter>
</defs>`;

// Fond commun : dégradé, halos, grille atténuée vers le bas, petits repères décoratifs
const background = (seed = 1) => {
  const r = rng(seed);
  let dots = "";
  for (let i = 0; i < 26; i++) {
    const x = Math.round(r() * W);
    const y = Math.round(r() * H);
    const rad = 1.2 + r() * 2.2;
    dots += `<circle cx="${x}" cy="${y}" r="${rad.toFixed(1)}" fill="#a5b4fc" fill-opacity="${(0.12 + r() * 0.25).toFixed(2)}"/>`;
  }
  return `
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <ellipse cx="260" cy="260" rx="520" ry="460" fill="url(#haloIndigo)"/>
  <ellipse cx="780" cy="640" rx="420" ry="380" fill="url(#haloMint)" opacity="0.7"/>
  ${dots}`;
};

// Dégradé de fin : assombrit la moitié basse (sobre, sous le texte de l'interface)
const foreground = `<rect width="${W}" height="${H}" fill="url(#fadeBottom)"/>`;

const page = (body, seed) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${background(seed)}${body}${foreground}</svg>`;

// Lignes de texte abstraites (barres)
const bars = (x, y, widths, { h = 12, gap = 26, fill = "#5f6bb0", op = 0.55 } = {}) =>
  widths
    .map(
      (w, i) =>
        `<rect x="${x}" y="${y + i * gap}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" fill-opacity="${op}"/>`,
    )
    .join("");

// Feuille A4 (ratio 1:1.414), origine en haut à gauche, rotation autour de son centre
const sheet = (x, y, w, { rot = 0, fill = "url(#paper)", content = "", shadow = true } = {}) => {
  const h = Math.round(w * 1.414);
  return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})"${shadow ? ' filter="url(#shadow)"' : ""}>
    <rect width="${w}" height="${h}" rx="14" fill="${fill}"/>
    <rect width="${w}" height="${h}" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.35"/>
    ${content}
  </g>`;
};

// QR stylisé (décoratif, non scannable) : trois repères + modules pseudo-aléatoires
const qr = (x, y, size, seed = 7, { fg = "#101b40", bg = "none" } = {}) => {
  const n = 21;
  const c = size / n;
  const r = rng(seed);
  const inFinder = (i, j) => (i < 8 && j < 8) || (i >= n - 8 && j < 8) || (i < 8 && j >= n - 8);
  let out = bg === "none" ? "" : `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${c}" fill="${bg}"/>`;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      if (inFinder(i, j)) continue;
      if (r() > 0.52) out += `<rect x="${(x + i * c).toFixed(1)}" y="${(y + j * c).toFixed(1)}" width="${(c * 0.92).toFixed(1)}" height="${(c * 0.92).toFixed(1)}" rx="${(c * 0.2).toFixed(1)}" fill="${fg}"/>`;
    }
  }
  const finder = (fx, fy) =>
    `<rect x="${x + fx * c}" y="${y + fy * c}" width="${7 * c}" height="${7 * c}" rx="${c * 1.1}" fill="${fg}"/>
     <rect x="${x + (fx + 1) * c}" y="${y + (fy + 1) * c}" width="${5 * c}" height="${5 * c}" rx="${c * 0.7}" fill="${bg === "none" ? "#f4f6ff" : bg}"/>
     <rect x="${x + (fx + 2) * c}" y="${y + (fy + 2) * c}" width="${3 * c}" height="${3 * c}" rx="${c * 0.5}" fill="${fg}"/>`;
  return out + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7);
};

// Repères d'angle (marqueurs de coupe)
const corners = (x, y, w, h, len = 28, stroke = "#34d399", sw = 5) =>
  [
    `M${x} ${y + len}V${y}H${x + len}`,
    `M${x + w - len} ${y}H${x + w}V${y + len}`,
    `M${x + w} ${y + h - len}V${y + h}H${x + w - len}`,
    `M${x + len} ${y + h}H${x}V${y + h - len}`,
  ]
    .map((d) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`)
    .join("");

// Coche dans un disque
const check = (cx, cy, r, grad = "url(#mint)") =>
  `<g filter="url(#shadowS)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${grad}"/>
   <path d="M${cx - r * 0.42} ${cy + r * 0.02}L${cx - r * 0.1} ${cy + r * 0.34}L${cx + r * 0.45} ${cy - r * 0.32}" fill="none" stroke="#ffffff" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// Classeur / boîte d'archives (face avant), origine en haut à gauche
const archiveBox = (x, y, w, h, { body = "url(#card)", accent = "url(#indigo)", seal = false } = {}) =>
  `<g filter="url(#shadow)">
    <rect x="${x}" y="${y}" width="${w}" height="${h * 0.22}" rx="12" fill="${accent}"/>
    <rect x="${x + w * 0.03}" y="${y + h * 0.16}" width="${w * 0.94}" height="${h * 0.84}" rx="14" fill="${body}"/>
    <rect x="${x + w * 0.03}" y="${y + h * 0.16}" width="${w * 0.94}" height="${h * 0.84}" rx="14" fill="none" stroke="#a5b4fc" stroke-opacity="0.35"/>
    <rect x="${x + w * 0.3}" y="${y + h * 0.4}" width="${w * 0.4}" height="${h * 0.22}" rx="8" fill="#0a1230" fill-opacity="0.7" stroke="#a5b4fc" stroke-opacity="0.45"/>
    <rect x="${x + w * 0.36}" y="${y + h * 0.49}" width="${w * 0.28}" height="${h * 0.05}" rx="${h * 0.025}" fill="#a5b4fc" fill-opacity="0.6"/>
    ${seal ? sealMark(x + w * 0.5, y + h * 0.82, h * 0.13) : ""}
  </g>`;

// Sceau / cachet circulaire avec bord crénelé
const sealMark = (cx, cy, r, grad = "url(#mint)") => {
  let pts = "";
  const n = 20;
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n;
    const rr = i % 2 ? r * 0.88 : r;
    pts += `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return `<polygon points="${pts}" fill="${grad}"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.66}" fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="${Math.max(2, r * 0.08)}"/>
    <path d="M${cx - r * 0.28} ${cy + r * 0.02}L${cx - r * 0.06} ${cy + r * 0.26}L${cx + r * 0.32} ${cy - r * 0.22}" fill="none" stroke="#ffffff" stroke-width="${Math.max(3, r * 0.12)}" stroke-linecap="round" stroke-linejoin="round"/>`;
};

// Horloge simple
const clock = (cx, cy, r, accent = "#34d399") =>
  `<g filter="url(#shadowS)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.55" stroke-width="${r * 0.07}"/></g>
   <circle cx="${cx}" cy="${cy}" r="${r * 0.82}" fill="none" stroke="#a5b4fc" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="2 ${r * 0.22}"/>
   <path d="M${cx} ${cy}V${cy - r * 0.5}" stroke="#f4f6ff" stroke-width="${r * 0.08}" stroke-linecap="round"/>
   <path d="M${cx} ${cy}L${cx + r * 0.36} ${cy + r * 0.2}" stroke="${accent}" stroke-width="${r * 0.08}" stroke-linecap="round"/>
   <circle cx="${cx}" cy="${cy}" r="${r * 0.09}" fill="${accent}"/>`;

// Enveloppe (origine en haut à gauche)
const envelope = (x, y, w, h) =>
  `<g filter="url(#shadow)">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#paper)"/>
    <path d="M${x} ${y + 14}Q${x} ${y} ${x + 14} ${y}H${x + w - 14}Q${x + w} ${y} ${x + w} ${y + 14}L${x + w / 2} ${y + h * 0.58}Z" fill="#dfe5fb"/>
    <path d="M${x + 6} ${y + h - 4}L${x + w * 0.38} ${y + h * 0.5}M${x + w - 6} ${y + h - 4}L${x + w * 0.62} ${y + h * 0.5}" stroke="#9aa6dd" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${x} ${y + 14}L${x + w / 2} ${y + h * 0.58}L${x + w} ${y + 14}" stroke="#9aa6dd" stroke-width="3" fill="none" stroke-linejoin="round"/>
  </g>`;

// Petite carte de service (imputation) : pastille + barres
const serviceCard = (x, y, w, h, tint = "url(#indigo)") =>
  `<g filter="url(#shadowS)">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.4"/>
    <circle cx="${x + 34}" cy="${y + h / 2}" r="${Math.min(20, h * 0.26)}" fill="${tint}"/>
    ${bars(x + 70, y + h / 2 - 17, [w - 110, (w - 110) * 0.55], { h: 10, gap: 24, fill: "#a5b4fc", op: 0.6 })}
  </g>`;

// ---------- Les 7 scènes ----------

const scenes = {};

// 1. Intercalaires : pile de feuilles A4 avec grand QR
scenes.intercalaires = (() => {
  const w = 400;
  const cx = 500;
  const top = 130;
  const back1 = sheet(cx - w / 2 - 90, top + 40, w, { rot: -9, fill: "url(#paperDim)", content: bars(40, 70, [220, 260, 190], { fill: "#101b40", op: 0.35 }) });
  const back2 = sheet(cx - w / 2 + 70, top + 30, w, { rot: 7, fill: "url(#paperDim)", content: bars(40, 70, [260, 200], { fill: "#101b40", op: 0.35 }) });
  const front = sheet(cx - w / 2, top, w, {
    rot: -2,
    content: `
      <rect x="40" y="40" width="${w - 80}" height="14" rx="7" fill="#4338ca" fill-opacity="0.85"/>
      <rect x="40" y="70" width="170" height="10" rx="5" fill="#5f6bb0" fill-opacity="0.6"/>
      <rect x="40" y="150" width="${w - 80}" height="${w - 80}" rx="18" fill="#ffffff"/>
      ${qr(60, 170, w - 120, 11)}
      <path d="M30 ${w + 110}H${w - 30}" stroke="#4338ca" stroke-width="3" stroke-dasharray="14 10" stroke-linecap="round" stroke-opacity="0.8"/>
      ${bars(40, w + 140, [250, 200], { fill: "#5f6bb0", op: 0.55 })}`,
  });
  // Marqueurs de coupe autour de la feuille du dessus
  const marks = corners(cx - w / 2 - 28, top - 26, w + 56, w * 1.414 + 52, 36, "#34d399", 5);
  return back1 + back2 + front + marks + check(cx + w / 2 - 6, top + 480, 36);
})();

// 2. Acquisition par lot : plusieurs fichiers PDF téléversés convergent vers un document unique à indexer
scenes.acquisition = (() => {
  const docs = (x, y, w, tilt, tint) =>
    sheet(x, y, w, {
      rot: tilt,
      fill: "url(#paper)",
      content: `<rect x="22" y="26" width="${w * 0.4}" height="10" rx="5" fill="${tint}" fill-opacity="0.9"/>${bars(22, 56, [w - 44, w - 70, w - 56], { h: 9, gap: 20, fill: "#5f6bb0", op: 0.5 })}`,
    });
  // Lot de fichiers téléversés (en haut)
  const batch = docs(215, 90, 150, -5, "#4338ca") + docs(425, 80, 150, 2, "#059669") + docs(635, 90, 150, 6, "#5254e8");
  // Trajets vers le document du lot
  const links = `<g fill="none" stroke="#34d399" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round">
      <path d="M290 320C290 390 500 360 500 430"/><path d="M500 320V430"/><path d="M710 320C710 390 500 360 500 430"/></g>`;
  // Faisceau de numérisation sur le lot
  const beam = `<rect x="200" y="296" width="600" height="10" rx="5" fill="url(#beam)"/>
    <rect x="200" y="296" width="600" height="10" rx="5" fill="url(#beam)" filter="url(#glow)"/>`;
  // Document unique issu du lot, avec pages empilées et coche
  const merged =
    sheet(330, 470, 340, { rot: -3, fill: "url(#paperDim)" }) +
    sheet(320, 455, 340, { rot: 2, fill: "url(#paperDim)" }) +
    sheet(325, 440, 350, {
      rot: 0,
      fill: "url(#paper)",
      content: `<rect x="28" y="30" width="150" height="12" rx="6" fill="#4338ca" fill-opacity="0.9"/>${bars(28, 66, [250, 290, 220], { h: 10, gap: 22, fill: "#5f6bb0", op: 0.5 })}`,
    });
  return batch + links + beam + merged + check(650, 450, 34);
})();

// 3. Recherche : loupe sur une pile, OCR avec mot surligné, formats d'export
scenes.recherche = (() => {
  const stack =
    sheet(300, 150, 330, { rot: -7, fill: "url(#paperDim)" }) +
    sheet(340, 120, 330, { rot: 5, fill: "url(#paperDim)" }) +
    sheet(320, 100, 340, {
      rot: -1,
      content: `${bars(36, 50, [210, 250, 180], { fill: "#101b40", op: 0.4 })}
        <rect x="36" y="150" width="120" height="30" rx="8" fill="#34d399" fill-opacity="0.9"/>
        <rect x="46" y="159" width="100" height="11" rx="5" fill="#04372a" fill-opacity="0.7"/>
        <rect x="170" y="159" width="110" height="11" rx="5" fill="#101b40" fill-opacity="0.4"/>
        ${bars(36, 210, [250, 200, 230, 150], { fill: "#101b40", op: 0.4 })}`,
    });
  // Loupe
  const lens = `<g filter="url(#shadow)">
      <circle cx="560" cy="330" r="150" fill="#a5b4fc" fill-opacity="0.14"/>
      <circle cx="560" cy="330" r="150" fill="none" stroke="url(#indigo)" stroke-width="26"/>
      <circle cx="560" cy="330" r="137" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
      <path d="M668 438L800 570" stroke="url(#indigo)" stroke-width="42" stroke-linecap="round"/>
      <path d="M440 270Q470 220 540 205" stroke="#ffffff" stroke-opacity="0.55" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>
    <rect x="470" y="318" width="170" height="30" rx="8" fill="#34d399" fill-opacity="0.9"/>
    <rect x="482" y="327" width="146" height="12" rx="6" fill="#04372a" fill-opacity="0.7"/>
    <rect x="450" y="380" width="200" height="12" rx="6" fill="#f4f6ff" fill-opacity="0.8"/>
    <rect x="470" y="276" width="150" height="12" rx="6" fill="#f4f6ff" fill-opacity="0.8"/>`;
  // Pastilles d'export (Excel, PDF, Word suggérés par couleur et forme)
  const chip = (x, y, tint, glyph) =>
    `<g filter="url(#shadowS)"><rect x="${x}" y="${y}" width="86" height="104" rx="14" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.4"/>
     <path d="M${x + 58} ${y}L${x + 86} ${y + 28}H${x + 64}Q${x + 58} ${y + 28} ${x + 58} ${y + 22}Z" fill="#a5b4fc" fill-opacity="0.35"/>
     <rect x="${x + 14}" y="${y + 50}" width="58" height="36" rx="8" fill="${tint}"/>${glyph(x + 14, y + 50)}</g>`;
  const grid = (x, y) => `<path d="M${x + 19} ${y + 6}V${y + 30}M${x + 38} ${y + 6}V${y + 30}M${x + 8} ${y + 18}H${x + 50}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const lines = (x, y) => `<path d="M${x + 12} ${y + 12}H${x + 46}M${x + 12} ${y + 24}H${x + 36}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  const wave = (x, y) => `<path d="M${x + 10} ${y + 24}L${x + 20} ${y + 10}L${x + 29} ${y + 26}L${x + 38} ${y + 10}L${x + 48} ${y + 24}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const chips = chip(250, 600, "#059669", grid) + chip(360, 630, "#e0526a", lines) + chip(470, 600, "#4f6bed", wave);
  return stack + lens + chips;
})();

// 4. Courrier : enveloppe + tampon, trois chemins vers des cartes de services
scenes.courrier = (() => {
  const paths = `
    <g fill="none" stroke="#818cf8" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 12" opacity="0.9">
      <path d="M500 360C500 430 230 400 230 490"/>
      <path d="M500 360V490"/>
      <path d="M500 360C500 430 770 400 770 490"/>
    </g>
    <g fill="#34d399">
      <path d="M230 482l-10 -14h20z"/>
      <path d="M500 482l-10 -14h20z"/>
      <path d="M770 482l-10 -14h20z"/>
    </g>`;
  const env = envelope(330, 130, 340, 230);
  // Tampon d'enregistrement circulaire
  const stamp = `<g transform="translate(640 150) rotate(-12)">
      <circle r="72" fill="#4338ca" fill-opacity="0.92" filter="url(#shadowS)"/>
      <circle r="62" fill="none" stroke="#e0e7ff" stroke-width="3"/>
      <circle r="42" fill="none" stroke="#e0e7ff" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="3 6"/>
      <rect x="-30" y="-6" width="60" height="12" rx="6" fill="#e0e7ff"/>
      <rect x="-22" y="14" width="44" height="8" rx="4" fill="#a5b4fc"/>
      <rect x="-22" y="-24" width="44" height="8" rx="4" fill="#a5b4fc"/>
    </g>`;
  const cards = serviceCard(105, 490, 250, 100, "url(#indigo)") + serviceCard(375, 490, 250, 100, "url(#mint)") + serviceCard(645, 490, 250, 100, "url(#indigo)");
  return paths + env + stamp + cards;
})();

// 5. Parapheur : chemise ouverte, document, zone de signature, coche, échéances
scenes.parapheur = (() => {
  const folderBack = `<g filter="url(#shadow)">
      <rect x="130" y="130" width="740" height="510" rx="26" fill="url(#indigo)"/>
      <path d="M130 156Q130 130 156 130H330L370 170H844Q870 170 870 196V640H130Z" fill="#5254e8" fill-opacity="0.55"/>
      <path d="M500 150V640" stroke="#0a1230" stroke-opacity="0.45" stroke-width="5"/>
    </g>`;
  const leftPage = `<rect x="160" y="190" width="320" height="430" rx="16" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.4"/>
    ${bars(190, 230, [220, 250, 190], { fill: "#a5b4fc", op: 0.55 })}
    <rect x="190" y="340" width="250" height="118" rx="14" fill="#0a1230" fill-opacity="0.5" stroke="#a5b4fc" stroke-opacity="0.3"/>
    <circle cx="232" cy="399" r="22" fill="url(#mint)"/>
    ${bars(272, 384, [130, 90], { h: 10, gap: 22, fill: "#a5b4fc", op: 0.6 })}
    ${bars(190, 490, [240, 200, 150], { h: 10, fill: "#a5b4fc", op: 0.35 })}`;
  const doc = sheet(520, 170, 300, {
    rot: 2,
    content: `${bars(30, 40, [190, 220, 160, 210], { fill: "#101b40", op: 0.35 })}
      <rect x="30" y="170" width="240" height="2" fill="#4338ca" fill-opacity="0.35"/>
      <path d="M44 250C70 200 90 290 112 240S150 210 170 250 214 270 246 226" fill="none" stroke="#4338ca" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 276H270" stroke="#5f6bb0" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="8 7"/>
      ${bars(30, 300, [150, 120], { h: 9, fill: "#5f6bb0", op: 0.4 })}`,
  });
  const validated = check(790, 205, 38);
  // Pastilles d'échéance et sablier
  const pill = (x, y, color) =>
    `<g filter="url(#shadowS)"><rect x="${x}" y="${y}" width="120" height="46" rx="23" fill="url(#card)" stroke="${color}" stroke-width="3"/>
    <circle cx="${x + 26}" cy="${y + 23}" r="9" fill="${color}"/><rect x="${x + 46}" y="${y + 17}" width="56" height="12" rx="6" fill="#f4f6ff" fill-opacity="0.75"/></g>`;
  const pills = pill(150, 690, "#34d399") + pill(290, 690, "#fbbf24") + pill(430, 690, "#818cf8");
  const hourglass = `<g transform="translate(800 740)" filter="url(#shadowS)">
      <path d="M-32 -50H32M-32 50H32" stroke="#a5b4fc" stroke-width="10" stroke-linecap="round"/>
      <path d="M-26 -44Q-26 -6 0 0Q26 -6 26 -44Z M-26 44Q-26 6 0 0Q26 6 26 44Z" fill="#a5b4fc" fill-opacity="0.25" stroke="#a5b4fc" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-18 44Q-10 18 0 14Q10 18 18 44Z" fill="url(#mint)"/>
    </g>`;
  return folderBack + leftPage + doc + validated + pills + hourglass;
})();

// 6. Cycle de vie : document -> boîte -> horloge -> boîte scellée
scenes["cycle-vie"] = (() => {
  const y = 330;
  const track = `<path d="M170 ${y}H830" stroke="#818cf8" stroke-opacity="0.55" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>
`;
  const step1 = sheet(85, y - 100, 140, {
    rot: -4,
    content: `${bars(18, 26, [80, 98, 70], { h: 8, gap: 18, fill: "#5f6bb0", op: 0.55 })}<rect x="18" y="100" width="64" height="64" rx="8" fill="#101b40" fill-opacity="0.75"/>${qr(24, 106, 52, 3, { fg: "#e0e7ff" })}`,
  });
  const step2 = archiveBox(290, y - 95, 150, 170);
  const step3 = clock(590, y - 10, 80);
  const step4 = archiveBox(735, y - 95, 170, 170, { body: "url(#card)", accent: "url(#mint)", seal: true });
  // Sceau cryptographique en bas de frise
  const crypto = `<g filter="url(#shadowS)"><rect x="330" y="${y + 150}" width="340" height="86" rx="20" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.4"/>
    <path d="M385 ${y + 193}m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0" fill="none" stroke="#34d399" stroke-width="5"/>
    <path d="M403 ${y + 193}H${470}M440 ${y + 193}V${y + 210}M458 ${y + 193}V${y + 206}" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
    ${bars(498, y + 170, [130, 100, 70], { h: 10, gap: 20, fill: "#a5b4fc", op: 0.6 })}</g>`;
  // Flèches entre étapes
  const arrow = (x) => `<path d="M${x} ${y - 14}l22 14l-22 14" fill="none" stroke="#34d399" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  return track + arrow(236) + arrow(458) + arrow(690) + step1 + step2 + step3 + step4 + crypto;
})();

// 7. Tableau de bord : tuiles KPI, histogramme, donut, liste de courriers
scenes["tableau-bord"] = (() => {
  const panel = `<g filter="url(#shadow)"><rect x="110" y="90" width="780" height="500" rx="28" fill="#0f1a3d" stroke="#a5b4fc" stroke-opacity="0.35"/></g>
    <rect x="110" y="90" width="780" height="54" rx="28" fill="#1a2a57" fill-opacity="0.8"/>
    <circle cx="150" cy="117" r="7" fill="#e0526a"/><circle cx="174" cy="117" r="7" fill="#fbbf24"/><circle cx="198" cy="117" r="7" fill="#34d399"/>`;
  const tile = (x, tint) =>
    `<rect x="${x}" y="170" width="170" height="92" rx="16" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.3"/>
     <rect x="${x + 18}" y="190" width="48" height="10" rx="5" fill="#a5b4fc" fill-opacity="0.55"/>
     <rect x="${x + 18}" y="214" width="92" height="22" rx="8" fill="${tint}"/>`;
  const tiles = tile(140, "url(#indigo)") + tile(330, "url(#mint)") + tile(520, "url(#indigo)");
  // Histogramme
  const hs = [60, 96, 78, 124, 104, 150, 118];
  const histo =
    `<rect x="140" y="290" width="360" height="190" rx="18" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.3"/>` +
    hs.map((h, i) => `<rect x="${166 + i * 46}" y="${456 - h}" width="28" height="${h}" rx="8" fill="${i === 5 ? "url(#mint)" : "url(#indigo)"}"/>`).join("") +
    `<path d="M160 458H480" stroke="#a5b4fc" stroke-opacity="0.35" stroke-width="2"/>`;
  // Donut
  const cx = 660;
  const cy = 385;
  const R = 62;
  const circ = 2 * Math.PI * R;
  const seg = (frac, off, color) =>
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${color}" stroke-width="26" stroke-dasharray="${(circ * frac).toFixed(1)} ${(circ * (1 - frac)).toFixed(1)}" stroke-dashoffset="${(-circ * off).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  const donut = `<rect x="520" y="290" width="200" height="190" rx="18" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.3"/>` +
    seg(0.46, 0, "#5254e8") + seg(0.3, 0.46, "#34d399") + seg(0.16, 0.76, "#fbbf24");
  // Liste de courriers (colonne de droite)
  const row = (y, color) =>
    `<rect x="750" y="${y}" width="120" height="52" rx="12" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.3"/>
     <circle cx="772" cy="${y + 26}" r="8" fill="${color}"/><rect x="790" y="${y + 14}" width="62" height="9" rx="4.5" fill="#a5b4fc" fill-opacity="0.6"/><rect x="790" y="${y + 30}" width="40" height="8" rx="4" fill="#a5b4fc" fill-opacity="0.35"/>`;
  const list = row(170, "#34d399") + row(232, "#fbbf24") + row(294, "#818cf8") + row(356, "#34d399") + row(418, "#e0526a");
  // Carte flottante superposée (liste détaillée)
  const floating = `<g filter="url(#shadow)" transform="rotate(3 700 560)"><rect x="470" y="500" width="340" height="170" rx="20" fill="url(#card)" stroke="#a5b4fc" stroke-opacity="0.45"/>
    ${[0, 1, 2]
      .map(
        (i) =>
          `<circle cx="505" cy="${540 + i * 40}" r="9" fill="${["#34d399", "#fbbf24", "#818cf8"][i]}"/><rect x="530" y="${535 + i * 40}" width="170" height="10" rx="5" fill="#a5b4fc" fill-opacity="0.6"/><rect x="725" y="${535 + i * 40}" width="60" height="10" rx="5" fill="#a5b4fc" fill-opacity="0.3"/>`,
      )
      .join("")}</g>`;
  return panel + tiles + histo + donut + list + floating;
})();

// ---------- Rendu ----------

for (const [name, body] of Object.entries(scenes)) {
  const seed = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  await sharp(Buffer.from(page(body, seed)), { density: 96 })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(outDir, `${name}.jpg`));
  console.log(`hero/${name}.jpg`);
}
