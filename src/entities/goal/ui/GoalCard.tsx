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
          <p className="text-sm text-gray-600 mb-3">현재: 🏅 {currentMilestone.title}</p>
        )}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="text-xs font-medium text-gray-500">{completedCount}/{totalCount}</span>
        </div>
        <div className="mt-3 text-xs text-gray-400">🌱 Lv.{goal.creatureLevel}</div>
      </div>
    </Link>
  );
};
