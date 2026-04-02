import '../../styles/OpportunitySummary.css';

export function OpportunitySummary({ totalOpen, totalValue, wonThisMonth, conversionRate }) {
  return (
    <div className="opportunity-summary">
      <div className="opportunity-summary__card opportunity-summary__card--open">
        <div className="opportunity-summary__icon">📂</div>
        <div className="opportunity-summary__content">
          <p className="opportunity-summary__label">Opportunités Ouvertes</p>
          <p className="opportunity-summary__value">{totalOpen}</p>
        </div>
      </div>

      <div className="opportunity-summary__card opportunity-summary__card--pipeline">
        <div className="opportunity-summary__icon">💰</div>
        <div className="opportunity-summary__content">
          <p className="opportunity-summary__label">Valeur du Pipeline</p>
          <p className="opportunity-summary__value">
            {(totalValue / 1000).toFixed(0)}K €
          </p>
        </div>
      </div>

      <div className="opportunity-summary__card opportunity-summary__card--won">
        <div className="opportunity-summary__icon">🏆</div>
        <div className="opportunity-summary__content">
          <p className="opportunity-summary__label">Gagnées ce mois</p>
          <p className="opportunity-summary__value">{wonThisMonth.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }).replace('€', '').trim()}K €</p>
        </div>
      </div>

      <div className="opportunity-summary__card opportunity-summary__card--conversion">
        <div className="opportunity-summary__icon">📈</div>
        <div className="opportunity-summary__content">
          <p className="opportunity-summary__label">Taux de Conversion</p>
          <p className="opportunity-summary__value">{conversionRate}%</p>
        </div>
      </div>
    </div>
  );
}
