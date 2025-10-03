import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import './experiments.css';

// Sample product data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    rating: 4.5,
    reviews: 128
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
    category: "Electronics",
    description: "Advanced smartwatch with health monitoring, GPS, and water resistance.",
    rating: 4.3,
    reviews: 89
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    category: "Accessories",
    description: "Durable laptop backpack with multiple compartments and USB charging port.",
    rating: 4.7,
    reviews: 203
  },
  {
    id: 4,
    name: "Coffee Maker",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
    category: "Home",
    description: "Programmable coffee maker with thermal carafe and auto-brew feature.",
    rating: 4.2,
    reviews: 156
  },
  {
    id: 5,
    name: "Yoga Mat",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop",
    category: "Fitness",
    description: "Non-slip yoga mat with extra cushioning for comfortable practice.",
    rating: 4.6,
    reviews: 94
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
    category: "Electronics",
    description: "Portable Bluetooth speaker with 360-degree sound and waterproof design.",
    rating: 4.4,
    reviews: 167
  }
];

// Product Card Component
const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button 
            className="btn btn-primary"
            onClick={() => navigate(`/experiment4/product/${product.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
          <span className="rating-text">({product.reviews} reviews)</span>
        </div>
        <div className="product-price">${product.price}</div>
        <button 
          className="btn btn-secondary add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

// Product Catalog Component
const ProductCatalog = ({ cart, setCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="product-catalog">
      <div className="catalog-header">
        <h2>Product Catalog</h2>
        <div className="catalog-controls">
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="products-grid">
        {sortedProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

// Product Detail Component
const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/experiment4')} className="btn btn-primary">
          Back to Catalog
        </button>
      </div>
    );
  }

  const addToCart = () => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="product-detail">
      <button onClick={() => navigate('/experiment4')} className="back-btn">
        ← Back to Catalog
      </button>
      
      <div className="product-detail-content">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-category">{product.category}</p>
          
          <div className="product-rating">
            <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews-count">({product.reviews} reviews)</span>
          </div>
          
          <div className="product-price">${product.price}</div>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          <div className="product-actions">
            <button onClick={addToCart} className="btn btn-primary add-to-cart-large">
              Add to Cart
            </button>
            <button 
              onClick={() => navigate('/experiment4/cart')} 
              className="btn btn-secondary"
            >
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Shopping Cart Component
const ShoppingCart = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
        <button onClick={() => navigate('/experiment4')} className="btn btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="cart-header">
        <h2>Shopping Cart ({getTotalItems()} items)</h2>
        <button onClick={() => navigate('/experiment4')} className="btn btn-secondary">
          Continue Shopping
        </button>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-category">{item.category}</p>
              <p className="cart-item-price">${item.price}</p>
            </div>
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              <div className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => removeItem(item.id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total: ${getTotalPrice()}</h3>
        </div>
        <div className="cart-actions">
          <button className="btn btn-primary checkout-btn">
            Proceed to Checkout
          </button>
          <button 
            onClick={() => setCart([])}
            className="btn btn-secondary clear-cart-btn"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// E-commerce Navigation
const EcommerceNav = ({ cartItemCount }) => {
  return (
    <nav className="ecommerce-nav">
      <div className="nav-container">
        <Link to="/experiment4" className="nav-logo">
          ShopReact
        </Link>
        <div className="nav-links">
          <Link to="/experiment4" className="nav-link">Products</Link>
          <Link to="/experiment4/cart" className="nav-link cart-link">
            Cart ({cartItemCount})
          </Link>
        </div>
      </div>
    </nav>
  );
};

// Main Experiment4 Component
const Experiment4 = () => {
  const [cart, setCart] = useState([]);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="experiment4">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 4: E-commerce Website</h1>
        <p className="experiment-description">
          Multi-page e-commerce site with React Router navigation, product catalog, detail pages, and shopping cart
        </p>
      </div>

      <div className="ecommerce-app">
        <EcommerceNav cartItemCount={cartItemCount} />
        
        <div className="ecommerce-content">
          <Routes>
            <Route 
              path="/" 
              element={<ProductCatalog cart={cart} setCart={setCart} />} 
            />
            <Route 
              path="/product/:id" 
              element={<ProductDetail cart={cart} setCart={setCart} />} 
            />
            <Route 
              path="/cart" 
              element={<ShoppingCart cart={cart} setCart={setCart} />} 
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Experiment4;
