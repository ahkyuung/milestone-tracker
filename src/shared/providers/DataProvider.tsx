"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider = ({ children }: DataProviderProps) => {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        await Promise.all([
          useGoalStore.getState().init(),
          useMilestoneStore.getState().init(),
          useActionStore.getState().init(),
        ]);
        setReady(true);
      } catch {
        setError(true);
      }
    };
    init();
  }, []);

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center">
        <div>
          <p className="text-sm font-medium mb-1" style={{ color: "var(--text)" }}>서버에 연결할 수 없습니다</p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>json-server가 실행 중인지 확인하세요</p>
          <code className="block mt-2 text-xs p-2 rounded-lg" style={{ background: "var(--bg-wash)", color: "var(--accent-deep)" }}>
            yarn api
          </code>
        </div>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="font-[family-name:var(--font-accent)] text-[18px]" style={{ color: "var(--muted)" }}>
          loading...
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
