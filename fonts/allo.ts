import localFont from "next/font/local";

/**
 * Allo Variable (weight 100–900, optical size, roundness).
 * Roundness is a custom `ROND` axis (0 sharp → 100 round). Canonical value: 70.
 * Obliques are static drawings at ROND 50; they do not follow the roundness axis.
 */
export const allo = localFont({
  src: [
    {
      path: "../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-ThinOblique.woff2",
      weight: "100",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-ExtraLightOblique.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-LightOblique.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-Oblique.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-MediumOblique.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-SemiBoldOblique.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-BoldOblique.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-ExtraBoldOblique.woff2",
      weight: "800",
      style: "italic",
    },
    {
      path: "../node_modules/allo-font/fonts/webfonts/Allo-BlackOblique.woff2",
      weight: "900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-allo",
  fallback: ["ui-rounded", "ui-sans-serif", "system-ui", "sans-serif"],
});
