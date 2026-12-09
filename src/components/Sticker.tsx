/*
 * Sticker.tsx
 * The base "sticker" look from the design standards: filled shape, 2px outline,
 * and a hard offset shadow with no blur. Cards and list rows are built on it.
 */
import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { hardShadowOffset, outline, radius as radii } from "@/theme/tokens";

type Props = {
  children: ReactNode;
  fill?: string;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

const Sticker = ({ children, fill, radius = radii.md, style, contentStyle }: Props) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.wrap, style]}>
      {/* The shadow is a copy of the shape, moved down and right */}
      <View pointerEvents="none" style={[styles.shadow, { borderRadius: radius, backgroundColor: colors.shadow }]} />
      <View style={[styles.body, { backgroundColor: fill ?? colors.surface, borderRadius: radius, borderColor: colors.border }, contentStyle]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { paddingRight: hardShadowOffset, paddingBottom: hardShadowOffset },
  shadow: { position: "absolute", top: hardShadowOffset, left: hardShadowOffset, right: 0, bottom: 0 },
  body: { borderWidth: outline },
});

export default Sticker;
