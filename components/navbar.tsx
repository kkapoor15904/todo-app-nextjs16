import Link from 'next/link';
import { Suspense } from 'react';
import { SessionContainer } from './navbar-session';

export default async function Navbar() {
    return (
        <div className="container mx-auto">
            <nav className="flex flex-row gap-2 items-center">
                <Link href="/">Home</Link>
                <Suspense fallback="Loading session...">
                    <SessionContainer />
                </Suspense>
            </nav>
        </div>
    );
}
