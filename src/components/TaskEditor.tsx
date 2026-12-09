/*
 * TaskEditor.tsx
 * The Add/Edit task form (React Hook Form + Zod), shared by task/new and task/[id].
 * Inputs: title, task or event, category, "when" in plain words (like "tomorrow 3pm"), notes.
 * Processing: Zod checks the fields and parseWhen() turns the "when" words into a date.
 * Output: calls onSave with a TaskDraft. Shows a live preview of the date it understood.
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarBlankIcon, CheckSquareIcon } from "phosphor-react-native";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { dueLabel } from "@/lib/dates";
import { parseWhen } from "@/lib/parseTasks";
import type { TaskDraft } from "@/lib/types";
import { taskSchema, type TaskForm } from "@/schemas/task";
import { categoryList } from "@/theme/categories";
import AppText from "./AppText";
import Button from "./Button";
import CategoryChip from "./CategoryChip";
import ErrorBox from "./ErrorBox";
import TextField from "./TextField";

const QUICK_WHEN = ["Today", "Tomorrow", "Next Monday", "Clear"];

type Props = {
  defaults: TaskForm;
  saveTitle: string;
  onSave: (draft: TaskDraft) => Promise<void>;
  onDelete?: () => void;
};

const TaskEditor = ({ defaults, saveTitle, onSave, onDelete }: Props) => {
  const { colors } = useTheme();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TaskForm>({ resolver: zodResolver(taskSchema), defaultValues: defaults, mode: "onSubmit" });

  const when = useWatch({ control, name: "when" }) ?? "";
  const parsed = when.trim() ? parseWhen(when) : null;
  const preview = parsed ? dueLabel(parsed.due_at, parsed.has_time) : null;

  const onSubmit = async (values: TaskForm) => {
    const whenText = values.when?.trim() ?? "";
    const due = whenText ? parseWhen(whenText) : { due_at: null, has_time: false };
    if (whenText && !due.due_at) {
      setError("when", { message: 'Could not read that date. Try "tomorrow 3pm" or "Dec 12".' });
      return;
    }
    setServerError(null);
    try {
      await onSave({
        title: values.title,
        notes: values.notes?.trim() || null,
        category: values.category,
        kind: values.kind,
        due_at: due.due_at,
        has_time: due.has_time,
      });
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Could not save. Try again.");
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField label="What is it?" value={value} onChangeText={onChange} onBlur={onBlur} placeholder="Finish the lab report" error={errors.title?.message} />
          )}
        />

        {/* Task or event */}
        <View style={styles.group}>
          <AppText variant="bodyStrong">Type</AppText>
          <Controller
            control={control}
            name="kind"
            render={({ field: { onChange, value } }) => (
              <View style={styles.row} accessibilityRole="radiogroup">
                {(["task", "event"] as const).map((k) => {
                  const active = value === k;
                  const Icon = k === "task" ? CheckSquareIcon : CalendarBlankIcon;
                  return (
                    <Pressable
                      key={k}
                      onPress={() => onChange(k)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: active }}
                      style={[styles.toggle, { borderColor: colors.border, backgroundColor: active ? colors.primary : "transparent" }]}
                    >
                      <Icon size={20} weight="bold" color={active ? colors.onPrimary : colors.foreground} />
                      <AppText variant="bodyStrong" color={active ? colors.onPrimary : colors.foreground}>
                        {k === "task" ? "To-do" : "Event / meeting"}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            )}
          />
        </View>

        {/* Category */}
        <View style={styles.group}>
          <AppText variant="bodyStrong">Category</AppText>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <View style={styles.wrapRow} accessibilityRole="radiogroup">
                {categoryList.map((c) => (
                  <CategoryChip key={c} category={c} selected={value === c} onPress={() => onChange(c)} />
                ))}
              </View>
            )}
          />
        </View>

        {/* When, in plain words */}
        <Controller
          control={control}
          name="when"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="When (optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="tomorrow 3pm, Friday, Dec 12"
              error={errors.when?.message}
              hint={preview ? `Got it: ${preview}` : when.trim() ? "Could not read that date yet" : "Type it the way you would say it"}
            />
          )}
        />
        <View style={styles.wrapRow}>
          {QUICK_WHEN.map((q) => (
            <Pressable
              key={q}
              onPress={() => setValue("when", q === "Clear" ? "" : q)}
              accessibilityRole="button"
              style={[styles.quick, { borderColor: colors.border }]}
            >
              <AppText variant="caption">{q}</AppText>
            </Pressable>
          ))}
        </View>

        <Controller
          control={control}
          name="notes"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField label="Notes (optional)" value={value} onChangeText={onChange} onBlur={onBlur} multiline placeholder="Anything to remember" error={errors.notes?.message} />
          )}
        />

        {serverError && <ErrorBox message={serverError} />}
        <Button title={saveTitle} onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
        {onDelete && <Button title="Delete" variant="ghost" onPress={onDelete} />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  form: { padding: 16, gap: 18, paddingBottom: 40 },
  group: { gap: 8 },
  row: { flexDirection: "row", gap: 8 },
  wrapRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  toggle: {
    flex: 1,
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 8,
  },
  quick: { minHeight: 36, paddingHorizontal: 12, borderRadius: 999, borderWidth: 2, justifyContent: "center" },
});

export default TaskEditor;
