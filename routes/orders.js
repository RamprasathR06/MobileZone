const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const router = express.Router();

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
  if (!req.session.userId) return res.redirect('/login');
  next();
};

// Checkout - Create an order
router.post('/checkout', requireAuth, async (req, res) => {
  try {
    const { products, totalAmount, paymentMethod, cardNumber, expiryDate, cvv, street, city, zipCode } = req.body;
    
    // Parse products from string to JSON
    let parsedProducts = [];
    try {
      parsedProducts = JSON.parse(products);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid products format' });
    }

    // Validate card details if payment method is card
    if (paymentMethod === 'credit_card' || paymentMethod === 'debit_card') {
      if (!cardNumber || !expiryDate || !cvv) {
        return res.status(400).json({ error: 'Missing card details' });
      }
    }

    // Create order with products array
    const order = new Order({
      user: req.session.userId,
      products: parsedProducts.map(item => ({
        product: item.product,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: parseFloat(totalAmount),
      paymentMethod,
      paymentDetails: {
        cardNumber: cardNumber ? cardNumber.slice(-4) : '', // Store only last 4 digits for security
        expiryDate,
        cvv // In production, this should NOT be stored
      },
      shippingAddress: { street, city, zipCode },
    });

    await order.save();
    res.redirect('/orders');
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).send('Order processing failed: ' + error.message);
  }
});

// View all user's orders
router.get('/', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.session.userId })
      .populate('products.product')
      .sort({ createdAt: -1 });
    
    // Return JSON for AJAX requests, or render HTML
    if (req.accepts('json')) {
      res.json(orders);
    } else {
      res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>MobileZone - My Orders</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <header>
            <div class="logo">
              <img src="/images/logo.png" alt="MobileZone Logo">
              <h1>MobileZone</h1>
            </div>
            <nav>
              <a href="/">Home</a>
              <a href="/products">Products</a>
              <a href="/cart">Cart</a>
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </nav>
          </header>

          <main>
            <section class="orders-section">
              <h2>My Orders</h2>
              ${orders.length === 0 ? '<p>You have no orders yet.</p>' : ''}
              ${orders.map(order => `
                <div class="order-card">
                  <h3>Order #${order._id.toString().slice(-6)}</h3>
                  <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> <span class="status-${order.status}">${order.status.toUpperCase()}</span></p>
                  <p><strong>Total:</strong> $${order.totalAmount.toFixed(2)}</p>
                  <p><strong>Shipping Address:</strong> ${order.shippingAddress.street}, ${order.shippingAddress.city} ${order.shippingAddress.zipCode}</p>
                  <div class="order-items">
                    <h4>Items:</h4>
                    <ul>
                      ${order.products.map(item => `
                        <li>${item.product ? item.product.name : 'Unknown Product'} x ${item.quantity} - $${item.price}</li>
                      `).join('')}
                    </ul>
                  </div>
                </div>
              `).join('')}
              <a href="/products" class="btn">Continue Shopping</a>
            </section>
          </main>

          <footer>
            <p>&copy; 2025 MobileZone. All rights reserved.</p>
          </footer>
        </body>
        </html>
      `);
    }
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).send('Error fetching orders: ' + error.message);
  }
});

// View single order
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('products.product');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.user.toString() !== req.session.userId.toString()) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching order' });
  }
});

module.exports = router;
