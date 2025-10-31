'use server';

import { db } from '@/db';
import { users } from '@/db/schema';
import { catchErrors, devLog } from '@kkapoor/utils';
import { compare, hash } from '@node-rs/bcrypt';
import { eq } from 'drizzle-orm';
import { refresh } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { loginSchema, registerSchema } from '../form-schemas';
import { FormState } from '../utils';
import authClient, {
    ACCESS_TOKEN_COOKIE_NAME,
    REFRESH_TOKEN_COOKIE_NAME,
} from './client';

export async function loginAction(
    prevState: FormState<typeof loginSchema>,
    formData: FormData
): Promise<FormState<typeof loginSchema>> {
    const handle = formData.get('handle');
    const password = formData.get('password');

    const result = loginSchema.safeParse({ handle, password });

    if (!result.success) {
        devLog(result.error);

        return prevState;
    }

    const potentialUser = await db.query.users.findFirst({
        where: (table) => eq(table.handle, result.data.handle),
    });

    if (!potentialUser) {
        return {
            ...prevState,
            errors: {
                handle: ['Username does not exist'],
            },
        };
    }

    const passwordCorrect = await compare(
        result.data.password,
        potentialUser.password
    );

    if (!passwordCorrect) {
        return {
            ...prevState,
            errors: {
                password: ['Incorrect password'],
            },
        };
    }

    const payload = { userId: potentialUser.id };

    const [accessTokenData, refreshTokenData] = await Promise.all([
        authClient.signToken('access', payload),
        authClient.signToken('refresh', payload),
    ]);

    const cookieStore = await cookies();

    cookieStore.set(accessTokenData);
    cookieStore.set(refreshTokenData);

    refresh();
    redirect('/dashboard');
}

export async function registerAction(
    prevState: FormState<typeof registerSchema>,
    formData: FormData
): Promise<FormState<typeof registerSchema>> {
    const handle = formData.get('handle');
    const password = formData.get('password');
    const name = formData.get('name');

    const result = registerSchema.safeParse({ handle, password, name });

    if (!result.success) {
        devLog(result.error);

        return prevState;
    }

    const potentialUser = await db.query.users.findFirst({
        where: (table) => eq(table.handle, result.data.handle),
    });

    if (potentialUser)
        return {
            ...prevState,
            errors: {
                handle: ['Username already exists'],
            },
        };

    const [error] = await catchErrors(
        db.insert(users).values({
            ...result.data,
            password: await hash(result.data.password),
        })
    );

    if (!error) redirect('/login');

    devLog(error);

    return prevState;
}

export async function logoutAction() {
    const cookieStore = await cookies();

    cookieStore.delete(ACCESS_TOKEN_COOKIE_NAME);
    cookieStore.delete(REFRESH_TOKEN_COOKIE_NAME);

    refresh();
    redirect('/login');
}
