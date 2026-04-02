import '../../styles/StatusBadge.css';

export function StatusBadge({ status, color }) {
  const colorMap = {
    blue: 'status-badge--blue',
    yellow: 'status-badge--yellow',
    green: 'status-badge--green',
    red: 'status-badge--red'
  };

  return (
    <span className={`status-badge ${colorMap[color] || 'status-badge--blue'}`}>
      {status}
    </span>
  );
}
