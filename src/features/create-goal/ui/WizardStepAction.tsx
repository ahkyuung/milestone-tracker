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
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>행동 설정</div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>마일스톤을 위해 어떤 행동을 반복할 건가요?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>예: 주 3회 3K 뛰기</p>

      <input
        type="text"
        placeholder="행동을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg p-3 mb-3 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-soft)" }}>반복 주기</label>
          <div className="flex rounded-lg overflow-hidden" style={{ background: "var(--bg-wash)" }}>
            {UNIT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFrequencyUnit(opt.value)}
                className="flex-1 py-2 text-sm font-medium transition-colors"
                style={{
                  background: frequencyUnit === opt.value ? "var(--accent)" : "transparent",
                  color: frequencyUnit === opt.value ? "var(--on-accent)" : "var(--text-soft)",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="w-20">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-soft)" }}>횟수</label>
          <input
            type="number"
            min={1}
            value={frequency}
            onChange={(e) => setFrequency(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full rounded-lg p-2 text-sm text-center outline-none"
            style={{ background: "var(--bg-wash)", color: "var(--text)" }}
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || frequency < 1}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
