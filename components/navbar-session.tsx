import { logoutAction } from '@/lib/auth/actions';
import { getCurrentUser } from '@/lib/auth/client';
import Link from 'next/link';
import { Button } from './ui/button';

export async function SessionContainer() {
    console.log('rerender');

    const session = await getCurrentUser();

    return session ? (
        <>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/account">{session.handle}</Link>
            <Button onClick={logoutAction}>Logout</Button>
        </>
    ) : (
        <Link href="/login">Login</Link>
    );
}
