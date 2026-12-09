/*
 * task.ts (schemas)
 * Zod rules for the Add/Edit task form.
 */
import { z } from "zod";
import { categoryList, type Category } from "@/theme/categories";

export const taskSchema = z.object({
  title: z.string().trim().min(2, "Give it a name (2 characters or more).").max(120, "Keep it under 120 characters."),
  notes: z.string().trim().max(1000, "Notes are too long.").optional(),
  category: z.enum(categoryList as [Category, ...Category[]]),
  kind: z.enum(["task", "event"]),
  when: z.string().trim().optional(),
});

export type TaskForm = z.infer<typeof taskSchema>;
