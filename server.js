 const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/products', (req, res) => {
    res.render('products');
});

app.get('/products/:id', (req, res) => {
    res.render('product-detail');
});

// Server start
app.listen(3000, () => {
    console.log('Server chal raha hai: http://localhost:3000');
});