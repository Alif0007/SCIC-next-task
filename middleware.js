import { NextResponse } from 'next/server';

// Protect routes that require authentication
export function middleware(request) {
    // Define protected routes
    const protectedPaths = ['/add-item'];

    // Check if the current path is protected
    const isProtected = protectedPaths.some(path =>
        request.nextUrl.pathname.startsWith(path)
    );

    if (isProtected) {
        // Get the auth token from cookies
        const authToken = request.cookies.get('authToken');

        // If no auth token or invalid token, redirect to login
        if (!authToken || authToken.value !== 'mock-auth-token') {
            // Redirect to login page
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Continue to the requested page
    return NextResponse.next();
}

// Specify which paths the middleware should run for
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};