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
