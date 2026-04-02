import { ActivityTypeBadge } from './ActivityTypeBadge';
import { ActivityStatusBadge } from './ActivityStatusBadge';
import '../../styles/ActivityTable.css';

export function ActivityTable({ activities }) {
  if (activities.length === 0) {
    return (
      <div className="activity-empty-state">
        <p>📋 Aucune activité trouvée</p>
      </div>
    );
  }

  return (
    <div className="activity-table-container">
      <table className="activity-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Sujet</th>
            <th>Relatif à</th>
            <th>Propriétaire</th>
            <th>Statut</th>
            <th>Date</th>
            <th>Heure</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {activities.map(activity => (
            <tr key={activity.id} className={`status-${activity.statut.toLowerCase().replace(/\s+/g, '-')}`}>
              <td>
                <ActivityTypeBadge type={activity.type} />
              </td>
              <td>
                <span className="activity-subject" title={activity.notes}>
                  {activity.sujet}
                </span>
              </td>
              <td>{activity.relatifA}</td>
              <td>{activity.proprietaire}</td>
              <td>
                <ActivityStatusBadge status={activity.statut} />
              </td>
              <td className="activity-date">{new Date(activity.date).toLocaleDateString('fr-FR')}</td>
              <td className="activity-time">{activity.heure}</td>
              <td className="activity-actions">
                <button className="action-btn view-btn" title="Voir">👁️</button>
                <button className="action-btn edit-btn" title="Éditer">✏️</button>
                <button className="action-btn delete-btn" title="Supprimer">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
