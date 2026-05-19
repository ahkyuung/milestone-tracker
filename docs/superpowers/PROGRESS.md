# Plant Theme — 진행 상황

**날짜:** 2026-05-19
**스펙:** `docs/superpowers/specs/2026-05-19-plant-theme-design.md`
**플랜:** `docs/superpowers/plans/2026-05-19-plant-theme.md`

---

## 완료된 태스크 (12/12)

| # | 태스크 | 커밋 |
|---|--------|------|
| 1 | Theme Foundation — CSS 변수 + 폰트 (IBM Plex Sans KR + Caveat) | `7a7c51e` |
| 2 | ThemeCard 컴포넌트 (PCard 수채화 스타일) | `0d6fc95` |
| 3 | TabBar + 5개 페이지 라우트 (garden, milestones, calendar, stats) | `2b17189` |
| 4 | Plant SVG 일러스트 (Leaf, PotSvg, Bloom, PlantCreature) | `3396b0e` |
| 5 | Wobble 장식 컴포넌트 | `467a34b` |
| 6 | Today 화면 리스타일 (오늘의 정원) | pending commit |
| 7 | Goal Creation Wizard 리스타일 | pending commit |
| 8 | GoalCard 리스타일 | pending commit |
| 9 | 공유 UI 리스타일 (SegmentedControl, ActionCheckItem, MilestoneCard) | pending commit |
| 10 | Calendar Views 리스타일 (MonthView, WeekView, CalendarView) | pending commit |
| 11 | GoalDetailContent 리스타일 | pending commit |
| 12 | DailyActionList 리스타일 | pending commit |

## 주의사항

- Plant SVG 일러스트는 `src/entities/creature/ui/plant/`에 위치
- 테마 교체 구조: CSS 변수 기반, 나중에 `[data-theme="dragon"]` 추가로 교체 가능
