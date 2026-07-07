import React, { useEffect, useMemo, useState } from 'react';
import Timer from '../components/Timer';
import ProgressBar from '../components/ProgressBar';
import Modal from '../components/Modal';
import ScanModal from '../components/ScanModal';
import HintModal from '../components/HintModal';
import ViewRenderer from '../components/views/ViewRenderer';
import { getTheme, getThemeTags, getView } from '../data/demoData';
import { useGame } from '../state/GameContext';
import { GameTag } from '../types';

const INFO_TYPES = new Set(['IMAGE', 'VIDEO', 'AUDIO']);

const TagViewModal: React.FC<{ tag: GameTag; onClose: () => void }> = ({ tag, onClose }) => {
  const { state, solvedTag } = useGame();
  const view = getView(tag.viewId);
  const solved = state.solvedTagIds.includes(tag.id);

  // 이미지/비디오/오디오 단서는 열람 자체가 완료 — 진행도에 바로 반영
  useEffect(() => {
    if (view && INFO_TYPES.has(view.type) && !solved) {
      solvedTag(tag.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tag.id]);

  if (!view) return null;
  return (
    <Modal title={view.title} onClose={onClose}>
      {view.text && <p className="view-text">{view.text}</p>}
      <ViewRenderer view={view} solved={solved} onSolved={() => solvedTag(tag.id)} />
    </Modal>
  );
};

const Game: React.FC = () => {
  const { state, foundTag, timeUp, reset } = useGame();
  const theme = state.themeId ? getTheme(state.themeId) : undefined;
  const tags = useMemo(
    () => (state.themeId ? getThemeTags(state.themeId) : []),
    [state.themeId],
  );

  const [scanOpen, setScanOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [openTag, setOpenTag] = useState<GameTag | null>(null);
  const [confirmQuit, setConfirmQuit] = useState(false);

  if (!theme || state.startedAt === null) return null;

  const handleScanned = (tag: GameTag) => {
    foundTag(tag.id);
    setScanOpen(false);
    setOpenTag(tag);
  };

  const solvedCount = state.solvedTagIds.length;

  return (
    <div className="screen game-screen" style={{ ['--accent' as string]: theme.accent }}>
      <header className="screen-header game-header">
        <button className="icon-btn" aria-label="포기하기" onClick={() => setConfirmQuit(true)}>
          ←
        </button>
        <div className="game-title">
          <h1>{theme.name}</h1>
        </div>
        <Timer
          startedAt={state.startedAt}
          limitMinutes={theme.timeLimitMinutes}
          running={state.phase === 'playing'}
          onTimeUp={timeUp}
        />
      </header>

      <ProgressBar solved={solvedCount} total={tags.length} />

      <main className="tag-board">
        {tags.map(tag => {
          const found = state.foundTagIds.includes(tag.id);
          const solved = state.solvedTagIds.includes(tag.id);
          return (
            <button
              key={tag.id}
              className={`tag-card ${found ? 'found' : 'unknown'} ${solved ? 'solved' : ''}`}
              disabled={!found}
              onClick={() => setOpenTag(tag)}>
              <span className="tag-order">{tag.order}</span>
              <span className="tag-name">{found ? tag.name : '???'}</span>
              <span className="tag-state">
                {solved ? '✓ 완료' : found ? '진행 중' : '미발견'}
              </span>
            </button>
          );
        })}
      </main>

      <div className="game-bottom-bar">
        <button className="primary-btn scan-btn" onClick={() => setScanOpen(true)}>
          📡 태그 스캔
        </button>
        <button className="secondary-btn" onClick={() => setHintOpen(true)}>
          💡 힌트
        </button>
      </div>

      {scanOpen && (
        <ScanModal themeId={theme.id} onFound={handleScanned} onClose={() => setScanOpen(false)} />
      )}
      {hintOpen && (
        <HintModal themeId={theme.id} maxHints={theme.maxHints} onClose={() => setHintOpen(false)} />
      )}
      {openTag && <TagViewModal tag={openTag} onClose={() => setOpenTag(null)} />}
      {confirmQuit && (
        <Modal title="게임을 포기할까요?" onClose={() => setConfirmQuit(false)}>
          <p className="view-text">지금까지의 진행 상황이 사라집니다.</p>
          <div className="confirm-actions">
            <button className="secondary-btn" onClick={() => setConfirmQuit(false)}>
              계속하기
            </button>
            <button className="danger-btn" onClick={reset}>
              포기하기
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Game;
