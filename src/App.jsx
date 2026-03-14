// src/App.js
import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

const products = [
  { id: 1, name: "Wooden Educational Toy", price: 49, oldPrice: 59, img: "https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/t/27/bd8c2d96-c932-42a9-ac63-158ef483e301.jpg", sale: true, isNew: true },
  { id: 2, name: "Educational Toys", price: 79, img: "https://tumama-kids.com/cdn/shop/files/Montessori_Educational_Toy_Set_for_Toddlers-818.webp?v=1747209466", isNew: true },
  { id: 3, name: "School Bus XXL", price: 59, img: "https://jobstomoveamerica.org/wp-content/uploads/2023/06/Blue_Bird_Boston_Public_Schools_EV_Buses_04-2023_FINAL.jpeg", isNew: true },
  { id: 4, name: "Wooden Educational Toy", price: 49, oldPrice: 59, img: "https://tiimg.tistatic.com/fp/1/002/496/educational-toys-491.jpg", sale: true, isNew: true },
  { id: 5, name: "Educational Toys", price: 79, img: "https://m.media-amazon.com/images/I/71-Bj+yjZ9L.jpg" },
  { id: 6, name: "School Bus XXL", price: 59, img: "https://www.truck1.eu/img/xxl/46530/International-3800-Netherlands_46530_7684270861.jpg" },
  { id: 7, name: "Wooden Educational Toy", price: 45, img: "https://m.media-amazon.com/images/I/71KIocz1MPL._AC_UF894,1000_QL80_.jpg", outOfStock: true },
  { id: 8, name: "Dolly Doll Doll", price: 29, oldPrice: 39, img: "https://m.media-amazon.com/images/I/71XUL-joZ2L.jpg" },
  { id: 9, name: "Dino-Tummy Toy", price: 199, img: "https://i5.walmartimages.com/asr/5d91977f-8f92-4ff2-b5be-7a4bc81c8636.a5d160374139f9c3d6de763885b5b2c0.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF" },
];
  // калган тауарларды ушундай эле кошсоңуз болот

function App() {
  return (
    <div className="container">
      <header className="header">
        <h2 className="title">Best Sellers</h2>
        {/* <select className="sort-select">
          <option></option>
        </select> */}
      </header>

      <div className="product-grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

export default App;