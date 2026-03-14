import React from 'react';
import { motion } from 'framer-motion';

// 1. Сүрөттү импорттойбуз жана ага ат беребиз (мисалы: ayuuImg)
// import ayuuImg from '../assets/bear-main.png'; 

const Hero = () => {
  return (
    <div className="hero-image-container">
      {/* 2. Эми src ичине импорттолгон атты { } кашаага ороп жазабыз */}
      <motion.img 
        src={"https://avatars.mds.yandex.net/i?id=087da2891d3b4626429c6464317ee850_l-5877516-images-thumbs&n=13"} 
        animate={{ y: [0, -15, 0] }}
        className="main-toy"
      />
    </div>
  );
};
export default Hero;