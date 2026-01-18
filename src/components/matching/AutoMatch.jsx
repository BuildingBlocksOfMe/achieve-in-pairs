import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { joinMatchingQueue, leaveMatchingQueue } from '../../services/matchingService';
import './Matching.css';

function AutoMatch() {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('quit_smoking');
  const [matchAnyone, setMatchAnyone] = useState(false);
  const [inQueue, setInQueue] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const categories = [
    'quit_smoking',
    'quit_drinking',
    'diet',
    'exercise',
    'study',
    'reading',
    'meditation',
    'other'
  ];

  const handleJoinQueue = async () => {
    try {
      setLoading(true);
      setMessage('');
      await joinMatchingQueue(currentUser.uid, selectedCategory, matchAnyone);
      setInQueue(true);
      setMessage(t('matching.inQueue'));
    } catch (error) {
      console.error('Error joining queue:', error);
      setMessage(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveQueue = async () => {
    try {
      setLoading(true);
      setMessage('');
      await leaveMatchingQueue(currentUser.uid);
      setInQueue(false);
      setMessage('');
    } catch (error) {
      console.error('Error leaving queue:', error);
      setMessage(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auto-match">
      <div className="info-box">
        <p>{t('matching.autoMatchInfo')}</p>
      </div>

      <div className="form-group">
        <label className="form-label">{t('goals.category')}</label>
        <select
          className="form-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          disabled={inQueue || loading}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {t(`goals.categories.${cat}`)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={matchAnyone}
            onChange={(e) => setMatchAnyone(e.target.checked)}
            disabled={inQueue || loading}
          />
          <span>{t('matching.matchAnyCategory')}</span>
        </label>
      </div>

      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-info'}`}>
          {message}
        </div>
      )}

      <div className="action-buttons">
        {!inQueue ? (
          <button
            className="btn btn-primary"
            onClick={handleJoinQueue}
            disabled={loading}
          >
            {loading ? t('common.loading') : t('matching.joinQueue')}
          </button>
        ) : (
          <button
            className="btn btn-outline"
            onClick={handleLeaveQueue}
            disabled={loading}
          >
            {loading ? t('common.loading') : t('matching.leaveQueue')}
          </button>
        )}
      </div>
    </div>
  );
}

export default AutoMatch;
