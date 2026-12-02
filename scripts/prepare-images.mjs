/**
 * Turns the studio photos in /product_photos into transparent images in /public/products.
 *
 * WHY: the originals sit on grey studio grounds (a different grey per product). Placed as-is they
 * would read as visible boxes on the page. This script isolates the garment, keeps its natural
 * shadow as semi-transparent black, and drops the ground, so the same file sits cleanly on the page
 * cream (--color-bg) or any other light ground. The originals are never modified.
 *
 * Usage: npm run images   (macOS 14+, needs the Xcode command line tools for the Vision mask)
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const JOBS = [
  ["hoodie_front_HD.jpg", "knit-hoodie-1"],
  ["hoodie_back_HD.jpg", "knit-hoodie-2"],
  ["jacket_front.jpeg", "brushed-jacket-1"],
  ["jacket_back.jpeg", "brushed-jacket-2"],
  ["Open_jacket.jpeg", "brushed-jacket-3"],
];

const OUT = "public/products";
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "labssa-"));

const lum = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];

/** Least-squares plane a + bx + cy through background samples: the studio ground is a soft gradient. */
function fitGround(pixels, mask, w, h) {
  const A = Array.from({ length: 6 }, () => new Float64Array(7));
  const step = Math.max(1, Math.round(w / 300));
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step) {
      const u = x / w - 0.5, v = y / h - 0.5;
      // Only sample well away from the garment, where there is no shadow.
      if (mask[y * w + x] > 2 || (Math.abs(u) < 0.46 && Math.abs(v) < 0.45)) continue;
      const row = [1, u, v, u * u, u * v, v * v];
      const L = lum(pixels, (y * w + x) * 3);
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) A[r][c] += row[r] * row[c];
        A[r][6] += row[r] * L;
      }
    }
  for (let i = 0; i < 6; i++) {
    let p = i;
    for (let r = i + 1; r < 6; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < 6; r++) {
      if (r === i) continue;
      const k = A[r][i] / A[i][i];
      for (let c = i; c < 7; c++) A[r][c] -= k * A[i][c];
    }
  }
  const k = A.map((r, i) => r[6] / r[i]);
  return (x, y) => {
    const u = x / w - 0.5, v = y / h - 0.5;
    return k[0] + k[1] * u + k[2] * v + k[3] * u * u + k[4] * u * v + k[5] * v * v;
  };
}

for (const [src, name] of JOBS) {
  const input = join("product_photos", src);
  const maskPath = join(tmp, `${name}.png`);
  execFileSync("swift", ["scripts/subject-mask.swift", input, maskPath]);

  const { data: rgb, info } = await sharp(input).rotate().toColourspace("srgb").removeAlpha().raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const mask = await sharp(maskPath).resize(w, h).greyscale().extractChannel(0).raw().toBuffer();
  // Shadows are smooth: read them from a blurred copy so JPEG noise doesn't become speckle.
  const soft = await sharp(input).rotate().toColourspace("srgb").removeAlpha().blur(Math.max(1, w / 700)).raw().toBuffer();
  const ground = fitGround(soft, mask, w, h);

  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const m = mask[i] / 255;
      const shade = 1 - lum(soft, i * 3) / ground(x, y);
      // Dead zone hides residual ground unevenness; fade to nothing at the frame edge.
      const edge = Math.min(1, Math.min(x, w - 1 - x, y, h - 1 - y) / (w * 0.06));
      const s = Math.min(0.6, Math.max(0, shade - 0.02) * 1.02) * edge;
      const a = m + (1 - m) * s;
      const k = a > 0 ? m / a : 0;
      out[i * 4] = rgb[i * 3] * k;
      out[i * 4 + 1] = rgb[i * 3 + 1] * k;
      out[i * 4 + 2] = rgb[i * 3 + 2] * k;
      out[i * 4 + 3] = Math.round(a * 255);
    }

  const th = h, tw = Math.round((h * 4) / 5); // exact 4:5
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: Math.floor((w - tw) / 2), top: 0, width: tw, height: th })
    .webp({ quality: 90, alphaQuality: 95, effort: 6 })
    .toFile(join(OUT, `${name}.webp`));
  console.log(`${name}.webp  ${tw}×${th}`);
}

/* ── About images (black-and-white details, placeholders) ─────────────────── */
mkdirSync("public/about", { recursive: true });
for (const [src, l, t, w, name] of [
  ["hoodie_front_HD.jpg", 0.33, 0.3, 0.36, "stitch"],
  ["jacket_front.jpeg", 0.3, 0.13, 0.4, "cloth"],
]) {
  const m = await sharp(`product_photos/${src}`).metadata();
  const width = Math.round(m.width * w);
  await sharp(`product_photos/${src}`)
    .extract({ left: Math.round(m.width * l), top: Math.round(m.height * t), width, height: Math.round(width * 1.25) })
    .resize(1200, 1500).greyscale().jpeg({ quality: 82 }).toFile(`public/about/${name}.jpg`);
}

/* ── Open Graph images, 1200×630 on the page cream ────────────────────────── */
mkdirSync("public/og", { recursive: true });
// Keep in step with --color-bg in app/globals.css (static files can't read CSS variables).
const PAPER = "#F5F0E6";
const logo = await sharp("public/brand/labssa-black.svg", { density: 200 }).resize(220).png().toBuffer();
const garment = (name, h) => sharp(`${OUT}/${name}.webp`).resize({ height: h }).png().toBuffer();
async function og(file, layers) {
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: PAPER } })
    .composite([...layers, { input: logo, left: 56, top: 52 }]).jpeg({ quality: 88 }).toFile(`public/og/${file}.jpg`);
}
await og("default", [
  { input: await garment("knit-hoodie-1", 610), left: 250, top: 20 },
  { input: await garment("brushed-jacket-1", 610), left: 690, top: 20 },
]);
await og("knit-hoodie", [{ input: await garment("knit-hoodie-1", 630), left: 348, top: 0 }]);
await og("brushed-jacket", [{ input: await garment("brushed-jacket-1", 630), left: 348, top: 0 }]);
console.log("about + og images done");
