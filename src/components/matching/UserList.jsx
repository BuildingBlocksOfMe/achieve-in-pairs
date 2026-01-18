import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { searchUsers, sendPairRequest } from '../../services/matchingService';
import Loading from '../common/Loading';
import UserProfile from './UserProfile';
import './Matching.css';

function UserList() {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [message, setMessage] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [existingPairs, setExistingPairs] = useState([]);

  const categories = [
    'all',
    'quit_smoking',
    'quit_drinking',
    'diet',
    'exercise',
    'study',
    'reading',
    'meditation',
    'other'
  ];

  useEffect(() => {
    handleSearch();
    fetchExistingPairs();
  }, [selectedCategory]);

  const fetchExistingPairs = async () => {
    try {
      const { getUserPairs } = await import('../../services/matchingService');
      const pairs = await getUserPairs(currentUser.uid);
      const partnerIds = pairs.map(pair => 
        pair.userIds.find(id => id !== currentUser.uid)
      );
      setExistingPairs(partnerIds);
    } catch (error) {
      console.error('Error fetching existing pairs:', error);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setMessage('');
      const results = await searchUsers(
        selectedCategory === 'all' ? null : selectedCategory,
        currentUser.uid
      );
      setUsers(results);
    } catch (error) {
      console.error('Error searching users:', error);
      setMessage(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async (toUserId) => {
    try {
      await sendPairRequest(
        currentUser.uid, 
        toUserId, 
        selectedCategory !== 'all' ? selectedCategory : null,
        null // Will be filled when accepted
      );
      setMessage(t('matching.requestSent'));
      setTimeout(() => setMessage(''), 3000);
      fetchExistingPairs(); // Refresh pairs list
    } catch (error) {
      console.error('Error sending request:', error);
      setMessage(t('common.error'));
    }
  };

  const isAlreadyPaired = (userId) => {
    return existingPairs.includes(userId);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="user-list">
      <div className="info-banner">
        <span className="info-icon">ℹ️</span>
        <span>{t('matching.multiplePairsAllowed')}</span>
      </div>

      <div className="search-section">
        <div className="form-group">
          <label className="form-label">{t('goals.category')}</label>
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : t(`goals.categories.${cat}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="users-grid">
        {users.length === 0 ? (
          <div className="empty-state">
            <p>{t('matching.noUsersFound')}</p>
          </div>
        ) : (
          users.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-info">
                <h3>
                  {user.displayName}
                  {isAlreadyPaired(user.id) && (
                    <span className="paired-badge">{t('matching.alreadyPaired')}</span>
                  )}
                </h3>
                <p className="user-email">{user.email}</p>
                {user.bio && (
                  <p className="user-bio">{user.bio.substring(0, 100)}{user.bio.length > 100 ? '...' : ''}</p>
                )}
              </div>
              <div className="user-actions">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setSelectedUserId(user.id)}
                >
                  {t('profile.viewProfile')}
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSendRequest(user.id)}
                >
                  {t('matching.sendRequest')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedUserId && (
        <UserProfile
          userId={selectedUserId}
          onClose={() => setSelectedUserId(null)}
        />
      )}
    </div>
  );
}

export default UserList;
