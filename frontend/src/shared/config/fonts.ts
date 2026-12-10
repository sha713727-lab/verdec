import localFont from "next/font/local";

/**
 * Project fonts from rules/fonts — self-hosted only.
 * No Google fonts. No metric adjustment fallbacks.
 *
 * Body uses Utendo: the archived Panton files are Fontfabric *Trial*
 * builds with a baked-in "TRIAL FONT" watermark and must not ship.
 */
export const fontHeading = localFont({
  src: [
    {
      path: "../fonts/utendo/Utendo-Regular.latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/utendo/Utendo-Bold.latin.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/utendo/Utendo-Bold.latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-utendo",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: [],
});

/** Body shares Utendo until a licensed non-trial Panton build is supplied. */
export const fontBody = fontHeading;

export const fontDisplay = localFont({
  src: [
    {
      path: "../fonts/astonpoliz/Astonpoliz.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-astonpoliz",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: [],
});

export const fontMono = localFont({
  src: [
    {
      path: "../fonts/bigNoodleTitling/big_noodle_titling.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-titling",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: [],
});

export const fontMark = localFont({
  src: [
    {
      path: "../fonts/lemontea/Lemontea.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-lemontea",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: [],
});

export const fontAccent = localFont({
  src: [
    {
      path: "../fonts/champagneLimousines/ChampagneLimousines.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-champagne",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: [],
});

export const fontNovelty = localFont({
  src: [
    {
      path: "../fonts/aliensAndCows/AliensAndCows.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-aliens",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

export const fontPoster = localFont({
  src: [
    {
      path: "../fonts/eightOne/EightOne.latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-eightone",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

export const initialFontVariables = [
  fontHeading.variable,
  fontDisplay.variable,
  fontMono.variable,
  fontMark.variable,
  fontAccent.variable,
  fontNovelty.variable,
  fontPoster.variable,
].join(" ");
