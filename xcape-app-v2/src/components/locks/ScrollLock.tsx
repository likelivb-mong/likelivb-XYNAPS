import React, { useState } from 'react';
import { LockProps, useShake } from './LockShared';

interface ScrollLockProps extends LockProps {
  charset: string[];
}

/**
 * 다이얼식 자물쇠 공용 구현.
 * v1의 NumberScrollLock / AlphabetScrollLock 을 하나의 컴포넌트로 통합했다.
 */
const ScrollLock: React.FC<ScrollLockProps> = ({ view, onSolved, charset }) => {
  const answer = (view.answer ?? '').toUpperCase();
  const dialCount = view.dialCount ?? answer.length;
  const [dials, setDials] = useState<number[]>(() => Array(dialCount).fill(0));
  const [shaking, shake] = useShake();

  const rotate = (index: number, delta: number) => {
    setDials(prev =>
      prev.map((v, i) => (i === index ? (v + delta + charset.length) % charset.length : v)),
    );
  };

  const submit = () => {
    const value = dials.map(v => charset[v]).join('');
    if (value === answer) {
      onSolved();
    } else {
      shake();
    }
  };

  const charAt = (dial: number, offset: number) =>
    charset[(dial + offset + charset.length) % charset.length];

  return (
    <div className={`lock scroll-lock ${shaking ? 'shake' : ''}`}>
      <div className="dials">
        {dials.map((dial, i) => (
          <div key={i} className="dial">
            <button className="dial-btn" aria-label={`다이얼 ${i + 1} 위로`} onClick={() => rotate(i, -1)}>
              ▲
            </button>
            <div className="dial-window">
              <span className="dial-ghost">{charAt(dial, -1)}</span>
              <span className="dial-current">{charset[dial]}</span>
              <span className="dial-ghost">{charAt(dial, 1)}</span>
            </div>
            <button className="dial-btn" aria-label={`다이얼 ${i + 1} 아래로`} onClick={() => rotate(i, 1)}>
              ▼
            </button>
          </div>
        ))}
      </div>
      <button className="primary-btn" onClick={submit}>
        잠금 해제
      </button>
    </div>
  );
};

const DIGITS = '0123456789'.split('');
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const NumberScrollLock: React.FC<LockProps> = props => (
  <ScrollLock {...props} charset={DIGITS} />
);

export const AlphabetScrollLock: React.FC<LockProps> = props => (
  <ScrollLock {...props} charset={ALPHABET} />
);
