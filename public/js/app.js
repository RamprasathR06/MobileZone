// Client-side JavaScript for MobileZone

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function addToCart(productId, productName = '', productPrice = 0) {
  if (productName && productPrice) {
    // Called from products page with full product info
    const existingItem = cart.find(item => item.product === productId);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        product: productId,
        name: productName,
        price: productPrice,
        quantity: 1
      });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Product added to cart!');
  } else {
    // Fetch product details from server
    fetch(`/api/products/${productId}`)
      .then(response => response.json())
      .then(product => {
        const existingItem = cart.find(item => item.product === productId);
        if (existingItem) {
          existingItem.quantity++;
        } else {
          cart.push({
            product: productId,
            name: product.name,
            price: product.price,
            quantity: 1
          });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Product added to cart!');
      })
      .catch(error => console.error('Error adding to cart:', error));
  }
}

// Load products on home page
function loadFeaturedProducts() {
  fetch('/api/products')
    .then(response => {
      if (!response.ok) return null;
      const ct = response.headers.get('content-type') || '';
      if (!ct.includes('application/json')) return null;
      return response.json();
    })
    .then(products => {
      if (!products) return; // not logged in or no JSON response
      const featuredSection = document.querySelector('.featured-products .product-grid');
      if (featuredSection) {
        featuredSection.innerHTML = products.slice(0, 4).map(product => `
          <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description.substring(0, 60)}...</p>
            <p class="price">$${product.price}</p>
            <a href="/product/${product._id}" class="btn">View Details</a>
            <button onclick="addToCart('${product._id}', '${product.name}', ${product.price})" class="btn">Add to Cart</button>
          </div>
        `).join('');
      }
    })
    .catch(error => console.error('Error loading products:', error));
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  loadFeaturedProducts();
});
