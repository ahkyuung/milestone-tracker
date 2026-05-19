"use client";

import { create } from "zustand";
import type { Action, ActionLog } from "@/shared/types";
import { generateId } from "@/shared/lib/id";
import { api } from "@/shared/api";

interface ActionState {
  actions: Action[];
  logs: ActionLog[];
  init: () => Promise<void>;
  addAction: (milestoneId: string, title: string, frequency: number, frequencyUnit: Action["frequencyUnit"], completionType: Action["completionType"], completionTarget: number) => string;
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
  (set, get) => ({
    actions: [],
    logs: [],

    init: async () => {
      const [actions, logs] = await Promise.all([
        api.actions.getAll(),
        api.logs.getAll(),
      ]);
      set({ actions, logs });
    },

    addAction: (milestoneId, title, frequency, frequencyUnit, completionType, completionTarget) => {
      const id = generateId();
      const action: Action = { id, milestoneId, title, frequency, frequencyUnit, completionType, completionTarget };
      set((state) => ({ actions: [...state.actions, action] }));
      api.actions.create(action);
      return id;
    },

    updateAction: (id, updates) => {
      set((state) => ({
        actions: state.actions.map((a) => (a.id === id ? { ...a, ...updates } : a)),
      }));
      api.actions.update(id, updates);
    },

    deleteAction: (id) => {
      const logsToDelete = get().logs.filter((l) => l.actionId === id);
      set((state) => ({
        actions: state.actions.filter((a) => a.id !== id),
        logs: state.logs.filter((l) => l.actionId !== id),
      }));
      api.actions.delete(id);
      logsToDelete.forEach((l) => api.logs.delete(l.id));
    },

    getActionsByMilestoneId: (milestoneId) => {
      return get().actions.filter((a) => a.milestoneId === milestoneId);
    },

    deleteByMilestoneId: (milestoneId) => {
      const actionIds = get()
        .actions.filter((a) => a.milestoneId === milestoneId)
        .map((a) => a.id);
      const actionsToDelete = get().actions.filter((a) => a.milestoneId === milestoneId);
      const logsToDelete = get().logs.filter((l) => actionIds.includes(l.actionId));
      set((state) => ({
        actions: state.actions.filter((a) => a.milestoneId !== milestoneId),
        logs: state.logs.filter((l) => !actionIds.includes(l.actionId)),
      }));
      actionsToDelete.forEach((a) => api.actions.delete(a.id));
      logsToDelete.forEach((l) => api.logs.delete(l.id));
    },

    toggleLog: (actionId, date) => {
      const existing = get().logs.find((l) => l.actionId === actionId && l.date === date);
      if (existing) {
        const updated = { ...existing, completed: !existing.completed };
        set((state) => ({
          logs: state.logs.map((l) => (l.id === existing.id ? updated : l)),
        }));
        api.logs.update(existing.id, { completed: updated.completed });
      } else {
        const log: ActionLog = { id: generateId(), actionId, date, completed: true };
        set((state) => ({ logs: [...state.logs, log] }));
        api.logs.create(log);
      }
    },

    updateLogMemo: (actionId, date, memo) => {
      const existing = get().logs.find((l) => l.actionId === actionId && l.date === date);
      if (existing) {
        set((state) => ({
          logs: state.logs.map((l) => (l.id === existing.id ? { ...l, memo } : l)),
        }));
        api.logs.update(existing.id, { memo });
      } else {
        const log: ActionLog = { id: generateId(), actionId, date, completed: false, memo };
        set((state) => ({ logs: [...state.logs, log] }));
        api.logs.create(log);
      }
    },

    getLogsByActionId: (actionId) => {
      return get().logs.filter((l) => l.actionId === actionId);
    },

    getLogByDate: (actionId, date) => {
      return get().logs.find((l) => l.actionId === actionId && l.date === date);
    },
  })
);
