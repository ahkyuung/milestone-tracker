"use client";

interface WizardStepCompleteProps {
  onAddMilestone: () => void;
  onFinish: () => void;
}

export const WizardStepComplete = ({ onAddMilestone, onFinish }: WizardStepCompleteProps) => {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>다음 단계</div>
      <h2 className="text-lg font-bold mb-4" style={{ color: "var(--text)" }}>마일스톤을 더 추가할까요?</h2>

      <div className="space-y-3">
        <button
          onClick={onAddMilestone}
          className="w-full py-3 rounded-xl font-semibold transition-colors"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent-deep)",
            border: "2px solid var(--track)",
          }}
        >
          마일스톤 추가하기
        </button>
        <button
          onClick={onFinish}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "var(--accent)", color: "var(--on-accent)" }}
        >
          완료
        </button>
      </div>
    </div>
  );
};
