/*
 * AddButton.tsx
 * The round Lime add button that sits bottom right, 16px above the tab bar.
 */
import { PlusIcon } from "phosphor-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";

const SIZE = 58;
const SHADOW = 4;

const AddButton = ({ onPress, label = "Add task" }: { onPress: () => void; label?: string }) => {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.wrap}>
      {({ pressed }) => (
        <View style={styles.box}>
          {!pressed && <View style={[styles.circle, styles.shadow, { backgroundColor: colors.shadow }]} />}
          <View
            style={[
              styles.circle,
              { backgroundColor: colors.accent, borderColor: colors.border },
              pressed && styles.pressed,
            ]}
          >
            <PlusIcon size={28} weight="bold" color={colors.onAccent} />
          </View>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: { position: "absolute", right: 16, bottom: 16 },
  box: { width: SIZE + SHADOW, height: SIZE + SHADOW },
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  shadow: { position: "absolute", top: SHADOW, left: SHADOW, borderWidth: 0 },
  pressed: { transform: [{ translateX: SHADOW }, { translateY: SHADOW }] },
});

export default AddButton;
