/*
 * CategoryChip.tsx
 * A small sticker with the category icon and label (never colour alone).
 * When onPress is given it works as a choice in a picker (Add/Edit and Review screens).
 */
import { Pressable, StyleSheet, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { categories, type Category } from "@/theme/categories";
import AppText from "./AppText";

type Props = { category: Category; selected?: boolean; onPress?: () => void; small?: boolean };

const CategoryChip = ({ category, selected = true, onPress, small }: Props) => {
  const { colors } = useTheme();
  const c = categories[category];
  const textColor = selected ? c.text : colors.foreground;
  const chip = (
    <View
      style={[
        styles.chip,
        small ? styles.small : styles.normal,
        { borderColor: colors.border, backgroundColor: selected ? c.fill : "transparent" },
      ]}
    >
      <c.Icon size={small ? 14 : 18} weight="bold" color={textColor} />
      <AppText variant="caption" color={textColor}>
        {c.label}
      </AppText>
    </View>
  );
  if (!onPress) return chip;
  return (
    <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={c.label} hitSlop={6}>
      {chip}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 999, borderWidth: 2 },
  small: { paddingHorizontal: 8, minHeight: 26 },
  normal: { paddingHorizontal: 12, minHeight: 40 },
});

export default CategoryChip;
