import '../../styles/ActivityItem.css';

export function ActivityItem({ icon, title, description, user, timestamp }) {
  return (
    <div className="activity-item">
      <div className="activity-item__icon-wrapper">
        <span className="activity-item__icon">{icon}</span>
      </div>
      <div className="activity-item__content">
        <div className="activity-item__header">
          <h4 className="activity-item__title">{title}</h4>
          <span className="activity-item__timestamp">{timestamp}</span>
        </div>
        <p className="activity-item__description">{description}</p>
        <p className="activity-item__user">Par {user}</p>
      </div>
    </div>
  );
}
