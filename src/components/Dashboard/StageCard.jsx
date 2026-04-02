import '../../styles/StageCard.css';

export function StageCard({ stage, count, value, percentage, topDeals }) {
  return (
    <div className="stage-card">
      <div className="stage-card__header">
        <div className="stage-card__info">
          <h3 className="stage-card__title">{stage}</h3>
          <p className="stage-card__count">{count} contrats</p>
        </div>
        <span className="stage-card__badge">{percentage}%</span>
      </div>

      <div className="stage-card__metrics">
        <div className="stage-card__metric">
          <span className="stage-card__metric-label">Valeur</span>
          <p className="stage-card__metric-value">{value}</p>
        </div>
      </div>

      <div className="stage-card__deals">
        <p className="stage-card__deals-title">Meilleurs contrats:</p>
        <ul className="stage-card__deals-list">
          {topDeals.map((deal, idx) => (
            <li key={idx} className="stage-card__deal-item">
              <span className="stage-card__deal-name">{deal.name}</span>
              <span className="stage-card__deal-amount">{deal.amount}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="stage-card__progress">
        <div className="stage-card__progress-bar">
          <div
            className="stage-card__progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
