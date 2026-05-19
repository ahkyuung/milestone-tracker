"use client";

import { useState, useMemo } from "react";
import { getMonthDates, getWeekDates } from "@/shared/lib/date";
import { startOfMonth } from "date-fns";
import { useActionStore } from "@/entities/action/model/store";
import type { Action } from "@/shared/types";

export type CalendarMode = "month" | "week";

export const useCalendar = (actions: Action[]) => {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const logs = useActionStore((s) => s.logs);

  const actionIds = useMemo(() => actions.map((a) => a.id), [actions]);

  const dates = useMemo(() => {
    if (mode === "month") {
      return getMonthDates(currentDate.getFullYear(), currentDate.getMonth() + 1);
    }
    return getWeekDates(currentDate);
  }, [mode, currentDate]);

  const completedDates = useMemo(() => {
    const set = new Set<string>();
    logs.forEach((log) => {
      if (log.completed && actionIds.includes(log.actionId)) {
        set.add(log.date);
      }
    });
    return set;
  }, [logs, actionIds]);

  const goToPrev = () => {
    const next = new Date(currentDate);
    if (mode === "month") {
      next.setMonth(next.getMonth() - 1);
    } else {
      next.setDate(next.getDate() - 7);
    }
    setCurrentDate(next);
  };

  const goToNext = () => {
    const next = new Date(currentDate);
    if (mode === "month") {
      next.setMonth(next.getMonth() + 1);
    } else {
      next.setDate(next.getDate() + 7);
    }
    setCurrentDate(next);
  };

  const firstDayOfMonth = useMemo(() => {
    if (mode !== "month") return 0;
    const d = startOfMonth(new Date(currentDate.getFullYear(), currentDate.getMonth()));
    return (d.getDay() + 6) % 7; // Monday-based
  }, [mode, currentDate]);

  return { mode, setMode, currentDate, dates, completedDates, goToPrev, goToNext, firstDayOfMonth };
};
