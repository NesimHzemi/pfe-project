import { PageHeader } from '../components/Common/PageHeader';
import { StatCard } from '../components/Dashboard/StatCard';
import { RecentActivities } from '../components/Dashboard/RecentActivities';
import { OpportunitiesByStage } from '../components/Dashboard/OpportunitiesByStage';
import { dashboardData } from '../data/dashboardData';
import '../styles/Dashboard.css';

export function Dashboard() {
  return (
    <div className="page">
      {/* Header */}
      <PageHeader
        title="Tableau de Bord"
        subtitle="Bienvenue! Voici votre aperçu des ventes et activités."
        icon="📊"
      />

      {/* KPI Cards */}
      <section className="dashboard__stats">
        <div className="dashboard__stats-grid">
          {dashboardData.stats.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              changeType={stat.changeType}
              icon={stat.icon}
              color={stat.color}
            />
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="dashboard__content">
        {/* Left Column - Recent Activities */}
        <aside className="dashboard__sidebar">
          <RecentActivities activities={dashboardData.recentActivities} />
        </aside>

        {/* Right Column - Opportunities */}
        <main className="dashboard__main">
          <OpportunitiesByStage stages={dashboardData.opportunitiesByStage} />
        </main>
      </div>
    </div>
  );
}
