'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Check if user is logged in by checking for auth cookie
        const cookies = document.cookie.split(';');
        const authCookie = cookies.find(cookie => cookie.trim().startsWith('authToken='));
        setIsLoggedIn(!!authCookie);
    }, []);

    const handleLogout = () => {
        // Remove auth cookie
        document.cookie = 'authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        window.location.href = '/login';
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold text-blue-600">
                            Scic Next
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8">
                        <Link
                            href="/"
                            className={`font-medium ${pathname === '/' ? 'text-blue-600' : 'text-gray-700'} hover:text-blue-600`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/items"
                            className={`font-medium ${pathname === '/items' ? 'text-blue-600' : 'text-gray-700'} hover:text-blue-600`}
                        >
                            Items
                        </Link>
                        {!isLoggedIn ? (
                            <Link
                                href="/login"
                                className={`font-medium ${pathname === '/login' ? 'text-blue-600' : 'text-gray-700'} hover:text-blue-600`}
                            >
                                Login
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/add-item"
                                    className={`font-medium ${pathname === '/add-item' ? 'text-blue-600' : 'text-gray-700'} hover:text-blue-600`}
                                >
                                    Add Item
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="font-medium text-gray-700 hover:text-blue-600"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>

                    <div className="md:hidden">
                        <button className="outline-none mobile-menu-button">
                            <svg className="w-6 h-6 text-gray-700" x-show="!showMenu" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}