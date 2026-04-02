import '../../styles/StageBadge.css';

export function StageBadge({ stage, color }) {
  const colorMap = {
    blue: 'stage-badge--blue',
    cyan: 'stage-badge--cyan',
    yellow: 'stage-badge--yellow',
    orange: 'stage-badge--orange',
    green: 'stage-badge--green',
    red: 'stage-badge--red'
  };

  return (
    <span className={`stage-badge ${colorMap[color] || 'stage-badge--blue'}`}>
      {stage}
    </span>
  );
}
