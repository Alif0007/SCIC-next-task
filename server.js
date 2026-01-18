// server.js - Express.js server for API endpoints
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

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

// Routes
app.get('/api/items', (req, res) => {
    const id = req.query.id;

    if (id) {
        // Get single item by ID
        const item = items.find(item => item.id == id);

        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        return res.json(item);
    } else {
        // Get all items
        return res.json(items);
    }
});

app.post('/api/items', (req, res) => {
    // In a real app, you'd check authentication here
    const { name, description, price, imageUrl } = req.body;

    // Validate required fields
    if (!name || !description || typeof price !== 'number' || price < 0) {
        return res.status(400).json({ error: 'Name, description, and price are required' });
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

    return res.status(201).json(newItem);
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app;