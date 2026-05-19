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
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>STEP 1</div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>목표가 무엇인가요?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>달성하고 싶은 목표와 기한을 알려주세요</p>

      <input
        type="text"
        placeholder="예: 5K 마라톤 완주"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg p-3 mb-3 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full rounded-lg p-3 mb-4 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
