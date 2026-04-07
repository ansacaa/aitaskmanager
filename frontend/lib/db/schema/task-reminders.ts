import {
  pgTable,
  pgEnum,
  uuid,
  integer,
  time,
  date,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { tasks } from "./tasks";

export const reminderTypeEnum = pgEnum("reminder_type", [
  "daily_priority",
  "resume_task",
  "deadline_warning",
  "planning_prompt",
]);

export const scheduleTypeEnum = pgEnum("schedule_type", [
  "daily",
  "weekly",
  "custom",
]);

export const taskReminders = pgTable("task_reminders", {
  id: uuid("id").primaryKey().defaultRandom(),
  taskId: uuid("task_id")
    .notNull()
    .references(() => tasks.id, { onDelete: "cascade" }),
  type: reminderTypeEnum("type").notNull(),
  scheduleType: scheduleTypeEnum("schedule_type").notNull(),
  dayOfWeek: integer("day_of_week"), // 0 = Sunday … 6 = Saturday
  timeOfDay: time("time_of_day").notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  enabled: boolean("enabled").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type TaskReminder = typeof taskReminders.$inferSelect;
export type NewTaskReminder = typeof taskReminders.$inferInsert;
