import { useTranslation } from 'react-i18next';
import ReportCard from './ReportCard';
import './Reports.css';

function ReportList({ reports, currentUserId, onUpdate }) {
  const { t } = useTranslation();

  if (!reports || reports.length === 0) {
    return (
      <div className="empty-state">
        <p>{t('reports.noReports')}</p>
      </div>
    );
  }

  return (
    <div className="report-list">
      {reports.map(report => (
        <ReportCard
          key={report.id}
          report={report}
          isOwnReport={report.userId === currentUserId}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default ReportList;
