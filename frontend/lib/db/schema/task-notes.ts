import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { tasks } from "./tasks";

export const noteTypeEnum = pgEnum("note_type", [
  "note",
  "progress",
  "idea",
  "decision",
  "daily_log",
]);

export const taskNotes = pgTable("task_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  taskId: uuid("task_id")
    .notNull()
    .references(() => tasks.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  type: noteTypeEnum("type").notNull().default("note"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type TaskNote = typeof taskNotes.$inferSelect;
export type NewTaskNote = typeof taskNotes.$inferInsert;
