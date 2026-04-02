import { activityTypes } from '../../data/activitiesData';
import '../../styles/ActivityTypeBadge.css';

export function ActivityTypeBadge({ type }) {
  const typeInfo = activityTypes.find(t => t.name === type);
  
  if (!typeInfo) return null;

  return (
    <span
      className="activity-type-badge"
      style={{ backgroundColor: typeInfo.color }}
    >
      <span className="activity-type-icon">{typeInfo.icon}</span>
      {type}
    </span>
  );
}
