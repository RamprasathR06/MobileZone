const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const connectDB = require('./config/database');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'mobilezone-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}));
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine
app.set('view engine', 'html');
app.engine('html', (path, data, callback) => {
  // Simple HTML rendering - just serve the file
  const fs = require('fs');
  fs.readFile(path, 'utf8', callback);
});
app.set('views', path.join(__dirname, 'views'));

// Alternative: Use EJS
// app.set('view engine', 'ejs');

// Routes
// Middleware to require authentication for shopping pages and APIs
const requireAuth = (req, res, next) => {
  if (!req.session || !req.session.userId) return res.redirect('/login');
  next();
};

app.use('/auth', require('./routes/auth'));
// Public products (no auth) for homepage previews
app.use('/api/public/products', require('./routes/publicProducts'));
// Protect product APIs and orders
app.use('/api/products', requireAuth, require('./routes/products'));
app.use('/orders', requireAuth, require('./routes/orders'));

// Serve HTML files for page routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views/index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'views/login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'views/register.html')));
app.get('/products', requireAuth, (req, res) => res.sendFile(path.join(__dirname, 'views/products.html')));
app.get('/product/:id', requireAuth, (req, res) => res.sendFile(path.join(__dirname, 'views/product-details.html')));
app.get('/cart', requireAuth, (req, res) => res.sendFile(path.join(__dirname, 'views/cart.html')));
app.get('/checkout', requireAuth, (req, res) => res.sendFile(path.join(__dirname, 'views/checkout.html')));

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).send('Server error: ' + err.message);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`MongoDB connection: mongodb://localhost:27017/mobilezone`);
});
