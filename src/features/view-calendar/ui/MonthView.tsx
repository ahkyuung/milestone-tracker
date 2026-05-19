"use client";

import { getToday } from "@/shared/lib/date";

interface MonthViewProps {
  dates: string[];
  completedDates: Set<string>;
  firstDayOffset: number;
}

const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export const MonthView = ({ dates, completedDates, firstDayOffset }: MonthViewProps) => {
  const today = getToday();

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs text-gray-400 py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {dates.map((date) => {
          const day = parseInt(date.split("-")[2]);
          const isCompleted = completedDates.has(date);
          const isToday = date === today;
          return (
            <div key={date} className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
              isCompleted ? "bg-indigo-500 text-white"
                : isToday ? "border-2 border-indigo-300 font-bold"
                : "text-gray-600"
            }`}>{day}</div>
          );
        })}
      </div>
    </div>
  );
};
