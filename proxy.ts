import { NextRequest, NextResponse } from 'next/server';
import authClient from './lib/auth/client';

export function proxy(request: NextRequest) {
    const response = NextResponse.next();

    return authClient.refreshAccessToken(request, response);
}

export const config = {
    matcher: [
        // Exclude API routes, static files, image optimizations, and .png files
        '/((?!api|_next/static|_next/image|.*\\.png$).*)',
    ],
};
