import '../../styles/ReportCard.css';

export function ReportCard({ report }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return '📈';
      case 'down':
        return '📉';
      default:
        return '➡️';
    }
  };

  return (
    <div className="report-card">
      <div className="report-card__header">
        <div className="report-card__icon">{report.icon}</div>
        <div className="report-card__title-section">
          <h3 className="report-card__title">{report.title}</h3>
          <span className="report-card__category">{report.category}</span>
        </div>
        <div className="report-card__trend">{getTrendIcon(report.trend)}</div>
      </div>

      <p className="report-card__description">{report.description}</p>

      <div className="report-card__footer">
        <div className="report-card__meta">
          <span className="report-card__datapoints">
            📌 {report.dataPoints} données
          </span>
          <span className="report-card__date">
            Mis à jour: {formatDate(report.lastUpdated)}
          </span>
        </div>
        <button className="report-card__action">Voir</button>
      </div>
    </div>
  );
}
