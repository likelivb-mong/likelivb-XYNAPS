import React, { useEffect, useState } from 'react';

interface TimerProps {
  startedAt: number;
  limitMinutes: number;
  running: boolean;
  onTimeUp: () => void;
}

const format = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const Timer: React.FC<TimerProps> = ({ startedAt, limitMinutes, running, onTimeUp }) => {
  const deadline = startedAt + limitMinutes * 60_000;
  const [remaining, setRemaining] = useState(() => deadline - Date.now());

  useEffect(() => {
    if (!running) return;
    const tick = () => setRemaining(deadline - Date.now());
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [deadline, running]);

  useEffect(() => {
    if (running && remaining <= 0) onTimeUp();
  }, [remaining, running, onTimeUp]);

  const urgent = remaining <= 5 * 60_000;
  return (
    <div className={`timer ${urgent ? 'timer-urgent' : ''}`} aria-label="남은 시간">
      <span className="timer-icon">⏱</span>
      <span className="timer-value">{format(remaining)}</span>
    </div>
  );
};

export default Timer;
