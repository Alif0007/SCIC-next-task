import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

async function getItems() {
    // In a real application, this would call an external API
    // For now, we'll simulate with static data
    try {
        // For production builds, use static data to avoid dynamic server usage
        // In development, we can still call the API
        if (process.env.NODE_ENV === 'production') {
            // Return mock data for production builds
            return [
                {
                    id: 1,
                    name: 'Laptop',
                    description: 'High-performance laptop for work and gaming',
                    price: 1299.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                },
                {
                    id: 2,
                    name: 'Smartphone',
                    description: 'Latest model smartphone with advanced features',
                    price: 899.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                },
                {
                    id: 3,
                    name: 'Headphones',
                    description: 'Noise-cancelling wireless headphones',
                    price: 299.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                },
                {
                    id: 4,
                    name: 'Tablet',
                    description: 'Lightweight tablet for entertainment and productivity',
                    price: 599.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                },
                {
                    id: 5,
                    name: 'Smart Watch',
                    description: 'Fitness tracker and smartwatch combined',
                    price: 249.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                },
                {
                    id: 6,
                    name: 'Camera',
                    description: 'Professional DSLR camera with multiple lenses',
                    price: 1499.99,
                    imageUrl: 'https://via.placeholder.com/300x200'
                }
            ];
        } else {
            // Simulate API call to our items endpoint in development
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/items`, {
                cache: 'no-store', // Disable caching for fresh data
            });

            if (!response.ok) {
                throw new Error('Failed to fetch items');
            }

            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching items:', error);
        // Return mock data in case of error
        return [
            {
                id: 1,
                name: 'Laptop',
                description: 'High-performance laptop for work and gaming',
                price: 1299.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            },
            {
                id: 2,
                name: 'Smartphone',
                description: 'Latest model smartphone with advanced features',
                price: 899.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            },
            {
                id: 3,
                name: 'Headphones',
                description: 'Noise-cancelling wireless headphones',
                price: 299.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            },
            {
                id: 4,
                name: 'Tablet',
                description: 'Lightweight tablet for entertainment and productivity',
                price: 599.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            },
            {
                id: 5,
                name: 'Smart Watch',
                description: 'Fitness tracker and smartwatch combined',
                price: 249.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            },
            {
                id: 6,
                name: 'Camera',
                description: 'Professional DSLR camera with multiple lenses',
                price: 1499.99,
                imageUrl: 'https://via.placeholder.com/300x200'
            }
        ];
    }
}

export default async function ItemsPage() {
    const items = await getItems();

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Items</h1>
                    <Link
                        href="/add-item"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-300"
                    >
                        Add New Item
                    </Link>
                </div>

                {items.length === 0 ? (
                    <div className="text-center py-12">
                        <h2 className="text-xl font-semibold text-gray-700">No items found</h2>
                        <p className="text-gray-500 mt-2">Be the first to add an item!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                <img
                                    src={item.imageUrl || 'https://via.placeholder.com/300x200'}
                                    alt={item.name}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                                    <p className="text-gray-600 mb-4">{item.description}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-bold text-blue-600">${item.price.toFixed(2)}</span>
                                        <Link
                                            href={`/items/${item.id}`}
                                            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition duration-300"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}