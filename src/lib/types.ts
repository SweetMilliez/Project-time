/*
 * types.ts
 * Shapes of the rows stored in Supabase (see supabase/supabase-setup.sql).
 */
import type { Category } from "@/theme/categories";

export type TaskKind = "task" | "event";

export type Task = {
  id: string;
  user_id: string;
  title: string;
  notes: string | null;
  category: Category;
  kind: TaskKind;
  due_at: string | null;
  has_time: boolean;
  done: boolean;
  source: "manual" | "voice";
  created_at: string;
};

export type Transcript = {
  id: string;
  user_id: string;
  text: string;
  created_at: string;
};

// What a new task needs before it is saved
export type TaskDraft = {
  title: string;
  notes?: string | null;
  category: Category;
  kind: TaskKind;
  due_at: string | null;
  has_time: boolean;
  source?: "manual" | "voice";
};
