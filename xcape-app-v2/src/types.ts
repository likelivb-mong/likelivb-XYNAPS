// Xkit v2 도메인 모델 — v1(React Native)의 merchant/theme/tag/view/hint 구조를 이식

export type ViewType =
  | 'IMAGE'
  | 'VIDEO'
  | 'AUDIO'
  | 'ANSWER'
  | 'KEYPAD_LOCK'
  | 'NUMBER_SCROLL_LOCK'
  | 'ALPHABET_SCROLL_LOCK'
  | 'BUTTON_PADLOCK';

export interface Merchant {
  id: string;
  name: string;
  branchCode: string;
}

export interface Theme {
  id: string;
  merchantId: string;
  name: string;
  tagline: string;
  description: string;
  timeLimitMinutes: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  maxHints: number;
  accent: string; // 테마별 포인트 컬러
}

export interface GameView {
  id: string;
  type: ViewType;
  title: string;
  /** IMAGE/VIDEO/AUDIO 미디어 소스 (data URI 또는 URL) */
  src?: string;
  /** 본문 텍스트 (단서 설명 등) */
  text?: string;
  /** ANSWER/잠금장치의 정답. BUTTON_PADLOCK은 순서 무관 버튼 집합 */
  answer?: string;
  /** 스크롤 잠금장치의 다이얼 개수 (기본: answer 길이) */
  dialCount?: number;
  /** 정답을 맞혔을 때 보여줄 보상 텍스트 */
  successText?: string;
}

export interface GameTag {
  /** NFC 태그 페이로드에 기록되는 ID */
  id: string;
  /** NFC 미지원 기기에서 손으로 입력하는 짧은 코드 */
  code: string;
  themeId: string;
  name: string;
  viewId: string;
  order: number;
  /** 이 태그를 풀면 게임 클리어 */
  isFinal?: boolean;
}

export interface Hint {
  id: string;
  themeId: string;
  /** 힌트지에 인쇄된 코드 */
  code: string;
  title: string;
  hint1: string;
  hint2: string;
  answer: string;
}

export type GamePhase = 'idle' | 'playing' | 'cleared' | 'failed';

export interface GameState {
  phase: GamePhase;
  themeId: string | null;
  startedAt: number | null; // epoch ms
  endedAt: number | null;
  /** 스캔해서 발견한 태그 ID들 (재열람 가능) */
  foundTagIds: string[];
  /** 정답까지 푼 태그 ID들 (진행도 계산) */
  solvedTagIds: string[];
  /** 열람한 힌트: hintId → 공개 단계 (1=힌트1, 2=힌트2, 3=정답) */
  hintUsage: Record<string, number>;
}
