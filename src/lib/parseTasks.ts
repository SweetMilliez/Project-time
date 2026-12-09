/*
 * parseTasks.ts
 * Turns spoken or typed notes into task drafts.
 * Input: a block of text, for example "Meeting with Sam Friday at 3pm. Finish the report by Monday".
 * Processing: splits the text into sentences, finds dates and times with chrono-node,
 *   removes the date words from the title, and guesses if it is an event (meeting) or a task.
 * Output: a list of TaskDraft objects the user can review before saving.
 */
import * as chrono from "chrono-node";
import type { TaskDraft } from "./types";
import type { Category } from "@/theme/categories";

// Words that make a line an event on the schedule and not a plain to-do
const EVENT_WORDS = /\b(meeting|meet|appointment|class|lecture|interview|lunch|dinner|party|session|standup|stand-up)\b/i;

// Simple keyword guesses for the category chip. The user can change it on the review screen
const CATEGORY_WORDS: [Category, RegExp][] = [
  ["school", /\b(class|lecture|assignment|homework|exam|quiz|study|project|essay|lab|sait|professor|instructor)\b/i],
  ["work", /\b(work|shift|boss|client|report|email|meeting|interview|invoice)\b/i],
  ["health", /\b(doctor|dentist|gym|workout|run|medicine|appointment|therapy)\b/i],
  ["personal", /\b(mom|dad|family|friend|birthday|groceries|clean|laundry|call)\b/i],
];

// Phrases people say before a task that we do not want in the title
const FILLER = /^(and then|then|also|and|so|okay|ok|um|uh|i need to|i have to|i've got to|i gotta|need to|have to|remember to|don't forget to|reminder to|we need to|we have to)\s+/i;

function splitIntoLines(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    // split on sentence ends, commas, new lines, and spoken joiners like "and then" / "also"
    .split(/[.!?;,\n]+|\s+(?:and then|also|after that)\s+/i)
    .map((line) => line.trim())
    .filter((line) => line.length > 2);
}

function cleanTitle(raw: string): string {
  let title = raw.trim();
  // remove filler words, more than once if needed ("okay so I need to ...")
  for (let i = 0; i < 3; i++) title = title.replace(FILLER, "");
  // remove words left hanging after the date was cut out ("by", "on", "at")
  title = title.replace(/\s+(by|on|at|for|due|before|this|next)\s*$/i, "");
  title = title.replace(/\s+([,.])/g, "$1").replace(/\s{2,}/g, " ").trim();
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function guessCategory(line: string): Category {
  for (const [category, words] of CATEGORY_WORDS) if (words.test(line)) return category;
  return "other";
}

export function parseNotesToDrafts(text: string, now = new Date()): TaskDraft[] {
  const drafts: TaskDraft[] = [];
  for (const line of splitIntoLines(text)) {
    const found = chrono.parse(line, now, { forwardDate: true })[0];
    let title = line;
    let due_at: string | null = null;
    let has_time = false;
    if (found) {
      const date = found.start.date();
      has_time = found.start.isCertain("hour");
      // Without a time we save the date at noon so time zones do not move it to another day
      if (!has_time) date.setHours(12, 0, 0, 0);
      due_at = date.toISOString();
      title = (line.slice(0, found.index) + " " + line.slice(found.index + found.text.length)).trim();
    }
    title = cleanTitle(title);
    if (!title) continue;
    drafts.push({
      title,
      category: guessCategory(line),
      kind: EVENT_WORDS.test(line) ? "event" : "task",
      due_at,
      has_time,
      source: "voice",
    });
  }
  return drafts;
}

// Used by the Add/Edit task form: "tomorrow 3pm" -> a date
export function parseWhen(text: string, now = new Date()): { due_at: string | null; has_time: boolean } {
  const found = chrono.parse(text, now, { forwardDate: true })[0];
  if (!found) return { due_at: null, has_time: false };
  const date = found.start.date();
  const has_time = found.start.isCertain("hour");
  if (!has_time) date.setHours(12, 0, 0, 0);
  return { due_at: date.toISOString(), has_time };
}
