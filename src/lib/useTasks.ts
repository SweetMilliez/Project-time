/*
 * useTasks.ts
 * Loads the user's tasks every time a screen comes into view (Week 10 four UI states:
 * isLoading, error, empty, data) and checks tasks off with an optimistic update.
 */
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { listTasks, updateTask } from "./db";
import type { Task } from "./types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadedOnce = useRef(false);

  const reload = useCallback(async () => {
    // Show the big spinner the first time, and the pull-to-refresh spinner after that
    if (loadedOnce.current) setIsRefreshing(true);
    try {
      setError(null);
      setTasks(await listTasks());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load your tasks.");
    } finally {
      loadedOnce.current = true;
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  // Update the list right away, then save. If saving fails, put it back and show an error.
  const toggleDone = async (task: Task) => {
    setTasks((list) => list.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)));
    try {
      await updateTask(task.id, { done: !task.done });
    } catch {
      setTasks((list) => list.map((t) => (t.id === task.id ? { ...t, done: task.done } : t)));
      setError("Could not save that change. Check your internet and try again.");
    }
  };

  return { tasks, isLoading, isRefreshing, error, reload, toggleDone };
}
