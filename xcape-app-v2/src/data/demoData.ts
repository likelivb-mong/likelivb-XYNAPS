import { GameTag, GameView, Hint, Merchant, Theme } from '../types';

// v1에서는 서버 JSON(merchant/theme/tag/view/hint release.json)을 동기화했다.
// v2 데모 빌드는 동일한 구조의 데이터를 번들에 내장하고,
// 추후 services/api.ts 에서 원격 JSON 동기화로 교체할 수 있게 분리해 둔다.

export const MERCHANTS: Merchant[] = [
  { id: 'mer-gdxc', name: 'XCAPE 건대점', branchCode: 'GDXC' },
];

export const THEMES: (Theme & { comingSoon?: boolean })[] = [
  {
    id: 'thm-archive',
    merchantId: 'mer-gdxc',
    name: '미드나잇 아카이브',
    tagline: '자정의 기록보관소, 봉인된 진실',
    description:
      '자정이 되면 잠기는 기록보관소에 갇혔다. 60분 안에 일곱 개의 단서를 찾아 봉인을 해제하고 탈출하라.',
    timeLimitMinutes: 60,
    difficulty: 3,
    maxHints: 5,
    accent: '#e94560',
  },
  {
    id: 'thm-redmoon',
    merchantId: 'mer-gdxc',
    name: '레드문 호텔',
    tagline: '체크아웃 없는 호텔',
    description: '붉은 달이 뜨는 밤에만 나타나는 호텔. 준비 중입니다.',
    timeLimitMinutes: 70,
    difficulty: 4,
    maxHints: 5,
    accent: '#b03a5b',
    comingSoon: true,
  },
];

export const VIEWS: GameView[] = [
  {
    id: 'v-doc',
    type: 'IMAGE',
    title: '찢어진 기밀 문서',
    src: '/media/doc-4021.svg',
    text: '먼지 쌓인 책상 위에서 찢어진 문서를 발견했다. 붉은 숫자들이 어떤 순서를 가리키는 듯하다.',
  },
  {
    id: 'v-drawer',
    type: 'KEYPAD_LOCK',
    title: '서랍의 키패드',
    text: '잠긴 철제 서랍. 4자리 비밀번호가 필요하다.',
    answer: '4021',
    successText: '서랍이 열렸다! 안에서 낡은 라디오가 나왔다. 방 안 어딘가에 라디오 태그가 있을 것이다.',
  },
  {
    id: 'v-radio',
    type: 'AUDIO',
    title: '낡은 라디오',
    src: '/media/morse-739.wav',
    text: '지지직… 라디오에서 같은 신호가 반복된다. 짧은 소리(·)와 긴 소리(−)를 잘 들어보자. 숫자 3개다.',
  },
  {
    id: 'v-safe',
    type: 'NUMBER_SCROLL_LOCK',
    title: '금고 다이얼',
    text: '벽 뒤에 숨겨진 금고. 다이얼 3개를 맞춰라.',
    answer: '739',
    successText: '금고 안 쪽지: “K, E, Y — 그것이 마지막 문을 연다.”',
  },
  {
    id: 'v-alpha',
    type: 'ALPHABET_SCROLL_LOCK',
    title: '알파벳 자물쇠',
    text: '출구로 가는 쇠사슬에 알파벳 자물쇠가 걸려 있다.',
    answer: 'KEY',
    successText: '자물쇠가 풀리며 벽면의 버튼 패널이 드러났다. 뒷면의 쪽지: “한가운데 세로줄이 길을 연다.”',
  },
  {
    id: 'v-panel',
    type: 'BUTTON_PADLOCK',
    title: '버튼 패널',
    text: '3×3 버튼 패널. 올바른 버튼들을 모두 눌러 잠금을 해제하라. (누르는 순서는 상관없다)',
    answer: '258',
    successText: '덜컥! 최종 출구의 봉인이 해제되었다. 출구 문에 마지막 질문이 새겨져 있다.',
  },
  {
    id: 'v-exit',
    type: 'ANSWER',
    title: '최종 출구',
    text: '“어둠 속 기록들이 지키려 한 단 하나. 이 방을 나서며 우리가 되찾는 것은?” (두 글자)',
    answer: '자유',
    successText: '문이 열린다. 축하합니다 — 미드나잇 아카이브에서 탈출했습니다!',
  },
];

