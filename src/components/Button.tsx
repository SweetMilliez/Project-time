/*
 * Button.tsx
 * Pill buttons. Primary is Grape, Secondary is Bubblegum, Accent is Lime, Danger is Tomato, Ghost has no fill.
 * When pressed the button moves 3px down and right and the shadow goes away, like pushing a sticker.
 */
import type { Icon } from "phosphor-react-native";
import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { brand } from "@/theme/colors";
import { hardShadowOffset, radius } from "@/theme/tokens";
import AppText from "./AppText";

type Variant = "primary" | "secondary" | "accent" | "ghost" | "danger";

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  icon?: Icon;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Button = ({ title, onPress, variant = "primary", icon: IconCmp, disabled, loading, style }: Props) => {
  const { colors } = useTheme();
  const look: Record<Variant, { fill: string; text: string }> = {
    primary: { fill: colors.primary, text: colors.onPrimary },
    secondary: { fill: colors.secondary, text: colors.onSecondary },
    accent: { fill: colors.accent, text: colors.onAccent },
    danger: { fill: colors.danger, text: brand.ink },
    ghost: { fill: "transparent", text: colors.foreground },
  };
  const { fill, text } = look[variant];
  const isGhost = variant === "ghost";
  const off = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      style={[styles.wrap, off && styles.off, style]}
    >
      {({ pressed }) => (
        <View>
          {!isGhost && !pressed && <View style={[styles.shadow, { backgroundColor: colors.shadow }]} />}
          <View
            style={[
              styles.body,
              { backgroundColor: fill, borderColor: colors.border, borderWidth: isGhost ? 0 : 3 },
              pressed && !isGhost && styles.pressed,
            ]}
          >
            {loading ? (
              <ActivityIndicator color={text} />
            ) : (
              <>
                {IconCmp && <IconCmp size={22} weight="bold" color={text} />}
                <AppText variant="button" color={text}>
                  {title}
                </AppText>
              </>
            )}
          </View>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: { paddingRight: hardShadowOffset, paddingBottom: hardShadowOffset },
  off: { opacity: 0.4 },
  shadow: {
    position: "absolute",
    top: hardShadowOffset,
    left: hardShadowOffset,
    right: -hardShadowOffset,
    bottom: -hardShadowOffset,
    borderRadius: radius.pill,
  },
  body: {
    minHeight: 48,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  pressed: { transform: [{ translateX: hardShadowOffset }, { translateY: hardShadowOffset }] },
});

export default Button;
