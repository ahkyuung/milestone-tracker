"use client";

const GROWTH_STAGES = [
  { emoji: "🌰", label: "씨앗" },
  { emoji: "🌱", label: "새싹" },
  { emoji: "🪴", label: "어린 식물" },
  { emoji: "🌿", label: "자라는 중" },
  { emoji: "🌳", label: "나무" },
  { emoji: "🌲", label: "큰 나무" },
  { emoji: "🎄", label: "멋진 나무" },
];

interface CreatureDisplayProps {
  level: number;
}

export const CreatureDisplay = ({ level }: CreatureDisplayProps) => {
  const stageIndex = Math.min(level, GROWTH_STAGES.length - 1);
  const stage = GROWTH_STAGES[stageIndex];

  return (
    <div className="bg-gray-50 rounded-2xl p-6 text-center">
      <div className="text-6xl mb-3">{stage.emoji}</div>
      <p className="text-sm font-medium">{stage.label}</p>
      <p className="text-xs text-gray-400 mt-1">Lv.{level}</p>
    </div>
  );
};
