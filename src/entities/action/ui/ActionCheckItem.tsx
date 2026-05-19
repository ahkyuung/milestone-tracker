"use client";

import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";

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
    <div className="bg-white rounded-xl p-3 border border-gray-200">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(action.id, today)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isChecked ? "bg-indigo-500 border-indigo-500 text-white" : "border-gray-300"
          }`}
        >{isChecked && "✓"}</button>
        <span className={`flex-1 text-sm ${isChecked ? "line-through text-gray-400" : ""}`}>{action.title}</span>
        <button onClick={() => onMemoToggle(action.id)} className="text-xs text-gray-400 hover:text-gray-600">📝</button>
      </div>
      {showMemo && (
        <input
          type="text"
          placeholder="메모 (선택)"
          value={log?.memo ?? ""}
          onChange={(e) => updateLogMemo(action.id, today, e.target.value)}
          className="mt-2 w-full bg-gray-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
        />
      )}
    </div>
  );
};
