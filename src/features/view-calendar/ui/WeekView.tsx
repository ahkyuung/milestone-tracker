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
            <div className="text-xs text-gray-400 mb-1">{DAY_LABELS[i]}</div>
            <div className={`aspect-square flex items-center justify-center rounded-xl text-sm ${
              isCompleted ? "bg-indigo-500 text-white"
                : isToday ? "border-2 border-indigo-300 font-bold"
                : "text-gray-600"
            }`}>{day}</div>
          </div>
        );
      })}
    </div>
  );
};
