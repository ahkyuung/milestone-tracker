# Plant Theme — 진행 상황

**날짜:** 2026-05-19
**스펙:** `docs/superpowers/specs/2026-05-19-plant-theme-design.md`
**플랜:** `docs/superpowers/plans/2026-05-19-plant-theme.md`

---

## 완료된 태스크 (5/12)

| # | 태스크 | 커밋 |
|---|--------|------|
| 1 | Theme Foundation — CSS 변수 + 폰트 (IBM Plex Sans KR + Caveat) | `7a7c51e` |
| 2 | ThemeCard 컴포넌트 (PCard 수채화 스타일) | `0d6fc95` |
| 3 | TabBar + 5개 페이지 라우트 (garden, milestones, calendar, stats) | `2b17189` |
| 4 | Plant SVG 일러스트 (Leaf, PotSvg, Bloom, PlantCreature) | `3396b0e` |
| 5 | Wobble 장식 컴포넌트 | `467a34b` |

## 남은 태스크 (7/12)

| # | 태스크 | 파일 | 난이도 |
|---|--------|------|--------|
| 6 | **Today 화면 리스타일 (오늘의 정원)** | `src/features/home/ui/HomeContent.tsx` | 큼 — terrarium hero, action items, weekly glance |
| 7 | Goal Creation Wizard 리스타일 | `src/features/create-goal/ui/*.tsx` (6파일) | 중간 — 색상 교체 |
| 8 | GoalCard 리스타일 | `src/entities/goal/ui/GoalCard.tsx` | 작음 |
| 9 | 공유 UI 리스타일 | `SegmentedControl.tsx`, `ActionCheckItem.tsx`, `MilestoneCard.tsx` | 중간 |
| 10 | Calendar Views 리스타일 | `MonthView.tsx`, `WeekView.tsx`, `CalendarView.tsx` | 중간 |
| 11 | GoalDetailContent 리스타일 | `src/features/goal-detail/ui/GoalDetailContent.tsx` | 큼 |
| 12 | DailyActionList 리스타일 | `src/features/check-action/ui/DailyActionList.tsx` | 작음 |

## 실행 방법

플랜 파일에 각 태스크별 **전체 코드**가 포함되어 있음. 이어서 작업 시:

```
플랜 파일을 읽고 Task 6부터 이어서 subagent-driven-development로 실행해줘
```

## 주의사항

- **Task 8 (Creature Growth)** 다른 에이전트 작업 중 — `CreatureDisplay.tsx` 성장 로직 건드리지 말 것
- Plant SVG 일러스트는 우리가 만듦 (`src/entities/creature/ui/plant/`)
- 테마 교체 구조: CSS 변수 기반, 나중에 `[data-theme="dragon"]` 추가로 교체 가능
