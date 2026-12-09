/*
 * task/new.tsx
 * Add task screen (stack screen). If the Schedule tab sends a date, the "When" field starts with it.
 */
import { router, useLocalSearchParams } from "expo-router";
import Screen from "@/components/Screen";
import TaskEditor from "@/components/TaskEditor";
import { editableWhen } from "@/lib/dates";
import { createTasks } from "@/lib/db";

const NewTask = () => {
  const { date } = useLocalSearchParams<{ date?: string }>();
  return (
    <Screen title="New task" back>
      <TaskEditor
        saveTitle="Save"
        defaults={{ title: "", notes: "", category: "other", kind: "task", when: date ? editableWhen(date, false) : "" }}
        onSave={async (draft) => {
          await createTasks([{ ...draft, source: "manual" }]);
          router.back();
        }}
      />
    </Screen>
  );
};

export default NewTask;
