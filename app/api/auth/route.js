import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Mock authentication - hardcoded credentials
        if (email === 'admin@example.com' && password === 'password123') {
            // Set auth cookie
            cookies().set('authToken', 'mock-auth-token', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60, // 1 hour
                path: '/',
            });

            return NextResponse.json({
                success: true,
                message: 'Login successful'
            });
        } else {
            return NextResponse.json({
                success: false,
                message: 'Invalid email or password'
            }, { status: 401 });
        }
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'An error occurred during login'
        }, { status: 500 });
    }
}

export async function DELETE() {
    try {
        // Clear auth cookie
        cookies().delete('authToken');

        return NextResponse.json({
            success: true,
            message: 'Logout successful'
        });
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'An error occurred during logout'
        }, { status: 500 });
    }
}