"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";

interface GoalEditContentProps {
  goalId: string;
}

export const GoalEditContent = ({ goalId }: GoalEditContentProps) => {
  const router = useRouter();
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const updateGoal = useGoalStore((s) => s.updateGoal);
  const deleteGoal = useGoalStore((s) => s.deleteGoal);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const deleteMilestone = useMilestoneStore((s) => s.deleteMilestone);
  const deleteByGoalId = useMilestoneStore((s) => s.deleteByGoalId);
  const actions = useActionStore((s) => s.actions);

  const [title, setTitle] = useState(goal?.title ?? "");
  const [targetDate, setTargetDate] = useState(goal?.targetDate ?? "");

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p className="text-gray-400">목표를 찾을 수 없습니다</p>
        <Link href="/" className="text-indigo-500 font-medium mt-2 inline-block">홈으로</Link>
      </main>
    );
  }

  const handleSave = () => {
    updateGoal(goalId, { title: title.trim(), targetDate });
    router.push(`/goals/${goalId}`);
  };

  const handleDelete = () => {
    if (!confirm("이 목표를 삭제하시겠습니까?")) return;
    milestones.forEach((m) => {
      useActionStore.getState().deleteByMilestoneId(m.id);
    });
    deleteByGoalId(goalId);
    deleteGoal(goalId);
    router.push("/");
  };

  const handleDeleteMilestone = (milestoneId: string) => {
    if (!confirm("이 마일스톤을 삭제하시겠습니까?")) return;
    useActionStore.getState().deleteByMilestoneId(milestoneId);
    deleteMilestone(milestoneId);
  };

  return (
    <main className="flex-1 p-4">
      <div className="flex items-center gap-2 mb-6">
        <Link href={`/goals/${goalId}`} className="text-gray-400 hover:text-gray-600">←</Link>
        <h1 className="text-xl font-bold flex-1">목표 수정</h1>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">목표명</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-gray-100 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>

        <div>
          <label className="text-xs text-gray-500 mb-1 block">목표 날짜</label>
          <input type="month" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="w-full bg-gray-100 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>

        <div>
          <h3 className="text-sm font-bold mb-2">마일스톤</h3>
          <div className="space-y-2">
            {milestones.map((m) => {
              const milestoneActions = actions.filter((a) => a.milestoneId === m.id);
              return (
                <div key={m.id} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm flex-1">{m.isCompleted ? "✅" : "🏅"} {m.title}</span>
                    <button onClick={() => handleDeleteMilestone(m.id)} className="text-xs text-red-400 hover:text-red-600">삭제</button>
                  </div>
                  {milestoneActions.map((a) => (
                    <div key={a.id} className="ml-4 mt-1 text-xs text-gray-500">👣 {a.title}</div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <button onClick={handleSave} disabled={!title.trim() || !targetDate} className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40">저장</button>
        <button onClick={handleDelete} className="w-full py-3 text-red-500 text-sm font-medium">목표 삭제</button>
      </div>
    </main>
  );
};
