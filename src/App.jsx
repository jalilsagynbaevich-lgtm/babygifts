import React from 'react';
import ProductCard from './components/product-card/ProductCard';
import { ContactBanner, PromoBanners } from './components/banners/Banners';
const products = [
  {
    id: 1,
    name: "Мягкий плюшевый мишка",
    price: 120.00,
    oldPrice: 150.00,
    rating: 5,
    image: "https://www.amadey-print.ru/upload/resize_cache/custom/c9f082418b13010240ee3622ccb69942.png", // Замени на реальные ссылки
    isNew: true
  },
  {
    id: 2,
    name: "Розовый стич",
    price: 180.00,
    oldPrice: 200.00,
    rating: 4,
    image: "https://static.insales-cdn.com/images/products/1/4969/628437865/9108553953_1196184150-removebg-preview__1_.png",
    isNew: true
  },
  {
    id: 3,
    name: "Зеленая игрушка лабубу",
    price: 50.00,
    oldPrice: 60.00,
    rating: 5,
    image: "https://белоеяблоко.рф/upload/iblock/365/0lg2og0m0kaksia3vz58cwoxntssnmzn.png",
    isNew: true
  },
  {
    id: 4,
    name: "Синий трактор",
    price: 80.00,
    oldPrice: 100.00,
    rating: 4,
    image: "https://cdn.ime.by/UserFiles/images/catalog/Goods/0744/09030744/norm/09030744.n_0.png?s=262x349",
    isNew: false
  },
  // Добавь остальные товары по аналогии...
];

function App() {
  return (
    <div className="container">
      <header className="section-header">
        <h2>SALE PRODUCTS</h2>
        <nav className="filter-nav">
          <span>New</span> • <span>Top Rated</span> • <span>Trending</span> • <span>Best Offer</span>
        </nav>
      </header>

      {/* Обернули в класс products-grid для адаптивности */}
      <div className="products-grid">
        {products.map(item => <ProductCard key={item.id} product={item} />)}
      </div>

      <ContactBanner />

      <header className="section-header arrival-header">
        <h2>NEW ARRIVALS</h2>
      </header>

      <div className="products-grid">
        {products.slice(0, 4).map(item => <ProductCard key={item.id} product={item} />)}
      </div>

      <PromoBanners />
    </div>
  );
}

export default App;