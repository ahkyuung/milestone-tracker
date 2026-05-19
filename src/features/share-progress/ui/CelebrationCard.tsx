"use client";

import { forwardRef } from "react";
import type { Milestone } from "@/shared/types";

interface CelebrationCardProps {
  goalTitle: string;
  milestone: Milestone;
}

export const CelebrationCard = forwardRef<HTMLDivElement, CelebrationCardProps>(
  ({ goalTitle, milestone }, ref) => {
    return (
      <div ref={ref} className="w-[360px] bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white text-center">
        <div className="text-6xl mb-4">🏅</div>
        <div className="text-sm opacity-80 mb-1">마일스톤 달성!</div>
        <h2 className="text-2xl font-bold mb-2">{milestone.title}</h2>
        <p className="text-sm opacity-80 mb-4">🎯 {goalTitle}</p>
        <div className="bg-white/20 rounded-xl p-3">
          <div className="text-sm font-medium">
            {milestone.completedAt
              ? new Date(milestone.completedAt).toLocaleDateString("ko-KR")
              : "오늘"}{" "}달성
          </div>
        </div>
        <div className="mt-4 text-xs opacity-60">Milestone Tracker</div>
      </div>
    );
  }
);

CelebrationCard.displayName = "CelebrationCard";
