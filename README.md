# MobileZone - Mobile E-Commerce Store

A full-featured mobile store application built with Node.js, Express, MongoDB, HTML, CSS, and JavaScript.

## Features

- **User Authentication**: Registration and Login with password hashing
- **Product Catalog**: Browse mobile devices, tablets, and accessories
- **Shopping Cart**: Add/remove products, manage quantities
- **Order Processing**: Complete checkout with shipping and payment information
- **Payment Methods**: Credit/Debit card payment options with card details validation
- **Order History**: View all placed orders and order status
- **Database**: MongoDB for storing products, users, and orders
- **Responsive Design**: Mobile-friendly interface

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Local)
- **Authentication**: bcryptjs for password hashing
- **Session Management**: express-session

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation with default connection: mongodb://localhost:27017)
- npm (Node Package Manager)

## Installation

1. Navigate to the project directory:
```bash
cd "Mobile Ecommerce"
```

2. Install dependencies:
```bash
npm install
```

3. Ensure MongoDB is running locally:
```bash
mongod
```

4. Seed the database with sample products:
```bash
npm run seed
```

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on **http://localhost:3000**

## Project Structure

```
Mobile Ecommerce/
├── app.js                 # Main Express application
├── package.json          # Dependencies and scripts
├── seed.js              # Database seeding script
│
├── config/
│   └── database.js      # MongoDB connection configuration
│
├── models/
│   ├── User.js          # User schema with password hashing
│   ├── Product.js       # Product schema
│   └── Order.js         # Order schema with payment details
│
├── routes/
│   ├── auth.js          # Authentication routes (register, login, logout)
│   ├── products.js      # Product API routes
│   └── orders.js        # Order checkout and retrieval
│
├── public/
│   ├── css/
│   │   └── styles.css   # Global styles
│   └── js/
│       └── app.js       # Client-side JavaScript
│
├── views/
│   ├── index.html       # Home page
│   ├── login.html       # Login page
│   ├── register.html    # Registration page
│   ├── products.html    # Products listing with filters
│   ├── product-details.html # Single product details
│   ├── cart.html        # Shopping cart
│   └── checkout.html    # Checkout with payment form
│
└── logo.png            # MobileZone logo (in public/images/)
```

## Usage

### 1. Home Page
- View featured products
- Navigation to products, cart, login, and register

### 2. Product Listing
- Browse all products
- Search by product name or description
- Filter by category (Smartphones, Tablets, Accessories)
- View product details and prices

### 3. Product Details
- See detailed product information
- Select quantity
- Add to cart

### 4. Shopping Cart
- View all items in cart
- Modify quantities
- Remove items
- See order summary with subtotal, tax, and total
- Proceed to checkout

### 5. User Registration
- Create a new account with username, email, and password
- Password is hashed for security

### 6. User Login
- Login with email and password
- Session-based authentication

### 7. Checkout
- Enter shipping address
- Select payment method (Credit Card or Debit Card)
- Enter card details:
  - Card Number (16 digits)
  - Expiry Date (MM/YY)
  - CVV (3 digits)
- Place order

### 8. Order History
- View all placed orders after checkout
- See order status, total amount, and shipping details

## MongoDB Connection

The application connects to MongoDB at:
```
mongodb://localhost:27017/mobilezone
```

Make sure MongoDB is running before starting the application.

### Database Collections:
- **users**: Stores user accounts with hashed passwords
- **products**: Stores all mobile products and accessories
- **orders**: Stores customer orders with payment and shipping information

## Sample Products

The seed script creates 10 sample products:
- iPhone 15 Pro
- Samsung Galaxy S24
- Google Pixel 8
- OnePlus 12
- iPad Pro 12.9"
- Samsung Galaxy Tab S9
- Apple AirPods Pro
- Samsung Galaxy Buds
- Premium Phone Case
- Fast Charger 65W

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create new product (admin)

### Orders
- `POST /orders/checkout` - Place an order
- `GET /orders` - View user's orders
- `GET /orders/:id` - View specific order

## Features Breakdown

### Shopping Cart
- Stores items in browser's localStorage
- Persists across page reloads
- Automatic quantity updates
- Calculate totals with tax (10%)

### Payment Processing
- Credit and Debit card options
- Card number formatting (auto-spacing)
- Expiry date validation (MM/YY format)
- CVV validation
- Only last 4 digits stored in database for security

### User Management
- Secure password hashing with bcryptjs
- Session-based authentication
- Protected routes requiring login

## Security Notes

- Passwords are hashed using bcryptjs
- Only last 4 digits of card number are stored
- CVV should ideally not be stored in production
- HTTPS should be used in production
- Environment variables should be used for sensitive data

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check if MongoDB is accessible at `mongodb://localhost:27017`

### Port Already in Use
- Change the PORT variable in app.js or set environment variable:
```bash
set PORT=3001
npm start
```

### Missing Dependencies
- Reinstall dependencies:
```bash
npm install
```

### Products Not Showing
- Run seed script to populate database:
```bash
npm run seed
```

## Future Enhancements

- User profile and account management
- Advanced search and filtering
- Wishlist functionality
- Product reviews and ratings
- Order tracking
- Admin dashboard
- Payment gateway integration (Stripe, PayPal)
- Email notifications
- Inventory management
- Multiple user roles (admin, customer)

## License

ISC

## Support

For issues or questions, please refer to the project structure and ensure all dependencies are properly installed.

---

**MobileZone** - Your one-stop shop for the latest mobile devices!
