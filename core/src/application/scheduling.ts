import type { RepeatRule } from "../domain/types.ts";

const DAY_MS = 24 * 60 * 60 * 1000;

function atStartOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function addMonths(date: Date, months: number): Date {
  const copy = new Date(date);
  const day = copy.getDate();
  copy.setDate(1);
  copy.setMonth(copy.getMonth() + months);
  // Clamp e.g. Jan 31 + 1 month -> Feb 28/29 instead of Mar 3.
  const lastDay = new Date(copy.getFullYear(), copy.getMonth() + 1, 0).getDate();
  copy.setDate(Math.min(day, lastDay));
  return copy;
}

/**
 * Next occurrence on/after `from`. For "none", returns the date itself
 * (even if past, so overdue items stay visible instead of disappearing).
 */
export function nextOccurrence(dueAt: string, repeat: RepeatRule, from = new Date()): Date {
  const due = new Date(dueAt);
  if (Number.isNaN(due.getTime())) throw new RangeError(`Invalid date: ${dueAt}`);
  if (repeat === "none" || atStartOfDay(due) >= atStartOfDay(from)) return due;

  let next = new Date(due);
  // Bounded loop: protects against pathological inputs.
  for (let guard = 0; guard < 10_000; guard += 1) {
    if (repeat === "weekly") next = new Date(next.getTime() + 7 * DAY_MS);
    else if (repeat === "monthly") next = addMonths(next, 1);
    else next = addMonths(next, 12); // yearly (also handles Feb 29 -> Feb 28)
    if (atStartOfDay(next) >= atStartOfDay(from)) return next;
  }
  throw new RangeError("Could not compute next occurrence");
}

export function daysUntil(dueAt: string, repeat: RepeatRule, from = new Date()): number {
  const diff = atStartOfDay(nextOccurrence(dueAt, repeat, from)).getTime()
    - atStartOfDay(from).getTime();
  return Math.round(diff / DAY_MS);
}

/** Exact dates on which advance notifications should fire. */
export function advanceReminderDates(
  dueAt: string,
  repeat: RepeatRule,
  advanceDays: readonly number[],
  from = new Date(),
): Date[] {
  const occurrence = nextOccurrence(dueAt, repeat, from);
  return advanceDays
    .map((days) => new Date(occurrence.getTime() - days * DAY_MS))
    .sort((a, b) => a.getTime() - b.getTime());
}

export function isDueWithin(
  dueAt: string,
  repeat: RepeatRule,
  withinDays: number,
  from = new Date(),
): boolean {
  const days = daysUntil(dueAt, repeat, from);
  return days >= 0 && days <= withinDays;
}

export function plannerProgress(milestones: readonly { done: boolean }[]): number {
  if (milestones.length === 0) return 0;
  const done = milestones.filter((m) => m.done).length;
  return Math.round((done / milestones.length) * 100);
}
