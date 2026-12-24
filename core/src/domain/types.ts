/** Core domain types. No framework, database or UI code belongs here. */

export type RepeatRule = "none" | "weekly" | "monthly" | "yearly";
export type Priority = "low" | "normal" | "high" | "critical";
export type Section = "reminder" | "planner";

export interface Category {
  readonly id: string;
  readonly section: Section;
  readonly label: string;
  /** Icon name for UI libraries such as Lucide / Material Symbols. */
  readonly iconName: string;
  readonly emoji: string;
  readonly color: string;
  readonly description: string;
}

export interface Reminder {
  readonly id: string;
  readonly title: string;
  readonly categoryId: string;
  readonly personName?: string;
  /** ISO date (YYYY-MM-DD) or full ISO timestamp. */
  readonly dueAt: string;
  readonly repeat: RepeatRule;
  /** Days before dueAt to notify, e.g. [7, 3, 1, 0]. */
  readonly advanceDays: readonly number[];
  readonly priority: Priority;
  readonly notes?: string;
  readonly createdAt: string;
}

export interface PlannerMilestone {
  readonly id: string;
  readonly title: string;
  readonly done: boolean;
  readonly targetDate?: string;
}

export interface PlannerItem {
  readonly id: string;
  readonly title: string;
  readonly categoryId: string;
  readonly targetDate?: string;
  readonly priority: Priority;
  readonly notes?: string;
  readonly milestones: readonly PlannerMilestone[];
  readonly createdAt: string;
}

export interface CreateReminderInput {
  title: string;
  categoryId: string;
  dueAt: string;
  personName?: string;
  repeat?: RepeatRule;
  advanceDays?: readonly number[];
  priority?: Priority;
  notes?: string;
}

export interface CreatePlannerInput {
  title: string;
  categoryId: string;
  targetDate?: string;
  priority?: Priority;
  notes?: string;
  milestones?: readonly Omit<PlannerMilestone, "id">[];
}
