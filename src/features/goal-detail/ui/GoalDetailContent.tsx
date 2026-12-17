"use client";

import Link from "next/link";
import { useShallow } from "zustand/react/shallow";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { MilestoneCard } from "@/entities/milestone/ui/MilestoneCard";
import { DailyActionList } from "@/features/check-action/ui/DailyActionList";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import { formatMonth } from "@/shared/lib/date";
import { CalendarView } from "@/features/view-calendar/ui/CalendarView";
import { ShareButton } from "@/features/share-progress/ui/ShareButton";
import { ThemeCard } from "@/shared/ui/ThemeCard";

interface GoalDetailContentProps {
  goalId: string;
}

export const GoalDetailContent = ({ goalId }: GoalDetailContentProps) => {
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const allActions = useActionStore(
    useShallow((s) => {
      const milestoneIds = milestones.map((m) => m.id);
      return s.actions.filter((a) => milestoneIds.includes(a.milestoneId));
    })
  );
  const toggleLog = useActionStore((s) => s.toggleLog);
  const getLogByDate = useActionStore((s) => s.getLogByDate);
  const checkAutoComplete = useMilestoneStore((s) => s.checkAutoComplete);

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p style={{ color: "var(--muted)" }}>목표를 찾을 수 없습니다</p>
        <Link href="/" className="font-medium mt-2 inline-block" style={{ color: "var(--accent)" }}>홈으로 돌아가기</Link>
      </main>
    );
  }

  const currentMilestone = milestones.find((m) => !m.isCompleted);

  const handleActionToggle = (actionId: string, date: string) => {
    const existingLog = getLogByDate(actionId, date);
    const wasCompleted = existingLog?.completed ?? false;

    toggleLog(actionId, date);

    if (!wasCompleted) {
      useGoalStore.setState((state) => ({
        goals: state.goals.map((g) =>
          g.id === goalId ? { ...g, creatureLevel: g.creatureLevel + 1 } : g
        ),
      }));
    }

    // Check auto-completion for the action's milestone
    const action = allActions.find((a) => a.id === actionId);
    if (action) {
      checkAutoComplete(action.milestoneId);
    }
  };

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="flex items-center gap-2 mb-6 px-1.5">
        <Link href="/" style={{ color: "var(--muted)" }}>←</Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold" style={{ color: "var(--text)" }}>{goal.title}</h1>
          <p className="text-xs" style={{ color: "var(--text-soft)" }}>{formatMonth(goal.targetDate)} 목표</p>
        </div>
        <Link
          href={`/goals/${goalId}/edit`}
          className="text-xs px-3 py-1 rounded-lg"
          style={{ color: "var(--text-soft)", border: "1px solid var(--track)" }}
        >
          수정
        </Link>
        <ShareButton goal={goal} milestones={milestones} />
      </div>

      {/* Creature display */}
      <ThemeCard className="p-6 mb-6">
        <div className="flex justify-center">
          <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={200} />
        </div>
        <p className="text-center text-sm mt-2 font-[family-name:var(--font-accent)]" style={{ color: "var(--muted)" }}>
          stage {Math.min(goal.creatureLevel, 4)}
        </p>
      </ThemeCard>

      {/* Today's actions */}
      <div className="mb-6">
        <DailyActionList goalId={goalId} onActionToggle={handleActionToggle} />
      </div>

      {/* Milestones */}
      <div>
        <h3 className="font-bold text-sm mb-2 px-1.5" style={{ color: "var(--text)" }}>마일스톤</h3>
        <div className="space-y-2">
          {milestones.map((milestone) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              isCurrent={currentMilestone?.id === milestone.id}
            />
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="mt-6 mb-6">
        <CalendarView actions={allActions} />
      </div>
    </main>
  );
};
