import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import z from 'zod';
import { getCurrentUser } from './auth/client';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export type FormState<T extends z.ZodObject> = {
    fieldData: Record<keyof T['shape'], string>;
    errors: Partial<Record<keyof T['shape'], string[]>> | null;
};

export function extractAndParseFormData<T extends z.ZodObject>(
    schema: T,
    formData: FormData
) {
    const keys = Object.keys(schema.shape);

    const extractedFormData = keys.reduce(
        (acc, k) => ({
            ...acc,
            [k]: formData.get(k),
        }),
        {}
    );

    return {
        withSafe: schema.safeParse(extractedFormData),
        withThrow: schema.parse(extractedFormData),
    };
}

