import React, { useState } from 'react';
import { LockProps, useShake } from './LockShared';

/**
 * 푸시버튼 자물쇠: 올바른 버튼 조합을 모두 누르면 열린다 (순서 무관).
 * answer는 버튼 라벨의 집합 (예: '258' → 2,5,8번 버튼).
 */
const ButtonPadlock: React.FC<LockProps> = ({ view, onSolved }) => {
  const answerSet = new Set((view.answer ?? '').split(''));
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [shaking, shake] = useShake();

  const toggle = (label: string) => {
    setPressed(prev => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const submit = () => {
    const correct =
      pressed.size === answerSet.size && [...pressed].every(label => answerSet.has(label));
    if (correct) {
      onSolved();
    } else {
      shake();
      setPressed(new Set());
    }
  };

  return (
    <div className={`lock button-padlock ${shaking ? 'shake' : ''}`}>
      <div className="padlock-grid">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(label => (
          <button
            key={label}
            className={`padlock-btn ${pressed.has(label) ? 'pressed' : ''}`}
            aria-pressed={pressed.has(label)}
            onClick={() => toggle(label)}>
            {label}
          </button>
        ))}
      </div>
      <button className="primary-btn" onClick={submit}>
        잠금 해제
      </button>
    </div>
  );
};

export default ButtonPadlock;
