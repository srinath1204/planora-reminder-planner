import type { Category } from "./types.ts";

/**
 * Single source of truth for categories.
 * UI layers render `iconName` (Lucide/Material) with `emoji` as a fallback,
 * so every subcategory has a unique, prominent icon.
 */
export const REMINDER_CATEGORIES: readonly Category[] = [
  { id: "birthday", section: "reminder", label: "Birthday", iconName: "cake", emoji: "🎂", color: "#EC4899", description: "Favourite people's birthdays" },
  { id: "anniversary", section: "reminder", label: "Anniversary", iconName: "heart-handshake", emoji: "💍", color: "#F43F5E", description: "Wedding & special anniversaries" },
  { id: "important-date", section: "reminder", label: "Important Date", iconName: "star", emoji: "⭐", color: "#F59E0B", description: "Any date you must not forget" },
  { id: "bill", section: "reminder", label: "Bills & Payments", iconName: "receipt-indian-rupee", emoji: "💳", color: "#0EA5E9", description: "Electricity, rent, EMI, card bills" },
  { id: "insurance", section: "reminder", label: "Insurance", iconName: "shield-check", emoji: "🛡️", color: "#10B981", description: "Renewal, premium & claim dates" },
  { id: "document", section: "reminder", label: "Documents", iconName: "file-badge", emoji: "📄", color: "#6366F1", description: "Passport, licence, ID expiry" },
  { id: "health", section: "reminder", label: "Health", iconName: "heart-pulse", emoji: "🏥", color: "#EF4444", description: "Check-ups, medicines, vaccines" },
  { id: "vehicle", section: "reminder", label: "Vehicle", iconName: "car", emoji: "🚗", color: "#8B5CF6", description: "Service, PUC, insurance, RC" },
  { id: "subscription", section: "reminder", label: "Subscriptions", iconName: "repeat", emoji: "🔁", color: "#14B8A6", description: "OTT, apps & memberships" },
  { id: "elder-care", section: "reminder", label: "Elder Care", iconName: "hand-heart", emoji: "🧓", color: "#E64980", description: "Elder people's doctor visits, BP/sugar checks & care" },
  { id: "medicine-reminder", section: "reminder", label: "Medicine Reminder", iconName: "alarm-clock", emoji: "💊", color: "#0B7285", description: "Tablet timings — morning, afternoon, night" },
  { id: "buy-medicine", section: "reminder", label: "Buy Medicine", iconName: "shopping-basket", emoji: "🛒", color: "#D9480F", description: "Pharmacy & medical things to buy / refill" },
  { id: "family", section: "reminder", label: "Family & Friends", iconName: "users", emoji: "❤️", color: "#FB7185", description: "People who matter most" },
] as const;

export const PLANNER_CATEGORIES: readonly Category[] = [
  { id: "trip", section: "planner", label: "Trip / Travel", iconName: "plane", emoji: "✈️", color: "#0284C7", description: "Trips with friends & family" },
  { id: "shopping", section: "planner", label: "Buy This Month", iconName: "shopping-bag", emoji: "🛍️", color: "#D946EF", description: "Things to buy, with a budget" },
  { id: "weight-loss", section: "planner", label: "Weight Loss", iconName: "scale", emoji: "⚖️", color: "#16A34A", description: "Day-by-day weight goal" },
  { id: "fitness", section: "planner", label: "Fitness", iconName: "dumbbell", emoji: "🏋️", color: "#EA580C", description: "Workouts & habits" },
  { id: "money-goal", section: "planner", label: "Money Goal", iconName: "target", emoji: "🎯", color: "#059669", description: "Save for a goal, step by step" },
  { id: "home", section: "planner", label: "Home", iconName: "house", emoji: "🏠", color: "#B45309", description: "Home tasks & improvements" },
  { id: "work", section: "planner", label: "Work / Business", iconName: "briefcase", emoji: "💼", color: "#334155", description: "Work & side-business plans" },
  { id: "learning", section: "planner", label: "Learning", iconName: "book-open", emoji: "📚", color: "#7C3AED", description: "Courses & skills" },
  { id: "event", section: "planner", label: "Event / Outing", iconName: "party-popper", emoji: "🎉", color: "#DB2777", description: "Places to go, stops to make" },
  { id: "daily-routine", section: "planner", label: "Daily Routine", iconName: "sunrise", emoji: "🌅", color: "#F59E0B", description: "Morning-to-night routine" },
] as const;

export const ALL_CATEGORIES: readonly Category[] = [
  ...REMINDER_CATEGORIES,
  ...PLANNER_CATEGORIES,
];

export function findCategory(id: string): Category | undefined {
  return ALL_CATEGORIES.find((category) => category.id === id);
}
