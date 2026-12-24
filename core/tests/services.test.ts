import assert from "node:assert/strict";
import test from "node:test";
import { PlannerService } from "../src/application/planner-service.ts";
import { ReminderService } from "../src/application/reminder-service.ts";
import { ALL_CATEGORIES } from "../src/domain/categories.ts";
import type { PlannerItem, Reminder } from "../src/domain/types.ts";
import { InMemoryRepository } from "../src/infrastructure/repository.ts";
import { escapeHtml } from "../src/infrastructure/sanitise.ts";

test("every category has a unique icon", () => {
  const icons = ALL_CATEGORIES.map((c) => c.iconName);
  assert.equal(new Set(icons).size, icons.length);
  assert.equal(ALL_CATEGORIES.length, 23);
});

test("reminder service validates category and sorts upcoming", () => {
  const service = new ReminderService(new InMemoryRepository<Reminder>());
  assert.throws(() =>
    service.create({ title: "X", categoryId: "trip", dueAt: "2027-01-01" }),
  );
  service.create({ title: "Later", categoryId: "bill", dueAt: "2027-01-20" });
  service.create({ title: "Soon", categoryId: "birthday", dueAt: "2026-12-26" });
  const upcoming = service.upcoming(30, new Date("2026-12-24"));
  assert.deepEqual(upcoming.map((r) => r.title), ["Soon", "Later"]);
});

test("planner milestones drive progress", () => {
  const service = new PlannerService(new InMemoryRepository<PlannerItem>());
  const plan = service.create({
    title: "Lose 10 kg",
    categoryId: "weight-loss",
    milestones: [
      { title: "Walk daily", done: true },
      { title: "Weigh in Monday", done: false },
    ],
  });
  assert.equal(plan.progressPercent, 50);
  const second = plan.milestones[1];
  assert.ok(second);
  assert.equal(service.toggleMilestone(plan.id, second.id).progressPercent, 100);
});

test("escapeHtml neutralises markup", () => {
  assert.equal(escapeHtml('<script>"x"</script>'), "&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
});
