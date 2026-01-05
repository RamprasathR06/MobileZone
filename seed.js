const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/database');

const sampleProducts = [
  {
    name: 'iPhone 15 Pro',
    description: 'Latest Apple flagship smartphone with A17 Pro chip, advanced camera system, and titanium design.',
    price: 999,
    image: 'https://market-resized.envatousercontent.com/previews/files/460537976/590.jpg?w=590&h=590&cf_fit=crop&crop=top&format=auto&q=85&s=9768beaa32033d61611eb94d42e6192b5b2fdf0005123a057f52ec37c0bde78b',
    category: 'Smartphones',
    stock: 50
  },
  {
    name: 'Samsung Galaxy S24',
    description: 'Premium Android phone with AI features, 200MP camera, and 6.2" AMOLED display.',
    price: 899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX7LxZ-jYWeYyecZbwQfWuuNWr51JIy0HbwA&s',
    category: 'Smartphones',
    stock: 45
  },
  {
    name: 'Google Pixel 8',
    description: 'Google flagship with exceptional computational photography and Tensor chip.',
    price: 799,
    image: 'https://m.media-amazon.com/images/I/71Wkk4n9olL._AC_SL1500_.jpg',
    category: 'Smartphones',
    stock: 40
  },
  {
    name: 'OnePlus 12',
    description: 'Fast performance with Snapdragon 8 Gen 3 and Oxygen OS.',
    price: 649,
    image: 'https://m.media-amazon.com/images/I/717Qo4MH97L._AC_SL1500_.jpg',
    category: 'Smartphones',
    stock: 35
  },
  {
    name: 'iPad Pro 12.9"',
    description: 'Powerful tablet with M2 chip, ProMotion display, and Thunderbolt connectivity.',
    price: 1299,
    image: 'https://m.media-amazon.com/images/I/81c+9BOQNWL._AC_SL1500_.jpg',
    category: 'Tablets',
    stock: 25
  },
  {
    name: 'Samsung Galaxy Tab S9',
    description: 'Premium Android tablet with 120Hz AMOLED display and S Pen included.',
    price: 799,
    image: 'https://images.samsung.com/is/image/samsung/p6pim/in/2307/gallery/in-galaxy-tab-s9-ultra-5g-x916-sm-x916bzaeinu-537332610',
    category: 'Tablets',
    stock: 30
  },
  {
    name: 'Apple AirPods Pro',
    description: 'Wireless earbuds with active noise cancellation and spatial audio.',
    price: 249,
    image: 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SL1500_.jpg',
    category: 'Accessories',
    stock: 100
  },
  {
    name: 'Samsung Galaxy Buds',
    description: 'True wireless earbuds with ANC and premium sound quality.',
    price: 199,
    image: 'https://images.samsung.com/is/image/samsung/p6pim/in/2407/gallery/in-galaxy-buds3-pro-r630-sm-r630nzaainu-542134810?$684_547_PNG$',
    category: 'Accessories',
    stock: 95
  },
  {
    name: 'Premium Phone Case',
    description: 'Durable protective case with drop protection and sleek design.',
    price: 29,
    image: 'https://millioncases.com/cdn/shop/files/202509120709141146_Element-X-Cooling-Metal-Case_2a32b0af-22c9-4b47-992a-d5d16feb0509.jpg?v=1767175536',
    category: 'Accessories',
    stock: 200
  },
  {
    name: 'Fast Charger 65W',
    description: 'USB-C fast charger compatible with most modern devices.',
    price: 49,
    image: 'https://www.thevaluestore.in/image/cache/catalog/2024/Portronics/Adapters/adapto-65a-1-1000x1000.jpg',
    category: 'Accessories',
    stock: 150
  }
];

async function seedDatabase() {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${products.length} products`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
