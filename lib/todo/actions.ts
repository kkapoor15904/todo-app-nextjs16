'use server';

import { db } from '@/db';
import { DBTodo, todos } from '@/db/schema';
import { devLog } from '@kkapoor/utils';
import { eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { DAL } from '../auth/client';
import { addTodoSchema } from '../form-schemas';
import { extractAndParseFormData } from '../utils';

export async function addTodoAction(prevState, formData: FormData) {
    const { user } = await DAL();

    const result = extractAndParseFormData(addTodoSchema, formData).withSafe;

    if (result.error) {
        devLog('error');

        return prevState;
    }

    await db.insert(todos).values({
        ...result.data,
        authorId: user.id,
    });

    updateTag('todos');

    return prevState;
}

export async function deleteTodoAction(todoId: DBTodo['id']) {
    await DAL();

    try {
        await db.delete(todos).where(eq(todos.id, todoId));

        updateTag('todos');

        return true;
    } catch (error) {
        devLog(error);

        return false;
    }
}
