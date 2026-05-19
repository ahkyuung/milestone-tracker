"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { MilestoneCard } from "@/entities/milestone/ui/MilestoneCard";
import { DailyActionList } from "@/features/check-action/ui/DailyActionList";
import { CreatureDisplay } from "@/entities/creature/ui/CreatureDisplay";
import { formatMonth } from "@/shared/lib/date";
import { CalendarView } from "@/features/view-calendar/ui/CalendarView";
import { ShareButton } from "@/features/share-progress/ui/ShareButton";

interface GoalDetailContentProps {
  goalId: string;
}

export const GoalDetailContent = ({ goalId }: GoalDetailContentProps) => {
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const allActions = useActionStore((s) => {
    const milestoneIds = milestones.map((m) => m.id);
    return s.actions.filter((a) => milestoneIds.includes(a.milestoneId));
  });
  const completeMilestone = useMilestoneStore((s) => s.completeMilestone);
  const toggleLog = useActionStore((s) => s.toggleLog);
  const getLogByDate = useActionStore((s) => s.getLogByDate);

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p className="text-gray-400">목표를 찾을 수 없습니다</p>
        <Link href="/" className="text-indigo-500 font-medium mt-2 inline-block">홈으로 돌아가기</Link>
      </main>
    );
  }

  const currentMilestone = milestones.find((m) => !m.isCompleted);

  const handleActionToggle = (actionId: string, date: string) => {
    const existingLog = getLogByDate(actionId, date);
    const wasCompleted = existingLog?.completed ?? false;

    toggleLog(actionId, date);

    // If new completion, level up creature
    if (!wasCompleted) {
      useGoalStore.setState((state) => ({
        goals: state.goals.map((g) =>
          g.id === goalId ? { ...g, creatureLevel: g.creatureLevel + 1 } : g
        ),
      }));
    }
  };

  return (
    <main className="flex-1 p-4">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/" className="text-gray-400 hover:text-gray-600">←</Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold">🎯 {goal.title}</h1>
          <p className="text-xs text-gray-500">{formatMonth(goal.targetDate)} 목표</p>
        </div>
        <Link href={`/goals/${goalId}/edit`} className="text-xs px-3 py-1 border border-gray-200 rounded-lg text-gray-500">수정</Link>
        <ShareButton goal={goal} milestones={milestones} />
      </div>

      <div className="mb-6">
        <CreatureDisplay level={goal.creatureLevel} />
      </div>

      {/* 오늘의 행동 */}
      <div className="mb-6">
        <DailyActionList goalId={goalId} onActionToggle={handleActionToggle} />
      </div>

      {/* 마일스톤 목록 */}
      <div>
        <h3 className="font-bold text-sm mb-2">마일스톤</h3>
        <div className="space-y-2">
          {milestones.map((milestone) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              isCurrent={currentMilestone?.id === milestone.id}
              onComplete={() => completeMilestone(milestone.id)}
            />
          ))}
        </div>
      </div>

      {/* 캘린더 */}
      <div className="mt-6">
        <CalendarView actions={allActions} />
      </div>
    </main>
  );
};
