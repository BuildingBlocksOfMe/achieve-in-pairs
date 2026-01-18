import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import './UserProfile.css';

function UserProfile({ userId, onClose }) {
  const { t } = useTranslation();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        setProfile(userDoc.data());
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="user-profile-modal">
        <div className="user-profile-content">
          <div className="loading">{t('common.loading')}</div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="user-profile-modal" onClick={onClose}>
      <div className="user-profile-content" onClick={(e) => e.stopPropagation()}>
        <div className="user-profile-header">
          <h2>{profile.displayName}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="user-profile-body">
          {profile.bio && (
            <div className="profile-field">
              <h3>{t('profile.bio')}</h3>
              <p>{profile.bio}</p>
            </div>
          )}

          {profile.myGoals && (
            <div className="profile-field">
              <h3>{t('profile.myGoals')}</h3>
              <p>{profile.myGoals}</p>
            </div>
          )}

          {profile.pairPreferences && (
            <div className="profile-field">
              <h3>{t('profile.pairPreferences')}</h3>
              <p>{profile.pairPreferences}</p>
            </div>
          )}

          {profile.interests && (
            <div className="profile-field">
              <h3>{t('profile.interests')}</h3>
              <p>{profile.interests}</p>
            </div>
          )}

          {!profile.bio && !profile.myGoals && !profile.pairPreferences && !profile.interests && (
            <p className="no-info">{t('profile.noProfileInfo')}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
