# Milestone Tracker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a milestone tracker PWA with goal/milestone/action CRUD, wizard creation flow, calendar view, creature gamification, and SNS sharing — functional logic first, design later.

**Architecture:** FSD-lite (entities/features/shared) + Next.js 16 App Router. Data stored in localStorage via Zustand persist. Pages are thin compositions of features, which compose entities, which use shared utilities. Dependency direction: `app → features → entities → shared`.

**Tech Stack:** Next.js 16, TypeScript, Tailwind CSS, Zustand 5 (persist), @ducanh2912/next-pwa

**Note:** UI/디자인은 별도 진행 중. 모든 컴포넌트는 최소한의 플레이스홀더 UI로 구현하고, 기능 로직에 집중한다. 디자인 시스템이 확정되면 UI를 교체한다.

---

## File Structure Overview

```
src/
  shared/
    types/index.ts              — Goal, Milestone, Action, ActionLog 인터페이스
    lib/id.ts                   — ID 생성 유틸
    lib/date.ts                 — 날짜 헬퍼 (월간/주간 계산)
    ui/SegmentedControl.tsx     — 월간/주간 전환 컨트롤

  entities/
    goal/model/store.ts         — Goal Zustand store (persist)
    goal/model/types.ts         — re-export from shared
    goal/ui/GoalCard.tsx        — 목표 카드 (홈 리스트용)
    milestone/model/store.ts    — Milestone Zustand store (persist)
    milestone/ui/MilestoneCard.tsx
    action/model/store.ts       — Action + ActionLog Zustand store (persist)
    action/ui/ActionCheckItem.tsx
    creature/model/store.ts     — Creature Zustand store (persist)
    creature/ui/CreatureDisplay.tsx

  features/
    create-goal/ui/GoalWizard.tsx        — 위자드 메인 컨테이너
    create-goal/ui/WizardStepGoal.tsx    — Step: 목표명+날짜
    create-goal/ui/WizardStepMilestone.tsx — Step: 마일스톤+기한
    create-goal/ui/WizardStepAction.tsx  — Step: 행동 주기
    create-goal/ui/WizardStepComplete.tsx — Step: 마일스톤 추가/완료
    create-goal/ui/WizardHistory.tsx     — 이전 입력 쌓임 표시
    create-goal/model/useWizardFlow.ts   — 위자드 상태 관리 훅
    check-action/ui/DailyActionList.tsx  — 오늘의 행동 체크 리스트
    check-action/ui/ActionMemoInput.tsx  — 메모 입력
    view-calendar/ui/CalendarView.tsx    — 캘린더 컨테이너 (월간/주간 토글)
    view-calendar/ui/MonthView.tsx       — 월간 캘린더
    view-calendar/ui/WeekView.tsx        — 주간 캘린더
    view-calendar/model/useCalendar.ts   — 캘린더 날짜 계산 훅
    share-progress/ui/ProgressCard.tsx   — 진행률 공유 카드
    share-progress/ui/CelebrationCard.tsx — 축하 공유 카드
    share-progress/model/useShareImage.ts — 이미지 생성 + 공유 훅

  app/
    layout.tsx                  — 루트 레이아웃 (이미 존재)
    globals.css                 — 글로벌 스타일 (이미 존재)
    (main)/layout.tsx           — 메인 레이아웃
    (main)/page.tsx             — 홈: 목표 리스트
    (main)/goals/new/page.tsx   — 목표 생성 위자드
    (main)/goals/[goalId]/page.tsx — 목표 상세
    (main)/goals/[goalId]/edit/page.tsx — 목표 수정
    (auth)/login/page.tsx       — 로그인 (1차: placeholder)
```

---

## Task 1: Shared Types & Utilities

**Files:**
- Create: `src/shared/types/index.ts`
- Create: `src/shared/lib/id.ts`
- Create: `src/shared/lib/date.ts`

- [ ] **Step 1: Create shared types**

```typescript
// src/shared/types/index.ts
export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  createdAt: string;
  creatureType: string;
  creatureLevel: number;
}

export interface Milestone {
  id: string;
  goalId: string;
  title: string;
  targetDate: string;
  order: number;
  isCompleted: boolean;
  completedAt?: string;
}

export interface Action {
  id: string;
  milestoneId: string;
  title: string;
  frequency: number;
  frequencyUnit: "week" | "day" | "month";
}

export interface ActionLog {
  id: string;
  actionId: string;
  date: string;
  completed: boolean;
  memo?: string;
}
```

- [ ] **Step 2: Create ID generator**

```typescript
// src/shared/lib/id.ts
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};
```

- [ ] **Step 3: Create date helpers**

```typescript
// src/shared/lib/date.ts
export const getToday = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const getCurrentMonth = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month, 0).getDate();
};

export const getWeekDates = (date: Date): string[] => {
  const day = date.getDay();
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((day + 6) % 7));

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split("T")[0];
  });
};

export const getMonthDates = (year: number, month: number): string[] => {
  const daysInMonth = getDaysInMonth(year, month);
  return Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(year, month - 1, i + 1);
    return d.toISOString().split("T")[0];
  });
};

export const formatMonth = (dateStr: string): string => {
  const [year, month] = dateStr.split("-");
  return `${year}년 ${parseInt(month)}월`;
};
```

- [ ] **Step 4: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/shared/
git commit -m "feat: add shared types and utility functions

Define Goal, Milestone, Action, ActionLog interfaces.
Add ID generator and date helper utilities."
```

---

## Task 2: Zustand Stores (entities/*/model)

**Files:**
- Create: `src/entities/goal/model/store.ts`
- Create: `src/entities/milestone/model/store.ts`
- Create: `src/entities/action/model/store.ts`
- Create: `src/entities/creature/model/store.ts`

- [ ] **Step 1: Create goal store**

```typescript
// src/entities/goal/model/store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Goal } from "@/shared/types";
import { generateId } from "@/shared/lib/id";

interface GoalState {
  goals: Goal[];
  addGoal: (title: string, targetDate: string) => string;
  updateGoal: (id: string, updates: Partial<Pick<Goal, "title" | "targetDate">>) => void;
  deleteGoal: (id: string) => void;
  getGoalById: (id: string) => Goal | undefined;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set, get) => ({
      goals: [],

      addGoal: (title, targetDate) => {
        const id = generateId();
        const goal: Goal = {
          id,
          title,
          targetDate,
          createdAt: new Date().toISOString(),
          creatureType: "default",
          creatureLevel: 0,
        };
        set((state) => ({ goals: [...state.goals, goal] }));
        return id;
      },

      updateGoal: (id, updates) => {
        set((state) => ({
          goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({ goals: state.goals.filter((g) => g.id !== id) }));
      },

      getGoalById: (id) => {
        return get().goals.find((g) => g.id === id);
      },
    }),
    { name: "milestone-tracker-goals" }
  )
);
```

- [ ] **Step 2: Create milestone store**

```typescript
// src/entities/milestone/model/store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Milestone } from "@/shared/types";
import { generateId } from "@/shared/lib/id";

interface MilestoneState {
  milestones: Milestone[];
  addMilestone: (goalId: string, title: string, targetDate: string, order: number) => string;
  updateMilestone: (id: string, updates: Partial<Pick<Milestone, "title" | "targetDate" | "order">>) => void;
  completeMilestone: (id: string) => void;
  deleteMilestone: (id: string) => void;
  getMilestonesByGoalId: (goalId: string) => Milestone[];
  deleteByGoalId: (goalId: string) => void;
}

