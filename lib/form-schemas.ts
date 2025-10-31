import { z } from 'zod';

export const loginSchema = z.object({
    handle: z.string(),
    password: z.string(),
});

export const registerSchema = loginSchema.extend({
    name: z.string(),
});

export const addTodoSchema = z.object({
    title: z.string(),
    description: z.string().optional(),
});
