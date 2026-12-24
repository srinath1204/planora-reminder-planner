import { PlannerService } from "./application/planner-service.ts";
import { ReminderService } from "./application/reminder-service.ts";
import { advanceReminderDates } from "./application/scheduling.ts";
import { findCategory } from "./domain/categories.ts";
import type { PlannerItem, Reminder } from "./domain/types.ts";
import { decryptText, encryptText } from "./infrastructure/crypto.ts";
import { InMemoryRepository } from "./infrastructure/repository.ts";

const reminders = new ReminderService(new InMemoryRepository<Reminder>());
const planner = new PlannerService(new InMemoryRepository<PlannerItem>());

const birthday = reminders.create({
  title: "Amma's birthday",
  categoryId: "birthday",
  personName: "Amma",
  dueAt: "2027-01-15",
  repeat: "yearly",
  advanceDays: [7, 3, 1, 0],
  priority: "high",
});
reminders.create({
  title: "Health insurance renewal",
  categoryId: "insurance",
  dueAt: "2027-02-01",
  repeat: "yearly",
  advanceDays: [30, 15, 7, 1],
  priority: "critical",
});
reminders.create({
  title: "Electricity bill",
  categoryId: "bill",
  dueAt: "2027-01-05",
  repeat: "monthly",
  advanceDays: [3, 1, 0],
});

const weightPlan = planner.create({
  title: "Lose 10 kg in 3 months",
  categoryId: "weight-loss",
  targetDate: "2027-03-24",
  priority: "high",
  milestones: [
    { title: "30-minute walk daily (week 1)", done: true },
    { title: "Weigh in every Monday", done: false },
    { title: "First 3-4 kg in month 1", done: false },
  ],
});
planner.create({
  title: "Trip with friends",
  categoryId: "trip",
  milestones: [
    { title: "Pick dates", done: false },
    { title: "Book stay", done: false },
  ],
});

console.log("🔔 Upcoming reminders (next 60 days)");
for (const item of reminders.upcoming(60, new Date("2026-12-24"))) {
  const category = findCategory(item.categoryId);
  console.log(
    `${category?.emoji ?? "•"} ${item.title} — in ${item.daysUntilDue} day(s)`,
  );
}

console.log("\n📅 Advance alerts for the birthday:");
for (const date of advanceReminderDates(birthday.dueAt, birthday.repeat, birthday.advanceDays, new Date("2026-12-24"))) {
  console.log(`  ${date.toISOString().slice(0, 10)}`);
}

console.log("\n🗂️ Planner");
for (const plan of planner.list()) {
  const category = findCategory(plan.categoryId);
  console.log(`${category?.emoji ?? "•"} ${plan.title} — ${plan.progressPercent}%`);
}
console.log(`Weight plan progress: ${weightPlan.progressPercent}%`);

// Sensitive notes can be encrypted at rest with a user passphrase.
const sealed = encryptText("Policy no. stored privately", "demo-passphrase-change-me");
console.log("\n🔐 Encrypted note round-trip:", decryptText(sealed, "demo-passphrase-change-me"));
