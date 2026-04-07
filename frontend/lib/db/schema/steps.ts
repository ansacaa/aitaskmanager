import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { tasks } from "./tasks";

export const stepStatusEnum = pgEnum("step_status", [
  "pending",
  "in_progress",
  "completed",
  "skipped",
]);

export const steps = pgTable("steps", {
  id: uuid("id").primaryKey().defaultRandom(),
  taskId: uuid("task_id")
    .notNull()
    .references(() => tasks.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  status: stepStatusEnum("status").notNull().default("pending"),
  position: integer("position").notNull().default(0),
  estimatedMinutes: integer("estimated_minutes"),
  actualMinutes: integer("actual_minutes"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Step = typeof steps.$inferSelect;
export type NewStep = typeof steps.$inferInsert;
