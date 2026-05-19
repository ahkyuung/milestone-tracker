# Milestone Tracker — Design Spec

## Overview

목표에 대한 마일스톤 트래커 모바일 PWA. 대목표를 설정하고, 마일스톤(소목표)으로 쪼개고, 각 마일스톤을 위한 반복 행동을 정의하여 추적한다. 행동 수행 시 생물이 성장하는 게이미피케이션 요소 포함.

## Data Model

```typescript
interface Goal {
  id: string
  title: string            // "5K 마라톤"
  targetDate: string       // "2026-03"
  createdAt: string
  creatureType: string     // 키우는 생물 종류 (1차: 1종)
  creatureLevel: number    // 성장 단계
}

interface Milestone {
  id: string
  goalId: string
  title: string            // "3K 9분 페이스 쉬지 않고 뛰기"
  targetDate: string       // "2025-11"
  order: number
  isCompleted: boolean
  completedAt?: string
}

interface Action {
  id: string
  milestoneId: string
  title: string            // "3K 뛰기"
  frequency: number        // 3
  frequencyUnit: 'week' | 'day' | 'month'
}

interface ActionLog {
  id: string
  actionId: string
  date: string             // "2025-11-15"
  completed: boolean
  memo?: string
}
```

## Architecture

**FSD 라이트** (entities / features / shared) + Next.js App Router

의존 방향: `app → features → entities → shared` (역방향 금지)

### Folder Structure

```
src/
  app/                          — Next.js App Router (라우팅 + 페이지 컴포지션)
    (auth)/login/page.tsx
    (main)/page.tsx
    (main)/goals/new/page.tsx
    (main)/goals/[goalId]/page.tsx
    (main)/goals/[goalId]/edit/page.tsx
    layout.tsx
    globals.css

  entities/                     — 비즈니스 엔티티 (데이터 중심)
    goal/
      model/                    — Zustand store, 타입
      ui/                       — GoalCard, GoalList
    milestone/
      model/
      ui/
    action/
      model/
      ui/
    creature/
      model/
      ui/

  features/                     — 유저 시나리오 (인터랙션 중심)
    create-goal/                — 위자드 플로우
    check-action/               — 행동 체크 + 메모
    view-calendar/              — 월간/주간 캘린더
    share-progress/             — SNS 공유

  shared/                       — 공통
    ui/                         — 버튼, 세그먼티드 컨트롤 등
    lib/                        — 유틸, 날짜 헬퍼 등
    types/                      — 공통 타입
```

## Pages & Routing

| Route | 화면 | 설명 |
|-------|------|------|
| `(auth)/login` | 로그인 | Google 로그인 (1차: 스킵, Firebase 전환 시 활성화) |
| `(main)/` | 홈 | 내 목표 목록 카드 + 현재 마일스톤/생물 미리보기 |
| `(main)/goals/new` | 목표 생성 | 위자드 (스텝바이스텝) |
| `(main)/goals/[goalId]` | 목표 상세 | 마일스톤 진행률, 행동 체크, 캘린더, 생물 상태 |
| `(main)/goals/[goalId]/edit` | 목표 수정 | 목표/마일스톤/행동 수정 |

## Feature Details

### 1. Goal Creation Wizard

스텝바이스텝 대화형 위자드:

1. 목표명 + 목표 날짜 입력
2. 마일스톤 이름 + 기한 입력
3. 해당 마일스톤의 행동 주기 입력
4. "마일스톤 더 추가" vs "완료" 선택
5. 추가 선택 시 → 2번으로 돌아감

**UX 규칙:**
- 입력 완료된 스텝은 위로 쌓이며 축약 표시
- 스크롤로 이전 입력 확인 가능
- 이전 스텝 탭하면 수정 가능
- 현재 질문은 항상 화면 하단에 위치
- 하단에 진행 dot indicator

### 2. Action Check

- 오늘의 행동 수행 여부: 체크(boolean)
- 선택적 메모 추가 가능
- 체크 시 생물에게 물주기 효과 (성장)

### 3. Calendar View

- **월간 (기본)**: 달력 형태, 날짜마다 수행 여부 색상 표시
- **주간**: 세그먼티드 버튼으로 전환
- 목표 클릭 시 해당 목표의 행동 수행 기록만 필터링

### 4. Creature (게이미피케이션)

1차 심플 버전:
- 생물 1종 (종류 미정, 디자인 추후 결정)
- 행동 수행 시 성장 (레벨업)
- 마일스톤 달성 시 보상 (추후 구체화)

### 5. SNS Share

공유 시 이미지를 생성하여 인스타 등 SNS로 공유:

- **진행률 카드**: 목표명 + 현재 마일스톤 + 전체 진행률 + 생물 상태
- **축하 카드**: 마일스톤 달성 시 자동 생성 ("🏅 3K 9분 페이스 달성!")
- **캘린더 공유**: (TODO) 캘린더 뷰를 이미지로 공유

## Data Storage

- **1차**: localStorage (Zustand persist middleware)
- **추후**: Firebase (Firestore + Firebase Auth)
- stores/ 레이어만 교체하면 전환 가능하도록 추상화

## Auth

- Google 로그인 only (Firebase Auth)
- 1차에서는 localStorage 사용이므로 인증 없이 동작
- Firebase 전환 시 `(auth)/login` 활성화

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- Zustand (상태 관리 + localStorage persist)
- TanStack Query (서버 연동 시 사용, 상세 구현 추후)
- @ducanh2912/next-pwa
- html-to-image 또는 html2canvas (공유 카드 이미지 생성)

## Implementation Priority

1. 페이지 구조 + 라우팅 스캐폴딩
2. 데이터 모델 + Zustand 스토어
3. 목표 생성 위자드
4. 홈 (목표 목록)
5. 목표 상세 (마일스톤 진행률 + 행동 체크)
6. 캘린더 (월간/주간)
7. 생물 키우기 (심플 버전)
8. SNS 공유
9. Google 로그인 (Firebase 전환 시)

UI/디자인은 별도 진행 중이므로, 기능 로직과 페이지 구조를 먼저 구현한다.
