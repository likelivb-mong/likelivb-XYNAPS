// 침묵의 목격자 (NWXC) — Flow(진행 순서) x PassMap(현장 정답지) 통합 데이터
// 범례: auto=자동장치( )  guide=행동유도[ ]  xkit=✔ XKIT 인증  exit=탈출

export interface PassMapRoom {
  id: string;
  n: string;   // 방 이름 (한글)
  en: string;  // 방 이름 (영문)
  a: string;   // accent color
}

export interface PassMapStep {
  s: number;      // step no
  r: string;      // room id
  clue: string;   // 단서명
  input?: string; // IN PUT 투입 소품
  ans?: string;   // 정답 / 입력
  guide?: string; // [ ] 행동유도
  dev?: string;   // ( ) 자동장치 상세
  auto?: boolean; // 자동장치 발동 여부
  out?: string;   // OUT PUT 획득/개방
  xkit?: boolean; // ✔ XKIT 인증
  exit?: boolean; // 탈출 단계
  action?: boolean;
  raw: string;    // 원문 보존
}

export const NWXC_ROOMS: PassMapRoom[] = [
  { id: 'r1', n: '분리 수사실', en: 'Separation Room', a: '#7c8cff' },
  { id: 'r2', n: '집중 치료실', en: 'Intensive Care', a: '#2dd4bf' },
  { id: 'r3', n: '할머니 방 ①', en: 'Grandma Room I', a: '#fbbf24' },
  { id: 'r4', n: '골목길', en: 'Alley', a: '#fb7185' },
  { id: 'r5', n: '공용 부엌', en: 'Kitchen', a: '#34d399' },
  { id: 'r6', n: '할머니 방 ②', en: 'Grandma Room II', a: '#fb923c' },
];

