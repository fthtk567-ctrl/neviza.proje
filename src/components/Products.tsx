import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { products } from '../lib/mockData';
import './Products.css';

const Products = () => {
  const { i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const currentProducts = products.slice(currentIndex, currentIndex + itemsPerPage);

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < products.length) {
      setCurrentIndex(currentIndex + itemsPerPage);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - itemsPerPage);
    }
  };

  const getProductName = (product: typeof products[0]) => {
    return i18n.language === 'tr' ? product.nameTr : product.nameEn;
  };

  return (
    <section id="products" className="products-section">
      <h2 className="products-title">Ürünlerimiz</h2>

      <div className="products-carousel">
        <button
          className="carousel-arrow carousel-arrow-left"
          onClick={prevSlide}
          disabled={currentIndex === 0}
        >
          ‹
        </button>

        <div className="products-container">
          {currentProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-wrapper" style={{ background: product.bgColor }}>
                <img src={product.imageUrl} alt={getProductName(product)} />
              </div>
              <h3 className="product-name">{getProductName(product)}</h3>
              <button className="product-btn">İNCELE</button>
            </div>
          ))}
        </div>

        <button
          className="carousel-arrow carousel-arrow-right"
          onClick={nextSlide}
          disabled={currentIndex + itemsPerPage >= products.length}
        >
          ›
        </button>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: totalPages }).map((_, index) => (
          <span
            key={index}
            className={`dot ${Math.floor(currentIndex / itemsPerPage) === index ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index * itemsPerPage)}
          />
        ))}
      </div>
    </section>
  );
};

export default Products;
