import { Bodoni_Moda, Inter } from "next/font/google";

// The faces behind --font-display and --font-sans (app/globals.css).
// To use a licensed display font, replace Bodoni_Moda with next/font/local here.
export const displayFace = Bodoni_Moda({
  subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--face-display", display: "swap",
});
export const sansFace = Inter({ subsets: ["latin"], variable: "--face-sans", display: "swap" });
