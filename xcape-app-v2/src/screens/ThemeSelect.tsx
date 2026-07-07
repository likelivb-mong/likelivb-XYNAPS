import React from 'react';
import { MERCHANTS, THEMES } from '../data/demoData';

interface ThemeSelectProps {
  onSelect: (themeId: string) => void;
  onBack: () => void;
}

const Stars: React.FC<{ level: number }> = ({ level }) => (
  <span className="stars" aria-label={`난이도 ${level}/5`}>
    {'★'.repeat(level)}
    <span className="stars-dim">{'★'.repeat(5 - level)}</span>
  </span>
);

const ThemeSelect: React.FC<ThemeSelectProps> = ({ onSelect, onBack }) => (
  <div className="screen theme-select-screen">
    <header className="screen-header">
      <button className="icon-btn" aria-label="뒤로" onClick={onBack}>
        ←
      </button>
      <h1>테마 선택</h1>
      <span className="header-spacer" />
    </header>

    {MERCHANTS.map(merchant => (
      <section key={merchant.id} className="merchant-section">
        <h2 className="merchant-name">{merchant.name}</h2>
        <div className="theme-list">
          {THEMES.filter(t => t.merchantId === merchant.id).map(theme => (
            <button
              key={theme.id}
              className={`theme-card ${theme.comingSoon ? 'coming-soon' : ''}`}
              style={{ ['--accent' as string]: theme.accent }}
              disabled={theme.comingSoon}
              onClick={() => onSelect(theme.id)}>
              <div className="theme-card-top">
                <h3>{theme.name}</h3>
                {theme.comingSoon && <span className="soon-badge">준비 중</span>}
              </div>
              <p className="theme-tagline">{theme.tagline}</p>
              <p className="theme-desc">{theme.description}</p>
              <div className="theme-meta">
                <Stars level={theme.difficulty} />
                <span>⏱ {theme.timeLimitMinutes}분</span>
                <span>💡 힌트 {theme.maxHints}회</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    ))}
  </div>
);

export default ThemeSelect;
