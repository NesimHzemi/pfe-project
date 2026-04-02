import '../../styles/AccountStatusBadge.css';

export function AccountStatusBadge({ status, color }) {
  const colorMap = {
    blue: 'account-status-badge--blue',
    green: 'account-status-badge--green',
    yellow: 'account-status-badge--yellow',
    gray: 'account-status-badge--gray'
  };

  return (
    <span className={`account-status-badge ${colorMap[color] || 'account-status-badge--blue'}`}>
      {status}
    </span>
  );
}
