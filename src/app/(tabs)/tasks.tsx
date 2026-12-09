/*
 * tasks.tsx (Tasks tab)
 * All to-dos with a To do / Done / All filter. Handles the four UI states
 * (loading, error, empty, data). Check off a task with the circle, tap it to edit,
 * and add a new one with the Lime button.
 */
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, View } from "react-native";
import AddButton from "@/components/AddButton";
import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import ErrorBox from "@/components/ErrorBox";
import Screen from "@/components/Screen";
import TaskRow from "@/components/TaskRow";
import { useTheme } from "@/context/ThemeContext";
import type { Task } from "@/lib/types";
import { useTasks } from "@/lib/useTasks";

type Filter = "todo" | "done" | "all";
const FILTERS: { key: Filter; label: string }[] = [
  { key: "todo", label: "To do" },
  { key: "done", label: "Done" },
  { key: "all", label: "All" },
];

const matches = (task: Task, filter: Filter) => (filter === "all" ? true : filter === "done" ? task.done : !task.done);

const TasksScreen = () => {
  const { colors } = useTheme();
  const { tasks, isLoading, isRefreshing, error, reload, toggleDone } = useTasks();
  const [filter, setFilter] = useState<Filter>("todo");

  const todos = tasks.filter((t) => t.kind === "task");
  const shown = todos.filter((t) => matches(t, filter));

  return (
    <Screen title="Tasks">
      <View style={styles.filters} accessibilityRole="tablist">
        {FILTERS.map((f) => {
          const active = f.key === filter;
          return (
            <Pressable
              key={f.key}
              onPress={() => setFilter(f.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[styles.filter, { borderColor: colors.border, backgroundColor: active ? colors.primary : "transparent" }]}
            >
              <AppText variant="caption" color={active ? colors.onPrimary : colors.foreground}>
                {f.label} ({todos.filter((t) => matches(t, f.key)).length})
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {isLoading ? (
        <ActivityIndicator color={colors.primary} size="large" style={styles.loading} />
      ) : (
        <FlatList
          data={shown}
          keyExtractor={(t) => t.id}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={reload} tintColor={colors.primary} />}
          ListHeaderComponent={error ? <ErrorBox message={error} onRetry={reload} /> : undefined}
          renderItem={({ item }) => <TaskRow task={item} onToggle={toggleDone} />}
          ListEmptyComponent={
            error ? undefined : filter === "done" ? (
              <EmptyState image={require("../../../assets/images/empty-tasks.png")} caption="nothing done yet" message="Tasks you check off show up here." />
            ) : (
              <EmptyState
                image={require("../../../assets/images/empty-tasks.png")}
                caption="all clear!"
                message="No tasks yet. Add one, or say them out loud on the Record tab."
                actionTitle="Add a task"
                onAction={() => router.push("/task/new")}
              />
            )
          }
        />
      )}
      <AddButton onPress={() => router.push("/task/new")} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  filters: { flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
  filter: { minHeight: 40, paddingHorizontal: 16, borderRadius: 999, borderWidth: 2, justifyContent: "center" },
  loading: { marginTop: 32 },
  list: { padding: 16, paddingBottom: 110, gap: 12 },
});

export default TasksScreen;
