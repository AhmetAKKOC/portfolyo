import { Big_Shoulders_Stencil, Manrope } from "next/font/google";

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

export const fontVariables = `${stencil.variable} ${manrope.variable}`;
