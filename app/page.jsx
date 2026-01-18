import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to Scic Next Project</h1>
                        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                            A modern Next.js application with authentication and item management
                        </p>
                        <Link href="/items" className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300">
                            Browse Items
                        </Link>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <h3 className="text-xl font-semibold mb-4">Secure Authentication</h3>
                                <p>Mock authentication system with cookie-based sessions</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <h3 className="text-xl font-semibold mb-4">Item Management</h3>
                                <p>Browse and manage items with a clean UI</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <h3 className="text-xl font-semibold mb-4">Responsive Design</h3>
                                <p>Fully responsive layout for all devices</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-8">About Our Platform</h2>
                        <div className="max-w-3xl mx-auto text-center">
                            <p className="text-lg mb-6">
                                Our platform provides a seamless experience for managing items with a secure authentication system.
                                Built with Next.js 15, it offers fast loading times and a great user experience.
                            </p>
                            <p className="text-lg">
                                We use modern technologies to ensure security and performance while keeping the codebase clean and maintainable.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-blue-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Platform Stats</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                            <div className="p-6">
                                <div className="text-4xl font-bold text-blue-600">100+</div>
                                <div className="mt-2">Items Listed</div>
                            </div>
                            <div className="p-6">
                                <div className="text-4xl font-bold text-blue-600">10K+</div>
                                <div className="mt-2">Users</div>
                            </div>
                            <div className="p-6">
                                <div className="text-4xl font-bold text-blue-600">24/7</div>
                                <div className="mt-2">Support</div>
                            </div>
                            <div className="p-6">
                                <div className="text-4xl font-bold text-blue-600">99%</div>
                                <div className="mt-2">Uptime</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section className="py-16 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">What Users Say</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <p className="mb-4">"This platform has transformed how I manage my inventory. Highly recommended!"</p>
                                <div className="font-semibold">- Jane Doe</div>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <p className="mb-4">"The authentication system is secure and easy to use. Great job!"</p>
                                <div className="font-semibold">- John Smith</div>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <p className="mb-4">"Responsive design makes it perfect for both desktop and mobile users."</p>
                                <div className="font-semibold">- Alex Johnson</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action Section */}
                <section className="py-16 bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto">
                            Join thousands of satisfied users and experience our platform today.
                        </p>
                        <div className="space-x-4">
                            <Link href="/items" className="bg-white text-purple-600 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition duration-300">
                                Browse Items
                            </Link>
                            <Link href="/login" className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full hover:bg-white hover:text-purple-600 transition duration-300">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}