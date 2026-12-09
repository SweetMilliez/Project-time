/*
 * ThemeContext.tsx
 * Gives every screen the current colours (light or dark).
 * The user picks System, Light or Dark in Settings. The choice is saved with lib/storage.ts.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useColorScheme } from "react-native";
import { STORAGE_KEYS, storage } from "@/lib/storage";
import { darkColors, lightColors, type ThemeColors } from "@/theme/colors";

export type ThemeMode = "system" | "light" | "dark";

type ThemeContextType = {
  colors: ThemeColors;
  isDark: boolean;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("system");

  // Load the saved choice once when the app starts
  useEffect(() => {
    storage.get<ThemeMode>(STORAGE_KEYS.THEME_MODE).then((saved) => {
      if (saved) setModeState(saved);
    });
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    storage.set(STORAGE_KEYS.THEME_MODE, next);
  };

  const isDark = mode === "dark" || (mode === "system" && system === "dark");
  return (
    <ThemeContext.Provider value={{ colors: isDark ? darkColors : lightColors, isDark, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be called inside <ThemeProvider>");
  return context;
};
