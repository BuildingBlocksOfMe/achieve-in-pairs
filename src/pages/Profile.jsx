import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import './Profile.css';

function Profile() {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  
  const [profile, setProfile] = useState({
    displayName: '',
    bio: '',
    myGoals: '',
    pairPreferences: '',
    interests: '',
  });

  useEffect(() => {
    fetchProfile();
  }, [currentUser]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setProfile({
          displayName: data.displayName || '',
          bio: data.bio || '',
          myGoals: data.myGoals || '',
          pairPreferences: data.pairPreferences || '',
          interests: data.interests || '',
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      setMessage(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage('');
      
      await updateDoc(doc(db, 'users', currentUser.uid), {
        displayName: profile.displayName,
        bio: profile.bio,
        myGoals: profile.myGoals,
        pairPreferences: profile.pairPreferences,
        interests: profile.interests,
      });

      setMessage(t('profile.profileUpdated'));
      setEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage(t('common.error'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">{t('common.loading')}</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h1>{t('profile.title')}</h1>
          {!editing ? (
            <button className="btn btn-primary" onClick={() => setEditing(true)}>
              {t('profile.editProfile')}
            </button>
          ) : (
            <div className="button-group">
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? t('common.loading') : t('common.save')}
              </button>
              <button 
                className="btn btn-outline" 
                onClick={() => {
                  setEditing(false);
                  fetchProfile();
                }}
                disabled={saving}
              >
                {t('common.cancel')}
              </button>
            </div>
          )}
        </div>

        {message && (
          <div className={`alert ${message.includes('Error') || message.includes('エラー') ? 'alert-error' : 'alert-success'}`}>
            {message}
          </div>
        )}

        <div className="profile-content">
          <div className="profile-section">
            <label className="profile-label">{t('auth.displayName')}</label>
            {editing ? (
              <input
                type="text"
                className="form-input"
                value={profile.displayName}
                onChange={(e) => handleChange('displayName', e.target.value)}
                placeholder={t('auth.displayName')}
              />
            ) : (
              <p className="profile-text">{profile.displayName || t('profile.notSet')}</p>
            )}
          </div>

          <div className="profile-section">
            <label className="profile-label">{t('profile.bio')}</label>
            {editing ? (
              <textarea
                className="form-textarea"
                value={profile.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                placeholder={t('profile.bioPlaceholder')}
                rows="4"
              />
            ) : (
              <p className="profile-text">{profile.bio || t('profile.notSet')}</p>
            )}
          </div>

          <div className="profile-section">
            <label className="profile-label">{t('profile.myGoals')}</label>
            {editing ? (
              <textarea
                className="form-textarea"
                value={profile.myGoals}
                onChange={(e) => handleChange('myGoals', e.target.value)}
                placeholder={t('profile.myGoalsPlaceholder')}
                rows="4"
              />
            ) : (
              <p className="profile-text">{profile.myGoals || t('profile.notSet')}</p>
            )}
          </div>

          <div className="profile-section">
            <label className="profile-label">{t('profile.pairPreferences')}</label>
            {editing ? (
              <textarea
                className="form-textarea"
                value={profile.pairPreferences}
                onChange={(e) => handleChange('pairPreferences', e.target.value)}
                placeholder={t('profile.pairPreferencesPlaceholder')}
                rows="4"
              />
            ) : (
              <p className="profile-text">{profile.pairPreferences || t('profile.notSet')}</p>
            )}
          </div>

          <div className="profile-section">
            <label className="profile-label">{t('profile.interests')}</label>
            {editing ? (
              <textarea
                className="form-textarea"
                value={profile.interests}
                onChange={(e) => handleChange('interests', e.target.value)}
                placeholder={t('profile.interestsPlaceholder')}
                rows="3"
              />
            ) : (
              <p className="profile-text">{profile.interests || t('profile.notSet')}</p>
            )}
          </div>

          <div className="profile-section">
            <label className="profile-label">{t('auth.email')}</label>
            <p className="profile-text profile-email">{currentUser.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
