// src/components/ProductCard.jsx
import React from 'react';
import { ShoppingBasket, Heart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="badge-stack">
        {product.sale && <span className="badge sale">SALE!</span>}
        {product.isNew && <span className="badge new">NEW!</span>}
      </div>

      <div className="overlay">
        <button className="icon-btn"><ShoppingBasket size={24} /></button>
        <button className="icon-btn"><Heart size={24} /></button>
      </div>

      <div className="img-container">
        <img src={product.img} alt={product.name} className="product-img" />
      </div>

      <h3 className="product-name">{product.name}</h3>
      <div className="prices">
        {product.oldPrice && <span className="price-old">${product.oldPrice}</span>}
        <span className="price-new">${product.price}</span>
      </div>

      <div className="stars">
        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
      </div>
    </div>
  );
};

export default ProductCard;