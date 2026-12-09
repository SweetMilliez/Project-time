/*
 * AppText.tsx
 * Text that uses our type scale and theme colours, so screens never set fonts by hand.
 */
import { Text, type TextProps } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { type } from "@/theme/tokens";

type Variant = keyof typeof type;
type Tone = "default" | "muted" | "primary" | "danger" | "success" | "info";

type Props = TextProps & { variant?: Variant; tone?: Tone; color?: string };

const AppText = ({ variant = "body", tone = "default", color, style, ...rest }: Props) => {
  const { colors } = useTheme();
  const toneColor = {
    default: colors.foreground,
    muted: colors.mutedText,
    primary: colors.primary,
    danger: colors.dangerText,
    success: colors.successText,
    info: colors.infoText,
  }[tone];
  return <Text style={[type[variant], { color: color ?? toneColor }, style]} {...rest} />;
};

export default AppText;
