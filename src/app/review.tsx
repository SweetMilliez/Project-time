/*
 * review.tsx
 * Transcript review (confirm tasks). Input: the notes text from the Record screen.
 * Processing: parseNotesToDrafts() splits it into tasks and events and finds the dates.
 * The user picks which ones to keep, fixes titles, category and type.
 * Output: the picked items are saved as tasks, the note is saved, then the user goes to Tasks.
 */
import { router, useLocalSearchParams } from "expo-router";
import { CalendarBlankIcon, CheckSquareIcon, ClockIcon } from "phosphor-react-native";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import AppText from "@/components/AppText";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import ErrorBox from "@/components/ErrorBox";
import Screen from "@/components/Screen";
import Sticker from "@/components/Sticker";
import { useTheme } from "@/context/ThemeContext";
import { dueLabel } from "@/lib/dates";
import { createTasks, saveTranscript } from "@/lib/db";
import { parseNotesToDrafts } from "@/lib/parseTasks";
import type { TaskDraft } from "@/lib/types";
import { categoryList } from "@/theme/categories";
import { fonts } from "@/theme/tokens";

type Row = TaskDraft & { key: string; keep: boolean };

const Review = () => {
  const { colors } = useTheme();
  const { text = "" } = useLocalSearchParams<{ text?: string }>();
  const initial = useMemo<Row[]>(
    () => parseNotesToDrafts(text).map((d, i) => ({ ...d, key: String(i), keep: true })),
    [text],
  );
  const [rows, setRows] = useState<Row[]>(initial);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: string, changes: Partial<Row>) => setRows((list) => list.map((r) => (r.key === key ? { ...r, ...changes } : r)));
  const picked = rows.filter((r) => r.keep && r.title.trim().length > 1);

  const save = async () => {
    setIsSaving(true);
    setError(null);
    try {
      await createTasks(picked.map(({ key: _key, keep: _keep, ...draft }) => ({ ...draft, title: draft.title.trim() })));
      await saveTranscript(text);
      router.dismissTo("/tasks");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save. Check your internet and try again.");
      setIsSaving(false);
    }
  };

  return (
    <Screen title="Review tasks" back>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <AppText tone="muted">
          PlanX found {rows.length} {rows.length === 1 ? "item" : "items"} in your notes. Untick anything you don{"’"}t want, and fix
          names or categories before saving.
        </AppText>

        {rows.length === 0 && <ErrorBox message="No tasks found. Go back and add a little more detail, like what and when." />}

        {rows.map((row) => {
          const due = dueLabel(row.due_at, row.has_time);
          return (
            <Sticker key={row.key} fill={row.keep ? colors.surface : colors.surfaceAlt} contentStyle={styles.card}>
              <View style={styles.top}>
                <Pressable
                  onPress={() => update(row.key, { keep: !row.keep })}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: row.keep }}
                  accessibilityLabel={`Keep ${row.title}`}
                  style={[styles.check, { borderColor: colors.border, backgroundColor: row.keep ? colors.primary : "transparent" }]}
                >
                  {row.keep && <AppText variant="bodyStrong" color={colors.onPrimary}>{"✓"}</AppText>}
                </Pressable>
                <TextInput
                  value={row.title}
                  onChangeText={(t) => update(row.key, { title: t })}
                  accessibilityLabel="Task name"
                  style={[styles.title, { color: colors.foreground, borderColor: colors.border }]}
                  multiline
                />
              </View>
              <View style={styles.metaRow}>
                <Pressable
                  onPress={() => update(row.key, { kind: row.kind === "task" ? "event" : "task" })}
                  accessibilityRole="button"
                  accessibilityLabel={`Type: ${row.kind === "task" ? "to-do" : "event"}. Tap to change`}
                  style={[styles.kind, { borderColor: colors.border }]}
                >
                  {row.kind === "task" ? (
                    <CheckSquareIcon size={16} weight="bold" color={colors.foreground} />
                  ) : (
                    <CalendarBlankIcon size={16} weight="bold" color={colors.foreground} />
                  )}
                  <AppText variant="caption">{row.kind === "task" ? "To-do" : "Event"}</AppText>
                </Pressable>
                {due ? (
                  <View style={styles.due}>
                    <ClockIcon size={14} weight="bold" color={colors.mutedText} />
                    <AppText variant="caption" tone="muted">
                      {due}
                    </AppText>
                  </View>
                ) : (
                  <AppText variant="caption" tone="muted">
                    No date
                  </AppText>
                )}
              </View>
              <View style={styles.chips}>
                {categoryList.map((c) => (
                  <CategoryChip key={c} category={c} small selected={row.category === c} onPress={() => update(row.key, { category: c })} />
                ))}
              </View>
            </Sticker>
          );
        })}

        {error && <ErrorBox message={error} />}
        <Button
          title={picked.length === 1 ? "Save 1 item" : `Save ${picked.length} items`}
          onPress={save}
          loading={isSaving}
          disabled={picked.length === 0}
        />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, gap: 14, paddingBottom: 40 },
  card: { padding: 12, gap: 10 },
  top: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  check: { width: 32, height: 32, borderRadius: 8, borderWidth: 2, alignItems: "center", justifyContent: "center", marginTop: 6 },
  title: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 16, borderBottomWidth: 1, paddingVertical: 6 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 10, flexWrap: "wrap" },
  kind: { flexDirection: "row", alignItems: "center", gap: 4, borderWidth: 2, borderRadius: 999, paddingHorizontal: 10, minHeight: 32 },
  due: { flexDirection: "row", alignItems: "center", gap: 4 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
});

export default Review;
