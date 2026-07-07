import React, { useState } from 'react';
import { LockProps, useShake } from './LockShared';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'] as const;

const KeypadLock: React.FC<LockProps> = ({ view, onSolved }) => {
  const answer = view.answer ?? '';
  const [input, setInput] = useState('');
  const [shaking, shake] = useShake();

  const press = (key: (typeof KEYS)[number]) => {
    if (key === 'C') {
      setInput('');
      return;
    }
    if (key === '⌫') {
      setInput(prev => prev.slice(0, -1));
      return;
    }
    if (input.length >= answer.length) return;
    const next = input + key;
    setInput(next);
    if (next.length === answer.length) {
      if (next === answer) {
        onSolved();
      } else {
        shake();
        setTimeout(() => setInput(''), 600);
      }
    }
  };

  return (
    <div className={`lock keypad-lock ${shaking ? 'shake' : ''}`}>
      <div className="lock-display">
        {Array.from({ length: answer.length }, (_, i) => (
          <span key={i} className={`lock-slot ${input[i] ? 'filled' : ''}`}>
            {input[i] ? '●' : ''}
          </span>
        ))}
      </div>
      <div className="keypad-grid">
        {KEYS.map(key => (
          <button
            key={key}
            className={`keypad-key ${key === 'C' || key === '⌫' ? 'keypad-fn' : ''}`}
            onClick={() => press(key)}>
            {key}
          </button>
        ))}
      </div>
    </div>
  );
};

export default KeypadLock;
