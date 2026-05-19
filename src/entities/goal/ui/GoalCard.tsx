"use client";

import Link from "next/link";
import type { Goal } from "@/shared/types";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { formatMonth } from "@/shared/lib/date";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

interface GoalCardProps {
  goal: Goal;
  variant?: PlantVariant;
}

export const GoalCard = ({ goal, variant = "a" }: GoalCardProps) => {
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goal.id);
  const completedCount = milestones.filter((m) => m.isCompleted).length;
  const totalCount = milestones.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <Link href={`/goals/${goal.id}`} className="block">
      <ThemeCard className="p-3.5 flex gap-3 items-start">
        <div
          className="w-[90px] h-[90px] rounded-[14px] flex items-end justify-center shrink-0 overflow-hidden"
          style={{
            background: "linear-gradient(180deg, var(--surface-soft) 0%, var(--bg-wash) 100%)",
            border: "0.5px solid color-mix(in srgb, var(--ink) 12%, transparent)",
          }}
        >
          <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={94} variant={variant} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline">
            <h3 className="text-[17px] font-bold tracking-tight" style={{ color: "var(--text)" }}>
              {goal.title}
            </h3>
            <span className="font-[family-name:var(--font-accent)] text-[17px] font-bold" style={{ color: "var(--accent-deep)" }}>
              stage {Math.min(goal.creatureLevel, 4)}
            </span>
          </div>
          <div className="font-[family-name:var(--font-accent)] text-[14px]" style={{ color: "var(--muted)" }}>
            {formatMonth(goal.targetDate)}
          </div>
          <div className="mt-2.5 h-[3px] rounded-full overflow-hidden" style={{ background: "var(--track)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
            />
          </div>
          <div className="flex gap-2 mt-2 text-[11px] items-center" style={{ color: "var(--muted)" }}>
            <span>마일스톤 <strong style={{ color: "var(--text)" }}>{completedCount}/{totalCount}</strong></span>
          </div>
        </div>
      </ThemeCard>
    </Link>
  );
};
