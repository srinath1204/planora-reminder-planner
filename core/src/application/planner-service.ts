import { randomUUID } from "node:crypto";
import type { CreatePlannerInput, PlannerItem } from "../domain/types.ts";
import {
  optionalText,
  requireCategory,
  requireText,
  requireValidDate,
} from "../domain/validation.ts";
import type { Repository } from "../infrastructure/repository.ts";
import { sanitiseText } from "../infrastructure/sanitise.ts";
import { plannerProgress } from "./scheduling.ts";

export interface PlannerWithProgress extends PlannerItem {
  readonly progressPercent: number;
}

export class PlannerService {
  readonly #repository: Repository<PlannerItem>;

  constructor(repository: Repository<PlannerItem>) {
    this.#repository = repository;
  }

  create(input: CreatePlannerInput): PlannerWithProgress {
    const notes = optionalText(input.notes, "notes", 500);
    const item: PlannerItem = {
      id: randomUUID(),
      title: sanitiseText(requireText(input.title, "title")),
      categoryId: requireCategory(input.categoryId, "planner"),
      ...(input.targetDate
        ? { targetDate: requireValidDate(input.targetDate, "targetDate") }
        : {}),
      priority: input.priority ?? "normal",
      ...(notes ? { notes: sanitiseText(notes) } : {}),
      milestones: (input.milestones ?? []).map((m) => ({
        id: randomUUID(),
        title: sanitiseText(requireText(m.title, "milestone title")),
        done: m.done === true,
        ...(m.targetDate
          ? { targetDate: requireValidDate(m.targetDate, "milestone targetDate") }
          : {}),
      })),
      createdAt: new Date().toISOString(),
    };
    return this.withProgress(this.#repository.save(item));
  }

  toggleMilestone(planId: string, milestoneId: string): PlannerWithProgress {
    const plan = this.#repository.getById(planId);
    if (!plan) throw new Error(`Planner item not found: ${planId}`);
    const updated: PlannerItem = {
      ...plan,
      milestones: plan.milestones.map((m) =>
        m.id === milestoneId ? { ...m, done: !m.done } : m,
      ),
    };
    return this.withProgress(this.#repository.save(updated));
  }

  list(): PlannerWithProgress[] {
    return this.#repository.list().map((item) => this.withProgress(item));
  }

  delete(id: string): boolean {
    return this.#repository.delete(id);
  }

  private withProgress(item: PlannerItem): PlannerWithProgress {
    return { ...item, progressPercent: plannerProgress(item.milestones) };
  }
}
