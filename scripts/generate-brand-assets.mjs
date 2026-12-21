// Génère les PNG de marque DocuPro (et les placeholders d'images) à partir des SVG.
// Usage : node scripts/generate-brand-assets.mjs   (utilise `sharp`, livré avec Next.js)
//
// PLACEHOLDERS : public/images/hero/*.jpg et public/images/events/matinales-affiche.webp
// sont des dégradés bleu nuit/indigo provisoires, à remplacer par les vrais visuels (lot 1).
// Le script ne réécrit pas un placeholder déjà remplacé, sauf avec --force-placeholders.
import sharp from "sharp";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logo = join(root, "public/images/logo");
const force = process.argv.includes("--force-placeholders");

const svg = (name) => readFileSync(join(logo, `${name}.svg`));
const render = (name, out, w, h) =>
  sharp(svg(name), { density: 384 }).resize(w, h, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(out);

await Promise.all([
  render("logo-docupro", join(logo, "logo-docupro.png"), 993, 307),
  render("logo-docupro-inverse", join(logo, "logo-docupro-inverse.png"), 993, 307),
  render("logo-docupro-nom", join(logo, "logo-docupro-nom.png"), 953, 189),
  render("logo-docupro-nom-inverse", join(logo, "logo-docupro-nom-inverse.png"), 953, 189),
  render("icone", join(logo, "icone.png"), 256, 256),
  render("icone", join(root, "src/app/icon.png"), 512, 512),
  render("icone", join(root, "src/app/apple-icon.png"), 180, 180),
]);

// Placeholders
const pattern = (w, h, seed) => {
  let s = "";
  for (let i = 0; i < 14; i++) {
    const x = Math.round(((i * 137 + seed * 53) % 100) / 100 * w);
    const y = Math.round(((i * 71 + seed * 29) % 100) / 100 * h);
    const r = 40 + ((i * 23 + seed * 7) % 90);
    s += `<rect x="${x}" y="${y}" width="${r}" height="${Math.round(r * 1.3)}" rx="10" fill="none" stroke="#a5b4fc" stroke-opacity="0.10" stroke-width="2"/>`;
  }
  return s;
};
const placeholder = (w, h, seed) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="0.6" stop-color="#1e1b8a"/><stop offset="1" stop-color="#4338ca"/></linearGradient>
  <radialGradient id="r" cx="0.8" cy="0.2" r="0.5"><stop offset="0" stop-color="#10b981" stop-opacity="0.25"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#r)"/>${pattern(w, h, seed)}</svg>`);

const hero = ["paiements", "proprietaires", "comptabilite", "tout-en-un", "crm", "syndic", "commissions"];
mkdirSync(join(root, "public/images/hero"), { recursive: true });
mkdirSync(join(root, "public/images/events"), { recursive: true });
for (const [i, n] of hero.entries()) {
  const out = join(root, `public/images/hero/${n}.jpg`);
  if (existsSync(out) && !force) continue;
  await sharp(placeholder(1600, 900, i + 1)).jpeg({ quality: 82 }).toFile(out);
}
const poster = join(root, "public/images/events/matinales-affiche.webp");
if (!existsSync(poster) || force) await sharp(placeholder(800, 1130, 9)).webp({ quality: 80 }).toFile(poster);
console.log("Assets DocuPro générés.");
