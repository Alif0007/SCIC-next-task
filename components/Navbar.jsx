'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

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

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold text-blue-600">
                            Electro Vibe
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
                        <button
                            onClick={toggleMenu}
                            className="outline-none mobile-menu-button"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
                        <Link
                            href="/"
                            className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === '/' ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`}
                            onClick={closeMenu}
                        >
                            Home
                        </Link>
                        <Link
                            href="/items"
                            className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === '/items' ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`}
                            onClick={closeMenu}
                        >
                            Items
                        </Link>
                        {!isLoggedIn ? (
                            <Link
                                href="/login"
                                className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === '/login' ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`}
                                onClick={closeMenu}
                            >
                                Login
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/add-item"
                                    className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === '/add-item' ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`}
                                    onClick={closeMenu}
                                >
                                    Add Item
                                </Link>
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        closeMenu();
                                    }}
                                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}