const express = require('express');
const router = express.Router();
//const Product = require('../models/Product');

// Sample data jab tak MongoDB connect na ho
 const sampleProducts = [
    { _id: '1', name: 'Smart Watch', price: 9.99, category: 'Electronics', image: 'http://localhost:5173/src/assets/Image/tech/6.png', description: 'Smart watch silver color', stock: 10 },
    { _id: '2', name: 'Laptop', price: 340, category: 'Computer and tech', image: 'http://localhost:5173/src/assets/Image/tech/8.png', description: 'Latest laptop', stock: 5 },
    { _id: '3', name: 'Headphones', price: 10.30, category: 'Electronics', image: 'http://localhost:5173/src/assets/Image/tech/image 23.png', description: 'Headset for gaming with mic', stock: 20 },
    { _id: '4', name: 'Smartphone', price: 19, category: 'Electronics', image: 'http://localhost:5173/src/assets/Image/tech/image 29.png', description: 'Latest smartphone', stock: 15 },
    { _id: '5', name: 'Camera', price: 89, category: 'Electronics', image: 'http://localhost:5173/src/assets/Image/tech/image 32.png', description: 'Canon camera 20x zoom', stock: 8 },
    { _id: '6', name: 'GoPro', price: 35, category: 'Electronics', image: 'http://localhost:5173/src/assets/Image/tech/image 33.png', description: 'GoPro camera', stock: 12 }
];

// GET all products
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

// GET single product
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