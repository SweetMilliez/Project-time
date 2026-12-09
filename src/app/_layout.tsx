/*
 * _layout.tsx (root)
 * Loads the fonts, keeps the splash screen up until the app is ready,
 * wraps the app in ThemeProvider and AuthProvider, and uses AuthGuard (Week 12)
 * to send logged out users to /login and logged in users to the tabs.
 */
import { LilitaOne_400Regular } from "@expo-google-fonts/lilita-one";
import { Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold } from "@expo-google-fonts/nunito";
import { PermanentMarker_400Regular } from "@expo-google-fonts/permanent-marker";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppText from "@/components/AppText";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { isSupabaseConfigured } from "@/lib/supabase";

SplashScreen.preventAutoHideAsync().catch(() => {});

// Screens anyone can open without logging in
const PUBLIC_SCREENS = ["login", "signup"];

// Watches the session and the current route, and redirects when they do not match
const AuthGuard = ({ children }: { children: ReactNode }) => {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    SplashScreen.hideAsync().catch(() => {});
    const first = segments[0] as string | undefined;
    const onPublicScreen = first !== undefined && PUBLIC_SCREENS.includes(first);
    const onIndex = first === undefined;
    if (!session && !onPublicScreen && !onIndex) {
      router.replace("/login");
    } else if (session && onPublicScreen) {
      router.replace("/schedule");
    }
  }, [session, isLoading, segments, router]);

  return <>{children}</>;
};

// Shown instead of the app when the .env file is missing, so the problem is clear
const SetupNeeded = () => {
  const { colors } = useTheme();
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);
  return (
    <View style={[styles.setup, { backgroundColor: colors.background }]}>
      <AppText variant="h1">Almost there</AppText>
      <AppText>
        PlanX needs the Supabase settings. Copy .env.example to .env, fill in EXPO_PUBLIC_SUPABASE_URL and
        EXPO_PUBLIC_SUPABASE_ANON_KEY, then restart with npx expo start --clear.
      </AppText>
    </View>
  );
};

const RootStack = () => {
  const { colors, isDark } = useTheme();
  if (!isSupabaseConfigured) return <SetupNeeded />;
  return (
    <AuthGuard>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="task/new" />
        <Stack.Screen name="task/[id]" />
        <Stack.Screen name="review" />
      </Stack>
    </AuthGuard>
  );
};

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    LilitaOne_400Regular,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    PermanentMarker_400Regular,
  });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <RootStack />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  setup: { flex: 1, padding: 24, justifyContent: "center", gap: 12 },
});

export default RootLayout;
