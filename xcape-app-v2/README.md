# Xkit v2

XCAPE 방탈출 카페의 게임 진행 앱 [xcape-app(v1)](https://github.com/chadev94/xcape-app)의 버전 2 업그레이드입니다.
손님이 방 안의 태그를 스캔해 단서를 얻고, 자물쇠를 풀고, 힌트를 받으며 탈출하는 흐름을 그대로 이식했습니다.

## v1 → v2 주요 변경

| 항목 | v1 | v2 |
| --- | --- | --- |
| 플랫폼 | React Native 0.72 (Android/iOS) | React 19 + Vite + TypeScript 웹앱(PWA) — 설치 없이 URL/QR로 접속 |
| 태그 스캔 | 네이티브 NFC | **Web NFC** (Android Chrome) + **태그 코드 직접 입력 폴백** (iOS 등 전 기기 대응) |
| 상태 관리 | Recoil | React Context + Reducer (localStorage 저장 → 새로고침해도 게임 이어하기) |
| 데이터 | 서버 JSON 동기화 + AsyncStorage | 동일 구조(merchant/theme/tag/view/hint)를 `src/data/`에 내장, 추후 원격 동기화로 교체 가능 |
| 타입 | JS 위주 | 전체 TypeScript strict |

### 이식된 v1 기능

- 뷰 타입 시스템: `IMAGE` / `VIDEO` / `AUDIO` / `ANSWER` (ViewRenderer가 매핑)
- 잠금장치 4종: 키패드, 숫자 스크롤 다이얼, 알파벳 스크롤 다이얼, 버튼 자물쇠
- 힌트 시스템: 힌트 코드 입력 → 힌트1 → 힌트2 → 정답 단계 공개, 테마별 사용 횟수 제한
- 타이머(제한시간·5분 미만 경고), 진행도 표시, 테마/지점 선택
- NFC 태그 읽기/쓰기 서비스 (`src/services/nfc.ts`)

## 실행

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # 타입체크 + 프로덕션 빌드
```

## 데모 플레이 (내장 테마: 미드나잇 아카이브)

NFC가 없어도 태그 코드 입력으로 전체 플레이가 가능합니다.

| 순서 | 태그 코드 | 내용 | 정답 |
| --- | --- | --- | --- |
| 1 | `T01` | 찢어진 문서 (이미지 단서) | — |
| 2 | `T02` | 키패드 자물쇠 | `4021` |
| 3 | `T03` | 라디오 모스 부호 (오디오 단서) | — |
| 4 | `T04` | 금고 숫자 다이얼 | `739` |
| 5 | `T05` | 알파벳 자물쇠 | `KEY` |
| 6 | `T06` | 버튼 패널 (순서 무관) | `2·5·8` |
| 7 | `T07` | 최종 주관식 | `자유` |

힌트 코드: `1101`~`1105`

## 구조

```
src/
  data/demoData.ts      # merchant/theme/tag/view/hint 데이터 (v1 서버 JSON 구조 이식)
  state/GameContext.tsx  # 게임 진행 상태 (reducer + localStorage 영속화)
  services/nfc.ts        # Web NFC 읽기/쓰기 (미지원 기기는 코드 입력 폴백)
  services/storage.ts    # localStorage 래퍼
  components/
    locks/               # 잠금장치 4종
    views/               # 미디어/정답 뷰 + ViewRenderer
    ScanModal, HintModal, Timer, ProgressBar, Modal
  screens/               # Home → ThemeSelect → Game → Result
```
