import React, { useState } from 'react';
import Modal from './Modal';
import { findHintByCode } from '../data/demoData';
import { useGame } from '../state/GameContext';
import { Hint } from '../types';

interface HintModalProps {
  themeId: string;
  maxHints: number;
  onClose: () => void;
}

const LEVEL_LABELS = ['힌트 1', '힌트 2', '정답'] as const;

/**
 * 힌트 센터: 방 안 힌트지에 인쇄된 코드를 입력하면
 * 힌트1 → 힌트2 → 정답 순서로 단계 공개. 공개할 때마다 힌트 사용량 1 차감.
 * 이미 공개한 단계는 다시 봐도 차감되지 않는다.
 */
const HintModal: React.FC<HintModalProps> = ({ themeId, maxHints, onClose }) => {
  const { state, useHintLevel, usedHintCount } = useGame();
  const [code, setCode] = useState('');
  const [hint, setHint] = useState<Hint | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findHintByCode(code, themeId);
    if (found) {
      setHint(found);
      setError(null);
    } else {
      setError('힌트 코드를 찾을 수 없습니다.');
    }
  };

  const revealedLevel = hint ? (state.hintUsage[hint.id] ?? 0) : 0;
  const remaining = maxHints - usedHintCount;

  const reveal = (level: number) => {
    if (!hint) return;
    if (level > revealedLevel && remaining <= 0) {
      setError('힌트를 모두 사용했습니다.');
      return;
    }
    setError(null);
    useHintLevel(hint.id, level);
  };

  const levelText = (h: Hint, level: number) =>
    level === 1 ? h.hint1 : level === 2 ? h.hint2 : h.answer;

  return (
    <Modal title={`힌트 (남은 횟수 ${Math.max(0, remaining)}/${maxHints})`} onClose={onClose}>
      {!hint ? (
        <>
          <p className="hint-guide">힌트지에 인쇄된 4자리 코드를 입력하세요.</p>
          <form className="code-form" onSubmit={submitCode}>
            <input
              className="answer-input"
              type="text"
              inputMode="numeric"
              value={code}
              placeholder="힌트 코드 (예: 1101)"
              autoComplete="off"
              onChange={e => setCode(e.target.value)}
            />
            <button className="primary-btn" type="submit" disabled={!code.trim()}>
              조회
            </button>
          </form>
        </>
      ) : (
        <div className="hint-detail">
          <div className="hint-title-row">
            <h3>{hint.title}</h3>
            <button className="text-btn" onClick={() => { setHint(null); setCode(''); setError(null); }}>
              다른 코드 입력
            </button>
          </div>
          {[1, 2, 3].map(level => (
            <div key={level} className="hint-level">
              {level <= revealedLevel ? (
                <>
                  <span className={`hint-level-badge ${level === 3 ? 'answer' : ''}`}>
                    {LEVEL_LABELS[level - 1]}
                  </span>
                  <p>{levelText(hint, level)}</p>
                </>
              ) : (
                <button
                  className="hint-reveal-btn"
                  disabled={level !== revealedLevel + 1}
                  onClick={() => reveal(level)}>
                  🔒 {LEVEL_LABELS[level - 1]} 보기 {level === revealedLevel + 1 ? '(1회 차감)' : ''}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {error && <p className="error-text">{error}</p>}
    </Modal>
  );
};

export default HintModal;
