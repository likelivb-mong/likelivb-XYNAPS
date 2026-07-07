import React from 'react';
import { isNfcSupported } from '../services/nfc';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => (
  <div className="screen home-screen">
    <div className="home-hero">
      <div className="home-logo" aria-hidden="true">
        <span className="logo-x">X</span>KIT
      </div>
      <p className="home-version">v2.0</p>
      <p className="home-tagline">단서를 스캔하고, 자물쇠를 풀고, 탈출하라.</p>
    </div>
    <div className="home-actions">
      <button className="primary-btn xl" onClick={onStart}>
        게임 시작
      </button>
      <p className="nfc-status">
        {isNfcSupported()
          ? '📶 NFC 스캔을 지원하는 기기입니다'
          : 'ⓘ 이 기기는 NFC 미지원 — 태그의 코드를 직접 입력해 진행합니다'}
      </p>
    </div>
    <footer className="home-footer">XCAPE 방탈출 · Xkit v2</footer>
  </div>
);

export default Home;
