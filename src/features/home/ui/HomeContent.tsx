"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { GoalCard } from "@/entities/goal/ui/GoalCard";

export const HomeContent = () => {
  const goals = useGoalStore((s) => s.goals);

  return (
    <main className="flex-1 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">내 목표</h1>
        <Link href="/goals/new" className="px-4 py-2 bg-indigo-500 text-white text-sm rounded-xl font-medium">
          + 새 목표
        </Link>
      </div>

      {goals.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">아직 목표가 없습니다</p>
          <Link href="/goals/new" className="text-indigo-500 font-medium">첫 번째 목표를 만들어보세요 →</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      )}
    </main>
  );
};
