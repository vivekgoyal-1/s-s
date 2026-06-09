import {
  Cormorant_Garamond,
  Marcellus,
  Jost,
  Pinyon_Script,
  Tiro_Devanagari_Hindi,
} from "next/font/google";

// High-contrast editorial serif — the display voice (Sabyasachi headlines)
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Engraved Roman caps — eyebrows & labels
export const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

// Quiet humanist sans — body & UI
export const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

// Flowing calligraphy — the couple's names
export const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

// Devanagari — for ॐ and Hindi flourishes
export const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

export const fontVariables = `${cormorant.variable} ${marcellus.variable} ${jost.variable} ${pinyon.variable} ${tiro.variable}`;
