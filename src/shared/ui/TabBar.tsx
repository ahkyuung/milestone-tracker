"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TabIconToday, TabIconGarden, TabIconFlag, TabIconCal, TabIconBars } from "./TabIcons";

const TAB_ITEMS = [
  { id: "today", label: "오늘", href: "/", icon: TabIconToday },
  { id: "garden", label: "내 정원", href: "/garden", icon: TabIconGarden },
  { id: "milestone", label: "마일스톤", href: "/milestones", icon: TabIconFlag },
  { id: "calendar", label: "캘린더", href: "/calendar", icon: TabIconCal },
  { id: "stats", label: "통계", href: "/stats", icon: TabIconBars },
];

const resolveActiveTab = (pathname: string): string => {
  if (pathname === "/") return "today";
  if (pathname.startsWith("/garden")) return "garden";
  if (pathname.startsWith("/milestones")) return "milestone";
  if (pathname.startsWith("/calendar")) return "calendar";
  if (pathname.startsWith("/stats")) return "stats";
  return "";
};

export const TabBar = () => {
  const pathname = usePathname();
  const activeTab = resolveActiveTab(pathname);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-[env(safe-area-inset-bottom)]">
      <div
        className="pointer-events-none h-6"
        style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(245,237,208,0.85) 100%)",
        }}
      />
      <div
        className="mx-3 rounded-3xl px-1.5 pt-2 pb-1.5 flex justify-around"
        style={{
          background: "var(--surface)",
          boxShadow: "0 4px 14px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        {TAB_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeTab;
          const color = isActive ? "var(--accent)" : "var(--muted)";

          return (
            <Link
              key={item.id}
              href={item.href}
              className="relative flex flex-col items-center gap-0.5 min-w-[56px] px-1 py-1.5"
            >
              <Icon color={color} active={isActive} />
              <span
                className="text-[10px]"
                style={{
                  color,
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: "-0.1px",
                }}
              >
                {item.label}
              </span>
              {isActive && (
                <span
                  className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-[18px] h-0.5 rounded-sm"
                  style={{ background: "var(--accent)" }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
