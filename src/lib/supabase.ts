/*
 * supabase.ts
 * Creates the Supabase client used for login and the database.
 * Inputs: EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY from the .env file.
 * Output: a shared `supabase` client, or null when the .env file is missing.
 */
import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

// True when the .env file has both values. The app shows a setup message when it is false.
export const isSupabaseConfigured = url.startsWith("http") && key.length > 0;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url, key, {
      auth: {
        // AsyncStorage keeps the user logged in after the app is closed
        storage: Platform.OS === "web" && typeof window === "undefined" ? undefined : AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

// Only refresh the login token while the app is open, as Supabase recommends for React Native
if (supabase) {
  AppState.addEventListener("change", (state) => {
    if (state === "active") supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
