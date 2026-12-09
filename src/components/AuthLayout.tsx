/*
 * AuthLayout.tsx
 * Shared frame for the Login and Sign up screens: logo, tagline, title,
 * the form (children) and a link to the other screen.
 */
import { Link, type Href } from "expo-router";
import type { ReactNode } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import AppText from "./AppText";

type Props = {
  title: string;
  children: ReactNode;
  footerText: string;
  footerLink: string;
  footerHref: Href;
};

const AuthLayout = ({ title, children, footerText, footerLink, footerHref }: Props) => {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Image source={require("../../assets/images/logo.png")} style={styles.logo} resizeMode="contain" accessibilityLabel="PlanX logo" />
          <AppText variant="marker" tone="primary" style={styles.tagline}>
            Plan it. Say it. Done.
          </AppText>
          <AppText variant="h1" style={styles.center} accessibilityRole="header">
            {title}
          </AppText>
          {children}
          <View style={styles.footer}>
            <AppText tone="muted">{footerText}</AppText>
            <Link href={footerHref} replace accessibilityRole="link">
              <AppText variant="bodyStrong" tone="primary">
                {footerLink}
              </AppText>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 24, gap: 16, flexGrow: 1, justifyContent: "center" },
  logo: { width: 260, height: 127, alignSelf: "center" },
  tagline: { textAlign: "center", transform: [{ rotate: "-2deg" }] },
  center: { textAlign: "center" },
  footer: { flexDirection: "row", justifyContent: "center", gap: 6, flexWrap: "wrap" },
});

export default AuthLayout;
