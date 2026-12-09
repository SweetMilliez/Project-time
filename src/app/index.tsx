/*
 * index.tsx
 * First screen. Waits for the saved session to load (no login flash),
 * then sends the user to the Schedule tab or to the login screen.
 */
import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const Index = () => {
  const { session, isLoading } = useAuth();
  const { colors } = useTheme();
  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }
  return <Redirect href={session ? "/schedule" : "/login"} />;
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});

export default Index;
