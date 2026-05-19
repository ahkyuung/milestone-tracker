"use client";

import { useState } from "react";
import type { WizardActionData } from "../model/useWizardFlow";

interface WizardStepActionProps {
  initialData?: WizardActionData;
  onSubmit: (data: WizardActionData) => void;
}

const UNIT_OPTIONS: { value: WizardActionData["frequencyUnit"]; label: string }[] = [
  { value: "day", label: "일" },
  { value: "week", label: "주" },
  { value: "month", label: "월" },
];

export const WizardStepAction = ({ initialData, onSubmit }: WizardStepActionProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [frequency, setFrequency] = useState(initialData?.frequency ?? 3);
  const [frequencyUnit, setFrequencyUnit] = useState<WizardActionData["frequencyUnit"]>(
    initialData?.frequencyUnit ?? "week"
  );

  const handleSubmit = () => {
    if (!title.trim() || frequency < 1) return;
    onSubmit({ title: title.trim(), frequency, frequencyUnit });
  };

  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">행동 설정</div>
      <h2 className="text-lg font-bold mb-1">마일스톤을 위해 어떤 행동을 반복할 건가요?</h2>
      <p className="text-sm text-gray-500 mb-4">예: 주 3회 3K 뛰기</p>

      <input
        type="text"
        placeholder="행동을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-100 rounded-lg p-3 mb-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="text-xs text-gray-500 mb-1 block">반복 주기</label>
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            {UNIT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFrequencyUnit(opt.value)}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${
                  frequencyUnit === opt.value ? "bg-indigo-500 text-white" : "text-gray-600"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="w-20">
          <label className="text-xs text-gray-500 mb-1 block">횟수</label>
          <input
            type="number"
            min={1}
            value={frequency}
            onChange={(e) => setFrequency(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full bg-gray-100 rounded-lg p-2 text-sm text-center outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || frequency < 1}
        className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold disabled:opacity-40"
      >
        다음 →
      </button>
    </div>
  );
};
