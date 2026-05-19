"use client";

import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";
import { ThemeCard } from "@/shared/ui/ThemeCard";

interface ActionCheckItemProps {
  action: Action;
  onToggle: (actionId: string, date: string) => void;
  onMemoToggle: (actionId: string) => void;
  showMemo: boolean;
}

export const ActionCheckItem = ({ action, onToggle, onMemoToggle, showMemo }: ActionCheckItemProps) => {
  const today = getToday();
  const log = useActionStore((s) => s.getLogByDate)(action.id, today);
  const updateLogMemo = useActionStore((s) => s.updateLogMemo);
  const isChecked = log?.completed ?? false;

  return (
    <ThemeCard className="p-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(action.id, today)}
          className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors text-xs"
          style={{
            background: isChecked ? "var(--accent)" : "transparent",
            borderColor: isChecked ? "var(--accent)" : "var(--track)",
            color: isChecked ? "var(--on-accent)" : "transparent",
          }}
        >
          {isChecked && "✓"}
        </button>
        <span
          className="flex-1 text-sm"
          style={{
            color: "var(--text)",
            textDecoration: isChecked ? "line-through" : "none",
            opacity: isChecked ? 0.45 : 1,
          }}
        >
          {action.title}
        </span>
        <button onClick={() => onMemoToggle(action.id)} className="text-xs" style={{ color: "var(--muted)" }}>
          memo
        </button>
      </div>
      {showMemo && (
        <input
          type="text"
          placeholder="메모 (선택)"
          value={log?.memo ?? ""}
          onChange={(e) => updateLogMemo(action.id, today, e.target.value)}
          className="mt-2 w-full rounded-lg p-2 text-sm outline-none"
          style={{ background: "var(--bg-wash)", color: "var(--text)" }}
        />
      )}
    </ThemeCard>
  );
};
