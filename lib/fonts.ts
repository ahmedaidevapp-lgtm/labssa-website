import { Bodoni_Moda, Inter } from "next/font/google";

// The faces behind --font-display and --font-sans (app/globals.css).
// Pairing A, chosen 2026-12-02 (over Cormorant Garamond and Instrument Serif): Bodoni Moda for
// headings 20px and up, with its optical-size axis loaded so hairlines follow the rendered size; Inter
// for everything functional.
// To use a licensed display font, replace Bodoni_Moda with next/font/local here.
export const displayFace = Bodoni_Moda({
  subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--face-display", display: "swap",
});
export const sansFace = Inter({ subsets: ["latin"], variable: "--face-sans", display: "swap" });
