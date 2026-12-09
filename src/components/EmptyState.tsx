/*
 * EmptyState.tsx
 * Shown when a list has nothing in it: a paint splat picture, a marker caption and one clear button.
 */
import { Image, StyleSheet, View, type ImageSourcePropType } from "react-native";
import AppText from "./AppText";
import Button from "./Button";

type Props = {
  image: ImageSourcePropType;
  caption: string;
  message: string;
  actionTitle?: string;
  onAction?: () => void;
};

const EmptyState = ({ image, caption, message, actionTitle, onAction }: Props) => (
  <View style={styles.wrap}>
    <Image source={image} style={styles.image} accessibilityIgnoresInvertColors />
    <AppText variant="marker" tone="primary" style={styles.caption}>
      {caption}
    </AppText>
    <AppText tone="muted" style={styles.message}>
      {message}
    </AppText>
    {actionTitle && onAction && <Button title={actionTitle} onPress={onAction} style={styles.button} />}
  </View>
);

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: 24, paddingHorizontal: 16, gap: 8 },
  image: { width: 180, height: 180 },
  caption: { transform: [{ rotate: "-2deg" }] },
  message: { textAlign: "center" },
  button: { marginTop: 8 },
});

export default EmptyState;
