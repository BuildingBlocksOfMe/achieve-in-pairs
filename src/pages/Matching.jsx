import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import UserList from '../components/matching/UserList';
import AutoMatch from '../components/matching/AutoMatch';
import PairRequest from '../components/matching/PairRequest';
import './Matching.css';

function Matching() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('manual');

  return (
    <div className="matching">
      <div className="matching-header">
        <h1>{t('matching.title')}</h1>
      </div>

      <div className="matching-tabs">
        <button
          className={`tab-button ${activeTab === 'manual' ? 'active' : ''}`}
          onClick={() => setActiveTab('manual')}
        >
          {t('matching.manual')}
        </button>
        <button
          className={`tab-button ${activeTab === 'auto' ? 'active' : ''}`}
          onClick={() => setActiveTab('auto')}
        >
          {t('matching.auto')}
        </button>
        <button
          className={`tab-button ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          {t('matching.pendingRequests')}
        </button>
      </div>

      <div className="matching-content">
        {activeTab === 'manual' && <UserList />}
        {activeTab === 'auto' && <AutoMatch />}
        {activeTab === 'requests' && <PairRequest />}
      </div>
    </div>
  );
}

export default Matching;
