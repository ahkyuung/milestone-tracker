"use client";

import { useState } from "react";
import type { WizardMilestoneData } from "../model/useWizardFlow";

interface WizardStepMilestoneProps {
  milestoneIndex: number;
  initialData?: WizardMilestoneData;
  onSubmit: (data: WizardMilestoneData) => void;
}

export const WizardStepMilestone = ({ milestoneIndex, initialData, onSubmit }: WizardStepMilestoneProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">마일스톤 {milestoneIndex + 1}</div>
      <h2 className="text-lg font-bold mb-1">이 목표를 위한 마일스톤은?</h2>
      <p className="text-sm text-gray-500 mb-4">목표에 한 발짝 다가가기 위한 중간 단계를 설정하세요</p>

      <input
        type="text"
        placeholder="예: 3K 9분 페이스로 쉬지 않고 뛰기"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-4 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
      >
        다음 →
      </button>
    </div>
  );
};
