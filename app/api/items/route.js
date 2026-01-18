import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// In-memory storage for items (in a real app, this would be a database)
let items = [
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

let nextId = 7; // For generating new IDs

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (id) {
            // Get single item by ID
            const item = items.find(item => item.id == id);

            if (!item) {
                return NextResponse.json(
                    { error: 'Item not found' },
                    { status: 404 }
                );
            }

            return NextResponse.json(item);
        } else {
            // Get all items
            return NextResponse.json(items);
        }
    } catch (error) {
        return NextResponse.json(
            { error: 'An error occurred while fetching items' },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        // Check if user is authenticated
        const authToken = cookies().get('authToken');

        if (!authToken || authToken.value !== 'mock-auth-token') {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { name, description, price, imageUrl } = body;

        // Validate required fields
        if (!name || !description || typeof price !== 'number' || price < 0) {
            return NextResponse.json(
                { error: 'Name, description, and price are required' },
                { status: 400 }
            );
        }

        // Create new item
        const newItem = {
            id: nextId++,
            name,
            description,
            price,
            imageUrl: imageUrl || 'https://via.placeholder.com/300x200'
        };

        // Add to items array
        items.push(newItem);

        return NextResponse.json(newItem, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: 'An error occurred while creating the item' },
            { status: 500 }
        );
    }
}