import React, { useEffect, useRef, useState } from 'react';
import Modal from './Modal';
import { isNfcSupported, readTag } from '../services/nfc';
import { findTagByPayload } from '../data/demoData';
import { GameTag } from '../types';

interface ScanModalProps {
  themeId: string;
  onFound: (tag: GameTag) => void;
  onClose: () => void;
}

/**
 * 태그 스캔 모달: Web NFC 지원 시 자동 스캔을 시작하고,
 * 항상 코드 직접 입력 폴백을 함께 제공한다 (iOS 등 미지원 기기 대응).
 */
const ScanModal: React.FC<ScanModalProps> = ({ themeId, onFound, onClose }) => {
  const nfc = isNfcSupported();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const resolvePayload = (payload: string) => {
    const tag = findTagByPayload(payload, themeId);
    if (tag) {
      onFound(tag);
    } else {
      setError('이 테마의 태그가 아닙니다. 다시 확인해 주세요.');
    }
  };

  useEffect(() => {
    if (!nfc) return;
    const controller = new AbortController();
    abortRef.current = controller;
    let active = true;

    const loop = () => {
      readTag(controller.signal)
        .then(payload => {
          if (active) resolvePayload(payload);
        })
        .catch(() => {
          // 스캔 취소 또는 읽기 실패 — 모달이 열려있으면 재시도
          if (active && !controller.signal.aborted) loop();
        });
    };
    loop();

    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nfc, themeId]);

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    resolvePayload(code);
  };

  return (
    <Modal title="태그 스캔" onClose={onClose}>
      {nfc ? (
        <div className="scan-nfc">
          <div className="scan-pulse" aria-hidden="true">
            <span className="scan-ring" />
            <span className="scan-ring delay" />
            📡
          </div>
          <p>기기를 NFC 태그에 가까이 대세요</p>
        </div>
      ) : (
        <p className="scan-fallback-note">
          이 기기는 NFC를 지원하지 않아요.
          <br />
          태그에 인쇄된 코드를 입력해 주세요.
        </p>
      )}

      <form className="code-form" onSubmit={submitCode}>
        <input
          className="answer-input"
          type="text"
          value={code}
          placeholder="태그 코드 입력 (예: T01)"
          autoComplete="off"
          autoCapitalize="characters"
          onChange={e => setCode(e.target.value)}
        />
        <button className="primary-btn" type="submit" disabled={!code.trim()}>
          확인
        </button>
      </form>
      {error && <p className="error-text">{error}</p>}
    </Modal>
  );
};

export default ScanModal;
