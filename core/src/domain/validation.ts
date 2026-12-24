import { findCategory } from "./categories.ts";
import type { Section } from "./types.ts";

export class ValidationError extends Error {
  readonly field: string;
  constructor(field: string, message: string) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

export function requireText(value: unknown, field: string, maxLength = 120): string {
  if (typeof value !== "string") throw new ValidationError(field, `${field} must be text`);
  const cleaned = value.trim().replace(/\s+/g, " ");
  if (cleaned.length === 0) throw new ValidationError(field, `${field} is required`);
  if (cleaned.length > maxLength) {
    throw new ValidationError(field, `${field} must be ${maxLength} characters or less`);
  }
  return cleaned;
}

export function optionalText(
  value: unknown,
  field: string,
  maxLength = 500,
): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  return requireText(value, field, maxLength);
}

export function requireCategory(categoryId: unknown, section: Section): string {
  const id = requireText(categoryId, "categoryId", 60);
  const category = findCategory(id);
  if (!category || category.section !== section) {
    throw new ValidationError("categoryId", `Unknown ${section} category: ${id}`);
  }
  return id;
}

export function requireValidDate(value: unknown, field: string): string {
  const text = requireText(value, field, 40);
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) {
    throw new ValidationError(field, `${field} must be a valid date`);
  }
  return text;
}

/** Normalise advance-reminder offsets: integers 0–90, unique, descending. */
export function normaliseAdvanceDays(input?: readonly number[]): number[] {
  const values = input ?? [7, 3, 1, 0];
  const unique = new Set<number>();
  for (const value of values) {
    if (!Number.isInteger(value) || value < 0 || value > 90) {
      throw new ValidationError("advanceDays", "advanceDays must be integers from 0 to 90");
    }
    unique.add(value);
  }
  return [...unique].sort((a, b) => b - a);
}
