import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

async function getItem(id) {
    // In a real application, this would call an external API
    // For now, we'll simulate with static data
    try {
        // For production builds, use static data to avoid dynamic server usage
        // In development, we can still call the API
        if (process.env.NODE_ENV === 'production') {
            // Return mock data for production builds
            const items = [
                {
                    id: 1,
                    name: 'Laptop',
                    description: 'High-performance laptop for work and gaming',
                    price: 1299.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                },
                {
                    id: 2,
                    name: 'Smartphone',
                    description: 'Latest model smartphone with advanced features',
                    price: 899.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                },
                {
                    id: 3,
                    name: 'Headphones',
                    description: 'Noise-cancelling wireless headphones',
                    price: 299.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                },
                {
                    id: 4,
                    name: 'Tablet',
                    description: 'Lightweight tablet for entertainment and productivity',
                    price: 599.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                },
                {
                    id: 5,
                    name: 'Smart Watch',
                    description: 'Fitness tracker and smartwatch combined',
                    price: 249.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                },
                {
                    id: 6,
                    name: 'Camera',
                    description: 'Professional DSLR camera with multiple lenses',
                    price: 1499.99,
                    imageUrl: 'https://via.placeholder.com/600x400'
                }
            ];

            const item = items.find(item => item.id == id);
            if (item) {
                return item;
            } else {
                // Return a default item if not found
                return {
                    id: parseInt(id),
                    name: `Item ${id}`,
                    description: `This is a sample description for item ${id}. In a real application, this would come from the API.`,
                    price: Math.floor(Math.random() * 1000) + 100,
                    imageUrl: 'https://via.placeholder.com/600x400'
                };
            }
        } else {
            // Simulate API call to our items endpoint in development
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/items/${id}`, {
                cache: 'no-store', // Disable caching for fresh data
            });

            if (!response.ok) {
                throw new Error('Failed to fetch item');
            }

            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching item:', error);
        // Return mock data in case of error
        return {
            id: parseInt(id),
            name: `Item ${id}`,
            description: `This is a sample description for item ${id}. In a real application, this would come from the API.`,
            price: Math.floor(Math.random() * 1000) + 100,
            imageUrl: 'https://via.placeholder.com/600x400'
        };
    }
}

export default async function ItemDetailPage({ params }) {
    const item = await getItem(params.id);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-8">
                <Link href="/items" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
                    ← Back to Items
                </Link>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/2">
                            <img
                                src={item.imageUrl || 'https://via.placeholder.com/600x400'}
                                alt={item.name}
                                className="w-full h-96 object-contain p-4 bg-gray-100"
                            />
                        </div>

                        <div className="md:w-1/2 p-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{item.name}</h1>

                            <div className="text-3xl font-bold text-blue-600 mb-6">${item.price.toFixed(2)}</div>

                            <p className="text-gray-700 text-lg mb-8">{item.description}</p>

                            <div className="flex space-x-4">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition duration-300">
                                    Add to Cart
                                </button>
                                <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-6 rounded-md transition duration-300">
                                    Contact Seller
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Additional Information</h2>
                        <div className="prose max-w-none">
                            <p>This item comes with a 1-year warranty. Free shipping is available for orders over $50.</p>
                            <p>Returns are accepted within 30 days of purchase. Please contact our support team for any questions about this item.</p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}