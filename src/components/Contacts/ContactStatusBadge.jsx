import '../../styles/ContactStatusBadge.css';

export function ContactStatusBadge({ status, color }) {
  const colorMap = {
    blue: 'contact-status-badge--blue',
    purple: 'contact-status-badge--purple',
    yellow: 'contact-status-badge--yellow',
    gray: 'contact-status-badge--gray'
  };

  return (
    <span className={`contact-status-badge ${colorMap[color] || 'contact-status-badge--blue'}`}>
      {status}
    </span>
  );
}
