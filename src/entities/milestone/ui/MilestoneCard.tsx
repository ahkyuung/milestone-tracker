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

  // Calculate progress
  const actionIds = new Set(actions.map((a) => a.id));
  const completedLogs = logs.filter((l) => actionIds.has(l.actionId) && l.completed);

  let current = 0;
  const target = milestone.completionTarget;

  if (milestone.completionType === "total") {
    current = completedLogs.length;
  } else {
    const weekDates = new Set(getWeekDates(new Date()));
    current = completedLogs.filter((l) => weekDates.has(l.date)).length;
  }

  const progressPercent = target > 0 ? Math.min(Math.round((current / target) * 100), 100) : 0;
  const typeLabel = milestone.completionType === "weekly" ? "이번 주" : "누적";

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
        ) : isCurrent ? (
          <span className="font-[family-name:var(--font-accent)] text-[15px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {current}/{target}
          </span>
        ) : null}
      </div>

      {/* Progress bar for current milestone */}
      {isCurrent && !milestone.isCompleted && (
        <div className="mt-2.5">
          <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "var(--track)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
            />
          </div>
          <div className="text-[11px] mt-1" style={{ color: "var(--muted)" }}>
            {typeLabel} {current}회 / {target}회
          </div>
        </div>
      )}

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
