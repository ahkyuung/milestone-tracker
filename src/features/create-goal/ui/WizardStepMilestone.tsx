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
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>
        마일스톤 {milestoneIndex + 1}
      </div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>이 목표를 위한 마일스톤은?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>목표에 한 발짝 다가가기 위한 중간 단계를 설정하세요</p>

      <input
        type="text"
        placeholder="예: 3K 9분 페이스로 쉬지 않고 뛰기"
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
