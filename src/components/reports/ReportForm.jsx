import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { createReport, updateReport, getTodayReport } from '../../services/reportService';
import './Reports.css';

function ReportForm({ pairId = null, onSubmit, onCancel, existingReport = null }) {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [content, setContent] = useState('');
  const [achieved, setAchieved] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [todayReport, setTodayReport] = useState(null);

  useEffect(() => {
    if (existingReport) {
      setContent(existingReport.content);
      setAchieved(existingReport.achieved);
    } else {
      checkTodayReport();
    }
  }, [existingReport, pairId]);

  const checkTodayReport = async () => {
    try {
      const report = await getTodayReport(currentUser.uid, pairId);
      if (report) {
        setTodayReport(report);
        setContent(report.content);
        setAchieved(report.achieved);
      }
    } catch (error) {
      console.error('Error checking today report:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please write something about your progress');
      return;
    }

    try {
      setLoading(true);
      setError('');

      if (todayReport) {
        await updateReport(todayReport.id, content, achieved);
      } else if (existingReport) {
        await updateReport(existingReport.id, content, achieved);
      } else {
        await createReport(pairId, currentUser.uid, content, achieved);
      }

      setContent('');
      setAchieved(true);
      if (onSubmit) onSubmit();
    } catch (error) {
      console.error('Error submitting report:', error);
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-form card">
      <h3 className="card-title">
        {todayReport ? t('reports.todayReport') : t('reports.writeReport')}
      </h3>
      
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">{t('reports.content')}</label>
          <textarea
            className="form-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('reports.content')}
            disabled={loading}
            rows="5"
          />
        </div>

        <div className="form-group">
          <label className="form-label">{t('goals.status')}</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="achieved"
                checked={achieved}
                onChange={() => setAchieved(true)}
                disabled={loading}
              />
              <span>{t('reports.achieved')}</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="achieved"
                checked={!achieved}
                onChange={() => setAchieved(false)}
                disabled={loading}
              />
              <span>{t('reports.notAchieved')}</span>
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? t('common.loading') : t('common.submit')}
          </button>
          {onCancel && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={onCancel}
              disabled={loading}
            >
              {t('common.cancel')}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ReportForm;
