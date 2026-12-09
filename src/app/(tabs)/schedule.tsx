/*
 * schedule.tsx (Schedule tab)
 * A strip of days at the top (today is marked with Aqua), and the events and tasks
 * for the picked day below, sorted by time. The add button makes an item on that day.
 */
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import AddButton from "@/components/AddButton";
import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import ErrorBox from "@/components/ErrorBox";
import Screen from "@/components/Screen";
import TaskRow from "@/components/TaskRow";
import { useTheme } from "@/context/ThemeContext";
import { addDays, dayLabel, sameDay, startOfDay } from "@/lib/dates";
import { useTasks } from "@/lib/useTasks";
import { brand } from "@/theme/colors";

const DAYS_SHOWN = 15;

const ScheduleScreen = () => {
  const { colors } = useTheme();
  const { tasks, isLoading, isRefreshing, error, reload, toggleDone } = useTasks();
  const todayKey = startOfDay(new Date()).getTime();
  const [selected, setSelected] = useState<Date>(() => new Date(todayKey));

  // Yesterday plus the next two weeks
  const days = useMemo(() => Array.from({ length: DAYS_SHOWN }, (_, i) => addDays(new Date(todayKey), i - 1)), [todayKey]);

  const forDay = tasks
    .filter((t) => t.due_at !== null && sameDay(new Date(t.due_at), selected))
    .sort((a, b) => new Date(a.due_at ?? 0).getTime() - new Date(b.due_at ?? 0).getTime());

  const countOn = (d: Date) => tasks.filter((t) => t.due_at !== null && !t.done && sameDay(new Date(t.due_at), d)).length;
  const addOnSelectedDay = () => router.push({ pathname: "/task/new", params: { date: selected.toISOString() } });

  return (
    <Screen title="Schedule">
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.days}>
          {days.map((d) => {
            const active = sameDay(d, selected);
            const isToday = d.getTime() === todayKey;
            const count = countOn(d);
            const fill = active ? colors.primary : isToday ? colors.info : colors.surface;
            const text = active ? colors.onPrimary : isToday ? brand.ink : colors.foreground;
            return (
              <Pressable
                key={d.toISOString()}
                onPress={() => setSelected(d)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`${dayLabel(d)}, ${count} open items`}
                style={[styles.day, { borderColor: colors.border, backgroundColor: fill }]}
              >
                <AppText variant="caption" color={text}>
                  {d.toLocaleDateString(undefined, { weekday: "short" })}
                </AppText>
                <AppText variant="h2" color={text}>
                  {d.getDate()}
                </AppText>
                <View style={[styles.dot, { backgroundColor: count > 0 ? text : "transparent" }]} />
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <AppText variant="h2" style={styles.dayTitle}>
        {dayLabel(selected)}
      </AppText>

      {isLoading ? (
        <ActivityIndicator color={colors.primary} size="large" style={styles.loading} />
      ) : (
        <FlatList
          data={forDay}
          keyExtractor={(t) => t.id}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={reload} tintColor={colors.primary} />}
          ListHeaderComponent={error ? <ErrorBox message={error} onRetry={reload} /> : undefined}
          renderItem={({ item }) => <TaskRow task={item} onToggle={toggleDone} />}
          ListEmptyComponent={
            error ? undefined : (
              <EmptyState
                image={require("../../../assets/images/empty-schedule.png")}
                caption="free day!"
                message="Nothing planned for this day."
                actionTitle="Plan something"
                onAction={addOnSelectedDay}
              />
            )
          }
        />
      )}
      <AddButton label="Add to this day" onPress={addOnSelectedDay} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  days: { paddingHorizontal: 16, gap: 8, paddingBottom: 8 },
  day: { width: 56, paddingVertical: 8, borderRadius: 16, borderWidth: 2, alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 2 },
  dayTitle: { paddingHorizontal: 16, paddingTop: 4 },
  loading: { marginTop: 32 },
  list: { padding: 16, paddingBottom: 110, gap: 12 },
});

export default ScheduleScreen;
