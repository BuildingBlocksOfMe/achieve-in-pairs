import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';

function Home() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">{t('home.welcome')}</h1>
        <p className="hero-subtitle">{t('home.subtitle')}</p>
        <Link to="/register" className="btn btn-primary btn-lg">
          {t('home.getStarted')}
        </Link>
      </section>

      <section className="features">
        <h2 className="section-title">{t('home.howItWorks')}</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">1</div>
            <p>{t('home.step1')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">2</div>
            <p>{t('home.step2')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">3</div>
            <p>{t('home.step3')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">4</div>
            <p>{t('home.step4')}</p>
          </div>
        </div>
      </section>

      <section className="benefits">
        <h2 className="section-title">Features</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>{t('home.features.matching')}</h3>
            <p>{t('home.features.matchingDesc')}</p>
          </div>
          <div className="benefit-card">
            <h3>{t('home.features.reports')}</h3>
            <p>{t('home.features.reportsDesc')}</p>
          </div>
          <div className="benefit-card">
            <h3>{t('home.features.support')}</h3>
            <p>{t('home.features.supportDesc')}</p>
          </div>
          <div className="benefit-card">
            <h3>{t('home.features.multilingual')}</h3>
            <p>{t('home.features.multilingualDesc')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
