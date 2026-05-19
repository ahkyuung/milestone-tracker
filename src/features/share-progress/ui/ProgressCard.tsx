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
      <div ref={ref} className="w-[360px] bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white">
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
          <div className="h-full bg-white rounded-full" style={{ width: `${progressPercent}%` }} />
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
