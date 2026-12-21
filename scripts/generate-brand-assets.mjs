// Génère les PNG de marque DocuPro (logos, icônes) à partir des SVG.
// Usage : node scripts/generate-brand-assets.mjs   (utilise `sharp`, livré avec Next.js)
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logo = join(root, "public/images/logo");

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

console.log("Assets DocuPro générés.");