export const TAGS: GameTag[] = [
  { id: 'xtag-archive-01', code: 'T01', themeId: 'thm-archive', name: '찢어진 문서', viewId: 'v-doc', order: 1 },
  { id: 'xtag-archive-02', code: 'T02', themeId: 'thm-archive', name: '잠긴 서랍', viewId: 'v-drawer', order: 2 },
  { id: 'xtag-archive-03', code: 'T03', themeId: 'thm-archive', name: '낡은 라디오', viewId: 'v-radio', order: 3 },
  { id: 'xtag-archive-04', code: 'T04', themeId: 'thm-archive', name: '숨겨진 금고', viewId: 'v-safe', order: 4 },
  { id: 'xtag-archive-05', code: 'T05', themeId: 'thm-archive', name: '알파벳 자물쇠', viewId: 'v-alpha', order: 5 },
  { id: 'xtag-archive-06', code: 'T06', themeId: 'thm-archive', name: '버튼 패널', viewId: 'v-panel', order: 6 },
  { id: 'xtag-archive-07', code: 'T07', themeId: 'thm-archive', name: '최종 출구', viewId: 'v-exit', order: 7, isFinal: true },
];

export const HINTS: Hint[] = [
  {
    id: 'h-01', themeId: 'thm-archive', code: '1101', title: '잠긴 서랍',
    hint1: '문서의 붉은 숫자들을 다시 보세요. 위에서 아래로, 왼쪽에서 오른쪽 순서입니다.',
    hint2: '층 → 서가 → 단 → 상자 순서의 네 숫자입니다.',
    answer: '정답은 4021 입니다.',
  },
  {
    id: 'h-02', themeId: 'thm-archive', code: '1102', title: '금고 다이얼',
    hint1: '라디오 신호는 모스 부호입니다. 짧은 소리는 점(·), 긴 소리는 선(−).',
    hint2: '−−··· / ···−− / −−−−· 세 묶음입니다. 숫자 모스 부호표를 떠올려 보세요.',
    answer: '정답은 739 입니다.',
  },
  {
    id: 'h-03', themeId: 'thm-archive', code: '1103', title: '알파벳 자물쇠',
    hint1: '금고 속 쪽지에 답이 그대로 적혀 있습니다.',
    hint2: '세 글자 영단어, “열쇠”.',
    answer: '정답은 KEY 입니다.',
  },
  {
    id: 'h-04', themeId: 'thm-archive', code: '1104', title: '버튼 패널',
    hint1: '쪽지의 “한가운데 세로줄”은 3×3 패널에서의 위치를 말합니다.',
    hint2: '가운데 열의 위·중간·아래 버튼입니다.',
    answer: '2, 5, 8 세 버튼을 누르면 됩니다.',
  },
  {
    id: 'h-05', themeId: 'thm-archive', code: '1105', title: '최종 출구',
    hint1: '기록보관소가 가둔 것과 반대되는 말입니다.',
    hint2: '속박의 반대말, 두 글자.',
    answer: '정답은 “자유” 입니다.',
  },
];

// --- 조회 헬퍼 ---

export const getTheme = (themeId: string) => THEMES.find(t => t.id === themeId);

export const getThemeTags = (themeId: string) =>
  TAGS.filter(t => t.themeId === themeId).sort((a, b) => a.order - b.order);

export const getView = (viewId: string) => VIEWS.find(v => v.id === viewId);

export const findTagByPayload = (payload: string, themeId: string) => {
  const normalized = payload.trim().toUpperCase();
  return getThemeTags(themeId).find(
    t => t.id.toUpperCase() === normalized || t.code.toUpperCase() === normalized,
  );
};

export const findHintByCode = (code: string, themeId: string) =>
  HINTS.find(h => h.themeId === themeId && h.code === code.trim());
