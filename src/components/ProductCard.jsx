import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ toy }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="product-card"
    >
      <div className="image-box">
        <img src={toy.img} alt={toy.name} />
      </div>
      <p className="product-name">{toy.name}</p>
    </motion.div>
  );
};

export default ProductCard;