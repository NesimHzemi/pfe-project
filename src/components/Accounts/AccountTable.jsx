import { AccountStatusBadge } from './AccountStatusBadge';
import '../../styles/AccountTable.css';

export function AccountTable({ accounts, onEdit, onDelete, statusColorMap, statusMap }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="account-table-container">
      <table className="account-table">
        <thead className="account-table__head">
          <tr>
            <th className="account-table__header">Nom du Compte</th>
            <th className="account-table__header">Secteur</th>
            <th className="account-table__header">Téléphone</th>
            <th className="account-table__header">Email</th>
            <th className="account-table__header">Ville</th>
            <th className="account-table__header">Pays</th>
            <th className="account-table__header">Propriétaire</th>
            <th className="account-table__header">Statut</th>
            <th className="account-table__header">Date de création</th>
            <th className="account-table__header account-table__header--actions">Actions</th>
          </tr>
        </thead>
        <tbody className="account-table__body">
          {accounts.map((account) => {
            const statusObj = statusMap.find((s) => s.value === account.statut);
            const statusColor = statusObj?.color || 'blue';

            return (
              <tr key={account.id} className="account-table__row">
                <td className="account-table__cell account-table__cell--name">
                  <a href="#" className="account-table__link">
                    {account.nom}
                  </a>
                </td>
                <td className="account-table__cell">{account.secteur}</td>
                <td className="account-table__cell account-table__cell--phone">
                  <a href={`tel:${account.telephone}`} className="account-table__phone-link">
                    {account.telephone}
                  </a>
                </td>
                <td className="account-table__cell account-table__cell--email">
                  <a href={`mailto:${account.email}`} className="account-table__email-link">
                    {account.email}
                  </a>
                </td>
                <td className="account-table__cell">{account.ville}</td>
                <td className="account-table__cell">{account.pays}</td>
                <td className="account-table__cell">{account.proprietaire}</td>
                <td className="account-table__cell">
                  <AccountStatusBadge status={account.statut} color={statusColor} />
                </td>
                <td className="account-table__cell account-table__cell--date">
                  {formatDate(account.dateCreation)}
                </td>
                <td className="account-table__cell account-table__cell--actions">
                  <div className="account-table__actions">
                    <button
                      className="account-table__action-btn account-table__action-btn--view"
                      onClick={() => onEdit(account.id)}
                      title="Voir les détails"
                    >
                      👁️
                    </button>
                    <button
                      className="account-table__action-btn account-table__action-btn--edit"
                      onClick={() => onEdit(account.id)}
                      title="Modifier"
                    >
                      ✏️
                    </button>
                    <button
                      className="account-table__action-btn account-table__action-btn--delete"
                      onClick={() => onDelete(account.id)}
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

      {accounts.length === 0 && (
        <div className="account-table__empty">
          <p className="account-table__empty-text">Aucun compte trouvé</p>
        </div>
      )}
    </div>
  );
}
