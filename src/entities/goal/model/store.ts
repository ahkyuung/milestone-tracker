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
