import { useTranslation } from 'react-i18next';
import './About.css';

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { value: '10+', labelKey: 'about.stats.years' },
    { value: '70+', labelKey: 'about.stats.countries' },
    { value: '50+', labelKey: 'about.stats.products' },
    { value: '500+', labelKey: 'about.stats.customers' }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">{t('about.title')}</h2>
        <p className="section-subtitle">{t('about.subtitle')}</p>

        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.pexels.com/photos/7937644/pexels-photo-7937644.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Production facility"
            />
          </div>
          <div className="about-text">
            <p className="about-paragraph">{t('about.description1')}</p>
            <p className="about-paragraph">{t('about.description2')}</p>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{t(stat.labelKey)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
