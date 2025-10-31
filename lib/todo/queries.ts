import { db } from '@/db';
import { DBTodo, DBUser } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { cacheTag } from 'next/cache';
import 'server-only';

export async function fetchTodos(userId: DBUser['id']) {
    'use cache';

    cacheTag('todos');

    return db.query.todos.findMany({
        where: (todo) => eq(todo.authorId, userId),
    });
}

export async function fetchSingleTodo(todoId: DBTodo['id']) {
    cacheTag('todo:' + todoId);

    return db.query.todos.findFirst({ where: (todo) => eq(todo.id, todoId) });
}
