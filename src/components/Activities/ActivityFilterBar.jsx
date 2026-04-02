import { activityTypes, owners, activityStatuses } from '../../data/activitiesData';
import '../../styles/ActivityFilterBar.css';

export function ActivityFilterBar({
  searchTerm,
  selectedType,
  selectedOwner,
  selectedStatus,
  onSearchChange,
  onTypeChange,
  onOwnerChange,
  onStatusChange,
  onReset
}) {
  return (
    <div className="activity-filter-bar">
      <div className="filter-group">
        <input
          type="text"
          className="filter-search"
          placeholder="Rechercher par sujet, contact..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
        >
          <option value="">Tous les types</option>
          {activityTypes.map(type => (
            <option key={type.id} value={type.name}>
              {type.icon} {type.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          {activityStatuses.map(status => (
            <option key={status.id} value={status.name}>
              {status.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedOwner}
          onChange={(e) => onOwnerChange(e.target.value)}
        >
          <option value="">Tous les propriétaires</option>
          {owners.map((owner, idx) => (
            <option key={idx} value={owner}>
              {owner}
            </option>
          ))}
        </select>
      </div>

      <button
        className="filter-reset"
        onClick={onReset}
      >
        Réinitialiser
      </button>
    </div>
  );
}
