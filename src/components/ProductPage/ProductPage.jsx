import React, { useState } from 'react';
// Импорт иконок
import { FiArrowLeft, FiArrowRight, FiHeart, FiShoppingCart, FiMinus, FiPlus, FiTag, FiGift, FiTruck } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai'; // Заполненная звезда
import { FaFacebookF, FaInstagram, FaWhatsapp, FaShareAlt } from 'react-icons/fa'; // Иконки соцсетей

import './ProductPage.css';

// Заглушки для изображений (замените на свои realтные пути к файлам)
const placeholderMain = "https://img-edg.joomcdn.net/ec06863505949c288c9211e320e29782468c39a0_original.jpeg";
const placeholderThumb = "https://img-edg.joomcdn.net/ec06863505949c288c9211e320e29782468c39a0_original.jpeg";

const ProductPage = () => {
  // Данные о товаре (в реальном проекте они будут приходить с бэкенда)
  const product = {
    category: "Мягкие игрушки",
    name: "Плюшевый Мишка 'Мятное Облако'",
    sku: "BABY-BEAR-001",
    rating: 4.8,
    reviews: 128,
    price: 2490,
    oldPrice: 3200,
    description: "Этот невероятно мягкий и гипоаллергенный мишка станет лучшим другом для вашего малыша. Идеально подходит для обнимашек и сна. Сделан с любовью из безопасных материалов.",
    sizes: ["S (25 см)", "M (40 см)", "L (60 см)"],
    tags: ["Игрушки", "Подарки", "Для детей", "Новинка"],
    images: [
      placeholderMain,
      "https://i.siteapi.org/G3OYVFkY5licmOIMc28fMeGL6XE=/fit-in/1024x768/center/top/17a631db241f35e.me.s.siteapi.org/img/a17957ba33477813eb348ac3ddeb76789bb5927b.jpg",
      "https://sunroseufa.ru/images/podarok/uploads/plyushevyj_mishka.1200x800w.jpg",
      "https://mishka34.ru/image/cache/catalog/croppedImg_1993228611-1015x1320.png"
    ]
  };

  // Состояние для активного изображения в галерее
  const [mainImage, setMainImage] = useState(product.images[0]);
  // Состояние для выбранного размера
  const [selectedSize, setSelectedSize] = useState(product.sizes[1]); // По умолчанию выбран M
  // Состояние для количества товара
  const [quantity, setQuantity] = useState(1);

  // Функция для отрисовки звезд рейтинга
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <AiFillStar 
        key={index} 
        className={index + 1 <= Math.round(rating) ? 'star filled' : 'star'} 
      />
    ));
  };

  // Обработчики изменения количества
  const handleQuantityChange = (type) => {
    if (type === 'plus') {
      setQuantity(prev => prev + 1);
    } else if (type === 'minus' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="product-page-wrapper">
      <div className="product-page-container">
        
        {/* === ЛЕВАЯ КОЛОНКА: ГАЛЕРЕЯ === */}
        <div className="product-gallery">
          <div className="main-image-container">
            <button className="gallery-nav prev"><FiArrowLeft size={24} /></button>
            <img src={mainImage} alt={product.name} className="main-image" />
            <button className="gallery-nav next"><FiArrowRight size={24} /></button>
          </div>
          <div className="thumbnails-container">
            {product.images.map((imgUrl, index) => (
              <img 
                key={index} 
                src={imgUrl} 
                alt={`Миниатюра ${index + 1}`} 
                className={`thumbnail ${mainImage === imgUrl ? 'active' : ''}`}
                onClick={() => setMainImage(imgUrl)}
              />
            ))}
          </div>
        </div>

        {/* === ПРАВАЯ КОЛОНКА: ИНФОРМАЦИЯ === */}
        <div className="product-info">
          <div className="info-header">
            <span className="product-category">{product.category}</span>
            <span className="stock-status in-stock">В наличии</span>
          </div>
          
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-meta-top">
            <span className="sku">АРТ: {product.sku}</span>
            <div className="product-rating">
              <div className="stars">{renderStars(product.rating)}</div>
              <span className="rating-text"><strong>{product.rating}</strong> ({product.reviews} отзывов)</span>
            </div>
          </div>

          <div className="product-price-block">
            <span className="current-price">{product.price.toLocaleString('ru-RU')} ₽</span>
            {product.oldPrice && (
              <span className="old-price">{product.oldPrice.toLocaleString('ru-RU')} ₽</span>
            )}
            <span className="discount-badge">Экономия {(product.oldPrice - product.price).toLocaleString('ru-RU')} ₽</span>
          </div>

          <p className="product-description">{product.description}</p>

          {/* Преимущества с иконками */}
          <div className="product-highlights">
            <div className="highlight-item"><FiGift /> Идеальный подарок</div>
            <div className="highlight-item"><FiTag /> Гипоаллергенно</div>
            <div className="highlight-item"><FiTruck /> Быстрая доставка</div>
          </div>

          {/* Выбор размера */}
          <div className="size-selector">
            <p className="selector-title">Выберите размер:</p>
            <div className="size-options">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  className={`size-option ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Блок действий (количество и кнопки) */}
          <div className="actions-block">
            <div className="quantity-selector">
              <button onClick={() => handleQuantityChange('minus')}><FiMinus /></button>
              <span className="quantity-value">{quantity}</span>
              <button onClick={() => handleQuantityChange('plus')}><FiPlus /></button>
            </div>
            
            <button className="btn-add-to-cart">
              <FiShoppingCart size={20} /> Добавить в корзину
            </button>
            
            <button className="btn-wishlist">
              <FiHeart size={20} />
            </button>
          </div>

          {/* Кнопка "Купить в один клик" */}
          <button className="btn-buy-now">Купить сейчас</button>

          {/* Мета-информация и шеринг */}
          <div className="product-meta-bottom">
            <div className="tags-block">
              <strong>Теги:</strong>
              {product.tags.map(tag => (
                <span key={tag} className="tag-item">{tag}</span>
              ))}
            </div>
            <div className="share-block">
              <span><FaShareAlt /> Поделиться:</span>
              <div className="share-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaWhatsapp /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;