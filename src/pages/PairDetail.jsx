import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { getPairReports } from '../services/reportService';
import ReportForm from '../components/reports/ReportForm';
import ReportList from '../components/reports/ReportList';
import Loading from '../components/common/Loading';
import './PairDetail.css';

function PairDetail() {
  const { pairId } = useParams();
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [pair, setPair] = useState(null);
  const [partner, setPartner] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReportForm, setShowReportForm] = useState(false);

  useEffect(() => {
    fetchPairData();
  }, [pairId]);

  const fetchPairData = async () => {
    try {
      setLoading(true);

      // Fetch pair data
      const pairDoc = await getDoc(doc(db, 'pairs', pairId));
      if (pairDoc.exists()) {
        const pairData = pairDoc.data();
        setPair({ id: pairDoc.id, ...pairData });

        // Fetch partner data
        const partnerId = pairData.userIds.find(id => id !== currentUser.uid);
        const partnerDoc = await getDoc(doc(db, 'users', partnerId));
        if (partnerDoc.exists()) {
          setPartner(partnerDoc.data());
        }

        // Fetch reports
        const reportsData = await getPairReports(pairId);
        setReports(reportsData);
      }
    } catch (error) {
      console.error('Error fetching pair data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReportSubmitted = () => {
    setShowReportForm(false);
    fetchPairData();
  };

  if (loading) {
    return <Loading />;
  }

  if (!pair) {
    return (
      <div className="pair-detail">
        <p>Pair not found</p>
      </div>
    );
  }

  return (
    <div className="pair-detail">
      <div className="pair-header">
        <div className="pair-info-box">
          <h1>{t('pairs.title')}</h1>
          <div className="partner-info">
            <h2>{t('pairs.partner')}: {partner?.displayName || 'Unknown'}</h2>
            {pair.userGoals && (
              <div className="goals-info">
                <p>
                  {t('common.yourGoal')}: {pair.userGoals[currentUser.uid] ? t(`goals.categories.${pair.userGoals[currentUser.uid]}`) : t('goals.categories.other')}
                </p>
                <p>
                  {t('common.partnerGoal')}: {pair.userGoals[pair.userIds.find(id => id !== currentUser.uid)] ? t(`goals.categories.${pair.userGoals[pair.userIds.find(id => id !== currentUser.uid)]}`) : t('goals.categories.other')}
                </p>
              </div>
            )}
            {pair.goalCategory && (
              <p>{t('goals.category')}: {t(`goals.categories.${pair.goalCategory}`)}</p>
            )}
            <p>
              {t('pairs.since')}: {pair.createdAt?.toDate?.().toLocaleDateString()}
            </p>
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowReportForm(!showReportForm)}
        >
          {showReportForm ? t('common.cancel') : t('reports.writeReport')}
        </button>
      </div>

      {showReportForm && (
        <div className="report-form-section">
          <ReportForm
            pairId={pairId}
            onSubmit={handleReportSubmitted}
            onCancel={() => setShowReportForm(false)}
          />
        </div>
      )}

      <div className="reports-section">
        <h2>{t('reports.title')}</h2>
        <ReportList
          reports={reports}
          currentUserId={currentUser.uid}
          onUpdate={fetchPairData}
        />
      </div>
    </div>
  );
}

export default PairDetail;
