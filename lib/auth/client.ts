import { db } from '@/db';
import { DBUser } from '@/db/schema';
import NextJoseAuthClient from '@kkapoor/next-jose-auth';
import { getSeconds } from '@kkapoor/utils';
import { eq } from 'drizzle-orm';
import { cache } from 'react';

export const FIFTEEN_MINUTES = getSeconds({ minutes: 15 });
export const ONE_DAY = getSeconds({ days: 1 });

export const ACCESS_TOKEN_COOKIE_NAME = 'session:at';
export const REFRESH_TOKEN_COOKIE_NAME = 'session:rt';

type AuthState = {
    userId: DBUser['id'];
};

const authClient = new NextJoseAuthClient<AuthState>({
    routes: {
        protected: ['/dashboard'],
        public: ['/login', '/register'],
    },
    redirects: {
        auth: '/dashboard',
        noAuth: '/login',
    },
    tokenConfig: {
        access: {
            actions: {
                refresh: 'refresh-ac-tok',
                sign: 'sign-ac-tok',
            },
            cookieName: 'session:at',
            maxAge: FIFTEEN_MINUTES,
            // secret: process.env.ACCESS_TOKEN_SECRET!,
        },
        refresh: {
            actions: {
                refresh: 'invalid-rf-action',
                sign: 'sign-rf-tok',
            },
            cookieName: 'session:rt',
            maxAge: ONE_DAY,
            // secret: process.env.REFRESH_TOKEN_SECRET!,
        },
    },
    defaultCookieOptions: { path: '/', sameSite: 'lax' },
});

export default authClient;

export const getCurrentUser = cache(async () => {
    const userId = await authClient.getSession((p) => p.userId);

    if (!userId) return null;

    const user = await db.query.users.findFirst({
        where: (u) => eq(u.id, userId),
    });

    if (!user) return null;

    return user;
});

export async function DAL<T extends () => Promise<void>>(
    onInvalidSession?: T,
    throwError = true
) {
    const user = await getCurrentUser();

    if (!user || (!onInvalidSession && throwError)) {
        await onInvalidSession?.();

        throw new Error('You need to be logged in to perform this action.');
    }

    return { user };
}
