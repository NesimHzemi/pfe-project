import { ActivityItem } from './ActivityItem';
import '../../styles/RecentActivities.css';

export function RecentActivities({ activities }) {
  return (
    <section className="recent-activities">
      <div className="recent-activities__header">
        <h2 className="recent-activities__title">Activités Récentes</h2>
        <a href="/activities" className="recent-activities__view-all">
          Voir tout →
        </a>
      </div>
      <div className="recent-activities__list">
        {activities.map((activity) => (
          <ActivityItem
            key={activity.id}
            icon={activity.icon}
            title={activity.title}
            description={activity.description}
            user={activity.user}
            timestamp={activity.timestamp}
          />
        ))}
      </div>
    </section>
  );
}
