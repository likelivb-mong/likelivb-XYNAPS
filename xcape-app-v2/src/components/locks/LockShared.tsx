import { useCallback, useRef, useState } from 'react';
import { GameView } from '../../types';

export interface LockProps {
  view: GameView;
  onSolved: () => void;
}

/** 오답 시 흔들림 피드백을 위한 공용 훅 */
export const useShake = (): [boolean, () => void] => {
  const [shaking, setShaking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shake = useCallback(() => {
    setShaking(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShaking(false), 600);
  }, []);
  return [shaking, shake];
};
