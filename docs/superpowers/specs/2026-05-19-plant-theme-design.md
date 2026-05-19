# Plant Theme Design Spec

## Overview

Concept 1 (Plant) 비주얼을 적용하되, 테마 교체 가능한 구조로 설계한다.
레이아웃/탭 구조는 테마 무관 공유. 색상/폰트/카드/일러스트만 테마별 분리.

## 1. Theme System

CSS 변수 기반. `globals.css`에 `:root`로 Plant 테마 토큰 정의.
나중에 `[data-theme="dragon"]`, `[data-theme="planet"]` 셀렉터 추가로 교체.

### Plant 토큰 (from design handoff)

```
--bg:            #f5edd0
--bg-wash:       #ede2bd
--surface:       #fbf5dd
--surface-soft:  #f7eec8
--ink:           #5a4720
--ink-soft:      #7a6240
--text:          #3a2e15
--text-soft:     #6a5a3a
--muted:         #a89674
--accent:        #7a8c4a
--accent-deep:   #566a32
--accent-soft:   #dde0c0
--on-accent:     #fbf5dd
--track:         #e2d4a8
--miss:          #a87a4a
--miss-bg:       rgba(168,122,74,0.16)
```

Variant 색상 (per creature/goal):
```
--variant-a-pot:       #b06a44
--variant-a-leaf:      #6a8a3e
--variant-a-leaf-deep: #3a541e
--variant-a-bloom:     #c46834

--variant-b-pot:       #6e8a96
--variant-b-leaf:      #8a9a48
--variant-b-leaf-deep: #566630
--variant-b-bloom:     #c8a838
```

### 테마 교체 전략

- CSS 변수만 오버라이드하면 색상/폰트 전환
- 일러스트 컴포넌트는 테마별 파일로 분리 (e.g., `PlantCreature.tsx`, 나중에 `DragonCreature.tsx`)
- 레이아웃 컴포넌트(탭바, 페이지 구조, 카드 쉘)는 CSS 변수 참조하므로 테마 무관

## 2. Typography

### Plant 폰트 조합
- **Header**: IBM Plex Sans KR 700, 24-25px, letter-spacing -0.4px
- **Handwritten accent**: Caveat 600, 19px (English labels, stage names)
- **Body**: IBM Plex Sans KR 500-700, 13-14px
- **Caption**: IBM Plex Sans KR 500, 11px / Caveat 500, 14px

### 적용 방식
- `next/font/google`로 IBM Plex Sans KR + Caveat 로드
- CSS 변수: `--font-body`, `--font-accent`
- 나중에 Dragon 테마는 Cinzel + Gowun Batang, Planet은 Space Grotesk + IBM Plex Sans KR

## 3. Card Component (PCard)

테마 공유 카드 쉘. Plant 스타일:
- border: 0.5px solid `var(--ink)` @ 10% alpha
- border-radius: 18px
- background: radial-gradient(ellipse at 18% 12%, #fdf8e0 0%, var(--surface) 70%, var(--surface-soft) 100%)
- shadow: inset 0 1px 0 rgba(255,255,255,0.55), 0 1px 1px rgba(58,47,28,0.03), 0 6px 14px rgba(58,47,28,0.06)
- 장식: 우하단 수채화 stain (accent-soft @ 60%), 좌상단 연필 tick (ink @ 18%)

`ThemeCard` 컴포넌트로 만들고 CSS 변수 참조. Dragon/Planet에서는 같은 컴포넌트가 다른 스타일 적용.

## 4. Tab Bar

### 구조 (테마 무관)
5탭: 오늘 · 내 정원 · 마일스톤 · 캘린더 · 통계
하단 플로팅 필, rounded card surface, icon + label

### Plant 스타일
- Background: var(--surface) with subtle shadow
- Active: accent color tint on icon + bold label + 2px underline dot
- Inactive: var(--muted)

### 라우팅
현재 페이지 구조를 탭 네비게이션으로 전환:
- 오늘 → `/` (Home)
- 내 정원 → `/garden`
- 마일스톤 → `/milestones`
- 캘린더 → `/calendar`
- 통계 → `/stats`

## 5. Screen-Level Design

### 5.1 Today (오늘의 정원)
- Greeting: "오늘의 정원" + Caveat 날짜
- Terrarium card (230px): cream→wash gradient, wooden shelf, 2 plant pots, soft sun
- Today's actions: mini plant + action title + Caveat subtitle + "물주기" pill
- This week at a glance: 7 day cells with dot indicators

### 5.2 Garden (내 정원)
- Hero card: indoor shelf scene with plants + window
- Habit cards (stacked): 90px avatar tile + name + stage + progress bar + meta row

### 5.3 Milestones (마일스톤)
- Unified layout (README에 정의된 구조)
- Filter chips: 전체 / Goal1 / Goal2
- Group header: creature avatar + name + meta
- Milestone rows: sage circle marker, title, progress bar (active only)

### 5.4 Calendar (캘린더)
- Month label + nav arrows
- Filter chips (전체 / 로즈마리 / 바질)
- Stats row: 이번 주 · 연속 · 달성률
- Calendar grid: accent fill (completed), miss-bg (missed), ink border (today)

### 5.5 Stats (통계)
- Weekly bar chart card
- 2 stat cards (streak + watered count)
- Item catalog card: 4x2 grid

## 6. Illustration (Plant Theme)

### Creature 일러스트 — 테마별 분리
- `src/entities/creature/ui/PlantCreature.tsx` — 수채화 잎 + 화분 SVG
- 기존 `CreatureDisplay.tsx`는 테마에 따라 적절한 일러스트 컴포넌트 렌더링
- 성장 로직/스테이지 전환은 건드리지 않음 (Task 8 영역)

### SVG 잎 구조 (from handoff)
1. Outer bleed: blur(0.6px), opacity 0.13
2. Secondary wash: slightly larger, opacity 0.22
3. Main pigment: standard path, opacity 0.6
4. Concentrated pool at base: leafDeep, opacity 0.4
5. Highlight wash: radial gradient upper-left
6. Ink contour: stroke 0.6, opacity 0.55
7. Veins: center + 6 side, stroke 0.35-0.55

### 화분 구조
- Outer soft wash + main fill + dark pool + ink outline + cross-hatch shadow

## 7. Scope Exclusions

- 성장 로직 / 스테이지 전환 로직 (Task 8)
- Reward 화면 (full-screen modal — 별도 태스크)
- Dragon / Planet 테마 구현 (나중에)
- 백엔드 연동
- 다크모드 (Plant 컨셉은 light only; dark은 Planet 컨셉)
