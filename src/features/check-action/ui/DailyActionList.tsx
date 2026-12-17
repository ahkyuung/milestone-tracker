"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useActionStore } from "@/entities/action/model/store";
import { ActionCheckItem } from "@/entities/action/ui/ActionCheckItem";
import { useMilestoneStore } from "@/entities/milestone/model/store";

interface DailyActionListProps {
  goalId: string;
  onActionToggle: (actionId: string, date: string) => void;
}

export const DailyActionList = ({ goalId, onActionToggle }: DailyActionListProps) => {
  const [openMemoId, setOpenMemoId] = useState<string | null>(null);

  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const currentMilestone = milestones.find((m) => !m.isCompleted);
  const actions = useActionStore(
    useShallow((s) => (currentMilestone ? s.getActionsByMilestoneId(currentMilestone.id) : []))
  );

  const handleMemoToggle = (actionId: string) => {
    setOpenMemoId((prev) => (prev === actionId ? null : actionId));
  };

  if (!currentMilestone || actions.length === 0) {
    return <p className="text-sm" style={{ color: "var(--muted)" }}>현재 진행 중인 행동이 없습니다</p>;
  }

  return (
    <div>
      <h3 className="font-bold text-sm mb-2 px-1.5" style={{ color: "var(--text)" }}>오늘의 행동</h3>
      <div className="space-y-2">
        {actions.map((action) => (
          <ActionCheckItem
            key={action.id}
            action={action}
            onToggle={onActionToggle}
            showMemo={openMemoId === action.id}
            onMemoToggle={handleMemoToggle}
          />
        ))}
      </div>
    </div>
  );
};
