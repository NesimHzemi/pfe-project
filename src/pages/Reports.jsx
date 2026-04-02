import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { ReportSummary } from '../components/Reports/ReportSummary';
import { ReportCard } from '../components/Reports/ReportCard';
import { reports, reportSummaryMetrics, reportCategories } from '../data/reportsData';
import '../styles/Reports.css';

export function Reports() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredReports = useMemo(() => {
    if (selectedCategory === 'Tous') {
      return reports;
    }
    return reports.filter(report => report.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="page">
      <PageHeader
        title="Rapports"
        subtitle="Analysez vos données et performances"
        icon="📈"
        action={<button className="btn btn--primary">+ Créer un Rapport</button>}
      />

      <div className="page__content">
        <ReportSummary
          totalReports={reportSummaryMetrics.totalReports}
          reportsThisMonth={reportSummaryMetrics.reportsThisMonth}
          commercialPerformance={reportSummaryMetrics.commercialPerformance}
          conversionRate={reportSummaryMetrics.conversionRate}
        />

        <div className="reports-filter-bar">
          <h3>Catégorie:</h3>
          <div className="reports-filter-buttons">
            {reportCategories.map(category => (
              <button
                key={category}
                className={`reports-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredReports.length > 0 ? (
          <div className="reports-grid">
            {filteredReports.map(report => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        ) : (
          <div className="reports-empty-state">
            <p>📋 Aucun rapport trouvé dans cette catégorie</p>
          </div>
        )}
      </div>
    </div>
  );
}
