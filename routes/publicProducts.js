const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// Public products endpoint (limited fields) - no auth required
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().select('name description price image stock category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching public products' });
  }
});

module.exports = router;
