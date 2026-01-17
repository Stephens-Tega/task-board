// db/schema.ts
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core/columns/integer';
import { uuid } from 'drizzle-orm/pg-core/columns/uuid';



export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').unique().notNull(),
  name: text('name'),
  hashedPassword: text('hashed_password'),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  title: text("title"), // optional if needed
  userId: uuid("user_id"), // optional if needed
  createdAt: timestamp("created_at").defaultNow(),
});


export const tasks = pgTable('tasks', {
  id: uuid('id').defaultRandom().primaryKey(), // ✅ FIX
  title: text('title').notNull(),
  description: text('description'),
  status: text('status').default('todo'),
  order: integer('order').default(0),
  projectId: uuid('project_id')
    .references(() => projects.id)
    .notNull(),
});
