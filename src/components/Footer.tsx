import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src="/neviiza-gida-logo.jpg" alt="Elmas Sweet" />
        </div>

        <div className="footer-info">
          <p className="footer-item">
            <span>📍</span>
            Fevziçakmak, Hüdai Cd. NO:39, 42050 Konya / TÜRKİYE
          </p>
          <p className="footer-item">
            <span>📞</span>
            +90 332 342 43 31
          </p>
          <p className="footer-item">
            <span>🕐</span>
            Hafta İçi: 09:00 - 20:00 · Kapalı
          </p>
        </div>

        <div className="social-links">
          <a href="#" aria-label="Twitter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="#FFC0CB"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#FFC0CB" strokeWidth="2"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>2025 Elmas Sweet</p>
      </div>
    </footer>
  );
};

export default Footer;
