"use client";

import { useState } from "react";
import type { WizardMilestoneData } from "../model/useWizardFlow";

interface WizardStepMilestoneProps {
  milestoneIndex: number;
  initialData?: WizardMilestoneData;
  onSubmit: (data: WizardMilestoneData) => void;
}

const COMPLETION_TYPES: { value: WizardMilestoneData["completionType"]; label: string }[] = [
  { value: "weekly", label: "주에 n회" },
  { value: "total", label: "총 n회" },
];

export const WizardStepMilestone = ({ milestoneIndex, initialData, onSubmit }: WizardStepMilestoneProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");
  const [completionType, setCompletionType] = useState<WizardMilestoneData["completionType"]>(
    initialData?.completionType ?? "weekly"
  );
  const [completionTarget, setCompletionTarget] = useState(initialData?.completionTarget ?? 3);

  const handleSubmit = () => {
    if (!title.trim() || !targetDate || completionTarget < 1) return;
    onSubmit({ title: title.trim(), targetDate, completionType, completionTarget });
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
        placeholder="예: 3K 쉬지 않고 뛰기"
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

      {/* Completion type */}
      <div className="mb-4">
        <label className="text-xs mb-1.5 block font-medium" style={{ color: "var(--text-soft)" }}>달성 조건</label>
        <div className="flex gap-2 mb-3">
          {COMPLETION_TYPES.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setCompletionType(opt.value)}
              className="flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors"
              style={{
                background: completionType === opt.value ? "var(--accent)" : "var(--bg-wash)",
                color: completionType === opt.value ? "var(--on-accent)" : "var(--text-soft)",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: "var(--text-soft)" }}>
            {completionType === "weekly" ? "주" : "총"}
          </span>
          <input
            type="number"
            min={1}
            value={completionTarget}
            onChange={(e) => setCompletionTarget(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 rounded-lg p-2 text-sm text-center outline-none"
            style={{ background: "var(--bg-wash)", color: "var(--text)" }}
          />
          <span className="text-sm" style={{ color: "var(--text-soft)" }}>회 이상 수행 시 달성</span>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate || completionTarget < 1}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
