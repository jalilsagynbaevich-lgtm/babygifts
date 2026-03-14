import React from 'react';
import { ShoppingBasket, Heart, Star } from 'lucide-react';
import './ProductCard.css';

const products = [
  { id: 1, name: "Wooden Educational Toy", price: 49, oldPrice: 59, img: "https://www.shumee.in/cdn/shop/files/triangle.jpg?v=1770021843&width=600", badge: "SALE", isNew: true },
  { id: 2, name: "Educational Toys", price: 79, img: "https://via.placeholder.com/150", isNew: true },
  { id: 3, name: "School Bus XXL", price: 59, img: "https://via.placeholder.com/150", isNew: true },
  // Қалған тауарларды осылай қоса беруге болады
];

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="badges">
        {product.badge && <span className="badge badge-sale">SALE!</span>}
        {product.isNew && <span className="badge badge-new">NEW!</span>}
      </div>

      <div className="image-container">
        <img src={product.img} alt={product.name} className="product-img" />
        <div className="overlay">
          <button className="icon-btn"><ShoppingBasket size={22} /></button>
          <button className="icon-btn"><Heart size={22} /></button>
        </div>
      </div>

      <div className="info">
        <h3 className="product-name">{product.name}</h3>
        <div className="price-row">
          {product.oldPrice && <span className="old-price">${product.oldPrice}</span>}
          <span className="current-price">${product.price}</span>
        </div>
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>
      </div>
    </div>
  );
};

const ToyStore = () => {
  return (
    <div className="store-container">
      <header className="header">
        <h2 className="title">Best Sellers</h2>
        <select className="sort-select">
          <option></option>
        </select>
      </header>

      <div className="grid">
        {products.map(item => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default ToyStore;