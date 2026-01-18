import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Electro Vibe - Premium Electronics Store',
    description: 'Discover the latest electronic gadgets, smartphones, laptops, and tech accessories at Electro Vibe. Shop premium electronics with fast delivery.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}