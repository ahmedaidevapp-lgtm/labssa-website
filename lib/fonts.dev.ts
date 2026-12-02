import { Cormorant_Garamond, Instrument_Serif, Inter_Tight } from "next/font/google";

// TEMPORARY: the candidate pairings shown on /dev/type. Only that page imports this file, so these
// fonts are never downloaded by the real site. Delete with app/dev once a pairing is chosen.
export const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], variable: "--face-cormorant", display: "swap" });
export const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--face-instrument", display: "swap" });
export const interTight = Inter_Tight({ subsets: ["latin"], variable: "--face-inter-tight", display: "swap" });
