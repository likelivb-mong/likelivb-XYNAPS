import React from 'react';
import { getTheme } from '../data/demoData';
import { useGame } from '../state/GameContext';

const formatDuration = (ms: number) => {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}분 ${String(s).padStart(2, '0')}초`;
};

const Result: React.FC = () => {
  const { state, reset, usedHintCount } = useGame();
  const theme = state.themeId ? getTheme(state.themeId) : undefined;
  const cleared = state.phase === 'cleared';
  const elapsed =
    state.startedAt !== null && state.endedAt !== null ? state.endedAt - state.startedAt : 0;

  return (
    <div className={`screen result-screen ${cleared ? 'cleared' : 'failed'}`}>
      <div className="result-emblem" aria-hidden="true">
        {cleared ? '🏆' : '⏱'}
      </div>
      <h1 className="result-title">{cleared ? '탈출 성공!' : '시간 종료'}</h1>
      {theme && <p className="result-theme">{theme.name}</p>}

      {cleared ? (
        <dl className="result-stats">
          <div>
            <dt>클리어 시간</dt>
            <dd>{formatDuration(elapsed)}</dd>
          </div>
          <div>
            <dt>사용한 힌트</dt>
            <dd>{usedHintCount}회</dd>
          </div>
          <div>
            <dt>해결한 단서</dt>
            <dd>{state.solvedTagIds.length}개</dd>
          </div>
        </dl>
      ) : (
        <p className="result-fail-text">
          아쉽지만 제한 시간이 다 되었어요.
          <br />
          다음엔 꼭 탈출할 수 있을 거예요!
        </p>
      )}

      <button className="primary-btn xl" onClick={reset}>
        처음으로
      </button>
    </div>
  );
};

export default Result;
