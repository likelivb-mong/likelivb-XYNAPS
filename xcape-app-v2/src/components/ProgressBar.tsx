import React from 'react';

interface ProgressBarProps {
  solved: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ solved, total }) => {
  const pct = total === 0 ? 0 : Math.round((solved / total) * 100);
  return (
    <div className="progress-wrap" aria-label={`진행도 ${solved}/${total}`}>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-label">
        {solved}/{total}
      </span>
    </div>
  );
};

export default ProgressBar;
