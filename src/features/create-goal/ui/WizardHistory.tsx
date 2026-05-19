"use client";

import type { WizardEntry, WizardGoalData, WizardMilestoneData, WizardActionData } from "../model/useWizardFlow";

interface WizardHistoryProps {
  entries: WizardEntry[];
  onEdit: (index: number) => void;
}

const STEP_LABELS: Record<string, string> = {
  goal: "목표",
  milestone: "마일스톤",
  action: "행동",
};

const formatEntryContent = (entry: WizardEntry): { title: string; subtitle: string } => {
  switch (entry.type) {
    case "goal": {
      const data = entry.data as WizardGoalData;
      return { title: data.title, subtitle: `목표 날짜: ${data.targetDate}` };
    }
    case "milestone": {
      const data = entry.data as WizardMilestoneData;
      const typeLabel = data.completionType === "weekly" ? "주" : "총";
      return {
        title: data.title,
        subtitle: `기한: ${data.targetDate} · ${typeLabel} ${data.completionTarget}회 달성`,
      };
    }
    case "action": {
      const data = entry.data as WizardActionData;
      const unitLabel = data.frequencyUnit === "week" ? "주" : data.frequencyUnit === "day" ? "일" : "월";
      return { title: data.title, subtitle: `${unitLabel} ${data.frequency}회` };
    }
    default:
      return { title: "", subtitle: "" };
  }
};

export const WizardHistory = ({ entries, onEdit }: WizardHistoryProps) => {
  return (
    <div className="space-y-2 mb-4">
      {entries.map((entry, index) => {
        const { title, subtitle } = formatEntryContent(entry);
        const label = STEP_LABELS[entry.type] ?? entry.type;

        return (
          <button
            key={index}
            onClick={() => onEdit(index)}
            className="w-full text-left rounded-xl p-3 opacity-70 hover:opacity-100 transition-opacity"
            style={{ background: "var(--accent-soft)" }}
          >
            <div className="text-xs font-semibold mb-1" style={{ color: "var(--accent-deep)" }}>
              {label.toUpperCase()} {entry.milestoneIndex !== undefined && entry.type !== "goal" ? `${entry.milestoneIndex + 1}` : ""}
            </div>
            <div className="font-semibold text-sm" style={{ color: "var(--text)" }}>{title}</div>
            <div className="text-xs" style={{ color: "var(--text-soft)" }}>{subtitle}</div>
          </button>
        );
      })}
    </div>
  );
};
