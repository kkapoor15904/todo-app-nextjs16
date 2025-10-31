import { relations } from 'drizzle-orm';
import {
    boolean,
    integer,
    pgTable,
    serial,
    text,
    timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: serial().primaryKey().notNull(),
    handle: text().notNull(),
    name: text().notNull(),
    password: text().notNull(),
    createdAt: timestamp('created_at', { mode: 'string' })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp('updated_at', { mode: 'string' })
        .defaultNow()
        .notNull()
        .$onUpdate(() => new Date().toString()),
});

export const usersRelations = relations(users, ({ many }) => ({
    todos: many(todos),
}));

export type DBUser = typeof users.$inferSelect;

export const todos = pgTable('todos', {
    id: serial().primaryKey().notNull(),
    title: text().notNull(),
    description: text(),
    completed: boolean().default(false).notNull(),
    completedAt: timestamp('completed_at', { mode: 'string' }),
    createdAt: timestamp('created_at', { mode: 'string' })
        .defaultNow()
        .notNull(),
    authorId: integer()
        .notNull()
        .references(() => users.id),
});

export const todosRelations = relations(todos, ({ one }) => ({
    author: one(users, {
        fields: [todos.authorId],
        references: [users.id],
    }),
}));

export type DBTodo = typeof todos.$inferSelect;
