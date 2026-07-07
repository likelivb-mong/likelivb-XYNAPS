import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { GameState } from '../types';
import { getItem, removeItem, setItem } from '../services/storage';
import { getThemeTags } from '../data/demoData';

const STORAGE_KEY = 'gameState';

const initialState: GameState = {
  phase: 'idle',
  themeId: null,
  startedAt: null,
  endedAt: null,
  foundTagIds: [],
  solvedTagIds: [],
  hintUsage: {},
};

type Action =
  | { type: 'START_GAME'; themeId: string; now: number }
  | { type: 'FOUND_TAG'; tagId: string }
  | { type: 'SOLVED_TAG'; tagId: string; now: number }
  | { type: 'USE_HINT'; hintId: string; level: number }
  | { type: 'TIME_UP'; now: number }
  | { type: 'RESET' };

const reducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...initialState,
        phase: 'playing',
        themeId: action.themeId,
        startedAt: action.now,
      };
    case 'FOUND_TAG':
      if (state.foundTagIds.includes(action.tagId)) return state;
      return { ...state, foundTagIds: [...state.foundTagIds, action.tagId] };
    case 'SOLVED_TAG': {
      if (state.solvedTagIds.includes(action.tagId)) return state;
      const solvedTagIds = [...state.solvedTagIds, action.tagId];
      const finalTag = state.themeId
        ? getThemeTags(state.themeId).find(t => t.isFinal)
        : undefined;
      const cleared = finalTag ? solvedTagIds.includes(finalTag.id) : false;
      return {
        ...state,
        solvedTagIds,
        phase: cleared ? 'cleared' : state.phase,
        endedAt: cleared ? action.now : state.endedAt,
      };
    }
    case 'USE_HINT': {
      const current = state.hintUsage[action.hintId] ?? 0;
      if (action.level <= current) return state;
      return { ...state, hintUsage: { ...state.hintUsage, [action.hintId]: action.level } };
    }
    case 'TIME_UP':
      if (state.phase !== 'playing') return state;
      return { ...state, phase: 'failed', endedAt: action.now };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

interface GameContextValue {
  state: GameState;
  startGame: (themeId: string) => void;
  foundTag: (tagId: string) => void;
  solvedTag: (tagId: string) => void;
  useHintLevel: (hintId: string, level: number) => void;
  timeUp: () => void;
  reset: () => void;
  /** 열람한 힌트 단계의 총합 (테마 maxHints와 비교) */
  usedHintCount: number;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    init => getItem<GameState>(STORAGE_KEY) ?? init,
  );

  // 진행 상태를 저장해서 새로고침/이탈 후에도 게임을 이어갈 수 있게 한다
  useEffect(() => {
    if (state.phase === 'idle') {
      removeItem(STORAGE_KEY);
    } else {
      setItem(STORAGE_KEY, state);
    }
  }, [state]);

  const value = useMemo<GameContextValue>(
    () => ({
      state,
      startGame: themeId => dispatch({ type: 'START_GAME', themeId, now: Date.now() }),
      foundTag: tagId => dispatch({ type: 'FOUND_TAG', tagId }),
      solvedTag: tagId => dispatch({ type: 'SOLVED_TAG', tagId, now: Date.now() }),
      useHintLevel: (hintId, level) => dispatch({ type: 'USE_HINT', hintId, level }),
      timeUp: () => dispatch({ type: 'TIME_UP', now: Date.now() }),
      reset: () => dispatch({ type: 'RESET' }),
      usedHintCount: Object.values(state.hintUsage).reduce((sum, lv) => sum + lv, 0),
    }),
    [state],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = (): GameContextValue => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
};
