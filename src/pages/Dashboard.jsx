import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../services/firebase';
import Loading from '../components/common/Loading';
import ReportForm from '../components/reports/ReportForm';
import './Dashboard.css';

function Dashboard() {
  const { currentUser, userProfile } = useAuth();
  const { t } = useTranslation();
  const [pairs, setPairs] = useState([]);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSoloReportForm, setShowSoloReportForm] = useState(false);

  useEffect(() => {
    if (currentUser) {
      fetchDashboardData();
    }
  }, [currentUser]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch user's pairs
      const pairsQuery = query(
        collection(db, 'pairs'),
        where('userIds', 'array-contains', currentUser.uid),
        where('status', '==', 'active')
      );
      const pairsSnapshot = await getDocs(pairsQuery);
      const pairsData = pairsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPairs(pairsData);

      // Fetch recent reports (both solo and pair reports)
      const reportsQuery = query(
        collection(db, 'reports'),
        where('userId', '==', currentUser.uid),
        orderBy('reportDate', 'desc'),
        limit(10)
      );
      const reportsSnapshot = await getDocs(reportsQuery);
      const reportsData = reportsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRecentReports(reportsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSoloReportSubmitted = () => {
    setShowSoloReportForm(false);
    fetchDashboardData();
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{t('nav.dashboard')}</h1>
        <p className="welcome-text">
          Welcome, {userProfile?.displayName || currentUser.email}!
        </p>
      </div>

      <div className="solo-report-section">
        <div className="section-header">
          <h2>{t('reports.myReports')}</h2>
          <button
            className="btn btn-primary"
            onClick={() => setShowSoloReportForm(!showSoloReportForm)}
          >
            {showSoloReportForm ? t('common.cancel') : t('reports.writeReport')}
          </button>
        </div>
        {showSoloReportForm && (
          <div className="report-form-wrapper">
            <ReportForm
              pairId={null}
              onSubmit={handleSoloReportSubmitted}
              onCancel={() => setShowSoloReportForm(false)}
            />
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>{t('pairs.title')} ({pairs.length})</h2>
            <Link to="/matching" className="btn btn-primary btn-sm">
              {t('matching.findPair')}
            </Link>
          </div>
          {pairs.length > 0 && (
            <div className="pairs-info">
              <span className="info-icon">✨</span>
              <span>{t('matching.multiplePairsAllowed')}</span>
            </div>
          )}
          <div className="pairs-list">
            {pairs.length === 0 ? (
              <div className="empty-state">
                <p>{t('pairs.noPairs')}</p>
                <Link to="/matching" className="btn btn-outline">
                  {t('matching.findPair')}
                </Link>
              </div>
            ) : (
              pairs.map(pair => (
                <Link key={pair.id} to={`/pair/${pair.id}`} className="pair-card">
                  <div className="pair-info">
                    <h3>
                      {pair.userGoals 
                        ? `${t('goals.categories.' + (pair.userGoals[currentUser.uid] || 'other'))}`
                        : t('goals.categories.' + (pair.goalCategory || 'other'))
                      }
                    </h3>
                    <p className="pair-meta">
                      {pair.matchType === 'auto' ? t('matching.auto') : t('matching.manual')}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>{t('reports.title')}</h2>
          </div>
          <div className="reports-list">
            {recentReports.length === 0 ? (
              <div className="empty-state">
                <p>{t('reports.noReports')}</p>
              </div>
            ) : (
              recentReports.map(report => (
                <div key={report.id} className="report-card">
                  <div className="report-header">
                    <span className={`report-status ${report.achieved ? 'achieved' : 'not-achieved'}`}>
                      {report.achieved ? t('reports.achieved') : t('reports.notAchieved')}
                    </span>
                    <span className="report-type">
                      {report.pairId ? t('reports.pairReport') : t('reports.soloReport')}
                    </span>
                    <span className="report-date">
                      {report.reportDate?.toDate?.().toLocaleDateString()}
                    </span>
                  </div>
                  <p className="report-content">{report.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
