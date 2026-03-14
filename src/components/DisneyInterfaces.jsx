import React from 'react';
import { Search, Menu, ChevronLeft, ChevronRight, Facebook, Twitter } from 'lucide-react';
import './DisplayInterfaces.css';

const characters = [
  {
    id: 1,
    name: 'Rosetta',
    movie: 'Angel',
    color: '#e62e3d',
    img: 'https://pictures.pibig.info/uploads/posts/2023-04/1680920128_pictures-pibig-info-p-rozovii-stich-risunok-pinterest-2.png', // Замените на реальные PNG
  },
  {
    id: 2,
    name: 'Sadness',
    movie: 'Stich',
    color: '#2a69c2',
    img: 'https://avatanplus.com/files/resources/original/5ee25655f03e0172a4213fe0.png',
  },
  {
    id: 3,
    name: 'Disgust',
    movie: 'Stich',
    color: '#428a32',
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d2/Stitch_%28Lilo_%26_Stitch%29.svg/250px-Stitch_%28Lilo_%26_Stitch%29.svg.png",
  }
];

const DisneyInterface = () => {
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-brand">Disney</span>
          <span className="logo-text">Characters</span>
        </div>
        <div className="search-bar">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search characters..." />
        </div>
        <div className="menu-btn">
          <span>Menu</span>
          <Menu size={20} />
        </div>
      </header>

      {/* Main Content */}
      <main className="cards-grid">
        {characters.map((char) => (
          <div key={char.id} className="card-wrapper">
            <div className="character-img-box">
              <img src={char.img} alt={char.name} className="character-img" />
            </div>
            <div className="card-bg" style={{ backgroundColor: char.color }}>
              <div className="card-info">
                <h3>{char.name}</h3>
                <p>Movie <span>{char.movie}</span></p>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="socials">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>
        <div className="pagination">
          <button className="prev"><ChevronLeft size={20} /> Prev</button>
          <button className="next">Next <ChevronRight size={20} /></button>
        </div>
      </footer>
    </div>
  );
};

export default DisneyInterface;