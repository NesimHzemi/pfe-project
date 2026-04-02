import '../../styles/ReportSummary.css';

export function ReportSummary({ 
  totalReports, 
  reportsThisMonth, 
  commercialPerformance, 
  conversionRate 
}) {
  return (
    <div className="report-summary">
      <div className="report-summary__card">
        <div className="report-summary__card-icon">📊</div>
        <div className="report-summary__card-content">
          <h3>Rapports Totaux</h3>
          <p className="report-summary__value">{totalReports}</p>
          <span className="report-summary__label">Tous les rapports</span>
        </div>
      </div>

      <div className="report-summary__card">
        <div className="report-summary__card-icon">📅</div>
        <div className="report-summary__card-content">
          <h3>Ce Mois</h3>
          <p className="report-summary__value">{reportsThisMonth}</p>
          <span className="report-summary__label">Rapports générés</span>
        </div>
      </div>

      <div className="report-summary__card">
        <div className="report-summary__card-icon">📈</div>
        <div className="report-summary__card-content">
          <h3>Performance</h3>
          <p className="report-summary__value">{commercialPerformance}%</p>
          <span className="report-summary__label">Objectif atteint</span>
        </div>
      </div>

      <div className="report-summary__card">
        <div className="report-summary__card-icon">🎯</div>
        <div className="report-summary__card-content">
          <h3>Taux Conversion</h3>
          <p className="report-summary__value">{conversionRate}%</p>
          <span className="report-summary__label">Lead vers Deal</span>
        </div>
      </div>
    </div>
  );
}
