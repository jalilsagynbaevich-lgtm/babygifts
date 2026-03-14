import React from 'react';
import { Star } from 'lucide-react';
import './ProductGrid.css'; // CSS файлды бул жерден чакырабыз

const products = [
  {
    id: 1,
    name: "Women's Belted Fastpitch Softball Pant",
    price: 105.00,
    oldPrice: null,
    image: "https://i.pinimg.com/1200x/b2/eb/cf/b2ebcf6d02069c1708419c49e294c25e.jpg", 
    colors: ["black", "blue", "red", "white"],
    badge: null
  },
  {
    id: 2,
    name: "Columbia Women's Switchback Long Jacket",
    price: 195.00,
    oldPrice: null,
    image: "https://i.pinimg.com/1200x/12/43/17/124317175eac3734e16a144c17102c0f.jpg",
    colors: ["red", "orange", "gray", "green", "blue"],
    badge: null
  },
  {
    id: 3,
    name: "Christmas Women's 5 Pack Show Socks",
    price: 75.00,
    oldPrice: 200.00,
    image: "https://i.pinimg.com/1200x/99/a1/50/99a1503fb6cde03ee8c711df3cffd3d4.jpg",
    colors: [],
    badge: "-62.5%"
  },
  {
    id: 4,
    name: "Burvogue Shapewear for Women",
    price: 410.00,
    oldPrice: null,
    image: "https://i.pinimg.com/1200x/5d/0a/dc/5d0adcffcdb20f6531e9482352d08fdb.jpg",
    colors: [],
    badge: "Sold Out"
  }
];

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      {product.badge && <div className="badge">{product.badge}</div>}
      
      <div className="image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>

      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="star-icon" />
        ))}
      </div>

      <h3 className="product-name">{product.name}</h3>

      <div className="price-container">
        <span className="current-price">${product.price.toFixed(2)}</span>
        {product.oldPrice && (
          <span className="old-price">${product.oldPrice.toFixed(2)}</span>
        )}
      </div>

      <div className="colors">
        {product.colors.map((color, index) => (
          <div 
            key={index} 
            className="color-dot" 
            style={{ backgroundColor: color }} 
          />
        ))}
      </div>

      <button className="btn-option">Select Option</button>
    </div>
  );
};

const ProductGrid = () => {
  return (
    <div className="container">
      <div className="title-wrapper">
        <h2 className="title">Best Collections for Baby</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;