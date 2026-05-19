"use client";

import { useState, useMemo } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { Wobble } from "@/shared/ui/Wobble";
import { getToday, getWeekDates } from "@/shared/lib/date";
import { format } from "date-fns";

const CalendarPage = () => {
  const goals = useGoalStore((s) => s.goals);
  const getMilestonesByGoalId = useMilestoneStore((s) => s.getMilestonesByGoalId);
  const actions = useActionStore((s) => s.actions);
  const logs = useActionStore((s) => s.logs);
  const [filter, setFilter] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const today = getToday();

  // Filter actions by goal
  const filteredActionIds = useMemo(() => {
    if (filter === "all") return new Set(actions.map((a) => a.id));
    const milestones = getMilestonesByGoalId(filter);
    const milestoneIds = new Set(milestones.map((m) => m.id));
    return new Set(actions.filter((a) => milestoneIds.has(a.milestoneId)).map((a) => a.id));
  }, [filter, actions, getMilestonesByGoalId]);

  // Build completed dates map
  const completedDatesMap = useMemo(() => {
    const map = new Map<string, number>();
    logs.forEach((log) => {
      if (log.completed && filteredActionIds.has(log.actionId)) {
        map.set(log.date, (map.get(log.date) ?? 0) + 1);
      }
    });
    return map;
  }, [logs, filteredActionIds]);

  // Stats
  const weekDates = getWeekDates(new Date());
  const weekCompletions = weekDates.reduce((sum, d) => sum + (completedDatesMap.get(d) ?? 0), 0);

  const streak = useMemo(() => {
    let count = 0;
    const d = new Date();
    while (true) {
      const dateStr = format(d, "yyyy-MM-dd");
      if (completedDatesMap.has(dateStr)) {
        count++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [completedDatesMap]);

  const totalCompleted = logs.filter((l) => l.completed && filteredActionIds.has(l.actionId)).length;
  const totalLogs = logs.filter((l) => filteredActionIds.has(l.actionId)).length;
  const completionRate = totalLogs > 0 ? Math.round((totalCompleted / totalLogs) * 100) : 0;

  // Selected date actions
  const selectedDateActions = useMemo(() => {
    if (!selectedDate) return [];
    return logs
      .filter((l) => l.date === selectedDate && filteredActionIds.has(l.actionId))
      .map((log) => {
        const action = actions.find((a) => a.id === log.actionId);
        return { log, action };
      })
      .filter((item) => item.action);
  }, [selectedDate, logs, filteredActionIds, actions]);

  const handleDateClick = (value: Date) => {
    setSelectedDate(format(value, "yyyy-MM-dd"));
  };

  const tileContent = ({ date }: { date: Date }) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const count = completedDatesMap.get(dateStr) ?? 0;
    if (count === 0) return null;
    return (
      <div className="flex justify-center gap-0.5 mt-0.5">
        {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
          <div
            key={i}
            className="w-[5px] h-[5px] rounded-full"
            style={{ background: "var(--accent)" }}
          />
        ))}
      </div>
    );
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const dateStr = format(date, "yyyy-MM-dd");
    if (dateStr === selectedDate) return "calendar-selected";
    if (completedDatesMap.has(dateStr)) return "calendar-completed";
    if (dateStr === today) return "calendar-today";
    return "";
  };

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="px-1.5 mb-4">
        <h1 className="text-[25px] font-bold tracking-tight leading-tight" style={{ color: "var(--text)" }}>
          캘린더
        </h1>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-[family-name:var(--font-accent)] text-[16px]" style={{ color: "var(--muted)" }}>
            calendar
          </span>
          <Wobble width={36} />
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 px-1.5 mb-4 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setFilter("all")}
          className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
          style={{
            background: filter === "all" ? "var(--accent)" : "var(--accent-soft)",
            color: filter === "all" ? "var(--on-accent)" : "var(--accent-deep)",
          }}
        >
          전체
        </button>
        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => setFilter(goal.id)}
            className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
            style={{
              background: filter === goal.id ? "var(--accent)" : "var(--accent-soft)",
              color: filter === goal.id ? "var(--on-accent)" : "var(--accent-deep)",
            }}
          >
            {goal.title}
          </button>
        ))}
      </div>

      {/* react-calendar */}
      <ThemeCard className="p-3 mb-4">
        <Calendar
          locale="ko-KR"
          calendarType="iso8601"
          onClickDay={handleDateClick}
          tileContent={tileContent}
          tileClassName={tileClassName}
          formatDay={(_locale, date) => date.getDate().toString()}
          prev2Label={null}
          next2Label={null}
        />
      </ThemeCard>

      {/* Stats row */}
      <div className="flex gap-2 mb-4">
        <ThemeCard className="flex-1 p-3 text-center">
          <div className="font-[family-name:var(--font-accent)] text-[22px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {weekCompletions}
          </div>
          <div className="text-[11px] font-medium" style={{ color: "var(--muted)" }}>이번 주</div>
        </ThemeCard>
        <ThemeCard className="flex-1 p-3 text-center">
          <div className="font-[family-name:var(--font-accent)] text-[22px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {streak}일
          </div>
          <div className="text-[11px] font-medium" style={{ color: "var(--muted)" }}>연속</div>
        </ThemeCard>
        <ThemeCard className="flex-1 p-3 text-center">
          <div className="font-[family-name:var(--font-accent)] text-[22px] font-bold" style={{ color: "var(--accent-deep)" }}>
            {completionRate}%
          </div>
          <div className="text-[11px] font-medium" style={{ color: "var(--muted)" }}>달성률</div>
        </ThemeCard>
      </div>

      {/* Selected date detail */}
      {selectedDate && (
        <div className="mb-6">
          <div className="px-1.5 mb-2">
            <span className="text-[14px] font-bold" style={{ color: "var(--text)" }}>
              {selectedDate.replace(/-/g, ".")}
            </span>
          </div>
          {selectedDateActions.length === 0 ? (
            <ThemeCard className="p-4 text-center">
              <p className="text-sm" style={{ color: "var(--muted)" }}>기록이 없습니다</p>
            </ThemeCard>
          ) : (
            <div className="flex flex-col gap-2">
              {selectedDateActions.map(({ log, action }) => (
                <ThemeCard key={log.id} className="p-3 flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                    style={{
                      background: log.completed ? "var(--accent)" : "var(--miss-bg)",
                      color: log.completed ? "var(--on-accent)" : "var(--miss)",
                    }}
                  >
                    {log.completed ? "✓" : "✗"}
                  </div>
                  <span className="text-sm flex-1" style={{ color: "var(--text)" }}>{action!.title}</span>
                  {log.memo && (
                    <span className="text-xs" style={{ color: "var(--muted)" }}>{log.memo}</span>
                  )}
                </ThemeCard>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
};

export default CalendarPage;
