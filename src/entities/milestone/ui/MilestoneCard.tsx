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
    <div
      className="rounded-xl p-4 transition-colors"
      style={{
        background: milestone.isCompleted
          ? "var(--accent-soft)"
          : isCurrent
            ? "var(--surface)"
            : "var(--bg-wash)",
        border: milestone.isCompleted
          ? "2px solid var(--accent)"
          : isCurrent
            ? "2px solid var(--accent-deep)"
            : "2px solid var(--track)",
        opacity: !milestone.isCompleted && !isCurrent ? 0.6 : 1,
      }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold" style={{ color: "var(--text)" }}>
            {milestone.title}
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-soft)" }}>기한: {formatMonth(milestone.targetDate)}</p>
        </div>
        {isCurrent && !milestone.isCompleted && (
          <button
            onClick={onComplete}
            className="text-xs px-3 py-1 rounded-lg font-medium"
            style={{ background: "var(--accent)", color: "var(--on-accent)" }}
          >
            달성!
          </button>
        )}
      </div>
      {actions.length > 0 && (
        <div className="mt-2 text-sm" style={{ color: "var(--text-soft)" }}>
          {actions.map((a) => {
            const unitLabel = a.frequencyUnit === "week" ? "주" : a.frequencyUnit === "day" ? "일" : "월";
            return <span key={a.id} className="mr-2">{a.title} ({unitLabel} {a.frequency}회)</span>;
          })}
        </div>
      )}
    </div>
  );
};
