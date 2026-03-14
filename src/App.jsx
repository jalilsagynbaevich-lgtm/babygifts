import React from 'react';
import ProductPage from './components/ProductPage/ProductPage';
import './App.css'; // Общие стили для приложения

function App() {
  return (
    <div className="App">
      {/* Простая Шапка Сайта */}
      <header className="site-header">
        <div className="header-container">
          {/* <div className="logo">BabyJoy 🧸</div> */}
          <nav className="main-nav">
            {/* <a href="#catalog">Каталог</a>
            <a href="#new">Новинки</a>
            <a href="#sale">Скидки</a>
            <a href="#about">О нас</a> */}
          </nav>
          <div className="header-actions">
            <span>Поиск</span>
            <span>Избранное (0)</span>
            <span className="cart-icon">Корзина (1)</span>
          </div>
        </div>
      </header>

      {/* Основной контент - Страница товара */}
      <main>
        <ProductPage />
      </main>

      {/* Простой Подвал Сайта */}
      {/* <footer className="site-footer">
        <div className="footer-container">
          <p>© 2026 BabyJoy Inc. Все для счастливого детства.</p>
          <div className="footer-links">
            <a href="#">Доставка</a>
            <a href="#">Оплата</a>
            <a href="#">Контакты</a>
          </div>
        </div>
      </footer> */}
    </div>
  );
}

export default App;