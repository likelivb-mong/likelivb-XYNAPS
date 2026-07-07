import React from 'react';
import { GameView } from '../../types';
import KeypadLock from '../locks/KeypadLock';
import { AlphabetScrollLock, NumberScrollLock } from '../locks/ScrollLock';
import ButtonPadlock from '../locks/ButtonPadlock';
import AnswerView from './AnswerView';
import { AudioView, ImageView, VideoView } from './MediaViews';

interface ViewRendererProps {
  view: GameView;
  solved: boolean;
  onSolved: () => void;
}

const SOLVABLE_TYPES = new Set([
  'ANSWER',
  'KEYPAD_LOCK',
  'NUMBER_SCROLL_LOCK',
  'ALPHABET_SCROLL_LOCK',
  'BUTTON_PADLOCK',
]);

/**
 * v1의 ViewType 매핑을 이식: 태그의 뷰 타입에 맞는 컴포넌트를 렌더링한다.
 * 잠금장치류는 풀리면 successText 보상 패널로 전환된다.
 */
const ViewRenderer: React.FC<ViewRendererProps> = ({ view, solved, onSolved }) => {
  if (solved && SOLVABLE_TYPES.has(view.type)) {
    return (
      <div className="solved-panel">
        <div className="solved-badge">🔓 해제 완료</div>
        {view.successText && <p className="solved-text">{view.successText}</p>}
      </div>
    );
  }

  switch (view.type) {
    case 'IMAGE':
      return <ImageView view={view} />;
    case 'VIDEO':
      return <VideoView view={view} />;
    case 'AUDIO':
      return <AudioView view={view} />;
    case 'ANSWER':
      return <AnswerView view={view} onSolved={onSolved} />;
    case 'KEYPAD_LOCK':
      return <KeypadLock view={view} onSolved={onSolved} />;
    case 'NUMBER_SCROLL_LOCK':
      return <NumberScrollLock view={view} onSolved={onSolved} />;
    case 'ALPHABET_SCROLL_LOCK':
      return <AlphabetScrollLock view={view} onSolved={onSolved} />;
    case 'BUTTON_PADLOCK':
      return <ButtonPadlock view={view} onSolved={onSolved} />;
    default:
      return null;
  }
};

export default ViewRenderer;
