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
