import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BannerSlider from '../components/BannerSlider';

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">


                {/* Banner Slider Section */}
                <section className="py-8 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <BannerSlider />
                    </div>
                </section>

                {/* Categories Section */}
                <section id="categories" className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="bg-gradient-to-br from-blue-500 to-blue-600 h-32 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-semibold mb-2">Smartphones</h3>
                                    <p className="text-gray-600 text-sm">Latest models & flagship phones</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="bg-gradient-to-br from-gray-700 to-gray-800 h-32 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-semibold mb-2">Laptops</h3>
                                    <p className="text-gray-600 text-sm">Workstations & gaming laptops</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="bg-gradient-to-br from-purple-500 to-purple-600 h-32 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-semibold mb-2">Audio Devices</h3>
                                    <p className="text-gray-600 text-sm">Headphones, speakers & more</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="bg-gradient-to-br from-green-500 to-green-600 h-32 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-semibold mb-2">Smart Home</h3>
                                    <p className="text-gray-600 text-sm">IoT devices & automation</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Featured Products Section */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="bg-white rounded-lg p-4 mb-4 inline-block">
                                    <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">iPhone 15 Pro</h3>
                                <p className="text-gray-600 mb-4">Latest flagship smartphone with advanced camera system</p>
                                <div className="text-2xl font-bold text-blue-600 mb-4">$999</div>
                                <Link href="/items" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 inline-block">
                                    View Details
                                </Link>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="bg-white rounded-lg p-4 mb-4 inline-block">
                                    <svg className="w-16 h-16 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">MacBook Air M2</h3>
                                <p className="text-gray-600 mb-4">Ultra-thin laptop with incredible performance</p>
                                <div className="text-2xl font-bold text-blue-600 mb-4">$1,199</div>
                                <Link href="/items" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 inline-block">
                                    View Details
                                </Link>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="bg-white rounded-lg p-4 mb-4 inline-block">
                                    <svg className="w-16 h-16 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">AirPods Pro</h3>
                                <p className="text-gray-600 mb-4">Premium wireless earbuds with noise cancellation</p>
                                <div className="text-2xl font-bold text-blue-600 mb-4">$249</div>
                                <Link href="/items" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 inline-block">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Deals Section */}
                <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-8">Hot Deals & Discounts</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
                                <div className="text-3xl font-bold mb-2">50% OFF</div>
                                <div className="text-lg mb-4">Smartphone Accessories</div>
                                <div className="text-sm opacity-90">Limited time offer</div>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
                                <div className="text-3xl font-bold mb-2">FREE SHIPPING</div>
                                <div className="text-lg mb-4">Orders over $100</div>
                                <div className="text-sm opacity-90">Worldwide delivery</div>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
                                <div className="text-3xl font-bold mb-2">NEW ARRIVALS</div>
                                <div className="text-lg mb-4">Latest Tech Gadgets</div>
                                <div className="text-sm opacity-90">Fresh stock daily</div>
                            </div>
                        </div>
                        <Link href="/items" className="mt-12 bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 inline-block">
                            Shop Deals
                        </Link>
                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section className="py-16 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Electro Vibe?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
                                <p className="text-gray-600">All products are tested and certified for quality assurance</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                                <p className="text-gray-600">Express shipping available with 24-48 hour delivery options</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
                                <p className="text-gray-600">Multiple payment options with bank-level security encryption</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
                                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                                <p className="text-gray-600">Expert customer service available round the clock</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Brands Section */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Trusted Brands</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">Apple</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">Samsung</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">Sony</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">Dell</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">HP</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="bg-gray-100 rounded-lg p-4 w-24 h-24 flex items-center justify-center">
                                    <span className="text-xl font-bold text-gray-700">LG</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto">
                            Subscribe to our newsletter for the latest product launches, exclusive deals, and tech news.
                        </p>
                        <div className="max-w-md mx-auto flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-grow px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none"
                            />
                            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-r-lg transition duration-300">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}