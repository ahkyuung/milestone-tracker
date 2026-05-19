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
    <div className={`rounded-xl p-4 border-2 transition-colors ${
      milestone.isCompleted
        ? "bg-green-50 border-green-200"
        : isCurrent
          ? "bg-white border-indigo-300"
          : "bg-gray-50 border-gray-200 opacity-60"
    }`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold">{milestone.isCompleted ? "✅" : "🏅"} {milestone.title}</h3>
          <p className="text-xs text-gray-500 mt-1">기한: {formatMonth(milestone.targetDate)}</p>
        </div>
        {isCurrent && !milestone.isCompleted && (
          <button onClick={onComplete} className="text-xs px-3 py-1 bg-green-500 text-white rounded-lg font-medium">달성!</button>
        )}
      </div>
      {actions.length > 0 && (
        <div className="mt-2 text-sm text-gray-600">
          {actions.map((a) => {
            const unitLabel = a.frequencyUnit === "week" ? "주" : a.frequencyUnit === "day" ? "일" : "월";
            return <span key={a.id} className="mr-2">👣 {a.title} ({unitLabel} {a.frequency}회)</span>;
          })}
        </div>
      )}
    </div>
  );
};
