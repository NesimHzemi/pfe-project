import { ContactStatusBadge } from './ContactStatusBadge';
import '../../styles/ContactTable.css';

export function ContactTable({ contacts, onEdit, onDelete, statusColorMap, statusMap }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const getActivityStatus = (lastActivityDate) => {
    const now = new Date();
    const lastActivity = new Date(lastActivityDate);
    const daysSince = Math.floor((now - lastActivity) / (1000 * 60 * 60 * 24));

    if (daysSince === 0) return '🟢 Aujourd\'hui';
    if (daysSince === 1) return '🟡 Hier';
    if (daysSince <= 7) return `🟡 Il y a ${daysSince}j`;
    return `🔴 Il y a ${daysSince}j`;
  };

  return (
    <div className="contact-table-container">
      <table className="contact-table">
        <thead className="contact-table__head">
          <tr>
            <th className="contact-table__header">Nom</th>
            <th className="contact-table__header">Poste</th>
            <th className="contact-table__header">Compte</th>
            <th className="contact-table__header">Email</th>
            <th className="contact-table__header">Téléphone</th>
            <th className="contact-table__header">Statut</th>
            <th className="contact-table__header">Propriétaire</th>
            <th className="contact-table__header">Dernière activité</th>
            <th className="contact-table__header">Date de création</th>
            <th className="contact-table__header contact-table__header--actions">Actions</th>
          </tr>
        </thead>
        <tbody className="contact-table__body">
          {contacts.map((contact) => {
            const statusObj = statusMap.find((s) => s.value === contact.statut);
            const statusColor = statusObj?.color || 'blue';

            return (
              <tr key={contact.id} className="contact-table__row">
                <td className="contact-table__cell contact-table__cell--name">
                  <a href="#" className="contact-table__link">
                    {contact.nom}
                  </a>
                </td>
                <td className="contact-table__cell">{contact.poste}</td>
                <td className="contact-table__cell">{contact.compte}</td>
                <td className="contact-table__cell contact-table__cell--email">
                  <a href={`mailto:${contact.email}`} className="contact-table__email-link">
                    {contact.email}
                  </a>
                </td>
                <td className="contact-table__cell contact-table__cell--phone">
                  <a href={`tel:${contact.telephone}`} className="contact-table__phone-link">
                    {contact.telephone}
                  </a>
                </td>
                <td className="contact-table__cell">
                  <ContactStatusBadge status={contact.statut} color={statusColor} />
                </td>
                <td className="contact-table__cell">{contact.proprietaire}</td>
                <td className="contact-table__cell contact-table__cell--activity">
                  {getActivityStatus(contact.derniereActivite)}
                </td>
                <td className="contact-table__cell contact-table__cell--date">
                  {formatDate(contact.dateCreation)}
                </td>
                <td className="contact-table__cell contact-table__cell--actions">
                  <div className="contact-table__actions">
                    <button
                      className="contact-table__action-btn contact-table__action-btn--view"
                      onClick={() => onEdit(contact.id)}
                      title="Voir les détails"
                    >
                      👁️
                    </button>
                    <button
                      className="contact-table__action-btn contact-table__action-btn--edit"
                      onClick={() => onEdit(contact.id)}
                      title="Modifier"
                    >
                      ✏️
                    </button>
                    <button
                      className="contact-table__action-btn contact-table__action-btn--delete"
                      onClick={() => onDelete(contact.id)}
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

      {contacts.length === 0 && (
        <div className="contact-table__empty">
          <p className="contact-table__empty-text">Aucun contact trouvé</p>
        </div>
      )}
    </div>
  );
}