export const useMilestoneStore = create<MilestoneState>()(
  persist(
    (set, get) => ({
      milestones: [],

      addMilestone: (goalId, title, targetDate, order) => {
        const id = generateId();
        const milestone: Milestone = {
          id,
          goalId,
          title,
          targetDate,
          order,
          isCompleted: false,
        };
        set((state) => ({ milestones: [...state.milestones, milestone] }));
        return id;
      },

      updateMilestone: (id, updates) => {
        set((state) => ({
          milestones: state.milestones.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        }));
      },

      completeMilestone: (id) => {
        set((state) => ({
          milestones: state.milestones.map((m) =>
            m.id === id ? { ...m, isCompleted: true, completedAt: new Date().toISOString() } : m
          ),
        }));
      },

      deleteMilestone: (id) => {
        set((state) => ({ milestones: state.milestones.filter((m) => m.id !== id) }));
      },

      getMilestonesByGoalId: (goalId) => {
        return get()
          .milestones.filter((m) => m.goalId === goalId)
          .sort((a, b) => a.order - b.order);
      },

      deleteByGoalId: (goalId) => {
        set((state) => ({ milestones: state.milestones.filter((m) => m.goalId !== goalId) }));
      },
    }),
    { name: "milestone-tracker-milestones" }
  )
);
```

- [ ] **Step 3: Create action store**

```typescript
// src/entities/action/model/store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Action, ActionLog } from "@/shared/types";
import { generateId } from "@/shared/lib/id";

interface ActionState {
  actions: Action[];
  logs: ActionLog[];
  addAction: (milestoneId: string, title: string, frequency: number, frequencyUnit: Action["frequencyUnit"]) => string;
  updateAction: (id: string, updates: Partial<Pick<Action, "title" | "frequency" | "frequencyUnit">>) => void;
  deleteAction: (id: string) => void;
  getActionsByMilestoneId: (milestoneId: string) => Action[];
  deleteByMilestoneId: (milestoneId: string) => void;
  toggleLog: (actionId: string, date: string) => void;
  updateLogMemo: (actionId: string, date: string, memo: string) => void;
  getLogsByActionId: (actionId: string) => ActionLog[];
  getLogByDate: (actionId: string, date: string) => ActionLog | undefined;
}

export const useActionStore = create<ActionState>()(
  persist(
    (set, get) => ({
      actions: [],
      logs: [],

      addAction: (milestoneId, title, frequency, frequencyUnit) => {
        const id = generateId();
        const action: Action = { id, milestoneId, title, frequency, frequencyUnit };
        set((state) => ({ actions: [...state.actions, action] }));
        return id;
      },

      updateAction: (id, updates) => {
        set((state) => ({
          actions: state.actions.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        }));
      },

      deleteAction: (id) => {
        set((state) => ({
          actions: state.actions.filter((a) => a.id !== id),
          logs: state.logs.filter((l) => l.actionId !== id),
        }));
      },

      getActionsByMilestoneId: (milestoneId) => {
        return get().actions.filter((a) => a.milestoneId === milestoneId);
      },

      deleteByMilestoneId: (milestoneId) => {
        const actionIds = get()
          .actions.filter((a) => a.milestoneId === milestoneId)
          .map((a) => a.id);
        set((state) => ({
          actions: state.actions.filter((a) => a.milestoneId !== milestoneId),
          logs: state.logs.filter((l) => !actionIds.includes(l.actionId)),
        }));
      },

      toggleLog: (actionId, date) => {
        const existing = get().logs.find((l) => l.actionId === actionId && l.date === date);
        if (existing) {
          set((state) => ({
            logs: state.logs.map((l) =>
              l.id === existing.id ? { ...l, completed: !l.completed } : l
            ),
          }));
        } else {
          const log: ActionLog = { id: generateId(), actionId, date, completed: true };
          set((state) => ({ logs: [...state.logs, log] }));
        }
      },

      updateLogMemo: (actionId, date, memo) => {
        const existing = get().logs.find((l) => l.actionId === actionId && l.date === date);
        if (existing) {
          set((state) => ({
            logs: state.logs.map((l) => (l.id === existing.id ? { ...l, memo } : l)),
          }));
        } else {
          const log: ActionLog = { id: generateId(), actionId, date, completed: false, memo };
          set((state) => ({ logs: [...state.logs, log] }));
        }
      },

      getLogsByActionId: (actionId) => {
        return get().logs.filter((l) => l.actionId === actionId);
      },

      getLogByDate: (actionId, date) => {
        return get().logs.find((l) => l.actionId === actionId && l.date === date);
      },
    }),
    { name: "milestone-tracker-actions" }
  )
);
```

- [ ] **Step 4: Create creature store**

```typescript
// src/entities/creature/model/store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CreatureState {
  levelUpCreature: (goalId: string) => void;
  getCreatureLevel: (goalId: string) => number;
}

// 1차에서는 Goal.creatureLevel을 직접 사용하므로
// goalStore와 연동하는 얇은 래퍼만 제공
// 추후 독립적인 생물 시스템으로 확장 시 이 스토어를 확장

import { useGoalStore } from "@/entities/goal/model/store";

export const useCreatureActions = () => {
  const goals = useGoalStore((s) => s.goals);
  const updateGoal = useGoalStore((s) => s.updateGoal);

  const levelUpCreature = (goalId: string) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;
    updateGoal(goalId, {} as never);
    // 직접 set을 사용해야 하므로 goalStore를 확장
    useGoalStore.setState((state) => ({
      goals: state.goals.map((g) =>
        g.id === goalId ? { ...g, creatureLevel: g.creatureLevel + 1 } : g
      ),
    }));
  };

  const getCreatureLevel = (goalId: string): number => {
    return goals.find((g) => g.id === goalId)?.creatureLevel ?? 0;
  };

  return { levelUpCreature, getCreatureLevel };
};
```

- [ ] **Step 5: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 6: Commit**

```bash
git add src/entities/
git commit -m "feat: add Zustand stores for goal, milestone, action, creature

All stores use localStorage persist middleware.
Stores provide CRUD operations for each entity."
```

---

## Task 3: Page Routing Scaffolding

**Files:**
- Create: `src/app/(main)/layout.tsx`
- Create: `src/app/(main)/page.tsx`
- Create: `src/app/(main)/goals/new/page.tsx`
- Create: `src/app/(main)/goals/[goalId]/page.tsx`
- Create: `src/app/(main)/goals/[goalId]/edit/page.tsx`
- Create: `src/app/(auth)/login/page.tsx`
- Delete: `src/app/page.tsx` (replace with route group)

- [ ] **Step 1: Create main layout**

```typescript
// src/app/(main)/layout.tsx
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-full max-w-lg mx-auto w-full">
      {children}
    </div>
  );
};

export default MainLayout;
```

- [ ] **Step 2: Create home page (placeholder)**

```typescript
// src/app/(main)/page.tsx
const HomePage = () => {
  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold mb-4">내 목표</h1>
      <p className="text-gray-500">아직 목표가 없습니다. 새 목표를 만들어보세요!</p>
    </main>
  );
};

export default HomePage;
```

- [ ] **Step 3: Create goal creation page (placeholder)**

```typescript
// src/app/(main)/goals/new/page.tsx
const NewGoalPage = () => {
  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold mb-4">새 목표 만들기</h1>
      <p className="text-gray-500">위자드가 여기에 표시됩니다.</p>
    </main>
  );
};

export default NewGoalPage;
```

- [ ] **Step 4: Create goal detail page (placeholder)**

```typescript
// src/app/(main)/goals/[goalId]/page.tsx
const GoalDetailPage = async ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = await params;

  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold mb-4">목표 상세</h1>
      <p className="text-gray-500">Goal ID: {goalId}</p>
    </main>
  );
};

export default GoalDetailPage;
```

- [ ] **Step 5: Create goal edit page (placeholder)**

```typescript
// src/app/(main)/goals/[goalId]/edit/page.tsx
const GoalEditPage = async ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = await params;

  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold mb-4">목표 수정</h1>
      <p className="text-gray-500">Goal ID: {goalId}</p>
    </main>
  );
};

export default GoalEditPage;
```

- [ ] **Step 6: Create login page (placeholder)**

```typescript
// src/app/(auth)/login/page.tsx
const LoginPage = () => {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Milestone Tracker</h1>
        <p className="text-gray-500 mb-8">목표를 향한 여정을 시작하세요</p>
        <button className="px-6 py-3 bg-black text-white rounded-lg font-medium" disabled>
          Google로 로그인 (준비 중)
        </button>
      </div>
    </main>
  );
};

export default LoginPage;
```

- [ ] **Step 7: Delete old page.tsx**

```bash
rm src/app/page.tsx
```

- [ ] **Step 8: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -10`
Expected: build succeeds with routes `/(main)`, `/(main)/goals/new`, `/(main)/goals/[goalId]`, `/(main)/goals/[goalId]/edit`, `/(auth)/login`

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: scaffold page routing with placeholder pages

