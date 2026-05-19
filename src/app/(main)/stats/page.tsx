"use client";

import { useMemo } from "react";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { Wobble } from "@/shared/ui/Wobble";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import { getWeekDates } from "@/shared/lib/date";
import { format } from "date-fns";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

const VARIANTS: PlantVariant[] = ["a", "b"];
const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

const StatsPage = () => {
  const goals = useGoalStore((s) => s.goals);
  const getMilestonesByGoalId = useMilestoneStore((s) => s.getMilestonesByGoalId);
  const logs = useActionStore((s) => s.logs);

  // Weekly bar chart data
  const weekData = useMemo(() => {
    const weekDates = getWeekDates(new Date());
    return weekDates.map((date, i) => {
      const count = logs.filter((l) => l.date === date && l.completed).length;
      return { date, day: DAY_LABELS[i], count };
    });
  }, [logs]);

  const maxCount = Math.max(...weekData.map((d) => d.count), 1);

  // Streak
  const streak = useMemo(() => {
    let count = 0;
    const d = new Date();
    const completedDates = new Set(logs.filter((l) => l.completed).map((l) => l.date));
    while (true) {
      const dateStr = format(d, "yyyy-MM-dd");
      if (completedDates.has(dateStr)) {
        count++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [logs]);

  // Total completions
  const totalCompleted = logs.filter((l) => l.completed).length;

  // Per-goal progress
  const goalProgress = useMemo(() => {
    return goals.map((goal, i) => {
      const milestones = getMilestonesByGoalId(goal.id);
      const completed = milestones.filter((m) => m.isCompleted).length;
      const total = milestones.length;
      return { goal, completed, total, variant: VARIANTS[i % VARIANTS.length] };
    });
  }, [goals, getMilestonesByGoalId]);

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="px-1.5 mb-4">
        <h1 className="text-[25px] font-bold tracking-tight leading-tight" style={{ color: "var(--text)" }}>
          통계
        </h1>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-[family-name:var(--font-accent)] text-[16px]" style={{ color: "var(--muted)" }}>
            statistics
          </span>
          <Wobble width={36} />
        </div>
      </div>

      {/* Weekly bar chart */}
      <ThemeCard className="p-4 mb-4">
        <div className="text-[13px] font-bold mb-3" style={{ color: "var(--text)" }}>이번 주 활동</div>
        <div className="flex items-end gap-2 h-[120px]">
          {weekData.map((item) => {
            const todayStr = format(new Date(), "yyyy-MM-dd");
            const isToday = item.date === todayStr;
            const height = item.count > 0 ? Math.max((item.count / maxCount) * 100, 12) : 6;

            return (
              <div key={item.date} className="flex-1 flex flex-col items-center gap-1">
                <span
                  className="font-[family-name:var(--font-accent)] text-[13px] font-semibold"
                  style={{ color: item.count > 0 ? "var(--accent-deep)" : "var(--muted)", opacity: item.count > 0 ? 1 : 0 }}
                >
                  {item.count}
                </span>
                <div
                  className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${height}%`,
                    background: item.count > 0
                      ? isToday ? "var(--accent)" : "var(--accent-soft)"
                      : "var(--track)",
                    border: isToday ? "1px solid var(--accent-deep)" : "none",
                  }}
                />
                <span
                  className="font-[family-name:var(--font-accent)] text-[12px]"
                  style={{ color: isToday ? "var(--text)" : "var(--muted)", fontWeight: isToday ? 700 : 400 }}
                >
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </ThemeCard>

      {/* Summary cards */}
      <div className="flex gap-3 mb-4">
        <ThemeCard className="flex-1 p-4 text-center">
          <div className="font-[family-name:var(--font-accent)] text-[28px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {streak}
          </div>
          <div className="text-[12px] font-medium mt-0.5" style={{ color: "var(--muted)" }}>연속 달성일</div>
        </ThemeCard>
        <ThemeCard className="flex-1 p-4 text-center">
          <div className="font-[family-name:var(--font-accent)] text-[28px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {totalCompleted}
          </div>
          <div className="text-[12px] font-medium mt-0.5" style={{ color: "var(--muted)" }}>총 물주기</div>
        </ThemeCard>
      </div>

      {/* Per-goal progress */}
      {goalProgress.length > 0 && (
        <>
          <div className="px-1.5 mb-2">
            <span className="text-[14px] font-bold" style={{ color: "var(--text)" }}>목표별 진행률</span>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            {goalProgress.map(({ goal, completed, total, variant }) => {
              const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

              return (
                <ThemeCard key={goal.id} className="p-3.5 flex items-center gap-3">
                  <div className="w-[44px] h-[44px] flex items-end justify-center shrink-0">
                    <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={42} variant={variant} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-[14px] font-bold truncate" style={{ color: "var(--text)" }}>
                        {goal.title}
                      </span>
                      <span className="font-[family-name:var(--font-accent)] text-[15px] font-bold shrink-0 ml-2" style={{ color: "var(--accent-deep)" }}>
                        {percent}%
                      </span>
                    </div>
                    <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "var(--track)" }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${percent}%`, background: "var(--accent)" }}
                      />
                    </div>
                    <div className="text-[11px] mt-1" style={{ color: "var(--muted)" }}>
                      마일스톤 {completed}/{total}
                    </div>
                  </div>
                </ThemeCard>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
};

export default StatsPage;
