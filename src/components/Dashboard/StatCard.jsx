import '../../styles/StatCard.css';

export function StatCard({ label, value, change, changeType, icon, color }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__header">
        <span className="stat-card__icon">{icon}</span>
        <span className={`stat-card__change stat-card__change--${changeType}`}>
          {change}
        </span>
      </div>
      <div className="stat-card__body">
        <p className="stat-card__label">{label}</p>
        <h3 className="stat-card__value">{value}</h3>
      </div>
    </div>
  );
}
