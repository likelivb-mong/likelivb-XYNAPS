import React from 'react';
import { GameView } from '../../types';

export const ImageView: React.FC<{ view: GameView }> = ({ view }) => (
  <figure className="media-view">
    <img className="clue-image" src={view.src} alt={view.title} />
  </figure>
);

export const VideoView: React.FC<{ view: GameView }> = ({ view }) => (
  <div className="media-view">
    <video className="clue-video" src={view.src} controls playsInline />
  </div>
);

export const AudioView: React.FC<{ view: GameView }> = ({ view }) => (
  <div className="media-view audio-view">
    <div className="audio-visual" aria-hidden="true">
      <span /><span /><span /><span /><span />
    </div>
    <audio className="clue-audio" src={view.src} controls loop />
  </div>
);
