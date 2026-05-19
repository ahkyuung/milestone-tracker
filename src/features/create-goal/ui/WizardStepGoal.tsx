"use client";

import { useState } from "react";
import type { WizardGoalData } from "../model/useWizardFlow";

interface WizardStepGoalProps {
  initialData?: WizardGoalData;
  onSubmit: (data: WizardGoalData) => void;
}

export const WizardStepGoal = ({ initialData, onSubmit }: WizardStepGoalProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">STEP 1</div>
      <h2 className="text-lg font-bold mb-1">목표가 무엇인가요?</h2>
      <p className="text-sm text-gray-500 mb-4">달성하고 싶은 목표와 기한을 알려주세요</p>

      <input
        type="text"
        placeholder="예: 5K 마라톤 완주"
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
