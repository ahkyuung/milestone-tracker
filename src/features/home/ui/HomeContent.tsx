"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { Wobble } from "@/shared/ui/Wobble";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import { getToday } from "@/shared/lib/date";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

const VARIANTS: PlantVariant[] = ["a", "b"];
const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

const formatDateHandwritten = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
};

export const HomeContent = () => {
  const goals = useGoalStore((s) => s.goals);
  const getMilestonesByGoalId = useMilestoneStore((s) => s.getMilestonesByGoalId);
  const actions = useActionStore((s) => s.actions);
  const getLogByDate = useActionStore((s) => s.getLogByDate);
  const toggleLog = useActionStore((s) => s.toggleLog);
  const today = getToday();

  // Gather today's actions across all goals
  const todayActions = goals.flatMap((goal, gi) => {
    const milestones = getMilestonesByGoalId(goal.id);
    const currentMilestone = milestones.find((m) => !m.isCompleted);
    if (!currentMilestone) return [];
    const milestoneActions = actions.filter((a) => a.milestoneId === currentMilestone.id);
    return milestoneActions.map((action) => ({
      action,
      goal,
      variant: VARIANTS[gi % VARIANTS.length],
      log: getLogByDate(action.id, today),
    }));
  });

  const doneCount = todayActions.filter((a) => a.log?.completed).length;

  const checkAutoComplete = useMilestoneStore((s) => s.checkAutoComplete);

  const handleToggle = (actionId: string) => {
    toggleLog(actionId, today);
    const action = actions.find((a) => a.id === actionId);
    if (action) {
      checkAutoComplete(action.milestoneId);
    }
  };

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      {/* Header */}
      <div className="px-1.5 mb-4">
        <div className="font-[family-name:var(--font-accent)] text-[19px] font-semibold" style={{ color: "var(--accent-deep)" }}>
          {formatDateHandwritten(today)}
        </div>
        <h1 className="text-[25px] font-bold tracking-tight leading-tight" style={{ color: "var(--text)" }}>
          오늘의 정원
        </h1>
      </div>

      {/* Terrarium hero */}
      {goals.length > 0 && (
        <ThemeCard className="p-3 mb-4">
          <div
            className="rounded-[14px] h-[230px] relative overflow-hidden"
            style={{ background: "linear-gradient(180deg, var(--surface-soft) 0%, var(--bg-wash) 100%)" }}
          >
            {/* Sun */}
            <svg width="100" height="100" viewBox="0 0 100 100" className="absolute -top-4 -right-3 overflow-visible">
              <defs>
                <filter id="sun-soft"><feGaussianBlur stdDeviation="3" /></filter>
              </defs>
              <g filter="url(#sun-soft)">
                <circle cx="50" cy="50" r="40" fill="#f0c870" opacity={0.35} />
              </g>
              <circle cx="50" cy="50" r="28" fill="#f0c870" opacity={0.65} />
              <circle cx="50" cy="50" r="22" fill="none" stroke="var(--ink)" strokeWidth={0.6} opacity={0.35} />
            </svg>
            {/* Shelf */}
            <div className="absolute bottom-7 left-0 right-0 h-[3px]" style={{ background: "#8a6238" }} />
            <div className="absolute bottom-[26px] left-0 right-0 h-[0.5px]" style={{ background: "var(--ink)", opacity: 0.35 }} />
            <div className="absolute bottom-3.5 left-[22px] w-0.5 h-3.5" style={{ background: "#6a4624" }} />
            <div className="absolute bottom-3.5 right-[22px] w-0.5 h-3.5" style={{ background: "#6a4624" }} />
            {/* Plants */}
            {goals.slice(0, 2).map((goal, i) => (
              <div
                key={goal.id}
                className="absolute bottom-6"
                style={i === 0 ? { left: 22 } : { right: 22 }}
              >
                <PlantCreature
                  stage={Math.min(goal.creatureLevel, 4)}
                  size={140}
                  variant={VARIANTS[i % VARIANTS.length]}
                />
              </div>
            ))}
            {/* Labels */}
            {goals.slice(0, 2).map((goal, i) => (
              <div
                key={`label-${goal.id}`}
                className="absolute bottom-2 font-[family-name:var(--font-accent)] text-[16px] font-semibold"
                style={{
                  color: "var(--ink)",
                  ...(i === 0 ? { left: 42 } : { right: 42 }),
                }}
              >
                {goal.title.slice(0, 5)}
              </div>
            ))}
          </div>
          <div className="mt-3 px-1.5 flex justify-between items-center">
            <div>
              <div className="font-[family-name:var(--font-accent)] text-[15px]" style={{ color: "var(--muted)" }}>
                growing today
              </div>
              <div className="text-[13px] font-semibold -mt-0.5" style={{ color: "var(--text)" }}>
                {goals.length}개의 화분
              </div>
            </div>
            <Link
              href="/goals/new"
              className="rounded-full px-3 py-1.5 text-[11px] font-bold"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent-deep)",
                border: "0.5px solid color-mix(in srgb, var(--accent-deep) 33%, transparent)",
              }}
            >
              + 새 화분
            </Link>
          </div>
        </ThemeCard>
      )}

      {goals.length === 0 && (
        <ThemeCard className="p-8 text-center mb-4">
          <p className="text-sm" style={{ color: "var(--muted)" }}>아직 화분이 없습니다</p>
          <Link
            href="/goals/new"
            className="mt-3 inline-block rounded-full px-4 py-2 text-sm font-bold"
            style={{ background: "var(--accent)", color: "var(--on-accent)" }}
          >
            첫 번째 화분 만들기
          </Link>
        </ThemeCard>
      )}

      {/* Today's actions */}
      {todayActions.length > 0 && (
        <>
          <div className="flex items-baseline gap-2 px-1.5 mb-2 mt-2">
            <span className="text-[14px] font-bold" style={{ color: "var(--text)" }}>오늘 물 줄 차례</span>
            <Wobble width={42} />
            <span
              className="font-[family-name:var(--font-accent)] text-[16px] ml-auto"
              style={{ color: "var(--muted)" }}
            >
              {doneCount} of {todayActions.length} done
            </span>
          </div>
          <div className="flex flex-col gap-2 mb-4">
            {todayActions.map(({ action, goal, variant, log }) => {
              const isDone = log?.completed ?? false;
              return (
                <ThemeCard key={action.id} className="p-3 flex items-center gap-3">
                  <div className="w-[58px] h-[58px] shrink-0 flex items-end justify-center">
                    <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={56} variant={variant} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-[14px] font-semibold"
                      style={{
                        color: "var(--text)",
                        textDecoration: isDone ? "line-through" : "none",
                        opacity: isDone ? 0.45 : 1,
                      }}
                    >
                      {action.title}
                    </div>
                    <div className="font-[family-name:var(--font-accent)] text-[14px] mt-0.5" style={{ color: "var(--muted)" }}>
                      {goal.title}
                    </div>
                  </div>
                  {isDone ? (
                    <div className="font-[family-name:var(--font-accent)] text-[18px] font-bold" style={{ color: "var(--accent-deep)" }}>
                      +10cm
                    </div>
                  ) : (
                    <button
                      onClick={() => handleToggle(action.id)}
                      className="rounded-full px-3.5 py-[7px] text-[12px] font-bold"
                      style={{ background: "var(--accent)", color: "var(--on-accent)" }}
                    >
                      물주기
                    </button>
                  )}
                </ThemeCard>
              );
            })}
          </div>
        </>
      )}

      {/* This week at a glance */}
      <div className="px-1.5 mb-2">
        <span className="text-[14px] font-bold" style={{ color: "var(--text)" }}>이번 주 한눈에</span>
      </div>
      <ThemeCard className="p-3.5 mb-6">
        <div className="flex gap-1.5">
          {DAY_LABELS.map((d, i) => {
            const dayOfWeek = new Date().getDay();
            const mondayBased = (dayOfWeek + 6) % 7;
            const isToday = i === mondayBased;
            return (
              <div key={d} className="flex-1 text-center">
                <div className="font-[family-name:var(--font-accent)] text-[13px] mb-1" style={{ color: "var(--muted)" }}>
                  {d}
                </div>
                <div
                  className="rounded-[10px] py-2.5 flex flex-col items-center gap-1"
                  style={{
                    background: isToday ? "#f5dca8" : "var(--surface-soft)",
                    border: `0.5px solid ${isToday ? "color-mix(in srgb, var(--accent-deep) 13%, transparent)" : "color-mix(in srgb, var(--ink) 13%, transparent)"}`,
                  }}
                >
                  {goals.slice(0, 2).map((_, gi) => (
                    <div
                      key={gi}
                      className="w-[7px] h-[7px] rounded-full"
                      style={{
                        background: i <= mondayBased ? `var(--variant-${VARIANTS[gi]}-leaf)` : "transparent",
                        border: i <= mondayBased ? "none" : "0.5px solid color-mix(in srgb, var(--muted) 53%, transparent)",
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </ThemeCard>
    </main>
  );
};
