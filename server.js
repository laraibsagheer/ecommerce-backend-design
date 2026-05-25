 const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
//mongoose.connect(process.env.MONGO_URI, {
   // serverSelectionTimeoutMS: 5000
//})
//.then(() => console.log('MongoDB connected!'))
//.catch(err => console.log('MongoDB Error:', err.message));

// Sample products data (jab tak DB connect na ho)
const sampleProducts = [
    { _id: '1', name: 'Laptop', price: 50000, category: 'Electronics', description: 'A great laptop', stock: 10 },
    { _id: '2', name: 'Phone', price: 30000, category: 'Electronics', description: 'A great phone', stock: 20 },
    { _id: '3', name: 'Shirt', price: 1500, category: 'Clothing', description: 'A nice shirt', stock: 50 },
    { _id: '4', name: 'Shoes', price: 3000, category: 'Footwear', description: 'Comfortable shoes', stock: 30 }
];

// Routes
app.get('/', (req, res) => {
    res.render('home', { products: sampleProducts });
});

 app.get('/products', (req, res) => {
    const search = req.query.search || '';
    let filtered = sampleProducts;
    if (search) {
        filtered = sampleProducts.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.category.toLowerCase().includes(search.toLowerCase())
        );
    }
    res.render('products', { products: filtered, search });
});

app.get('/products/:id', (req, res) => {
    const product = sampleProducts.find(p => p._id === req.params.id);
    res.render('product-detail', { product });
});

// Server start
app.listen(process.env.PORT, () => {
    console.log(`Server chal raha hai: http://localhost:${process.env.PORT}`);
});