export const NWXC_STEPS: PassMapStep[] = [
  { s: 1, r: 'r1', clue: '오프닝 코드', input: '분리수사실 입장', ans: '20010509', out: '게임 시작', xkit: false,
    raw: '1  20010509' },
  { s: 2, r: 'r1', clue: '사건 개요', input: '신문 스크랩', ans: '4974', out: '5/8 일기장 (검은 얼굴)', xkit: true,
    raw: '2  사건개요 · 신문스크랩 · 4974 → 5/8 일기장(검은얼굴)' },
  { s: 3, r: 'r1', clue: '세 가족 나이', input: '불에 탄 일기장', ans: '서준 (벽면)',
    dev: '그림 진단서 → 짜장면', out: '분리수사 녹음 정황', xkit: true,
    raw: '3  세가족 나이 · 불에탄 일기장 · 서준(벽면) / 그림 진단서: 짜장면 → 분리수사 녹음정황' },
  { s: 4, r: 'r1', clue: '그림 암호', input: '과일 그림', ans: '287',
    guide: '초(2):아보카도(2) / 빨(8):체리(6)+딸기(2) / 노(7):바나나(7)', out: '전자 펜', xkit: false,
    raw: '4  그림 암호 · 과일 그림 · 287 [초(2):아보카도(2)/빨(8):체리(6)+딸기(2)/노(7):바나나(7)] → 전자 펜' },
  { s: 5, r: 'r1', clue: '일기장 함', input: '전자 펜', ans: '토끼와 거북이', out: '5/7 일기장 (손잡는 형제)', xkit: true,
    raw: '5  일기장 함 · 전자 펜 · 토끼와거북이 → 일기장(손잡는형제)' },
  { s: 6, r: 'r1', clue: '자화상', input: '자화상 그림', ans: '각자 자화상 + 악수', out: '분리문 오픈', xkit: true, action: true,
    raw: '6  자화상 · 자화상 그림 · 각자 자화상 + 악수 → 분리문 오픈' },
  { s: 7, r: 'r1', clue: '천장 오픈', input: '마음 진단', ans: '(GET)', auto: true, out: '(+) 천장함 오픈', xkit: true,
    raw: '7  천장오픈 · 마음 진단 · (GET) → (+) 천장함 오픈' },
  { s: 8, r: 'r1', clue: '마음 청진기', input: '청진기', auto: true,
    guide: '①손형제 › ②연필 › ③마스크 › ④화난 괴물 › ⑤할머니 › ⑥검은 집',
    out: '하트 표식 그림 · LED ON · 무빙문 오픈', xkit: true,
    raw: '8  마음 청진기 · 청진기 · AUTO(무빙문 오픈) [①손형제>②연필>③마스크>④화난괴물>⑤할머니>⑥검은집] → 하트 표식 / 08-2 LED ON' },

  { s: 9, r: 'r2', clue: '무빙룸 (틀린그림찾기)', input: '자석', auto: true,
    ans: '민준 얼굴 · 서준 얼굴 · 할머니 손 · 집 창문', out: '무빙 – 1', xkit: true,
    raw: '9  무빙룸 · 자석 · ((민준 얼굴, 서준 얼굴, 할머니 손, 집 창문)) → 무빙-1' },

  { s: 10, r: 'r3', clue: '약봉투', input: '할머니 메모', ans: '치매', out: '5/5 일기장', xkit: true,
    raw: '10  약봉투 · 할머니 메모 · 치매 → 5/5 일기장' },
  { s: 11, r: 'r3', clue: '1번 함', input: '부탄가스', ans: '오 · 아아 · 왼왼왼', dev: 'Auto = TV ON',
    out: '부탄가스 + 5/4 일기장', xkit: true,
    raw: '11  1번 함 · 부탄가스 · 오,아아,왼왼왼 (Auto=TV-ON) → 부탄가스 + 5/4 일기장' },
  { s: 12, r: 'r3', clue: '화재 예방', input: 'TV', auto: true, out: '(+) TV 뉴스 ON', xkit: true,
    raw: '12  화재 예방 · TV · (AUTO) → (+) TV뉴스 ON' },
  { s: 13, r: 'r3', clue: '엄마의 선물', input: '선풍기 · 멀티탭 · 전기방석', ans: '착한아이 9167',
    guide: 'ㅊ-선풍기 / ㅎ-멀티탭 / ㄱㄴ-전기방석 / ㅇ-부탄가스', dev: 'Auto = 창문 ON',
    out: '5/3 일기장 (1)', xkit: true,
    raw: '13  엄마의 선물 · 선풍기,멀티탭,전기방석 · 착한아이 9167 [ㅊ-선풍기/ㅎ-멀티탭/ㄱㄴ-전기방석/ㅇ-부탄가스] (Auto=창문-ON) → 5/3 일기장(1)' },
  { s: 14, r: 'r3', clue: '창문', input: '태깅 (⓿ 보기)', auto: true, out: '(+) 창문 불 ON · LED ON', xkit: true,
    raw: '14  창문 · 태깅 ⓿보기 · (AUTO) → (+) 창문 불 ON / LED-ON' },
  { s: 15, r: 'r3', clue: '칭찬 나무', input: '스티커판', ans: '도망쳐 62301289221',
    guide: '사과 › 포도 › 바나나', dev: 'Auto = 천장함 ON', out: '형제의 우애', xkit: true,
    raw: '15  칭찬 나무 · 스티커판 · 도망쳐 62301289221 (사과>포도>바나나) (Auto=천장함-ON) → 형제의 우애' },
  { s: 16, r: 'r3', clue: '천장함', input: '유치원 가방', auto: true, out: '(+) 천장 › 가방 안 자석 · 도장 +1', xkit: true,
    raw: '16  천장함 · 유치원 가방 · (AUTO) → (+) 천장>가방안 자석 / 도장+1' },
  { s: 17, r: 'r3', clue: '유치원 가방', input: '자석 도장', out: '5/3 일기장 (2)', xkit: true,
    raw: '17  유치원가방 · 자석도장 → 5/3 일기장(2)' },
  { s: 18, r: 'r3', clue: '무빙룸', input: '자석', ans: '2-4 / 2-7 / 3-2 / 3-5 / 4-6 / 6-3', out: '무빙 – 2', xkit: true,
    raw: '18  무빙룸 · 자석 · 2-4 / 2-7 / 3-2 / 3-5 / 4-6 / 6-3 → 무빙-2' },

  { s: 19, r: 'r4', clue: '게임기 문자', input: '벽면 광고 스티커', ans: '47928', out: '게임기', xkit: true,
    raw: '19  게임기 문자 · 벽면 광고 스티커 · 47928 → 게임기' },
  { s: 20, r: 'r4', clue: '구슬치기', input: '구슬 점수 표시', ans: '8-5-9-10-4', out: '피카츄 지갑 (전화카드 · 동전)', xkit: true,
    raw: '20  구슬치기 · 구슬 점수 · 8-5-9-10-4 → 피카츄 지갑(전화카드/동전)' },
  { s: 21, r: 'r4', clue: '공중 전화기', input: '전화카드', auto: true, ans: '전화카드를 넣고 통화', out: '공중전화 통화 내용', xkit: true,
    raw: '21  공중 전화기 · 전화카드 · ((전화카드를 넣고 통화)) → 공중전화 통화내용' },
  { s: 22, r: 'r4', clue: '동전 넣기', input: '자판기 동전', auto: true, ans: '동전을 자판기에 넣는다', out: '심부름 쪽지', xkit: false,
    raw: '22  동전 넣기 · 자판기 동전 · ((동전을 자판기에 넣는다)) → 심부름 쪽지' },
  { s: 23, r: 'r4', clue: '자판기', input: '심부름 쪽지', ans: '박 · 쌍 · 박 · 라 · 양 · 양', out: '공용 부엌 오픈 (가스충전카드)', xkit: true,
    raw: '23  자판기 · 심부름 쪽지 · 박,쌍,박,라,양,양 (가스충전카드) → 공용 부엌 오픈' },

  { s: 24, r: 'r5', clue: '라면', input: '컵 3개 + 라면', ans: '437', out: '동글 벨브 링', xkit: true,
    raw: '24  라면 · 컵3개+라면 · 437 → 동글 벨브링' },
  { s: 25, r: 'r5', clue: '벨브 링', input: '가스함', auto: true, ans: '돌리면 씽크 하단 Door 오픈', out: '씽크 하단 오픈', xkit: true,
    raw: '25  벨브 링 · 가스함 · (돌리면 씽크하단 Door 오픈) → 씽크 하단 오픈 / 25.벨브링 돌린다' },
  { s: 26, r: 'r5', clue: '하단 가스벨브', input: '가스벨브', ans: '벨브 2 / 4',
    guide: '135 동시 작동 금지 → 1·4 동시 X / 1·3 동시 X', out: '할머니방 천장함 오픈', xkit: true,
    raw: '26  하단 가스벨브 · 벨브: 2/4 (135 동시작동 금지 → 1·4 동시 X, 1·3 동시 X) → 할머니방 천장함 오픈' },

  { s: 27, r: 'r6', clue: '영정 사진', input: '불타는 할머니 영정 (⓿ 보기)', ans: '태깅한다',
    out: '유언장 · 천장함.2 ON (보험금)', xkit: true,
    raw: '27  불타는 할머니 영정사진 · ⓿보기 태깅한다 → 유언장 / 27.천장함.2-ON (>보험금)' },
  { s: 28, r: 'r6', clue: '부엌 씽크함 · 민들레', input: '민들레', ans: '존속방관살해 (576294)', out: '사건 카드 (전말 카드)', xkit: true,
    raw: '28  부엌 씽크함 · 민들레 · 존속방관살해 (576294) → 사건 카드 / 전말카드' },
  { s: 29, r: 'r6', clue: '결말 카드', input: '수저통 위', ans: '김진경 / 조순애+김서준 / 가스누출', out: '비하인드 영상', xkit: true,
    raw: '29  결말 카드 · 수저통 위 · 김진경 / 조순애+김서준 / 가스누출 → 비하인드 영상' },
  { s: 30, r: 'r6', clue: '결정적 단서', input: '가스렌지 – 3', ans: '부탄가스를 올린다', out: '탈출', xkit: true, exit: true,
    raw: '30  결정적 단서 · 가스렌지-3 · 부탄가스를 올린다 → 탈출' },
];
