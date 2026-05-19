"use client";

import { getToday } from "@/shared/lib/date";

interface WeekViewProps {
  dates: string[];
  completedDates: Set<string>;
}

const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export const WeekView = ({ dates, completedDates }: WeekViewProps) => {
  const today = getToday();

  return (
    <div className="flex gap-2">
      {dates.map((date, i) => {
        const day = parseInt(date.split("-")[2]);
        const isCompleted = completedDates.has(date);
        const isToday = date === today;
        return (
          <div key={date} className="flex-1 text-center">
            <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>{DAY_LABELS[i]}</div>
            <div
              className="aspect-square flex items-center justify-center rounded-xl text-sm font-semibold"
              style={{
                background: isCompleted ? "var(--accent)" : "transparent",
                color: isCompleted ? "var(--on-accent)" : isToday ? "var(--text)" : "var(--muted)",
                border: isToday ? "2px solid var(--text)" : "none",
              }}
            >
              {day}
            </div>
          </div>
        );
      })}
    </div>
  );
};
