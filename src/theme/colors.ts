/*
 * colors.ts
 * PlanX colour tokens for light and dark themes.
 * Values come from design/design-standards.md (Section 2 and 12).
 */

// Brand colours that stay the same in both themes
export const brand = {
  grape: "#6A3DFF",
  bubblegum: "#FF5CA8",
  lime: "#B8F23A",
  aqua: "#2ED3E6",
  ink: "#1B1535",
  mint: "#1FCB8A",
  tangerine: "#FF9F1C",
  tomato: "#FF4B4B",
  cream: "#FFF9EE",
  white: "#FFFFFF",
};

// Theme tokens. Components only use these, never raw hex values
export type ThemeColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  foreground: string;
  mutedText: string;
  border: string;
  shadow: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  accent: string;
  onAccent: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  successText: string;
  dangerText: string;
  infoText: string;
};

export const lightColors: ThemeColors = {
  background: "#FFF9EE",
  surface: "#FFFFFF",
  surfaceAlt: "#F1EAFF",
  foreground: "#1B1535",
  mutedText: "#5B5480",
  border: "#1B1535",
  shadow: "#1B1535",
  primary: "#6A3DFF",
  onPrimary: "#FFFFFF",
  secondary: "#FF5CA8",
  onSecondary: "#1B1535",
  accent: "#B8F23A",
  onAccent: "#1B1535",
  success: "#1FCB8A",
  warning: "#FF9F1C",
  danger: "#FF4B4B",
  info: "#2ED3E6",
  successText: "#0B7A52",
  dangerText: "#C62828",
  infoText: "#0B7285",
};

export const darkColors: ThemeColors = {
  background: "#14102B",
  surface: "#221C45",
  surfaceAlt: "#2E2760",
  foreground: "#FFF9EE",
  mutedText: "#B9B2E0",
  border: "#FFF9EE",
  shadow: "#6A3DFF",
  primary: "#9B7BFF",
  onPrimary: "#14102B",
  secondary: "#FF7DBB",
  onSecondary: "#14102B",
  accent: "#C6FF4D",
  onAccent: "#14102B",
  success: "#1FCB8A",
  warning: "#FF9F1C",
  danger: "#FF4B4B",
  info: "#2ED3E6",
  successText: "#1FCB8A",
  dangerText: "#FF4B4B",
  infoText: "#2ED3E6",
};
