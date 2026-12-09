/*
 * ErrorBox.tsx
 * Error state from the design standards: Tomato outline, XCircle icon, short message, retry button.
 */
import { XCircleIcon } from "phosphor-react-native";
import { StyleSheet, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import AppText from "./AppText";
import Button from "./Button";

const ErrorBox = ({ message, onRetry }: { message: string; onRetry?: () => void }) => {
  const { colors } = useTheme();
  return (
    <View accessibilityRole="alert" style={[styles.box, { borderColor: colors.danger, backgroundColor: colors.surface }]}>
      <View style={styles.row}>
        <XCircleIcon size={22} weight="bold" color={colors.dangerText} />
        <AppText variant="bodyStrong" tone="danger" style={styles.text}>
          {message}
        </AppText>
      </View>
      {onRetry && <Button title="Try again" variant="ghost" onPress={onRetry} />}
    </View>
  );
};

const styles = StyleSheet.create({
  box: { borderWidth: 2, borderRadius: 16, padding: 16, gap: 10 },
  row: { flexDirection: "row", gap: 8, alignItems: "center" },
  text: { flex: 1 },
});

export default ErrorBox;
