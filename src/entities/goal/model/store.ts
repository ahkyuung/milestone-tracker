"use client";

import { create } from "zustand";
import type { Goal } from "@/shared/types";
import { generateId } from "@/shared/lib/id";
import { api } from "@/shared/api";

interface GoalState {
  goals: Goal[];
  init: () => Promise<void>;
  addGoal: (title: string, targetDate: string) => string;
  updateGoal: (id: string, updates: Partial<Pick<Goal, "title" | "targetDate">>) => void;
  deleteGoal: (id: string) => void;
  getGoalById: (id: string) => Goal | undefined;
}

export const useGoalStore = create<GoalState>()(
  (set, get) => ({
    goals: [],

    init: async () => {
      const goals = await api.goals.getAll();
      set({ goals });
    },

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
      api.goals.create(goal);
      return id;
    },

    updateGoal: (id, updates) => {
      set((state) => ({
        goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
      }));
      api.goals.update(id, updates);
    },

    deleteGoal: (id) => {
      set((state) => ({ goals: state.goals.filter((g) => g.id !== id) }));
      api.goals.delete(id);
    },

    getGoalById: (id) => {
      return get().goals.find((g) => g.id === id);
    },
  })
);
