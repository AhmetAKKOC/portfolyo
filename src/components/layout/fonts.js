import { Big_Shoulders_Stencil, Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";

/**
 * Self-hosted at build time by next/font (the CSP allows only `font-src 'self'`).
 * `latin-ext` is required: the Turkish copy uses ç, ğ, ı, İ, ö, ş and ü.
 *
 * Big Shoulders Stencil is the lighting-plot voice (names, cues, section titles);
 * Manrope carries everything that is read.
 */
export const stencil = Big_Shoulders_Stencil({
  subsets: ["latin-ext"],
  axes: ["opsz"],
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
  variable: "--font-stencil",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

/** The signature: the name set as a hand, against the stencil's hard caps. */
export const serif = Instrument_Serif({
  subsets: ["latin-ext"],
  weight: "400",
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});

/** Stage-manager notes: clock, cue codes, small meta. */
export const mono = JetBrains_Mono({
  subsets: ["latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = `${stencil.variable} ${manrope.variable} ${serif.variable} ${mono.variable}`;
