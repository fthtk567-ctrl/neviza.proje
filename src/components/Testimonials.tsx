import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { testimonials } from '../lib/mockData';
import './Testimonials.css';

const Testimonials = () => {
  const { i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const getTestimonialMessage = (testimonial: typeof testimonials[0]) => {
    return i18n.language === 'tr' ? testimonial.messageTr : testimonial.messageEn;
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 2);

  return (
    <section id="testimonials" className="testimonials-section">
      <h2 className="testimonials-title">Müşterilerimiz ne diyor:</h2>

      <div className="testimonials-container">
        {visibleTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-message">{getTestimonialMessage(testimonial)}</p>
            <div className="testimonial-author">
              <div className="author-name">{testimonial.name}</div>
              <div className="author-date">29-04-2021 13:23:47</div>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-dots">
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`dot ${currentIndex === index ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
