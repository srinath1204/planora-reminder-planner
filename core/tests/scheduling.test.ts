import assert from "node:assert/strict";
import test from "node:test";
import {
  advanceReminderDates,
  daysUntil,
  nextOccurrence,
  plannerProgress,
} from "../src/application/scheduling.ts";

test("yearly birthday rolls to next year", () => {
  const next = nextOccurrence("2020-01-15", "yearly", new Date("2026-12-24"));
  assert.equal(next.toISOString().slice(0, 10), "2027-01-15");
  assert.equal(daysUntil("2020-01-15", "yearly", new Date("2026-12-24")), 22);
});

test("monthly clamps Jan 31 to Feb 28", () => {
  const next = nextOccurrence("2027-01-31", "monthly", new Date("2027-02-01"));
  assert.equal(next.getMonth(), 1);
  assert.equal(next.getDate(), 28);
});

test("weekly advances by 7 days", () => {
  const next = nextOccurrence("2026-12-20", "weekly", new Date("2026-12-24"));
  assert.equal(next.toISOString().slice(0, 10), "2026-12-27");
});

test("advance reminder dates are before the due date", () => {
  const dates = advanceReminderDates(
    "2027-01-15", "yearly", [7, 1, 0], new Date("2026-12-24"),
  ).map((d) => d.toISOString().slice(0, 10));
  assert.deepEqual(dates, ["2027-01-08", "2027-01-14", "2027-01-15"]);
});

test("planner progress", () => {
  assert.equal(plannerProgress([]), 0);
  assert.equal(plannerProgress([{ done: true }, { done: false }]), 50);
});
