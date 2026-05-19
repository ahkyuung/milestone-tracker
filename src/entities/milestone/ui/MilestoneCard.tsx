"use client";

import type { Milestone } from "@/shared/types";
import { useActionStore } from "@/entities/action/model/store";
import { formatMonth, getWeekDates } from "@/shared/lib/date";

interface MilestoneCardProps {
  milestone: Milestone;
  isCurrent: boolean;
}

export const MilestoneCard = ({ milestone, isCurrent }: MilestoneCardProps) => {
  const actions = useActionStore((s) => s.getActionsByMilestoneId)(milestone.id);
  const logs = useActionStore((s) => s.logs);

  // Aggregate progress across all actions
  const weekDates = new Set(getWeekDates(new Date()));
  const progressItems = actions.map((action) => {
    const actionLogs = logs.filter((l) => l.actionId === action.id && l.completed);
    const current = action.completionType === "weekly"
      ? actionLogs.filter((l) => weekDates.has(l.date)).length
      : actionLogs.length;
    return { action, current, target: action.completionTarget };
  });

  const totalCurrent = progressItems.reduce((sum, p) => sum + Math.min(p.current, p.target), 0);
  const totalTarget = progressItems.reduce((sum, p) => sum + p.target, 0);
  const progressPercent = totalTarget > 0 ? Math.min(Math.round((totalCurrent / totalTarget) * 100), 100) : 0;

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
        <div className="flex-1">
          <h3 className="font-bold" style={{ color: "var(--text)" }}>
            {milestone.title}
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-soft)" }}>기한: {formatMonth(milestone.targetDate)}</p>
        </div>
        {milestone.isCompleted ? (
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ background: "var(--accent)", color: "var(--on-accent)" }}>
            달성!
          </span>
        ) : isCurrent && totalTarget > 0 ? (
          <span className="font-[family-name:var(--font-accent)] text-[15px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {totalCurrent}/{totalTarget}
          </span>
        ) : null}
      </div>

      {/* Progress bar for current milestone */}
      {isCurrent && !milestone.isCompleted && totalTarget > 0 && (
        <div className="mt-2.5">
          <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "var(--track)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
            />
          </div>
        </div>
      )}

      {/* Per-action progress */}
      {isCurrent && !milestone.isCompleted && progressItems.length > 0 && (
        <div className="mt-2 flex flex-col gap-0.5">
          {progressItems.map(({ action, current, target }) => {
            const typeLabel = action.completionType === "weekly" ? "이번 주" : "누적";
            return (
              <div key={action.id} className="text-[11px] flex justify-between" style={{ color: "var(--muted)" }}>
                <span>{action.title}</span>
                <span>{typeLabel} {current}/{target}회</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Action list for non-current milestones */}
      {!isCurrent && actions.length > 0 && (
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
