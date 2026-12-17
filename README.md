# milestone-tracker

목표를 마일스톤과 반복 행동으로 쪼개고, 매일 행동을 체크할 때마다 화분이 자라는 마일스톤 트래커 모바일 웹앱(PWA)입니다.

<p align="center">
  <img src="docs/screenshots/today.png" alt="오늘의 정원" width="240">
  <img src="docs/screenshots/goal-detail.png" alt="목표 상세" width="240">
  <img src="docs/screenshots/milestones.png" alt="마일스톤" width="240">
</p>

## 개념

| 단위 | 설명 | 예시 |
|------|------|------|
| **목표 (Goal)** | 달성하고자 하는 대목표. 목표마다 화분 하나가 생깁니다. | 5K 마라톤 완주 |
| **마일스톤 (Milestone)** | 목표를 향한 중간 단계. 순서대로 진행됩니다. | 3K 쉬지 않고 완주 |
| **행동 (Action)** | 마일스톤을 달성하기 위한 반복 행동과 완료 조건 | 주 3회 러닝 |

행동의 완료 조건은 두 가지입니다.

- **주간 (`weekly`)** — 이번 주에 목표 횟수만큼 체크하면 달성
- **누적 (`total`)** — 지금까지 체크한 횟수가 목표 횟수에 도달하면 달성

마일스톤에 속한 모든 행동이 조건을 채우면 마일스톤이 자동으로 달성 처리됩니다.

## 화면 구성

하단 탭 5개(**오늘 · 내 정원 · 마일스톤 · 캘린더 · 통계**)와 목표 상세, 목표 만들기 화면으로 구성됩니다.

### 오늘 · 내 정원 · 목표 상세

<p>
  <img src="docs/screenshots/today.png" alt="오늘의 정원" width="240">
  <img src="docs/screenshots/garden.png" alt="내 정원" width="240">
  <img src="docs/screenshots/goal-detail.png" alt="목표 상세" width="240">
</p>

- **오늘** — 진행 중인 목표의 화분이 선반에 놓이고, 아래에 오늘 할 행동(물 줄 차례) 목록이 나옵니다. `물주기`를 누르면 그날의 행동이 체크됩니다.
- **내 정원** — 목표별 화분 카드에 성장 단계(stage), 기한, 마일스톤 진행도가 보입니다. `+ 새 화분`에서 목표를 추가합니다.
- **목표 상세** — 화분, 오늘의 행동 체크(행동별 메모 가능), 마일스톤 목록, 월간/주간 캘린더를 한 화면에서 봅니다. `수정`으로 목표와 마일스톤을 편집하고, `공유`로 진행 상황 카드를 이미지로 만들어 공유합니다.
- 행동을 체크할 때마다 해당 목표의 화분 레벨이 올라 잎과 꽃이 늘어납니다.

### 마일스톤 · 캘린더 · 통계

<p>
  <img src="docs/screenshots/milestones.png" alt="마일스톤" width="240">
  <img src="docs/screenshots/calendar.png" alt="캘린더" width="240">
  <img src="docs/screenshots/stats.png" alt="통계" width="240">
</p>

- **마일스톤** — 전체 또는 목표별로 필터링해 마일스톤을 봅니다. 달성한 것은 `달성!`, 진행 중인 것은 이번 주 진행 횟수와 진행 바, 아직 시작 전인 것은 흐리게 표시됩니다.
- **캘린더** — 행동을 체크한 날이 표시되고, 점 개수(최대 3개)는 그날 체크한 행동 수입니다. 목표별로 필터링할 수 있고, 날짜를 누르면 그날 체크한 행동이 나옵니다. 아래에 이번 주 체크 수, 연속 달성일, 달성률이 나옵니다.
- **통계** — 이번 주 요일별 활동, 연속 달성일, 총 물주기 횟수, 목표별 진행률을 보여줍니다.

### 목표 만들기

<img src="docs/screenshots/goal-new.png" alt="목표 만들기 위저드" width="240">

대화형 위저드로 **목표 → 마일스톤 → 행동** 순서로 입력합니다. 행동까지 입력한 뒤 마일스톤을 더 추가할 수 있고, 이미 입력한 단계를 눌러 다시 고칠 수 있습니다.

> 스크린샷은 저장소의 `db.json` 샘플 데이터로 찍었고, 최근 기록이 보이도록 날짜만 옮겼습니다.

## 기술 스택

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Zustand 5 (상태 관리)
- json-server (개발용 Mock API, `db.json`)
- PWA (`@ducanh2912/next-pwa`)
- html-to-image (공유 카드 이미지 생성)

## 시작하기

```bash
yarn install

# Mock API(4000) + Next 개발 서버(3000) 동시 실행
yarn start
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다. 모바일 화면 기준으로 디자인되어 있어 브라우저 개발자 도구의 모바일 뷰로 보는 것을 권장합니다.

| 스크립트 | 설명 |
|----------|------|
| `yarn start` | `yarn api`와 `yarn dev`를 함께 실행 |
| `yarn dev` | Next 개발 서버만 실행 (API가 따로 떠 있어야 함) |
| `yarn api` | `db.json`을 데이터로 쓰는 json-server를 4000번 포트로 실행 |
| `yarn build` | 프로덕션 빌드 (service worker 생성 포함) |
| `yarn lint` | ESLint 검사 |

- 앱에서 만든 데이터는 json-server를 통해 `db.json`에 그대로 저장됩니다.
- API 주소는 `NEXT_PUBLIC_API_URL` 환경 변수로 바꿀 수 있습니다. 기본값은 `http://localhost:4000`입니다.

## 프로젝트 구조

[Feature-Sliced Design](https://feature-sliced.design/) 레이어를 따릅니다.

```
src/
├── app/        라우트 (App Router)
│   ├── (main)/ 탭 화면 + 목표 상세·수정·생성
│   └── (auth)/ 로그인 (준비 중)
├── features/   사용자 기능 (행동 체크, 목표 생성 위저드, 캘린더, 공유 등)
├── entities/   도메인 모델과 UI (goal, milestone, action, creature)
└── shared/     API 클라이언트, 공용 UI, 유틸, 타입
docs/           설계 문서와 TODO
milestone-tracker-app/   React Native(Expo) 포팅용 프로젝트 (초기 템플릿 단계)
```

## 로드맵

남은 작업은 [`docs/TODO.md`](docs/TODO.md)에 정리되어 있습니다. Google 로그인과 Firestore 전환, 캘린더 공유, 화분 디자인 확정, React Native 앱 포팅 등이 남아 있습니다.
