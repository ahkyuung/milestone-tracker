"use client";

import { useState } from "react";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { MilestoneCard } from "@/entities/milestone/ui/MilestoneCard";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import { Wobble } from "@/shared/ui/Wobble";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

const VARIANTS: PlantVariant[] = ["a", "b"];

const MilestonesPage = () => {
  const goals = useGoalStore((s) => s.goals);
  const getMilestonesByGoalId = useMilestoneStore((s) => s.getMilestonesByGoalId);
  const completeMilestone = useMilestoneStore((s) => s.completeMilestone);
  const [filter, setFilter] = useState<string>("all");

  const filteredGoals = filter === "all" ? goals : goals.filter((g) => g.id === filter);

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="px-1.5 mb-4">
        <h1 className="text-[25px] font-bold tracking-tight leading-tight" style={{ color: "var(--text)" }}>
          마일스톤
        </h1>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-[family-name:var(--font-accent)] text-[16px]" style={{ color: "var(--muted)" }}>
            milestones
          </span>
          <Wobble width={36} />
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 px-1.5 mb-4 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setFilter("all")}
          className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
          style={{
            background: filter === "all" ? "var(--accent)" : "var(--accent-soft)",
            color: filter === "all" ? "var(--on-accent)" : "var(--accent-deep)",
          }}
        >
          전체
        </button>
        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => setFilter(goal.id)}
            className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
            style={{
              background: filter === goal.id ? "var(--accent)" : "var(--accent-soft)",
              color: filter === goal.id ? "var(--on-accent)" : "var(--accent-deep)",
            }}
          >
            {goal.title}
          </button>
        ))}
      </div>

      {/* Grouped milestones */}
      {filteredGoals.length === 0 ? (
        <p className="text-sm text-center py-10" style={{ color: "var(--muted)" }}>목표가 없습니다</p>
      ) : (
        <div className="flex flex-col gap-6">
          {filteredGoals.map((goal, gi) => {
            const milestones = getMilestonesByGoalId(goal.id);
            const currentMilestone = milestones.find((m) => !m.isCompleted);

            return (
              <div key={goal.id}>
                {/* Goal group header */}
                <div className="flex items-center gap-2.5 px-1.5 mb-2.5">
                  <div className="w-[40px] h-[40px] flex items-end justify-center">
                    <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={38} variant={VARIANTS[gi % VARIANTS.length]} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-bold truncate" style={{ color: "var(--text)" }}>{goal.title}</h3>
                    <span className="text-[11px]" style={{ color: "var(--muted)" }}>
                      {milestones.filter((m) => m.isCompleted).length}/{milestones.length} 완료
                    </span>
                  </div>
                </div>

                {milestones.length === 0 ? (
                  <p className="text-sm px-1.5" style={{ color: "var(--muted)" }}>마일스톤이 없습니다</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {milestones.map((milestone) => (
                      <MilestoneCard
                        key={milestone.id}
                        milestone={milestone}
                        isCurrent={currentMilestone?.id === milestone.id}
                        onComplete={() => completeMilestone(milestone.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default MilestonesPage;
