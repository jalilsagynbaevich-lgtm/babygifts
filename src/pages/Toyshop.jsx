import React, { useState } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { TOYS_DATA } from '../data/toysData';
import './ToyShop.css';

const Toyshop = () => {
  const [category, setCategory] = useState('Toys');

  // Фильтрация логикасы ушул жерде
  const filteredToys = TOYS_DATA.filter(t => t.category === category);

  return (
    <div className="toyshop-page">
      {/* Навигацияны ушул жерге же өзүнчө компонентке койсоң болот */}
      <nav className="navbar">
        <div className="logo">Vibe</div>
        <ul className="nav-links">
          {['Summer', 'School', 'Toys', 'Events'].map(item => (
            <li 
              key={item} 
              onClick={() => setCategory(item)}
              className={category === item ? 'active' : ''}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero бөлүгү */}
      <Hero />

      {/* Продукттар бөлүгү */}
      <section className="products-container">
        <div className="products-grid">
          {filteredToys.map(toy => (
            <ProductCard key={toy.id} toy={toy} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Toyshop;