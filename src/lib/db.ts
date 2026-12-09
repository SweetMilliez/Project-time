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

// Supabase returns plain error objects, not Error instances. Turn them into a real Error
// so screens can show the actual message (for example a missing table or a blocked policy).
function fail(error: { message: string; code?: string }): never {
  throw new Error(error.code ? `${error.message} (${error.code})` : error.message);
}

export async function listTasks(): Promise<Task[]> {
  const { data, error } = await db()
    .from("tasks")
    .select("*")
    .order("done", { ascending: true })
    .order("due_at", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (error) fail(error);
  return data as Task[];
}

export async function getTask(id: string): Promise<Task> {
  const { data, error } = await db().from("tasks").select("*").eq("id", id).single();
  if (error) fail(error);
  return data as Task;
}

export async function createTasks(drafts: TaskDraft[]): Promise<void> {
  if (drafts.length === 0) return;
  const { error } = await db().from("tasks").insert(drafts);
  if (error) fail(error);
}

export async function updateTask(id: string, changes: Partial<TaskDraft> & { done?: boolean }): Promise<void> {
  const { error } = await db().from("tasks").update(changes).eq("id", id);
  if (error) fail(error);
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await db().from("tasks").delete().eq("id", id);
  if (error) fail(error);
}

export async function listTranscripts(): Promise<Transcript[]> {
  const { data, error } = await db()
    .from("transcripts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) fail(error);
  return data as Transcript[];
}

export async function saveTranscript(text: string): Promise<void> {
  const { error } = await db().from("transcripts").insert({ text });
  if (error) fail(error);
}

export async function deleteTranscript(id: string): Promise<void> {
  const { error } = await db().from("transcripts").delete().eq("id", id);
  if (error) fail(error);
}
