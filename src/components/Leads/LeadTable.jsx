import { StatusBadge } from './StatusBadge';
import '../../styles/LeadTable.css';

export function LeadTable({ leads, onEdit, onDelete, statusColorMap, statusMap }) {
  return (
    <div className="lead-table-container">
      <table className="lead-table">
        <thead className="lead-table__head">
          <tr>
            <th className="lead-table__header">Nom</th>
            <th className="lead-table__header">Entreprise</th>
            <th className="lead-table__header">Email</th>
            <th className="lead-table__header">Téléphone</th>
            <th className="lead-table__header">Statut</th>
            <th className="lead-table__header">Source</th>
            <th className="lead-table__header">Propriétaire</th>
            <th className="lead-table__header">Date de création</th>
            <th className="lead-table__header lead-table__header--actions">Actions</th>
          </tr>
        </thead>
        <tbody className="lead-table__body">
          {leads.map((lead) => {
            const statusObj = statusMap.find((s) => s.value === lead.statut);
            const statusColor = statusObj?.color || 'blue';

            return (
              <tr key={lead.id} className="lead-table__row">
                <td className="lead-table__cell lead-table__cell--name">
                  <a href="#" className="lead-table__link">
                    {lead.nom}
                  </a>
                </td>
                <td className="lead-table__cell">{lead.entreprise}</td>
                <td className="lead-table__cell lead-table__cell--email">
                  <a href={`mailto:${lead.email}`} className="lead-table__email-link">
                    {lead.email}
                  </a>
                </td>
                <td className="lead-table__cell">{lead.telephone}</td>
                <td className="lead-table__cell">
                  <StatusBadge status={lead.statut} color={statusColor} />
                </td>
                <td className="lead-table__cell">{lead.source}</td>
                <td className="lead-table__cell">{lead.proprietaire}</td>
                <td className="lead-table__cell lead-table__cell--date">
                  {new Date(lead.dateCreation).toLocaleDateString('fr-FR')}
                </td>
                <td className="lead-table__cell lead-table__cell--actions">
                  <div className="lead-table__actions">
                    <button
                      className="lead-table__action-btn lead-table__action-btn--view"
                      onClick={() => onEdit(lead.id)}
                      title="Voir les détails"
                    >
                      👁️
                    </button>
                    <button
                      className="lead-table__action-btn lead-table__action-btn--edit"
                      onClick={() => onEdit(lead.id)}
                      title="Modifier"
                    >
                      ✏️
                    </button>
                    <button
                      className="lead-table__action-btn lead-table__action-btn--delete"
                      onClick={() => onDelete(lead.id)}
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

      {leads.length === 0 && (
        <div className="lead-table__empty">
          <p className="lead-table__empty-text">Aucun lead trouvé</p>
        </div>
      )}
    </div>
  );
}
