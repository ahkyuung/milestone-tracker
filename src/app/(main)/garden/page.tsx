"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { GoalCard } from "@/entities/goal/ui/GoalCard";
import { Wobble } from "@/shared/ui/Wobble";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

const VARIANTS: PlantVariant[] = ["a", "b"];

const GardenPage = () => {
  const goals = useGoalStore((s) => s.goals);

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="flex items-center justify-between px-1.5 mb-4">
        <div>
          <h1 className="text-[25px] font-bold tracking-tight leading-tight" style={{ color: "var(--text)" }}>
            내 정원
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="font-[family-name:var(--font-accent)] text-[16px]" style={{ color: "var(--muted)" }}>
              {goals.length} plants growing
            </span>
            <Wobble width={36} />
          </div>
        </div>
        <Link
          href="/goals/new"
          className="rounded-full px-3.5 py-2 text-[12px] font-bold"
          style={{ background: "var(--accent)", color: "var(--on-accent)" }}
        >
          + 새 화분
        </Link>
      </div>

      {goals.length === 0 ? (
        <ThemeCard className="p-10 text-center">
          <p className="text-sm font-medium mb-1" style={{ color: "var(--text)" }}>아직 화분이 없습니다</p>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>목표를 만들고 식물을 키워보세요</p>
          <Link
            href="/goals/new"
            className="inline-block rounded-full px-5 py-2.5 text-sm font-bold"
            style={{ background: "var(--accent)", color: "var(--on-accent)" }}
          >
            첫 번째 화분 만들기
          </Link>
        </ThemeCard>
      ) : (
        <div className="flex flex-col gap-3">
          {goals.map((goal, i) => (
            <GoalCard key={goal.id} goal={goal} variant={VARIANTS[i % VARIANTS.length]} />
          ))}
        </div>
      )}
    </main>
  );
};

export default GardenPage;
