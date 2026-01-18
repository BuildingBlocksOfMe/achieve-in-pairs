import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { getPendingRequests, acceptPairRequest, rejectPairRequest } from '../../services/matchingService';
import Loading from '../common/Loading';
import './Matching.css';

function PairRequest() {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchRequests();
  }, [currentUser]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await getPendingRequests(currentUser.uid);
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
      setMessage(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId, request) => {
    try {
      await acceptPairRequest(requestId, request);
      setMessage(t('matching.requestAccepted'));
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error accepting request:', error);
      setMessage(t('common.error'));
    }
  };

  const handleReject = async (requestId) => {
    try {
      await rejectPairRequest(requestId);
      setMessage(t('matching.requestRejected'));
      fetchRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error rejecting request:', error);
      setMessage(t('common.error'));
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="pair-requests">
      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      {requests.length === 0 ? (
        <div className="empty-state">
          <p>No pending requests</p>
        </div>
      ) : (
        <div className="requests-list">
          {requests.map(request => (
            <div key={request.id} className="request-card">
              <div className="request-info">
                <h3>{request.fromUser?.displayName || 'Unknown User'}</h3>
                <p className="request-email">{request.fromUser?.email}</p>
                <p className="request-category">
                  {t('goals.category')}: {t(`goals.categories.${request.goalCategory}`)}
                </p>
              </div>
              <div className="request-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleAccept(request.id, request)}
                >
                  {t('matching.acceptRequest')}
                </button>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => handleReject(request.id)}
                >
                  {t('matching.rejectRequest')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PairRequest;
