 const express = require('express');
const router = express.Router();
// const Product = require('../models/Product');

const sampleProducts = [
    { _id: '1', name: 'Smart Watch', price: 9.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300', description: 'Smart watch silver color', stock: 10 },
    { _id: '2', name: 'Laptop', price: 340, category: 'Computer and tech', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300', description: 'Latest laptop', stock: 5 },
    { _id: '3', name: 'Headphones', price: 10.30, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300', description: 'Headset for gaming with mic', stock: 20 },
    { _id: '4', name: 'Smartphone', price: 19, category: 'Electronics', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300', description: 'Latest smartphone', stock: 15 },
    { _id: '5', name: 'Camera', price: 89, category: 'Electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300', description: 'Canon camera 20x zoom', stock: 8 },
    { _id: '6', name: 'GoPro', price: 35, category: 'Electronics', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300', description: 'GoPro camera', stock: 12 }
];

router.get('/', async (req, res) => {
    try {
        const search = req.query.search || '';
        const category = req.query.category || '';
        let filtered = sampleProducts;
        if (search) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (category) {
            filtered = filtered.filter(p => 
                p.category.toLowerCase().includes(category.toLowerCase())
            );
        }
        res.json({ success: true, products: filtered });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = sampleProducts.find(p => p._id === req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product nahi mila' });
        }
        res.json({ success: true, product });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;