Add route groups (main) and (auth).
Pages: home, goal creation, goal detail, goal edit, login."
```

---

## Task 4: Goal Creation Wizard

**Files:**
- Create: `src/features/create-goal/model/useWizardFlow.ts`
- Create: `src/features/create-goal/ui/GoalWizard.tsx`
- Create: `src/features/create-goal/ui/WizardHistory.tsx`
- Create: `src/features/create-goal/ui/WizardStepGoal.tsx`
- Create: `src/features/create-goal/ui/WizardStepMilestone.tsx`
- Create: `src/features/create-goal/ui/WizardStepAction.tsx`
- Create: `src/features/create-goal/ui/WizardStepComplete.tsx`
- Modify: `src/app/(main)/goals/new/page.tsx`

- [ ] **Step 1: Create wizard flow hook**

```typescript
// src/features/create-goal/model/useWizardFlow.ts
"use client";

import { useState, useCallback } from "react";

export type WizardStepType = "goal" | "milestone" | "action" | "complete";

export interface WizardGoalData {
  title: string;
  targetDate: string;
}

export interface WizardMilestoneData {
  title: string;
  targetDate: string;
}

export interface WizardActionData {
  title: string;
  frequency: number;
  frequencyUnit: "week" | "day" | "month";
}

export interface WizardEntry {
  type: WizardStepType;
  data: WizardGoalData | WizardMilestoneData | WizardActionData;
  milestoneIndex?: number;
}

export const useWizardFlow = () => {
  const [currentStep, setCurrentStep] = useState<WizardStepType>("goal");
  const [history, setHistory] = useState<WizardEntry[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [currentMilestoneIndex, setCurrentMilestoneIndex] = useState(0);

  const submitGoal = useCallback((data: WizardGoalData) => {
    setHistory((prev) => {
      const existing = prev.findIndex((e) => e.type === "goal");
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { type: "goal", data };
        return updated;
      }
      return [...prev, { type: "goal", data }];
    });
    setEditingIndex(null);
    setCurrentStep("milestone");
  }, []);

  const submitMilestone = useCallback((data: WizardMilestoneData) => {
    const milestoneIndex = currentMilestoneIndex;
    setHistory((prev) => {
      if (editingIndex !== null) {
        const updated = [...prev];
        updated[editingIndex] = { type: "milestone", data, milestoneIndex };
        return updated;
      }
      return [...prev, { type: "milestone", data, milestoneIndex }];
    });
    setEditingIndex(null);
    setCurrentStep("action");
  }, [currentMilestoneIndex, editingIndex]);

  const submitAction = useCallback((data: WizardActionData) => {
    const milestoneIndex = currentMilestoneIndex;
    setHistory((prev) => {
      if (editingIndex !== null) {
        const updated = [...prev];
        updated[editingIndex] = { type: "action", data, milestoneIndex };
        return updated;
      }
      return [...prev, { type: "action", data, milestoneIndex }];
    });
    setEditingIndex(null);
    setCurrentStep("complete");
  }, [currentMilestoneIndex, editingIndex]);

  const addAnotherMilestone = useCallback(() => {
    setCurrentMilestoneIndex((prev) => prev + 1);
    setCurrentStep("milestone");
  }, []);

  const editEntry = useCallback((index: number) => {
    const entry = history[index];
    if (!entry) return;
    setEditingIndex(index);
    setCurrentStep(entry.type);
  }, [history]);

  const totalSteps = 3 + currentMilestoneIndex * 2;
  const completedSteps = history.length;

  return {
    currentStep,
    history,
    editingIndex,
    currentMilestoneIndex,
    totalSteps,
    completedSteps,
    submitGoal,
    submitMilestone,
    submitAction,
    addAnotherMilestone,
    editEntry,
  };
};
```

- [ ] **Step 2: Create WizardHistory component**

```typescript
// src/features/create-goal/ui/WizardHistory.tsx
"use client";

import type { WizardEntry, WizardGoalData, WizardMilestoneData, WizardActionData } from "../model/useWizardFlow";

interface WizardHistoryProps {
  entries: WizardEntry[];
  onEdit: (index: number) => void;
}

const STEP_LABELS: Record<string, string> = {
  goal: "목표",
  milestone: "마일스톤",
  action: "행동",
};

const formatEntryContent = (entry: WizardEntry): { title: string; subtitle: string } => {
  switch (entry.type) {
    case "goal": {
      const data = entry.data as WizardGoalData;
      return { title: `🎯 ${data.title}`, subtitle: `목표 날짜: ${data.targetDate}` };
    }
    case "milestone": {
      const data = entry.data as WizardMilestoneData;
      return { title: `🏅 ${data.title}`, subtitle: `기한: ${data.targetDate}` };
    }
    case "action": {
      const data = entry.data as WizardActionData;
      const unitLabel = data.frequencyUnit === "week" ? "주" : data.frequencyUnit === "day" ? "일" : "월";
      return { title: `👣 ${data.title}`, subtitle: `${unitLabel} ${data.frequency}회` };
    }
    default:
      return { title: "", subtitle: "" };
  }
};

export const WizardHistory = ({ entries, onEdit }: WizardHistoryProps) => {
  return (
    <div className="space-y-2 mb-4">
      {entries.map((entry, index) => {
        const { title, subtitle } = formatEntryContent(entry);
        const label = STEP_LABELS[entry.type] ?? entry.type;

        return (
          <button
            key={index}
            onClick={() => onEdit(index)}
            className="w-full text-left bg-indigo-50 rounded-xl p-3 opacity-70 hover:opacity-100 transition-opacity"
          >
            <div className="text-xs font-semibold text-indigo-600 mb-1">
              {label.toUpperCase()} {entry.milestoneIndex !== undefined && entry.type !== "goal" ? `${entry.milestoneIndex + 1}` : ""}
            </div>
            <div className="font-semibold text-sm">{title}</div>
            <div className="text-xs text-gray-500">{subtitle}</div>
          </button>
        );
      })}
    </div>
  );
};
```

- [ ] **Step 3: Create WizardStepGoal component**

```typescript
// src/features/create-goal/ui/WizardStepGoal.tsx
"use client";

import { useState } from "react";
import type { WizardGoalData } from "../model/useWizardFlow";

interface WizardStepGoalProps {
  initialData?: WizardGoalData;
  onSubmit: (data: WizardGoalData) => void;
}

