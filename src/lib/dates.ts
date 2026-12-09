/*
 * dates.ts
 * Small date helpers for labels like "Today", "Tomorrow" and "Fri, Dec 11 at 3:00 PM".
 */
export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function dayLabel(d: Date, today = new Date()): string {
  if (sameDay(d, today)) return "Today";
  if (sameDay(d, addDays(today, 1))) return "Tomorrow";
  if (sameDay(d, addDays(today, -1))) return "Yesterday";
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export function timeLabel(d: Date): string {
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

export function dueLabel(due_at: string | null, has_time: boolean): string | null {
  if (!due_at) return null;
  const d = new Date(due_at);
  return has_time ? `${dayLabel(d)} at ${timeLabel(d)}` : dayLabel(d);
}

// Text for the "When" field when editing, written so parseWhen() can read it back
export function editableWhen(due_at: string | null, has_time: boolean): string {
  if (!due_at) return "";
  const d = new Date(due_at);
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return has_time ? `${date} at ${d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}` : date;
}
