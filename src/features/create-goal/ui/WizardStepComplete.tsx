"use client";

interface WizardStepCompleteProps {
  onAddMilestone: () => void;
  onFinish: () => void;
}

export const WizardStepComplete = ({ onAddMilestone, onFinish }: WizardStepCompleteProps) => {
  return (
    <div className="border-2 border-indigo-500 rounded-2xl p-5 bg-white">
      <div className="text-xs font-semibold text-indigo-600 mb-2">다음 단계</div>
      <h2 className="text-lg font-bold mb-4">마일스톤을 더 추가할까요?</h2>

      <div className="space-y-3">
        <button
          onClick={onAddMilestone}
          className="w-full py-3 bg-indigo-50 text-indigo-600 rounded-xl font-semibold border-2 border-indigo-200 hover:bg-indigo-100 transition-colors"
        >
          🏅 마일스톤 추가하기
        </button>
        <button
          onClick={onFinish}
          className="w-full py-3 bg-indigo-500 text-white rounded-xl font-semibold"
        >
          ✅ 완료
        </button>
      </div>
    </div>
  );
};
