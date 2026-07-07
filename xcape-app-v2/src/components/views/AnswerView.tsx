import React, { useState } from 'react';
import { LockProps, useShake } from '../locks/LockShared';

/** 주관식 정답 입력 뷰 (v1 AnswerView 이식) */
const AnswerView: React.FC<LockProps> = ({ view, onSolved }) => {
  const [input, setInput] = useState('');
  const [shaking, shake] = useShake();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = input.trim().toUpperCase();
    const answer = (view.answer ?? '').trim().toUpperCase();
    if (normalized && normalized === answer) {
      onSolved();
    } else {
      shake();
    }
  };

  return (
    <form className={`lock answer-view ${shaking ? 'shake' : ''}`} onSubmit={submit}>
      <input
        className="answer-input"
        type="text"
        value={input}
        placeholder="정답 입력"
        autoComplete="off"
        onChange={e => setInput(e.target.value)}
      />
      <button className="primary-btn" type="submit" disabled={!input.trim()}>
        확인
      </button>
    </form>
  );
};

export default AnswerView;
