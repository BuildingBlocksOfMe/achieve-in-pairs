import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Header.css';

function Header() {
  const { currentUser, logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <h1>{t('common.appName')}</h1>
        </Link>

        <nav className="header-nav">
          {currentUser ? (
            <>
              <Link to="/dashboard" className="nav-link">
                {t('nav.dashboard')}
              </Link>
              <Link to="/matching" className="nav-link">
                {t('nav.matching')}
              </Link>
              <Link to="/profile" className="nav-link">
                {t('nav.profile')}
              </Link>
              <LanguageSwitcher />
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                {t('common.logout')}
              </button>
            </>
          ) : (
            <>
              <LanguageSwitcher />
              <Link to="/login" className="btn btn-outline btn-sm">
                {t('common.login')}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t('common.register')}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
