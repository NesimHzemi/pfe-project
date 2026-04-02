import { StageCard } from './StageCard';
import '../../styles/OpportunitiesByStage.css';

export function OpportunitiesByStage({ stages }) {
  return (
    <section className="opportunities">
      <div className="opportunities__header">
        <h2 className="opportunities__title">Opportunités par Étape</h2>
        <a href="/opportunities" className="opportunities__view-all">
          Voir tout →
        </a>
      </div>
      <div className="opportunities__grid">
        {stages.map((stage) => (
          <StageCard
            key={stage.id}
            stage={stage.stage}
            count={stage.count}
            value={stage.value}
            percentage={stage.percentage}
            topDeals={stage.topDeals}
          />
        ))}
      </div>
    </section>
  );
}
