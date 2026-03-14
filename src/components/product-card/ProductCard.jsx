import React from 'react';
import { Star, ShoppingCart, Heart, Search } from 'lucide-react';
import './ProductCard.css';




const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="image-container">
        {product.isNew && <span className="badge-new">NEW</span>}
        <img src={product.image} alt={product.name} />
        <div className="hover-actions">
          <button title="Add to Cart"><ShoppingCart size={18} /></button>
          <button title="Add to Wishlist"><Heart size={18} /></button>
          <button title="Quick View"><Search size={18} /></button>
        </div>
      </div>
      
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="price-tag">
          {product.oldPrice && <span className="old-price">${product.oldPrice.toFixed(2)}</span>}
          <span className="current-price">${product.price.toFixed(2)}</span>
        </div>
        <div className="rating">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              fill={i < product.rating ? "#ffb400" : "none"} 
              stroke={i < product.rating ? "#ffb400" : "#ccc"} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;