import React, { useState } from 'react';
import { GameProvider, useGame } from './state/GameContext';
import Home from './screens/Home';
import ThemeSelect from './screens/ThemeSelect';
import Game from './screens/Game';
import Result from './screens/Result';

const Router: React.FC = () => {
  const { state, startGame } = useGame();
  const [selecting, setSelecting] = useState(false);

  if (state.phase === 'playing') return <Game />;
  if (state.phase === 'cleared' || state.phase === 'failed') return <Result />;

  return selecting ? (
    <ThemeSelect
      onSelect={themeId => {
        startGame(themeId);
        setSelecting(false);
      }}
      onBack={() => setSelecting(false)}
    />
  ) : (
    <Home onStart={() => setSelecting(true)} />
  );
};

const App: React.FC = () => (
  <GameProvider>
    <Router />
  </GameProvider>
);

export default App;
