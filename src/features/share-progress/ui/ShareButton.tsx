"use client";

import { useState } from "react";
import type { Goal, Milestone } from "@/shared/types";
import { ProgressCard } from "./ProgressCard";
import { CelebrationCard } from "./CelebrationCard";
import { useShareImage } from "../model/useShareImage";

interface ShareButtonProps {
  goal: Goal;
  milestones: Milestone[];
}

export const ShareButton = ({ goal, milestones }: ShareButtonProps) => {
  const [showPreview, setShowPreview] = useState(false);
  const [cardType, setCardType] = useState<"progress" | "celebration">("progress");
  const { cardRef, generateAndShare } = useShareImage();

  const lastCompleted = [...milestones]
    .filter((m) => m.isCompleted)
    .sort((a, b) => (b.completedAt ?? "").localeCompare(a.completedAt ?? ""))[0];

  const handleShare = async () => {
    await generateAndShare();
    setShowPreview(false);
  };

  return (
    <>
      <button onClick={() => setShowPreview(true)} className="text-xs px-3 py-1 border border-gray-200 rounded-lg text-gray-500">공유</button>

      {showPreview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-4 max-w-sm w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">공유하기</h3>
              <button onClick={() => setShowPreview(false)} className="text-gray-400">✕</button>
            </div>

            {lastCompleted && (
              <div className="flex gap-2 mb-4">
                <button onClick={() => setCardType("progress")} className={`flex-1 py-2 text-sm rounded-lg ${cardType === "progress" ? "bg-indigo-100 text-indigo-600 font-medium" : "bg-gray-100 text-gray-500"}`}>진행률</button>
                <button onClick={() => setCardType("celebration")} className={`flex-1 py-2 text-sm rounded-lg ${cardType === "celebration" ? "bg-amber-100 text-amber-600 font-medium" : "bg-gray-100 text-gray-500"}`}>축하 카드</button>
              </div>
            )}

            <div className="flex justify-center mb-4 overflow-hidden rounded-2xl">
              {cardType === "progress" ? (
                <ProgressCard ref={cardRef} goal={goal} milestones={milestones} />
              ) : lastCompleted ? (
                <CelebrationCard ref={cardRef} goalTitle={goal.title} milestone={lastCompleted} />
              ) : null}
            </div>

            <button onClick={handleShare} className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold">이미지로 공유</button>
          </div>
        </div>
      )}
    </>
  );
};
