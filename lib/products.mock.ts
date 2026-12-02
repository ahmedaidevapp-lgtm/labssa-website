import type { Product } from "./types";

/**
 * PLACEHOLDER PRODUCT DATA. Replace before launch.
 * The photos are real. Names, prices, fabric content, weights, origin, fit notes, care and
 * measurements are all invented to show the layout: none of it has been confirmed by LABSSA.
 *
 * The photos are transparent cut-outs made by `npm run images` (see scripts/prepare-images.mjs),
 * because the studio originals sit on grey and would show as boxes on the page color.
 */
const sizes = (handle: string, soldOut: string[] = []) =>
  ["XS", "S", "M", "L", "XL"].map((label) => ({
    label, available: !soldOut.includes(label), variantId: `${handle}-${label.toLowerCase()}`,
  }));

export const products: Product[] = [
  {
    handle: "knit-hoodie",
    number: "01",
    title: "The Knit Hoodie",
    shortDescription: "A brushed hoodie with a short zip and contrast blanket stitch edging.",
    description:
      "A generous, softly structured hoodie in brushed knit. The short zip opens into a deep hood, and a black blanket stitch traces the placket, cuffs and hem: the one graphic line on an otherwise quiet piece.",
    priceUSD: 390,
    priceEUR: 360,
    color: "Ivory",
    sizes: sizes("knit-hoodie", ["XS"]),
    images: [
      { src: "/products/knit-hoodie-1.webp", alt: "Ivory half-zip knit hoodie with black blanket stitch edging, seen from the front", width: 2304, height: 2880 },
      { src: "/products/knit-hoodie-2.webp", alt: "Ivory knit hoodie seen from the back, with black stitching at the cuffs and hem", width: 2304, height: 2880 },
    ],
    materials: [
      { label: "Composition", value: "80% wool, 20% polyamide" },
      { label: "Weight", value: "480 g/m²" },
      { label: "Trim", value: "Contrast blanket stitch" },
      { label: "Origin", value: "To be confirmed" },
    ],
    fit: "Relaxed through the body with a dropped shoulder. Take your usual size for an easy fit, or one size down for a closer one.",
    care: ["Hand wash cold or dry clean", "Dry flat, away from direct heat", "Brush lightly to lift the pile", "Do not tumble dry"],
    sizeGuide: {
      note: "Garment measurements, laid flat.",
      columns: ["Size", "Chest", "Length", "Shoulder", "Sleeve"],
      rows: [
        { size: "XS", cm: [54, 62, 50, 56] },
        { size: "S", cm: [56, 64, 52, 57] },
        { size: "M", cm: [59, 66, 54, 58] },
        { size: "L", cm: [62, 68, 56, 59] },
        { size: "XL", cm: [65, 70, 58, 60] },
      ],
    },
  },
  {
    handle: "brushed-jacket",
    number: "02",
    title: "The Brushed Jacket",
    shortDescription: "A cocoon-shaped jacket in long-pile cloth, fully lined in midnight satin.",
    description:
      "An easy, rounded jacket in a deep brown brushed cloth. Four patch pockets are set almost invisibly into the front, two buttons close the collar, and the inside is finished in a midnight blue satin only the wearer sees.",
    priceUSD: 790,
    priceEUR: 740,
    color: "Dark brown",
    sizes: sizes("brushed-jacket", ["XL"]),
    images: [
      { src: "/products/brushed-jacket-1.webp", alt: "Dark brown brushed jacket with a pointed collar and patch pockets, seen from the front", width: 922, height: 1152 },
      { src: "/products/brushed-jacket-2.webp", alt: "Dark brown brushed jacket seen from the back, with a center seam", width: 922, height: 1152 },
      { src: "/products/brushed-jacket-3.webp", alt: "Dark brown jacket opened to show the midnight blue satin lining", width: 922, height: 1152 },
    ],
    materials: [
      { label: "Composition", value: "70% wool, 20% alpaca, 10% polyamide" },
      { label: "Lining", value: "100% viscose satin" },
      { label: "Weight", value: "620 g/m²" },
      { label: "Origin", value: "To be confirmed" },
    ],
    fit: "Cut wide with a dropped shoulder and a rounded back, to wear over knitwear. Take your usual size.",
    care: ["Dry clean only", "Steam lightly to refresh", "Brush with a soft clothes brush", "Store on a wide hanger"],
    sizeGuide: {
      note: "Garment measurements, laid flat.",
      columns: ["Size", "Chest", "Length", "Shoulder", "Sleeve"],
      rows: [
        { size: "XS", cm: [60, 76, 52, 54] },
        { size: "S", cm: [62, 78, 54, 55] },
        { size: "M", cm: [65, 80, 56, 56] },
        { size: "L", cm: [68, 82, 58, 57] },
        { size: "XL", cm: [71, 84, 60, 58] },
      ],
    },
  },
];
