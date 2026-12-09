/*
 * settings.tsx (Settings tab)
 * Shows who is logged in, lets the user pick System / Light / Dark theme (saved on the phone),
 * shows the app info and credits, and logs out. AuthGuard handles the redirect after log out.
 */
import Constants from "expo-constants";
import { DeviceMobileIcon, MoonIcon, SignOutIcon, SunIcon, type Icon } from "phosphor-react-native";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import Sticker from "@/components/Sticker";
import { useAuth } from "@/context/AuthContext";
import { useTheme, type ThemeMode } from "@/context/ThemeContext";

const MODES: { key: ThemeMode; label: string; Icon: Icon }[] = [
  { key: "system", label: "System", Icon: DeviceMobileIcon },
  { key: "light", label: "Light", Icon: SunIcon },
  { key: "dark", label: "Dark", Icon: MoonIcon },
];

const SettingsScreen = () => {
  const { colors, mode, setMode } = useTheme();
  const { user, signOut } = useAuth();

  return (
    <Screen title="Settings">
      <ScrollView contentContainerStyle={styles.scroll}>
        <Sticker contentStyle={styles.card}>
          <AppText variant="h2">Account</AppText>
          <AppText tone="muted">Logged in as</AppText>
          <AppText variant="bodyStrong">{user?.email}</AppText>
        </Sticker>

        <Sticker contentStyle={styles.card}>
          <AppText variant="h2">Theme</AppText>
          <View style={styles.modes} accessibilityRole="radiogroup">
            {MODES.map(({ key, label, Icon: ModeIcon }) => {
              const active = mode === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => setMode(key)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  style={[styles.mode, { borderColor: colors.border, backgroundColor: active ? colors.primary : "transparent" }]}
                >
                  <ModeIcon size={22} weight={active ? "fill" : "bold"} color={active ? colors.onPrimary : colors.foreground} />
                  <AppText variant="caption" color={active ? colors.onPrimary : colors.foreground}>
                    {label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </Sticker>

        <Sticker contentStyle={styles.card}>
          <AppText variant="h2">About PlanX</AppText>
          <AppText tone="muted">Version {Constants.expoConfig?.version ?? "1.0.0"}</AppText>
          <AppText tone="muted">Made by Goofy Goobers: Millie Taylor, Raina Moody and Yassine Ouzzi for CPRG 303A at SAIT.</AppText>
          <AppText tone="muted">Fonts: Lilita One, Nunito, Permanent Marker (SIL Open Font License). Icons: Phosphor (MIT).</AppText>
        </Sticker>

        <Button title="Log out" icon={SignOutIcon} variant="danger" onPress={signOut} />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { padding: 16, gap: 6 },
  modes: { flexDirection: "row", gap: 8, marginTop: 6 },
  mode: { flex: 1, minHeight: 56, borderRadius: 16, borderWidth: 2, alignItems: "center", justifyContent: "center", gap: 2 },
});

export default SettingsScreen;
