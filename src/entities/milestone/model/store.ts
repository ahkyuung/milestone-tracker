"use client";

import { create } from "zustand";
import type { Milestone } from "@/shared/types";
import { generateId } from "@/shared/lib/id";
import { getWeekDates } from "@/shared/lib/date";
import { api } from "@/shared/api";
import { useActionStore } from "@/entities/action/model/store";

interface MilestoneState {
  milestones: Milestone[];
  init: () => Promise<void>;
  addMilestone: (
    goalId: string,
    title: string,
    targetDate: string,
    order: number,
    completionType: Milestone["completionType"],
    completionTarget: number,
  ) => string;
  updateMilestone: (id: string, updates: Partial<Pick<Milestone, "title" | "targetDate" | "order">>) => void;
  completeMilestone: (id: string) => void;
  deleteMilestone: (id: string) => void;
  getMilestonesByGoalId: (goalId: string) => Milestone[];
  deleteByGoalId: (goalId: string) => void;
  checkAutoComplete: (milestoneId: string) => void;
}

export const useMilestoneStore = create<MilestoneState>()(
  (set, get) => ({
    milestones: [],

    init: async () => {
      const milestones = await api.milestones.getAll();
      set({ milestones });
    },

    addMilestone: (goalId, title, targetDate, order, completionType, completionTarget) => {
      const id = generateId();
      const milestone: Milestone = {
        id,
        goalId,
        title,
        targetDate,
        order,
        isCompleted: false,
        completionType,
        completionTarget,
      };
      set((state) => ({ milestones: [...state.milestones, milestone] }));
      api.milestones.create(milestone);
      return id;
    },

    updateMilestone: (id, updates) => {
      set((state) => ({
        milestones: state.milestones.map((m) => (m.id === id ? { ...m, ...updates } : m)),
      }));
      api.milestones.update(id, updates);
    },

    completeMilestone: (id) => {
      const updates = { isCompleted: true, completedAt: new Date().toISOString() };
      set((state) => ({
        milestones: state.milestones.map((m) =>
          m.id === id ? { ...m, ...updates } : m
        ),
      }));
      api.milestones.update(id, updates);
    },

    deleteMilestone: (id) => {
      set((state) => ({ milestones: state.milestones.filter((m) => m.id !== id) }));
      api.milestones.delete(id);
    },

    getMilestonesByGoalId: (goalId) => {
      return get()
        .milestones.filter((m) => m.goalId === goalId)
        .sort((a, b) => a.order - b.order);
    },

    deleteByGoalId: (goalId) => {
      const toDelete = get().milestones.filter((m) => m.goalId === goalId);
      set((state) => ({ milestones: state.milestones.filter((m) => m.goalId !== goalId) }));
      toDelete.forEach((m) => api.milestones.delete(m.id));
    },

    checkAutoComplete: (milestoneId) => {
      const milestone = get().milestones.find((m) => m.id === milestoneId);
      if (!milestone || milestone.isCompleted) return;

      const { actions, logs } = useActionStore.getState();
      const milestoneActions = actions.filter((a) => a.milestoneId === milestoneId);
      const actionIds = new Set(milestoneActions.map((a) => a.id));

      const completedLogs = logs.filter(
        (l) => actionIds.has(l.actionId) && l.completed
      );

      let achieved = false;

      if (milestone.completionType === "total") {
        achieved = completedLogs.length >= milestone.completionTarget;
      } else if (milestone.completionType === "weekly") {
        const weekDates = new Set(getWeekDates(new Date()));
        const weekCompleted = completedLogs.filter(
          (l) => weekDates.has(l.date)
        ).length;
        achieved = weekCompleted >= milestone.completionTarget;
      }

      if (achieved) {
        get().completeMilestone(milestoneId);
      }
    },
  })
);
