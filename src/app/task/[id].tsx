/*
 * task/[id].tsx
 * Edit task screen. Loads the task by id (four UI states), saves changes, or deletes it after asking.
 */
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, View } from "react-native";
import ErrorBox from "@/components/ErrorBox";
import Screen from "@/components/Screen";
import TaskEditor from "@/components/TaskEditor";
import { useTheme } from "@/context/ThemeContext";
import { editableWhen } from "@/lib/dates";
import { deleteTask, getTask, updateTask } from "@/lib/db";
import type { Task } from "@/lib/types";

const EditTask = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Load the task. "active" stops a late answer from updating a screen that was closed
  useEffect(() => {
    let active = true;
    getTask(id)
      .then((t) => active && setTask(t))
      .catch((e) => active && setError(e instanceof Error ? e.message : "Could not load this task."))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, [id, attempt]);

  const retry = () => {
    setIsLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  };

  const confirmDelete = () => {
    Alert.alert("Delete this?", "This can't be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTask(id);
            router.back();
          } catch {
            setError("Could not delete it. Check your internet and try again.");
          }
        },
      },
    ]);
  };

  return (
    <Screen title={task?.kind === "event" ? "Edit event" : "Edit task"} back>
      {isLoading ? (
        <ActivityIndicator color={colors.primary} size="large" style={styles.loading} />
      ) : error || !task ? (
        <View style={styles.pad}>
          <ErrorBox message={error ?? "Task not found."} onRetry={retry} />
        </View>
      ) : (
        <TaskEditor
          saveTitle="Save changes"
          defaults={{
            title: task.title,
            notes: task.notes ?? "",
            category: task.category,
            kind: task.kind,
            when: editableWhen(task.due_at, task.has_time),
          }}
          onSave={async (draft) => {
            await updateTask(id, draft);
            router.back();
          }}
          onDelete={confirmDelete}
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  loading: { marginTop: 32 },
  pad: { padding: 16 },
});

export default EditTask;
