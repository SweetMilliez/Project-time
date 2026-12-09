/*
 * storage.ts
 * Small wrapper around AsyncStorage (Week 9 pattern) so JSON.stringify / JSON.parse
 * is written once. Used for settings that only live on this phone, like the theme.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";

// Typed key names so we never make a typo in a key
export const STORAGE_KEYS = {
  THEME_MODE: "planx:theme-mode",
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export const storage = {
  // Read a value, or null when nothing is saved or the data is broken
  get: async <T,>(key: StorageKey): Promise<T | null> => {
    try {
      const json = await AsyncStorage.getItem(key);
      return json ? (JSON.parse(json) as T) : null;
    } catch {
      return null;
    }
  },
  set: async <T,>(key: StorageKey, value: T): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Saving a setting should never crash the app
    }
  },
  remove: async (key: StorageKey): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};
