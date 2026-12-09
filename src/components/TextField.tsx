/*
 * TextField.tsx
 * Labelled text input with the 2px outline. The label is always visible above the box,
 * and the Zod error from React Hook Form shows under it.
 */
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { fonts } from "@/theme/tokens";
import AppText from "./AppText";

type Props = TextInputProps & { label: string; hint?: string; error?: string };

const TextField = ({ label, hint, error, style, multiline, ...rest }: Props) => {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      <AppText variant="bodyStrong">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.mutedText}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.multiline,
          { borderColor: error ? colors.danger : colors.border, backgroundColor: colors.surface, color: colors.foreground },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText variant="caption" tone="danger">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" tone="muted">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  input: {
    minHeight: 48,
    borderWidth: 2,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 16,
  },
  multiline: { minHeight: 140, textAlignVertical: "top" },
});

export default TextField;
