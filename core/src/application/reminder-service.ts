import { randomUUID } from "node:crypto";
import type { CreateReminderInput, Reminder } from "../domain/types.ts";
import {
  normaliseAdvanceDays,
  optionalText,
  requireCategory,
  requireText,
  requireValidDate,
} from "../domain/validation.ts";
import type { Repository } from "../infrastructure/repository.ts";
import { sanitiseText } from "../infrastructure/sanitise.ts";
import { daysUntil, isDueWithin, nextOccurrence } from "./scheduling.ts";

export interface UpcomingReminder extends Reminder {
  readonly nextDueAt: string;
  readonly daysUntilDue: number;
}

export class ReminderService {
  readonly #repository: Repository<Reminder>;

  constructor(repository: Repository<Reminder>) {
    this.#repository = repository;
  }

  create(input: CreateReminderInput): Reminder {
    const personName = optionalText(input.personName, "personName", 80);
    const notes = optionalText(input.notes, "notes", 500);
    const reminder: Reminder = {
      id: randomUUID(),
      title: sanitiseText(requireText(input.title, "title")),
      categoryId: requireCategory(input.categoryId, "reminder"),
      ...(personName ? { personName: sanitiseText(personName, 80) } : {}),
      dueAt: requireValidDate(input.dueAt, "dueAt"),
      repeat: input.repeat ?? "none",
      advanceDays: normaliseAdvanceDays(input.advanceDays),
      priority: input.priority ?? "normal",
      ...(notes ? { notes: sanitiseText(notes) } : {}),
      createdAt: new Date().toISOString(),
    };
    return this.#repository.save(reminder);
  }

  list(): Reminder[] {
    return this.#repository.list();
  }

  /** Sorted soonest-first; overdue one-time items stay at the top. */
  upcoming(withinDays = 30, from = new Date()): UpcomingReminder[] {
    return this.#repository
      .list()
      .filter((r) => r.repeat !== "none" || isDueWithin(r.dueAt, r.repeat, withinDays, from)
        || daysUntil(r.dueAt, r.repeat, from) < 0)
      .map((r) => ({
        ...r,
        nextDueAt: nextOccurrence(r.dueAt, r.repeat, from).toISOString(),
        daysUntilDue: daysUntil(r.dueAt, r.repeat, from),
      }))
      .filter((r) => r.daysUntilDue <= withinDays)
      .sort((a, b) => a.daysUntilDue - b.daysUntilDue);
  }

  delete(id: string): boolean {
    return this.#repository.delete(id);
  }
}
