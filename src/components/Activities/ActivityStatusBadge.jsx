import { activityStatuses } from '../../data/activitiesData';
import '../../styles/ActivityStatusBadge.css';

export function ActivityStatusBadge({ status }) {
  const statusInfo = activityStatuses.find(s => s.name === status);
  
  if (!statusInfo) return null;

  return (
    <span
      className="activity-status-badge"
      style={{ backgroundColor: statusInfo.color }}
    >
      {status}
    </span>
  );
}
