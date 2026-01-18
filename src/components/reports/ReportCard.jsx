import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { deleteReport, getReportComments, addComment, deleteComment } from '../../services/reportService';
import './Reports.css';

function ReportCard({ report, isOwnReport, onUpdate }) {
  const { currentUser } = useAuth();
  const { t } = useTranslation();
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showComments) {
      fetchComments();
    }
  }, [showComments, report.id]);

  const fetchComments = async () => {
    try {
      const commentsData = await getReportComments(report.id);
      setComments(commentsData);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;

    try {
      setLoading(true);
      await addComment(report.id, currentUser.uid, newComment);
      setNewComment('');
      await fetchComments();
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm(t('common.confirm'))) return;

    try {
      await deleteComment(commentId);
      await fetchComments();
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const handleDeleteReport = async () => {
    if (!window.confirm(t('common.confirm'))) return;

    try {
      await deleteReport(report.id);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error deleting report:', error);
    }
  };

  return (
    <div className="report-card-container">
      <div className="report-card">
        <div className="report-card-header">
          <div className="report-user-info">
            <span className="report-author">
              {report.user?.displayName || 'Unknown'}
              {isOwnReport && ' (You)'}
            </span>
            <span className="report-date">
              {report.reportDate?.toDate?.().toLocaleDateString()}
            </span>
          </div>
          <div className="report-actions-header">
            <span className={`status-badge ${report.achieved ? 'achieved' : 'not-achieved'}`}>
              {report.achieved ? t('reports.achieved') : t('reports.notAchieved')}
            </span>
            {isOwnReport && (
              <button
                className="btn-icon"
                onClick={handleDeleteReport}
                title={t('common.delete')}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="report-content">
          <p>{report.content}</p>
        </div>

        <div className="report-footer">
          <button
            className="btn-link"
            onClick={() => setShowComments(!showComments)}
          >
            {showComments ? t('common.close') : t('comments.title')} ({comments.length})
          </button>
        </div>
      </div>

      {showComments && (
        <div className="comments-section">
          <h4>{t('comments.title')}</h4>
          
          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              className="form-input"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={t('comments.writeComment')}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
              {t('common.submit')}
            </button>
          </form>

          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="empty-message">{t('comments.noComments')}</p>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <span className="comment-author">
                      {comment.user?.displayName || 'Unknown'}
                    </span>
                    <span className="comment-date">
                      {comment.createdAt?.toDate?.().toLocaleDateString()}
                    </span>
                    {comment.userId === currentUser.uid && (
                      <button
                        className="btn-icon-sm"
                        onClick={() => handleDeleteComment(comment.id)}
                        title={t('common.delete')}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportCard;