export const WizardStepGoal = ({ initialData, onSubmit }: WizardStepGoalProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">STEP 1</div>
      <h2 className="text-lg font-bold mb-1">목표가 무엇인가요?</h2>
      <p className="text-sm text-gray-500 mb-4">달성하고 싶은 목표와 기한을 알려주세요</p>

      <input
        type="text"
        placeholder="예: 5K 마라톤 완주"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-4 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 4: Create WizardStepMilestone component**

```typescript
// src/features/create-goal/ui/WizardStepMilestone.tsx
"use client";

import { useState } from "react";
import type { WizardMilestoneData } from "../model/useWizardFlow";

interface WizardStepMilestoneProps {
  milestoneIndex: number;
  initialData?: WizardMilestoneData;
  onSubmit: (data: WizardMilestoneData) => void;
}

export const WizardStepMilestone = ({ milestoneIndex, initialData, onSubmit }: WizardStepMilestoneProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">마일스톤 {milestoneIndex + 1}</div>
      <h2 className="text-lg font-bold mb-1">이 목표를 위한 마일스톤은?</h2>
      <p className="text-sm text-gray-500 mb-4">목표에 한 발짝 다가가기 위한 중간 단계를 설정하세요</p>

      <input
        type="text"
        placeholder="예: 3K 9분 페이스로 쉬지 않고 뛰기"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-4 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 5: Create WizardStepAction component**

```typescript
// src/features/create-goal/ui/WizardStepAction.tsx
"use client";

import { useState } from "react";
import type { WizardActionData } from "../model/useWizardFlow";

interface WizardStepActionProps {
  initialData?: WizardActionData;
  onSubmit: (data: WizardActionData) => void;
}

const UNIT_OPTIONS: { value: WizardActionData["frequencyUnit"]; label: string }[] = [
  { value: "day", label: "일" },
  { value: "week", label: "주" },
  { value: "month", label: "월" },
];

export const WizardStepAction = ({ initialData, onSubmit }: WizardStepActionProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [frequency, setFrequency] = useState(initialData?.frequency ?? 3);
  const [frequencyUnit, setFrequencyUnit] = useState<WizardActionData["frequencyUnit"]>(
    initialData?.frequencyUnit ?? "week"
  );

  const handleSubmit = () => {
    if (!title.trim() || frequency < 1) return;
    onSubmit({ title: title.trim(), frequency, frequencyUnit });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">행동 설정</div>
      <h2 className="text-lg font-bold mb-1">마일스톤을 위해 어떤 행동을 반복할 건가요?</h2>
      <p className="text-sm text-gray-500 mb-4">예: 주 3회 3K 뛰기</p>

      <input
        type="text"
        placeholder="행동을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="text-xs text-gray-500 mb-1 block">반복 주기</label>
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            {UNIT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFrequencyUnit(opt.value)}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${
                  frequencyUnit === opt.value ? "bg-indigo-500 text-white" : "text-gray-600"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="w-20">
          <label className="text-xs text-gray-500 mb-1 block">횟수</label>
          <input
            type="number"
            min={1}
            value={frequency}
            onChange={(e) => setFrequency(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full bg-gray-100 rounded-lg p-2 text-sm text-center outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || frequency < 1}
        className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 6: Create WizardStepComplete component**

```typescript
// src/features/create-goal/ui/WizardStepComplete.tsx
"use client";

interface WizardStepCompleteProps {
  onAddMilestone: () => void;
  onFinish: () => void;
}

export const WizardStepComplete = ({ onAddMilestone, onFinish }: WizardStepCompleteProps) => {
  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">다음 단계</div>
      <h2 className="text-lg font-bold mb-4">마일스톤을 더 추가할까요?</h2>

      <div className="space-y-3">
        <button
          onClick={onAddMilestone}
          className="w-full py-3 bg-indigo-50 text-indigo-600 rounded-xl font-semibold border-2 border-indigo-200 hover:bg-indigo-100 transition-colors"
        >
          🏅 마일스톤 추가하기
        </button>
        <button
          onClick={onFinish}
          className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold"
        >
          ✅ 완료
        </button>
      </div>
    </div>
  );
};
```

- [ ] **Step 7: Create GoalWizard container**

```typescript
// src/features/create-goal/ui/GoalWizard.tsx
"use client";

import { useRouter } from "next/navigation";
import { useWizardFlow } from "../model/useWizardFlow";
import { WizardHistory } from "./WizardHistory";
import { WizardStepGoal } from "./WizardStepGoal";
import { WizardStepMilestone } from "./WizardStepMilestone";
import { WizardStepAction } from "./WizardStepAction";
import { WizardStepComplete } from "./WizardStepComplete";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import type { WizardGoalData, WizardMilestoneData, WizardActionData } from "../model/useWizardFlow";
import { useRef, useEffect } from "react";

export const GoalWizard = () => {
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);

  const {
    currentStep,
    history,
    editingIndex,
    currentMilestoneIndex,
    submitGoal,
    submitMilestone,
    submitAction,
    addAnotherMilestone,
    editEntry,
  } = useWizardFlow();

  const addGoal = useGoalStore((s) => s.addGoal);
  const addMilestone = useMilestoneStore((s) => s.addMilestone);
  const addAction = useActionStore((s) => s.addAction);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentStep, history.length]);

  const handleFinish = () => {
    const goalEntry = history.find((e) => e.type === "goal");
    if (!goalEntry) return;

    const goalData = goalEntry.data as WizardGoalData;
    const goalId = addGoal(goalData.title, goalData.targetDate);

    const milestoneEntries = history.filter((e) => e.type === "milestone");
    const actionEntries = history.filter((e) => e.type === "action");

    milestoneEntries.forEach((entry, index) => {
      const mData = entry.data as WizardMilestoneData;
      const milestoneId = addMilestone(goalId, mData.title, mData.targetDate, index);

      const matchingAction = actionEntries.find((a) => a.milestoneIndex === entry.milestoneIndex);
      if (matchingAction) {
        const aData = matchingAction.data as WizardActionData;
        addAction(milestoneId, aData.title, aData.frequency, aData.frequencyUnit);
      }
    });

    router.push("/");
  };

  const getEditData = () => {
    if (editingIndex === null) return undefined;
    return history[editingIndex]?.data;
  };

  return (
    <div className="flex flex-col min-h-full p-4">
      <div className="flex-1 overflow-y-auto">
        <WizardHistory entries={history} onEdit={editEntry} />

        {currentStep === "goal" && (
          <WizardStepGoal
            initialData={getEditData() as WizardGoalData | undefined}
            onSubmit={submitGoal}
          />
        )}

        {currentStep === "milestone" && (
          <WizardStepMilestone
            milestoneIndex={currentMilestoneIndex}
            initialData={getEditData() as WizardMilestoneData | undefined}
            onSubmit={submitMilestone}
          />
        )}

        {currentStep === "action" && (
          <WizardStepAction
            initialData={getEditData() as WizardActionData | undefined}
            onSubmit={submitAction}
          />
        )}

        {currentStep === "complete" && (
          <WizardStepComplete
            onAddMilestone={addAnotherMilestone}
            onFinish={handleFinish}
          />
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
```

- [ ] **Step 8: Wire up the new goal page**

```typescript
// src/app/(main)/goals/new/page.tsx
import { GoalWizard } from "@/features/create-goal/ui/GoalWizard";

const NewGoalPage = () => {
  return <GoalWizard />;
};

export default NewGoalPage;
```

- [ ] **Step 9: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 10: Commit**

```bash
git add src/features/create-goal/ src/app/\(main\)/goals/new/page.tsx
git commit -m "feat: implement goal creation wizard

Step-by-step wizard: goal → milestone → action → complete.
History stacks upward, previous entries are tappable to edit.
Supports adding multiple milestones per goal."
```

---

## Task 5: Home Page — Goal List

**Files:**
- Create: `src/entities/goal/ui/GoalCard.tsx`
- Modify: `src/app/(main)/page.tsx`

- [ ] **Step 1: Create GoalCard component**

```typescript
// src/entities/goal/ui/GoalCard.tsx
"use client";

import Link from "next/link";
import type { Goal } from "@/shared/types";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { formatMonth } from "@/shared/lib/date";

interface GoalCardProps {
  goal: Goal;
}

export const GoalCard = ({ goal }: GoalCardProps) => {
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goal.id);
  const completedCount = milestones.filter((m) => m.isCompleted).length;
  const totalCount = milestones.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const currentMilestone = milestones.find((m) => !m.isCompleted);

  return (
    <Link href={`/goals/${goal.id}`} className="block">
      <div className="bg-white rounded-2xl p-4 border border-gray-200 hover:border-indigo-300 transition-colors">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg">🎯 {goal.title}</h3>
          <span className="text-xs text-gray-500">{formatMonth(goal.targetDate)}</span>
        </div>

        {currentMilestone && (
          <p className="text-sm text-gray-600 mb-3">
            현재: 🏅 {currentMilestone.title}
          </p>
        )}

        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-medium text-gray-500">
            {completedCount}/{totalCount}
          </span>
        </div>

        <div className="mt-3 text-xs text-gray-400">
          🌱 Lv.{goal.creatureLevel}
        </div>
      </div>
    </Link>
  );
};
```

- [ ] **Step 2: Update home page**

```typescript
// src/app/(main)/page.tsx
"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { GoalCard } from "@/entities/goal/ui/GoalCard";

const HomePage = () => {
  const goals = useGoalStore((s) => s.goals);

  return (
    <main className="flex-1 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">내 목표</h1>
        <Link
          href="/goals/new"
          className="px-4 py-2 bg-indigo-500 text-white text-sm rounded-xl font-medium"
        >
          + 새 목표
        </Link>
      </div>

      {goals.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">아직 목표가 없습니다</p>
          <Link
            href="/goals/new"
            className="text-indigo-500 font-medium"
          >
            첫 번째 목표를 만들어보세요 →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      )}
    </main>
  );
};

export default HomePage;
```

- [ ] **Step 3: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/entities/goal/ui/ src/app/\(main\)/page.tsx
git commit -m "feat: implement home page with goal list

GoalCard shows title, target date, current milestone,
progress bar, and creature level."
```

---

## Task 6: Goal Detail Page — Milestones + Action Check

**Files:**
- Create: `src/entities/milestone/ui/MilestoneCard.tsx`
- Create: `src/entities/action/ui/ActionCheckItem.tsx`
- Create: `src/features/check-action/ui/DailyActionList.tsx`
- Create: `src/features/check-action/ui/ActionMemoInput.tsx`
- Modify: `src/app/(main)/goals/[goalId]/page.tsx`

- [ ] **Step 1: Create MilestoneCard component**

```typescript
// src/entities/milestone/ui/MilestoneCard.tsx
"use client";

import type { Milestone } from "@/shared/types";
import { useActionStore } from "@/entities/action/model/store";
import { formatMonth } from "@/shared/lib/date";

interface MilestoneCardProps {
  milestone: Milestone;
  isCurrent: boolean;
  onComplete: () => void;
}

export const MilestoneCard = ({ milestone, isCurrent, onComplete }: MilestoneCardProps) => {
  const actions = useActionStore((s) => s.getActionsByMilestoneId)(milestone.id);

  return (
    <div
      className={`rounded-xl p-4 border-2 transition-colors ${
        milestone.isCompleted
          ? "bg-green-50 border-green-200"
          : isCurrent
            ? "bg-white border-indigo-300"
            : "bg-gray-50 border-gray-200 opacity-60"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold">
            {milestone.isCompleted ? "✅" : "🏅"} {milestone.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1">기한: {formatMonth(milestone.targetDate)}</p>
        </div>
        {isCurrent && !milestone.isCompleted && (
          <button
            onClick={onComplete}
            className="text-xs px-3 py-1 bg-green-500 text-white rounded-lg font-medium"
          >
            달성!
          </button>
        )}
      </div>
      {actions.length > 0 && (
        <div className="mt-2 text-sm text-gray-600">
          {actions.map((a) => {
            const unitLabel = a.frequencyUnit === "week" ? "주" : a.frequencyUnit === "day" ? "일" : "월";
            return (
              <span key={a.id} className="mr-2">
                👣 {a.title} ({unitLabel} {a.frequency}회)
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};
```

- [ ] **Step 2: Create ActionCheckItem component**

```typescript
// src/entities/action/ui/ActionCheckItem.tsx
"use client";

import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";

interface ActionCheckItemProps {
  action: Action;
  onMemoToggle: (actionId: string) => void;
  showMemo: boolean;
}

export const ActionCheckItem = ({ action, onMemoToggle, showMemo }: ActionCheckItemProps) => {
  const today = getToday();
  const log = useActionStore((s) => s.getLogByDate)(action.id, today);
  const toggleLog = useActionStore((s) => s.toggleLog);
  const updateLogMemo = useActionStore((s) => s.updateLogMemo);
  const isChecked = log?.completed ?? false;

  return (
    <div className="bg-white rounded-xl p-3 border border-gray-200">
      <div className="flex items-center gap-3">
        <button
          onClick={() => toggleLog(action.id, today)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isChecked ? "bg-indigo-500 border-indigo-500 text-white" : "border-gray-300"
          }`}
        >
          {isChecked && "✓"}
        </button>
        <span className={`flex-1 text-sm ${isChecked ? "line-through text-gray-400" : ""}`}>
          {action.title}
        </span>
        <button
          onClick={() => onMemoToggle(action.id)}
          className="text-xs text-gray-400 hover:text-gray-600"
        >
          📝
        </button>
      </div>
      {showMemo && (
        <input
          type="text"
          placeholder="메모 (선택)"
          value={log?.memo ?? ""}
          onChange={(e) => updateLogMemo(action.id, today, e.target.value)}
          className="mt-2 w-full bg-gray-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
        />
      )}
    </div>
  );
};
```

- [ ] **Step 3: Create DailyActionList component**

```typescript
// src/features/check-action/ui/DailyActionList.tsx
"use client";

import { useState } from "react";
import { useActionStore } from "@/entities/action/model/store";
import { ActionCheckItem } from "@/entities/action/ui/ActionCheckItem";
import { useMilestoneStore } from "@/entities/milestone/model/store";

interface DailyActionListProps {
  goalId: string;
}

export const DailyActionList = ({ goalId }: DailyActionListProps) => {
  const [openMemoId, setOpenMemoId] = useState<string | null>(null);

  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const currentMilestone = milestones.find((m) => !m.isCompleted);
  const actions = useActionStore((s) =>
    currentMilestone ? s.getActionsByMilestoneId(currentMilestone.id) : []
  );

  const handleMemoToggle = (actionId: string) => {
    setOpenMemoId((prev) => (prev === actionId ? null : actionId));
  };

  if (!currentMilestone || actions.length === 0) {
    return <p className="text-sm text-gray-400">현재 진행 중인 행동이 없습니다</p>;
  }

  return (
    <div>
      <h3 className="font-bold text-sm mb-2">오늘의 행동</h3>
      <div className="space-y-2">
        {actions.map((action) => (
          <ActionCheckItem
            key={action.id}
            action={action}
            showMemo={openMemoId === action.id}
            onMemoToggle={handleMemoToggle}
          />
        ))}
      </div>
    </div>
  );
};
```

- [ ] **Step 4: Update goal detail page**

```typescript
// src/app/(main)/goals/[goalId]/page.tsx
"use client";

import { use } from "react";
import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { MilestoneCard } from "@/entities/milestone/ui/MilestoneCard";
import { DailyActionList } from "@/features/check-action/ui/DailyActionList";
import { formatMonth } from "@/shared/lib/date";

const GoalDetailPage = ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = use(params);
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const completeMilestone = useMilestoneStore((s) => s.completeMilestone);

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p className="text-gray-400">목표를 찾을 수 없습니다</p>
        <Link href="/" className="text-indigo-500 font-medium mt-2 inline-block">
          홈으로 돌아가기
        </Link>
      </main>
    );
  }

  const currentMilestone = milestones.find((m) => !m.isCompleted);

  return (
    <main className="flex-1 p-4">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/" className="text-gray-400 hover:text-gray-600">←</Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold">🎯 {goal.title}</h1>
          <p className="text-xs text-gray-500">{formatMonth(goal.targetDate)} 목표</p>
        </div>
        <Link
          href={`/goals/${goalId}/edit`}
          className="text-xs px-3 py-1 border border-gray-200 rounded-lg text-gray-500"
        >
          수정
        </Link>
      </div>

      {/* 생물 상태 */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-center">
        <div className="text-4xl mb-2">🌱</div>
        <p className="text-sm text-gray-500">Lv.{goal.creatureLevel}</p>
      </div>

      {/* 오늘의 행동 */}
      <div className="mb-6">
        <DailyActionList goalId={goalId} />
      </div>

      {/* 마일스톤 목록 */}
      <div>
        <h3 className="font-bold text-sm mb-2">마일스톤</h3>
        <div className="space-y-2">
          {milestones.map((milestone) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              isCurrent={currentMilestone?.id === milestone.id}
              onComplete={() => completeMilestone(milestone.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default GoalDetailPage;
```

- [ ] **Step 5: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 6: Commit**

```bash
git add src/entities/milestone/ui/ src/entities/action/ui/ src/features/check-action/ src/app/\(main\)/goals/\[goalId\]/page.tsx
git commit -m "feat: implement goal detail with milestones and action check

Goal detail shows creature, daily action checklist with memo,
and milestone progress. Actions can be checked off daily."
```

---

## Task 7: Calendar View (Monthly / Weekly)

**Files:**
- Create: `src/shared/ui/SegmentedControl.tsx`
- Create: `src/features/view-calendar/model/useCalendar.ts`
- Create: `src/features/view-calendar/ui/MonthView.tsx`
- Create: `src/features/view-calendar/ui/WeekView.tsx`
- Create: `src/features/view-calendar/ui/CalendarView.tsx`
- Modify: `src/app/(main)/goals/[goalId]/page.tsx`

- [ ] **Step 1: Create SegmentedControl**

```typescript
// src/shared/ui/SegmentedControl.tsx
"use client";

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({
  options,
  selected,
  onChange,
}: SegmentedControlProps<T>) => {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${
            selected === opt.value ? "bg-white text-black shadow-sm" : "text-gray-500"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
```

- [ ] **Step 2: Create useCalendar hook**

```typescript
// src/features/view-calendar/model/useCalendar.ts
"use client";

import { useState, useMemo } from "react";
import { getMonthDates, getWeekDates, getDaysInMonth } from "@/shared/lib/date";
import { useActionStore } from "@/entities/action/model/store";
import type { Action } from "@/shared/types";

export type CalendarMode = "month" | "week";

export const useCalendar = (actions: Action[]) => {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const logs = useActionStore((s) => s.logs);

  const actionIds = useMemo(() => actions.map((a) => a.id), [actions]);

  const dates = useMemo(() => {
    if (mode === "month") {
      return getMonthDates(currentDate.getFullYear(), currentDate.getMonth() + 1);
    }
    return getWeekDates(currentDate);
  }, [mode, currentDate]);

  const completedDates = useMemo(() => {
    const set = new Set<string>();
    logs.forEach((log) => {
      if (log.completed && actionIds.includes(log.actionId)) {
        set.add(log.date);
      }
    });
    return set;
  }, [logs, actionIds]);

  const goToPrev = () => {
    const next = new Date(currentDate);
    if (mode === "month") {
      next.setMonth(next.getMonth() - 1);
    } else {
      next.setDate(next.getDate() - 7);
    }
    setCurrentDate(next);
  };

  const goToNext = () => {
    const next = new Date(currentDate);
    if (mode === "month") {
      next.setMonth(next.getMonth() + 1);
    } else {
      next.setDate(next.getDate() + 7);
    }
    setCurrentDate(next);
  };

  const firstDayOfMonth = useMemo(() => {
    if (mode !== "month") return 0;
    const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    return (d.getDay() + 6) % 7; // Monday-based
  }, [mode, currentDate]);

  return {
    mode,
    setMode,
    currentDate,
    dates,
    completedDates,
    goToPrev,
    goToNext,
    firstDayOfMonth,
  };
};
```

- [ ] **Step 3: Create MonthView component**

```typescript
// src/features/view-calendar/ui/MonthView.tsx
"use client";

import { getToday } from "@/shared/lib/date";

interface MonthViewProps {
  dates: string[];
  completedDates: Set<string>;
  firstDayOffset: number;
}

const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export const MonthView = ({ dates, completedDates, firstDayOffset }: MonthViewProps) => {
  const today = getToday();

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {dates.map((date) => {
          const day = parseInt(date.split("-")[2]);
          const isCompleted = completedDates.has(date);
          const isToday = date === today;

          return (
            <div
              key={date}
              className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
                isCompleted
                  ? "bg-indigo-500 text-white"
                  : isToday
                    ? "border-2 border-indigo-300 font-bold"
                    : "text-gray-600"
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

- [ ] **Step 4: Create WeekView component**

```typescript
// src/features/view-calendar/ui/WeekView.tsx
"use client";

import { getToday } from "@/shared/lib/date";

interface WeekViewProps {
  dates: string[];
  completedDates: Set<string>;
}

const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export const WeekView = ({ dates, completedDates }: WeekViewProps) => {
  const today = getToday();

  return (
    <div className="flex gap-2">
      {dates.map((date, i) => {
        const day = parseInt(date.split("-")[2]);
        const isCompleted = completedDates.has(date);
        const isToday = date === today;

        return (
          <div key={date} className="flex-1 text-center">
            <div className="text-xs text-gray-400 mb-1">{DAY_LABELS[i]}</div>
            <div
              className={`aspect-square flex items-center justify-center rounded-xl text-sm ${
                isCompleted
                  ? "bg-indigo-500 text-white"
                  : isToday
                    ? "border-2 border-indigo-300 font-bold"
                    : "text-gray-600"
              }`}
            >
              {day}
            </div>
          </div>
        );
      })}
    </div>
  );
};
```

- [ ] **Step 5: Create CalendarView container**

```typescript
// src/features/view-calendar/ui/CalendarView.tsx
"use client";

import { SegmentedControl } from "@/shared/ui/SegmentedControl";
import { useCalendar } from "../model/useCalendar";
import { MonthView } from "./MonthView";
import { WeekView } from "./WeekView";
import type { Action } from "@/shared/types";

interface CalendarViewProps {
  actions: Action[];
}

const CALENDAR_OPTIONS = [
  { value: "month" as const, label: "월간" },
  { value: "week" as const, label: "주간" },
];

export const CalendarView = ({ actions }: CalendarViewProps) => {
  const {
    mode,
    setMode,
    currentDate,
    dates,
    completedDates,
    goToPrev,
    goToNext,
    firstDayOfMonth,
  } = useCalendar(actions);

  const monthLabel = `${currentDate.getFullYear()}년 ${currentDate.getMonth() + 1}월`;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-sm">캘린더</h3>
        <SegmentedControl options={CALENDAR_OPTIONS} selected={mode} onChange={setMode} />
      </div>

      <div className="flex items-center justify-between mb-3">
        <button onClick={goToPrev} className="text-gray-400 hover:text-gray-600 px-2">
          ‹
        </button>
        <span className="text-sm font-medium">{monthLabel}</span>
        <button onClick={goToNext} className="text-gray-400 hover:text-gray-600 px-2">
          ›
        </button>
      </div>

      {mode === "month" ? (
        <MonthView dates={dates} completedDates={completedDates} firstDayOffset={firstDayOfMonth} />
      ) : (
        <WeekView dates={dates} completedDates={completedDates} />
      )}
    </div>
  );
};
```

- [ ] **Step 6: Add CalendarView to goal detail page**

Add the calendar section to `src/app/(main)/goals/[goalId]/page.tsx`. After the milestones section, before the closing `</main>`:

```typescript
// Add import at top:
import { CalendarView } from "@/features/view-calendar/ui/CalendarView";
import { useActionStore } from "@/entities/action/model/store";

// Inside the component, add after milestones variable:
const allActions = useActionStore((s) => {
  const milestoneIds = milestones.map((m) => m.id);
  return s.actions.filter((a) => milestoneIds.includes(a.milestoneId));
});

// Add after the milestones section div:
{/* 캘린더 */}
<div className="mt-6">
  <CalendarView actions={allActions} />
</div>
```

- [ ] **Step 7: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 8: Commit**

```bash
git add src/shared/ui/ src/features/view-calendar/ src/app/\(main\)/goals/\[goalId\]/page.tsx
git commit -m "feat: add calendar view with monthly/weekly toggle

SegmentedControl switches between month and week views.
Completed action dates are highlighted in indigo.
Navigate between months/weeks with arrow buttons."
```

---

## Task 8: Creature Growth (Simple Version)

**Files:**
- Create: `src/entities/creature/ui/CreatureDisplay.tsx`
- Modify: `src/entities/action/model/store.ts` (add creature level-up on action check)
- Modify: `src/app/(main)/goals/[goalId]/page.tsx` (replace placeholder)

- [ ] **Step 1: Create CreatureDisplay component**

```typescript
// src/entities/creature/ui/CreatureDisplay.tsx
"use client";

const GROWTH_STAGES = [
  { emoji: "🌰", label: "씨앗" },
  { emoji: "🌱", label: "새싹" },
  { emoji: "🪴", label: "어린 식물" },
  { emoji: "🌿", label: "자라는 중" },
  { emoji: "🌳", label: "나무" },
  { emoji: "🌲", label: "큰 나무" },
  { emoji: "🎄", label: "멋진 나무" },
];

interface CreatureDisplayProps {
  level: number;
}

export const CreatureDisplay = ({ level }: CreatureDisplayProps) => {
  const stageIndex = Math.min(level, GROWTH_STAGES.length - 1);
  const stage = GROWTH_STAGES[stageIndex];

  return (
    <div className="bg-gray-50 rounded-2xl p-6 text-center">
      <div className="text-6xl mb-3">{stage.emoji}</div>
      <p className="text-sm font-medium">{stage.label}</p>
      <p className="text-xs text-gray-400 mt-1">Lv.{level}</p>
    </div>
  );
};
```

- [ ] **Step 2: Add creature level-up to action toggle**

Modify `src/entities/action/model/store.ts`. Update the `toggleLog` method to return whether it was a new completion (for creature growth). The creature level-up will be handled at the page level by calling `useGoalStore.setState` after toggle.

Instead, create a helper hook:

```typescript
// src/features/check-action/model/useActionCheck.ts
"use client";

import { useActionStore } from "@/entities/action/model/store";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";

export const useActionCheck = (goalId: string) => {
  const toggleLog = useActionStore((s) => s.toggleLog);
  const getLogByDate = useActionStore((s) => s.getLogByDate);

  const handleToggle = (actionId: string, date: string) => {
    const existingLog = getLogByDate(actionId, date);
    const wasCompleted = existingLog?.completed ?? false;

    toggleLog(actionId, date);

    // If this is a new completion (not unchecking), level up creature
    if (!wasCompleted) {
      useGoalStore.setState((state) => ({
        goals: state.goals.map((g) =>
          g.id === goalId ? { ...g, creatureLevel: g.creatureLevel + 1 } : g
        ),
      }));
    }
  };

  return { handleToggle };
};
```

- [ ] **Step 3: Update ActionCheckItem to accept external toggle handler**

Update `src/entities/action/ui/ActionCheckItem.tsx` — change `toggleLog` to use a prop callback:

```typescript
// src/entities/action/ui/ActionCheckItem.tsx
"use client";

import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";

interface ActionCheckItemProps {
  action: Action;
  onToggle: (actionId: string, date: string) => void;
  onMemoToggle: (actionId: string) => void;
  showMemo: boolean;
}

export const ActionCheckItem = ({ action, onToggle, onMemoToggle, showMemo }: ActionCheckItemProps) => {
  const today = getToday();
  const log = useActionStore((s) => s.getLogByDate)(action.id, today);
  const updateLogMemo = useActionStore((s) => s.updateLogMemo);
  const isChecked = log?.completed ?? false;

  return (
    <div className="bg-white rounded-xl p-3 border border-gray-200">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(action.id, today)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isChecked ? "bg-indigo-500 border-indigo-500 text-white" : "border-gray-300"
          }`}
        >
          {isChecked && "✓"}
        </button>
        <span className={`flex-1 text-sm ${isChecked ? "line-through text-gray-400" : ""}`}>
          {action.title}
        </span>
        <button
          onClick={() => onMemoToggle(action.id)}
          className="text-xs text-gray-400 hover:text-gray-600"
        >
          📝
        </button>
      </div>
      {showMemo && (
        <input
          type="text"
          placeholder="메모 (선택)"
          value={log?.memo ?? ""}
          onChange={(e) => updateLogMemo(action.id, today, e.target.value)}
          className="mt-2 w-full bg-gray-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
        />
      )}
    </div>
  );
};
```

- [ ] **Step 4: Update DailyActionList to use creature hook**

```typescript
// src/features/check-action/ui/DailyActionList.tsx
"use client";

import { useState } from "react";
import { useActionStore } from "@/entities/action/model/store";
import { ActionCheckItem } from "@/entities/action/ui/ActionCheckItem";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionCheck } from "../model/useActionCheck";

interface DailyActionListProps {
  goalId: string;
}

export const DailyActionList = ({ goalId }: DailyActionListProps) => {
  const [openMemoId, setOpenMemoId] = useState<string | null>(null);
  const { handleToggle } = useActionCheck(goalId);

  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const currentMilestone = milestones.find((m) => !m.isCompleted);
  const actions = useActionStore((s) =>
    currentMilestone ? s.getActionsByMilestoneId(currentMilestone.id) : []
  );

  const handleMemoToggle = (actionId: string) => {
    setOpenMemoId((prev) => (prev === actionId ? null : actionId));
  };

  if (!currentMilestone || actions.length === 0) {
    return <p className="text-sm text-gray-400">현재 진행 중인 행동이 없습니다</p>;
  }

  return (
    <div>
      <h3 className="font-bold text-sm mb-2">오늘의 행동</h3>
      <div className="space-y-2">
        {actions.map((action) => (
          <ActionCheckItem
            key={action.id}
            action={action}
            onToggle={handleToggle}
            showMemo={openMemoId === action.id}
            onMemoToggle={handleMemoToggle}
          />
        ))}
      </div>
    </div>
  );
};
```

- [ ] **Step 5: Replace creature placeholder in goal detail page**

In `src/app/(main)/goals/[goalId]/page.tsx`, replace the creature placeholder section:

```typescript
// Add import at top:
import { CreatureDisplay } from "@/entities/creature/ui/CreatureDisplay";

// Replace the creature placeholder div with:
<div className="mb-6">
  <CreatureDisplay level={goal.creatureLevel} />
</div>
```

- [ ] **Step 6: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 7: Commit**

```bash
git add src/entities/creature/ src/entities/action/ui/ src/features/check-action/ src/app/\(main\)/goals/\[goalId\]/page.tsx
git commit -m "feat: add creature growth system

Creature grows through 7 stages (seed → tree) as actions are completed.
Each action completion levels up the creature by 1."
```

---

## Task 9: SNS Share (Progress Card + Celebration Card)

**Files:**
- Create: `src/features/share-progress/ui/ProgressCard.tsx`
- Create: `src/features/share-progress/ui/CelebrationCard.tsx`
- Create: `src/features/share-progress/model/useShareImage.ts`
- Create: `src/features/share-progress/ui/ShareButton.tsx`
- Modify: `src/app/(main)/goals/[goalId]/page.tsx`

Note: Run `yarn audit` then `yarn add html-to-image` before starting this task.

- [ ] **Step 1: Install html-to-image**

```bash
yarn audit
yarn add html-to-image
```

- [ ] **Step 2: Create ProgressCard component**

```typescript
// src/features/share-progress/ui/ProgressCard.tsx
"use client";

import { forwardRef } from "react";
import type { Goal, Milestone } from "@/shared/types";

interface ProgressCardProps {
  goal: Goal;
  milestones: Milestone[];
}

export const ProgressCard = forwardRef<HTMLDivElement, ProgressCardProps>(
  ({ goal, milestones }, ref) => {
    const completedCount = milestones.filter((m) => m.isCompleted).length;
    const totalCount = milestones.length;
    const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const currentMilestone = milestones.find((m) => !m.isCompleted);

    return (
      <div
        ref={ref}
        className="w-[360px] bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white"
      >
        <div className="text-sm opacity-80 mb-1">Milestone Tracker</div>
        <h2 className="text-2xl font-bold mb-4">🎯 {goal.title}</h2>

        {currentMilestone && (
          <div className="bg-white/20 rounded-xl p-3 mb-4">
            <div className="text-xs opacity-80">현재 마일스톤</div>
            <div className="font-semibold">🏅 {currentMilestone.title}</div>
          </div>
        )}

        <div className="mb-2 flex justify-between text-sm">
          <span>진행률</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-sm opacity-80">
          <span>🌱 Lv.{goal.creatureLevel}</span>
          <span>{completedCount}/{totalCount} 마일스톤</span>
        </div>
      </div>
    );
  }
);

ProgressCard.displayName = "ProgressCard";
```

- [ ] **Step 3: Create CelebrationCard component**

```typescript
// src/features/share-progress/ui/CelebrationCard.tsx
"use client";

import { forwardRef } from "react";
import type { Milestone } from "@/shared/types";

interface CelebrationCardProps {
  goalTitle: string;
  milestone: Milestone;
}

export const CelebrationCard = forwardRef<HTMLDivElement, CelebrationCardProps>(
  ({ goalTitle, milestone }, ref) => {
    return (
      <div
        ref={ref}
        className="w-[360px] bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white text-center"
      >
        <div className="text-6xl mb-4">🏅</div>
        <div className="text-sm opacity-80 mb-1">마일스톤 달성!</div>
        <h2 className="text-2xl font-bold mb-2">{milestone.title}</h2>
        <p className="text-sm opacity-80 mb-4">🎯 {goalTitle}</p>
        <div className="bg-white/20 rounded-xl p-3">
          <div className="text-sm font-medium">
            {milestone.completedAt
              ? new Date(milestone.completedAt).toLocaleDateString("ko-KR")
              : "오늘"}{" "}
            달성
          </div>
        </div>
        <div className="mt-4 text-xs opacity-60">Milestone Tracker</div>
      </div>
    );
  }
);

CelebrationCard.displayName = "CelebrationCard";
```

- [ ] **Step 4: Create useShareImage hook**

```typescript
// src/features/share-progress/model/useShareImage.ts
"use client";

import { useRef, useCallback } from "react";
import { toPng } from "html-to-image";

export const useShareImage = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const generateAndShare = useCallback(async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });

      if (navigator.share && navigator.canShare) {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], "milestone-tracker.png", { type: "image/png" });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "Milestone Tracker",
            files: [file],
          });
          return;
        }
      }

      // Fallback: download
      const link = document.createElement("a");
      link.download = "milestone-tracker.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Share failed:", error);
    }
  }, []);

  return { cardRef, generateAndShare };
};
```

- [ ] **Step 5: Create ShareButton component**

```typescript
// src/features/share-progress/ui/ShareButton.tsx
"use client";

import { useState } from "react";
import type { Goal, Milestone } from "@/shared/types";
import { ProgressCard } from "./ProgressCard";
import { CelebrationCard } from "./CelebrationCard";
import { useShareImage } from "../model/useShareImage";

interface ShareButtonProps {
  goal: Goal;
  milestones: Milestone[];
}

export const ShareButton = ({ goal, milestones }: ShareButtonProps) => {
  const [showPreview, setShowPreview] = useState(false);
  const [cardType, setCardType] = useState<"progress" | "celebration">("progress");
  const { cardRef, generateAndShare } = useShareImage();

  const lastCompleted = [...milestones]
    .filter((m) => m.isCompleted)
    .sort((a, b) => (b.completedAt ?? "").localeCompare(a.completedAt ?? ""))
    [0];

  const handleShare = async () => {
    await generateAndShare();
    setShowPreview(false);
  };

  return (
    <>
      <button
        onClick={() => setShowPreview(true)}
        className="text-xs px-3 py-1 border border-gray-200 rounded-lg text-gray-500"
      >
        공유
      </button>

      {showPreview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-4 max-w-sm w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">공유하기</h3>
              <button onClick={() => setShowPreview(false)} className="text-gray-400">✕</button>
            </div>

            {lastCompleted && (
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setCardType("progress")}
                  className={`flex-1 py-2 text-sm rounded-lg ${
                    cardType === "progress" ? "bg-indigo-100 text-indigo-600 font-medium" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  진행률
                </button>
                <button
                  onClick={() => setCardType("celebration")}
                  className={`flex-1 py-2 text-sm rounded-lg ${
                    cardType === "celebration" ? "bg-amber-100 text-amber-600 font-medium" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  축하 카드
                </button>
              </div>
            )}

            <div className="flex justify-center mb-4 overflow-hidden rounded-2xl">
              {cardType === "progress" ? (
                <ProgressCard ref={cardRef} goal={goal} milestones={milestones} />
              ) : lastCompleted ? (
                <CelebrationCard ref={cardRef} goalTitle={goal.title} milestone={lastCompleted} />
              ) : null}
            </div>

            <button
              onClick={handleShare}
              className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold"
            >
              이미지로 공유
            </button>
          </div>
        </div>
      )}
    </>
  );
};
```

- [ ] **Step 6: Add ShareButton to goal detail page**

In `src/app/(main)/goals/[goalId]/page.tsx`, add the share button next to the edit button:

```typescript
// Add import at top:
import { ShareButton } from "@/features/share-progress/ui/ShareButton";

// In the header, after the edit Link, add:
<ShareButton goal={goal} milestones={milestones} />
```

- [ ] **Step 7: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 8: Commit**

```bash
git add src/features/share-progress/ src/app/\(main\)/goals/\[goalId\]/page.tsx package.json yarn.lock
git commit -m "feat: add SNS sharing with progress and celebration cards

Generate shareable images using html-to-image.
Progress card shows goal status, celebration card for milestones.
Uses Web Share API with download fallback."
```

---

## Task 10: Goal Edit Page

**Files:**
- Modify: `src/app/(main)/goals/[goalId]/edit/page.tsx`

- [ ] **Step 1: Implement goal edit page**

```typescript
// src/app/(main)/goals/[goalId]/edit/page.tsx
"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";

const GoalEditPage = ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = use(params);
  const router = useRouter();
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const updateGoal = useGoalStore((s) => s.updateGoal);
  const deleteGoal = useGoalStore((s) => s.deleteGoal);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const updateMilestone = useMilestoneStore((s) => s.updateMilestone);
  const deleteMilestone = useMilestoneStore((s) => s.deleteMilestone);
  const deleteByGoalId = useMilestoneStore((s) => s.deleteByGoalId);
  const actions = useActionStore((s) => s.actions);
  const updateAction = useActionStore((s) => s.updateAction);
  const deleteAction = useActionStore((s) => s.deleteAction);

  const [title, setTitle] = useState(goal?.title ?? "");
  const [targetDate, setTargetDate] = useState(goal?.targetDate ?? "");

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p className="text-gray-400">목표를 찾을 수 없습니다</p>
        <Link href="/" className="text-indigo-500 font-medium mt-2 inline-block">홈으로</Link>
      </main>
    );
  }

  const handleSave = () => {
    updateGoal(goalId, { title: title.trim(), targetDate });
    router.push(`/goals/${goalId}`);
  };

  const handleDelete = () => {
    if (!confirm("이 목표를 삭제하시겠습니까?")) return;
    milestones.forEach((m) => {
      useActionStore.getState().deleteByMilestoneId(m.id);
    });
    deleteByGoalId(goalId);
    deleteGoal(goalId);
    router.push("/");
  };

  return (
    <main className="flex-1 p-4">
      <div className="flex items-center gap-2 mb-6">
        <Link href={`/goals/${goalId}`} className="text-gray-400 hover:text-gray-600">←</Link>
        <h1 className="text-xl font-bold flex-1">목표 수정</h1>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">목표명</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-100 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="text-xs text-gray-500 mb-1 block">목표 날짜</label>
          <input
            type="month"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full bg-gray-100 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <h3 className="text-sm font-bold mb-2">마일스톤</h3>
          <div className="space-y-2">
            {milestones.map((m) => {
              const milestoneActions = actions.filter((a) => a.milestoneId === m.id);
              return (
                <div key={m.id} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm flex-1">{m.isCompleted ? "✅" : "🏅"} {m.title}</span>
                    <button
                      onClick={() => {
                        if (!confirm("이 마일스톤을 삭제하시겠습니까?")) return;
                        useActionStore.getState().deleteByMilestoneId(m.id);
                        deleteMilestone(m.id);
                      }}
                      className="text-xs text-red-400 hover:text-red-600"
                    >
                      삭제
                    </button>
                  </div>
                  {milestoneActions.map((a) => (
                    <div key={a.id} className="ml-4 mt-1 text-xs text-gray-500">
                      👣 {a.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={!title.trim() || !targetDate}
          className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
        >
          저장
        </button>

        <button
          onClick={handleDelete}
          className="w-full py-3 text-red-500 text-sm font-medium"
        >
          목표 삭제
        </button>
      </div>
    </main>
  );
};

export default GoalEditPage;
```

- [ ] **Step 2: Verify build**

Run: `cd ~/Desktop/milestone-tracker && yarn build --webpack 2>&1 | tail -5`
Expected: build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/app/\(main\)/goals/\[goalId\]/edit/page.tsx
git commit -m "feat: implement goal edit page

Edit goal title and target date. View milestones with delete option.
Full goal deletion cascades to milestones and actions."
```

---

## TODO (Future Tasks — Not in Scope)

- [ ] 캘린더 공유 기능 (캘린더 뷰를 이미지로 공유)
- [ ] Google 로그인 (Firebase Auth)
- [ ] Firebase Firestore 전환
- [ ] 생물 디자인 확정 및 애니메이션
- [ ] 마일스톤 달성 시 보상 시스템
- [ ] TanStack Query 서버 연동
