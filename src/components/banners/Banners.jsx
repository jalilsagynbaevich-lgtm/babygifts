import React from 'react';
import { PhoneCall } from 'lucide-react';
import './Banner.css';

// Средний баннер с телефоном
export const ContactBanner = () => (
  <div className="contact-banner">
    <div className="banner-content">
      <p>Call Us - Free support!</p>
      <h2><PhoneCall size={28} /> 084 - 1900 - 1994</h2>
      <p>We are online 24/7</p>
    </div>
  </div>
);

// Нижние рекламные блоки
export const PromoBanners = () => (
  <div className="promo-container">
    <div className="promo-box birthday-promo">
      <div className="promo-text">
        <h3>Birthday <span>GIFTS</span></h3>
      </div>
    </div>
    <div className="promo-box discount-promo">
      <div className="promo-text">
        <h3>50% OFF</h3>
        <p>All Summer Items in 2024</p>
      </div>
    </div>
  </div>
);