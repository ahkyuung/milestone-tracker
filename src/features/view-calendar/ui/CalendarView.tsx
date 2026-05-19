"use client";

import { SegmentedControl } from "@/shared/ui/SegmentedControl";
import { useCalendar } from "../model/useCalendar";
import { MonthView } from "./MonthView";
import { WeekView } from "./WeekView";
import type { Action } from "@/shared/types";

interface CalendarViewProps {
  actions: Action[];
}

const CALENDAR_OPTIONS = [
  { value: "month" as const, label: "월간" },
  { value: "week" as const, label: "주간" },
];

export const CalendarView = ({ actions }: CalendarViewProps) => {
  const { mode, setMode, currentDate, dates, completedDates, goToPrev, goToNext, firstDayOfMonth } = useCalendar(actions);

  const monthLabel = `${currentDate.getFullYear()}년 ${currentDate.getMonth() + 1}월`;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-sm">캘린더</h3>
        <SegmentedControl options={CALENDAR_OPTIONS} selected={mode} onChange={setMode} />
      </div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={goToPrev} className="text-gray-400 hover:text-gray-600 px-2">‹</button>
        <span className="text-sm font-medium">{monthLabel}</span>
        <button onClick={goToNext} className="text-gray-400 hover:text-gray-600 px-2">›</button>
      </div>
      {mode === "month" ? (
        <MonthView dates={dates} completedDates={completedDates} firstDayOffset={firstDayOfMonth} />
      ) : (
        <WeekView dates={dates} completedDates={completedDates} />
      )}
    </div>
  );
};
