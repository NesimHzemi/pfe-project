import { StageBadge } from './StageBadge';
import '../../styles/OpportunityTable.css';

export function OpportunityTable({ opportunities, onEdit, onDelete, stageColorMap, stageMap }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="opportunity-table-container">
      <table className="opportunity-table">
        <thead className="opportunity-table__head">
          <tr>
            <th className="opportunity-table__header">Nom de l'opportunité</th>
            <th className="opportunity-table__header">Compte</th>
            <th className="opportunity-table__header">Contact</th>
            <th className="opportunity-table__header">Valeur</th>
            <th className="opportunity-table__header">Étape</th>
            <th className="opportunity-table__header">Propriétaire</th>
            <th className="opportunity-table__header">Date de clôture</th>
            <th className="opportunity-table__header">Probabilité</th>
            <th className="opportunity-table__header opportunity-table__header--actions">Actions</th>
          </tr>
        </thead>
        <tbody className="opportunity-table__body">
          {opportunities.map((opp) => {
            const stageObj = stageMap.find((s) => s.value === opp.etape);
            const stageColor = stageObj?.color || 'blue';

            return (
              <tr key={opp.id} className="opportunity-table__row">
                <td className="opportunity-table__cell opportunity-table__cell--name">
                  <a href="#" className="opportunity-table__link">
                    {opp.nom}
                  </a>
                </td>
                <td className="opportunity-table__cell">{opp.compte}</td>
                <td className="opportunity-table__cell">{opp.contact}</td>
                <td className="opportunity-table__cell opportunity-table__cell--value">
                  {formatCurrency(opp.valeur)}
                </td>
                <td className="opportunity-table__cell">
                  <StageBadge stage={opp.etape} color={stageColor} />
                </td>
                <td className="opportunity-table__cell">{opp.proprietaire}</td>
                <td className="opportunity-table__cell opportunity-table__cell--date">
                  {formatDate(opp.dateClôture)}
                </td>
                <td className="opportunity-table__cell opportunity-table__cell--probability">
                  <div className="opportunity-table__probability-bar">
                    <div
                      className="opportunity-table__probability-fill"
                      style={{
                        width: `${opp.probabilite}%`,
                        backgroundColor: opp.probabilite >= 75 ? '#2e7d32' : opp.probabilite >= 50 ? '#f57c00' : '#1976d2'
                      }}
                    />
                  </div>
                  <span className="opportunity-table__probability-text">{opp.probabilite}%</span>
                </td>
                <td className="opportunity-table__cell opportunity-table__cell--actions">
                  <div className="opportunity-table__actions">
                    <button
                      className="opportunity-table__action-btn opportunity-table__action-btn--view"
                      onClick={() => onEdit(opp.id)}
                      title="Voir les détails"
                    >
                      👁️
                    </button>
                    <button
                      className="opportunity-table__action-btn opportunity-table__action-btn--edit"
                      onClick={() => onEdit(opp.id)}
                      title="Modifier"
                    >
                      ✏️
                    </button>
                    <button
                      className="opportunity-table__action-btn opportunity-table__action-btn--delete"
                      onClick={() => onDelete(opp.id)}
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {opportunities.length === 0 && (
        <div className="opportunity-table__empty">
          <p className="opportunity-table__empty-text">Aucune opportunité trouvée</p>
        </div>
      )}
    </div>
  );
}
