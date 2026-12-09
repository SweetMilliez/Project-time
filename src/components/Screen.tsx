/*
 * Screen.tsx
 * The screen template from design/screen-template.md: background colour, safe areas,
 * a 56px header with the title (and a back arrow on stack screens), and room for one header action.
 */
import { router } from "expo-router";
import { ArrowLeftIcon } from "phosphor-react-native";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import AppText from "./AppText";

type Props = {
  title: string;
  children: ReactNode;
  back?: boolean;
  right?: ReactNode;
};

const Screen = ({ title, children, back, right }: Props) => {
  const { colors } = useTheme();
  // Stack screens have no tab bar under them, so they also need the bottom safe area
  return (
    <SafeAreaView edges={back ? ["top", "left", "right", "bottom"] : ["top", "left", "right"]} style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        {back && (
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/schedule"))}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={12}
            style={styles.back}
          >
            <ArrowLeftIcon size={26} weight="bold" color={colors.foreground} />
          </Pressable>
        )}
        <AppText variant="h1" style={styles.title} numberOfLines={1} accessibilityRole="header">
          {title}
        </AppText>
        {right}
      </View>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, gap: 8 },
  back: { width: 40, height: 48, justifyContent: "center" },
  title: { flex: 1 },
  content: { flex: 1 },
});

export default Screen;
