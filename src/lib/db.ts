/*
 * db.ts
 * All database calls for tasks and transcripts in one place.
 * Row level security in Supabase makes sure each user only sees their own rows.
 */
import { supabase } from "./supabase";
import type { Task, TaskDraft, Transcript } from "./types";

function db() {
  if (!supabase) throw new Error("Supabase is not set up. Check your .env file.");
  return supabase;
}

export async function listTasks(): Promise<Task[]> {
  const { data, error } = await db()
    .from("tasks")
    .select("*")
    .order("done", { ascending: true })
    .order("due_at", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Task[];
}

export async function getTask(id: string): Promise<Task> {
  const { data, error } = await db().from("tasks").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Task;
}

export async function createTasks(drafts: TaskDraft[]): Promise<void> {
  if (drafts.length === 0) return;
  const { error } = await db().from("tasks").insert(drafts);
  if (error) throw error;
}

export async function updateTask(id: string, changes: Partial<TaskDraft> & { done?: boolean }): Promise<void> {
  const { error } = await db().from("tasks").update(changes).eq("id", id);
  if (error) throw error;
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await db().from("tasks").delete().eq("id", id);
  if (error) throw error;
}

export async function listTranscripts(): Promise<Transcript[]> {
  const { data, error } = await db()
    .from("transcripts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  return data as Transcript[];
}

export async function saveTranscript(text: string): Promise<void> {
  const { error } = await db().from("transcripts").insert({ text });
  if (error) throw error;
}

export async function deleteTranscript(id: string): Promise<void> {
  const { error } = await db().from("transcripts").delete().eq("id", id);
  if (error) throw error;
}
