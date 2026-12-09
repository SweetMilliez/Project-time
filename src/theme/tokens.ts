/*
 * tokens.ts
 * Fonts, type scale, spacing, radius and shadow from the design standards (Sections 3 and 4).
 */
import type { TextStyle } from "react-native";

// Font family names, loaded in src/app/_layout.tsx
export const fonts = {
  display: "LilitaOne_400Regular",
  body: "Nunito_400Regular",
  bodySemi: "Nunito_600SemiBold",
  bodyBold: "Nunito_700Bold",
  marker: "PermanentMarker_400Regular",
};

// Type scale (size / line height)
export const type = {
  display: { fontFamily: fonts.display, fontSize: 32, lineHeight: 38 },
  h1: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32 },
  h2: { fontFamily: fonts.display, fontSize: 20, lineHeight: 26 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 24 },
  caption: { fontFamily: fonts.bodySemi, fontSize: 13, lineHeight: 18 },
  button: { fontFamily: fonts.display, fontSize: 17, lineHeight: 22 },
  marker: { fontFamily: fonts.marker, fontSize: 14, lineHeight: 20 },
} satisfies Record<string, TextStyle>;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 10, md: 16, lg: 24, pill: 999 };
export const outline = 2;

// Hard offset shadow (no blur). React Native shadows are blurry, so components
// draw the shadow as a second shape behind them instead.
export const hardShadowOffset = 3;

