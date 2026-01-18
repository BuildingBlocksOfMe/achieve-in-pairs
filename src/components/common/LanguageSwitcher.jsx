import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const { updateUserLanguage } = useAuth();

  const handleLanguageChange = async (e) => {
    const newLanguage = e.target.value;
    await i18n.changeLanguage(newLanguage);
    
    // Update user profile language if logged in
    if (updateUserLanguage) {
      try {
        await updateUserLanguage(newLanguage);
      } catch (error) {
        console.error('Failed to update user language:', error);
      }
    }
  };

  return (
    <div className="language-switcher">
      <select
        value={i18n.language}
        onChange={handleLanguageChange}
        className="language-select"
      >
        <option value="en">English</option>
        <option value="ja">日本語</option>
        <option value="pt">Português</option>
      </select>
    </div>
  );
}

export default LanguageSwitcher;
