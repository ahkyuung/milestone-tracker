"use client";

import { useGoalStore } from "@/entities/goal/model/store";

export const useCreatureActions = () => {
  const goals = useGoalStore((s) => s.goals);

  const levelUpCreature = (goalId: string) => {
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
