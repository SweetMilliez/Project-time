/*
 * TaskRow.tsx
 * One task or event in a list: check circle (or calendar icon for events), title,
 * category chip and due date. Tapping the circle checks it off, tapping the text opens the edit screen.
 */
import { router } from "expo-router";
import { CalendarBlankIcon, CheckCircleIcon, CircleIcon, ClockIcon, MicrophoneIcon } from "phosphor-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { dueLabel } from "@/lib/dates";
import type { Task } from "@/lib/types";
import AppText from "./AppText";
import CategoryChip from "./CategoryChip";
import Sticker from "./Sticker";

type Props = { task: Task; onToggle: (task: Task) => void };

const TaskRow = ({ task, onToggle }: Props) => {
  const { colors } = useTheme();
  const due = dueLabel(task.due_at, task.has_time);
  const isEvent = task.kind === "event";
  const overdue = !isEvent && !task.done && task.due_at !== null && new Date(task.due_at) < new Date();

  return (
    <Sticker contentStyle={styles.row}>
      {isEvent ? (
        <View style={styles.lead} accessibilityLabel="Event">
          <CalendarBlankIcon size={28} weight="bold" color={colors.primary} />
        </View>
      ) : (
        <Pressable
          onPress={() => onToggle(task)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: task.done }}
          accessibilityLabel={`Mark ${task.title} as ${task.done ? "not done" : "done"}`}
          style={styles.lead}
        >
          {task.done ? (
            <CheckCircleIcon size={30} weight="fill" color={colors.successText} />
          ) : (
            <CircleIcon size={30} weight="bold" color={colors.foreground} />
          )}
        </Pressable>
      )}
      <Pressable
        style={styles.main}
        onPress={() => router.push({ pathname: "/task/[id]", params: { id: task.id } })}
        accessibilityRole="button"
        accessibilityHint="Opens it so you can edit it"
      >
        <AppText variant="bodyStrong" style={task.done && styles.doneText} numberOfLines={2}>
          {task.title}
        </AppText>
        <View style={styles.meta}>
          <CategoryChip category={task.category} small />
          {due && (
            <View style={styles.metaItem}>
              <ClockIcon size={14} weight="bold" color={overdue ? colors.dangerText : colors.mutedText} />
              <AppText variant="caption" tone={overdue ? "danger" : "muted"}>
                {overdue ? `Overdue: ${due}` : due}
              </AppText>
            </View>
          )}
          {task.source === "voice" && (
            <View style={styles.metaItem} accessibilityLabel="Made from a voice note">
              <MicrophoneIcon size={14} weight="bold" color={colors.mutedText} />
            </View>
          )}
        </View>
      </Pressable>
    </Sticker>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", padding: 12, gap: 8 },
  lead: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  main: { flex: 1, gap: 6 },
  doneText: { textDecorationLine: "line-through", opacity: 0.6 },
  meta: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
});

export default TaskRow;
