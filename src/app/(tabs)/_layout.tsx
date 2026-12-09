/*
 * (tabs)/_layout.tsx
 * The bottom tab bar: Schedule, Tasks, Record, Settings (design/screen-template.md).
 * Active tab: Grape pill behind the icon and the Fill weight. Every tab has a text label.
 */
import { Tabs } from "expo-router";
import { CalendarBlankIcon, CheckSquareIcon, GearIcon, MicrophoneIcon, type Icon } from "phosphor-react-native";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { fonts } from "@/theme/tokens";

const TabIcon = ({ Icon: IconCmp, focused }: { Icon: Icon; focused: boolean }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.pill, { backgroundColor: focused ? colors.primary : "transparent" }]}>
      <IconCmp size={22} weight={focused ? "fill" : "bold"} color={focused ? colors.onPrimary : colors.foreground} />
    </View>
  );
};

const TabsLayout = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.foreground,
        tabBarInactiveTintColor: colors.foreground,
        tabBarLabelStyle: { fontFamily: fonts.bodySemi, fontSize: 12 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 2,
          borderTopColor: colors.border,
          height: 64 + insets.bottom,
          paddingTop: 6,
        },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="schedule"
        options={{ title: "Schedule", tabBarIcon: ({ focused }) => <TabIcon Icon={CalendarBlankIcon} focused={focused} /> }}
      />
      <Tabs.Screen
        name="tasks"
        options={{ title: "Tasks", tabBarIcon: ({ focused }) => <TabIcon Icon={CheckSquareIcon} focused={focused} /> }}
      />
      <Tabs.Screen
        name="record"
        options={{ title: "Record", tabBarIcon: ({ focused }) => <TabIcon Icon={MicrophoneIcon} focused={focused} /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Settings", tabBarIcon: ({ focused }) => <TabIcon Icon={GearIcon} focused={focused} /> }}
      />
    </Tabs>
  );
};

const styles = StyleSheet.create({
  pill: { width: 52, height: 30, borderRadius: 999, alignItems: "center", justifyContent: "center" },
});

export default TabsLayout;
