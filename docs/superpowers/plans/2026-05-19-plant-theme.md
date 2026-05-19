# Plant Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply Plant concept visual design with a theme-swappable architecture (CSS variables + font vars + illustration component separation).

**Architecture:** CSS custom properties define all colors/fonts in `:root`. A `ThemeCard` component renders the PCard style using these variables. Tab bar and page routing are theme-agnostic, referencing CSS vars. Creature illustrations live in theme-specific files (`PlantCreature.tsx`) separate from growth logic. Later themes override `:root` vars via `[data-theme]` selectors and swap illustration components.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, `next/font/google` for IBM Plex Sans KR + Caveat, inline SVG for illustrations.

**Important:** Another agent is working on Task 8 (Creature Growth logic). Do NOT modify:
- `src/entities/creature/ui/CreatureDisplay.tsx` (Task 8 may be editing this)
- Growth logic in `GoalDetailContent.tsx` (the `handleActionToggle` function)
- `src/entities/goal/model/store.ts` creature level logic

You CAN create new illustration files and use them directly in new screens.

---

### Task 1: Theme Foundation — CSS Variables + Fonts

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace globals.css with Plant theme tokens**

Replace the entire `src/app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --bg: #f5edd0;
  --bg-wash: #ede2bd;
  --surface: #fbf5dd;
  --surface-soft: #f7eec8;
  --ink: #5a4720;
  --ink-soft: #7a6240;
  --text: #3a2e15;
  --text-soft: #6a5a3a;
  --muted: #a89674;
  --accent: #7a8c4a;
  --accent-deep: #566a32;
  --accent-soft: #dde0c0;
  --on-accent: #fbf5dd;
  --track: #e2d4a8;
  --miss: #a87a4a;
  --miss-bg: rgba(168, 122, 74, 0.16);

  --variant-a-pot: #b06a44;
  --variant-a-pot-deep: #7a3e1a;
  --variant-a-leaf: #6a8a3e;
  --variant-a-leaf-deep: #3a541e;
  --variant-a-leaf-light: #a8c878;
  --variant-a-bloom: #c46834;

  --variant-b-pot: #6e8a96;
  --variant-b-pot-deep: #3e5868;
  --variant-b-leaf: #8a9a48;
  --variant-b-leaf-deep: #566630;
  --variant-b-leaf-light: #bccc7a;
  --variant-b-bloom: #c8a838;
}

@theme inline {
  --color-bg: var(--bg);
  --color-bg-wash: var(--bg-wash);
  --color-surface: var(--surface);
  --color-surface-soft: var(--surface-soft);
  --color-ink: var(--ink);
  --color-ink-soft: var(--ink-soft);
  --color-text: var(--text);
  --color-text-soft: var(--text-soft);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --color-accent-deep: var(--accent-deep);
  --color-accent-soft: var(--accent-soft);
  --color-on-accent: var(--on-accent);
  --color-track: var(--track);
  --color-miss: var(--miss);
  --font-body: var(--font-ibm-plex-sans-kr);
  --font-accent: var(--font-caveat);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body), sans-serif;
}
```

- [ ] **Step 2: Update layout.tsx — swap fonts to IBM Plex Sans KR + Caveat**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_KR, Caveat } from "next/font/google";
import "./globals.css";

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  variable: "--font-ibm-plex-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Milestone Tracker",
  description: "목표에 대한 마일스톤 트래커",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#f5edd0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html
      lang="ko"
      className={`${ibmPlexSansKr.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
};

export default RootLayout;
```

- [ ] **Step 3: Verify dev server starts without errors**

Run: `yarn dev` (check no font/CSS errors in terminal)

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: add Plant theme CSS variables and font setup"
```

---

### Task 2: ThemeCard Component

**Files:**
- Create: `src/shared/ui/ThemeCard.tsx`

- [ ] **Step 1: Create ThemeCard with PCard styling**

```tsx
import type { ReactNode } from "react";

interface ThemeCardProps {
  children: ReactNode;
  className?: string;
  soft?: boolean;
}

export const ThemeCard = ({ children, className = "", soft = false }: ThemeCardProps) => {
  const uid = `pc-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <div
      className={`relative overflow-hidden rounded-[18px] ${className}`}
      style={{
        background: soft
          ? "radial-gradient(ellipse at 18% 12%, var(--surface) 0%, var(--surface-soft) 100%)"
          : "radial-gradient(ellipse at 18% 12%, #fdf8e0 0%, var(--surface) 70%, var(--surface-soft) 100%)",
        border: "0.5px solid color-mix(in srgb, var(--ink) 10%, transparent)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.55), 0 1px 1px rgba(58,47,28,0.03), 0 6px 14px rgba(58,47,28,0.06)",
      }}
    >
      {/* watercolor stain lower-right */}
      <svg
        className="absolute -bottom-0.5 -right-0.5 pointer-events-none opacity-50"
        width="34"
        height="34"
        viewBox="0 0 34 34"
      >
        <defs>
          <filter id={`${uid}-blur`}>
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <g filter={`url(#${uid}-blur)`}>
          <ellipse cx="22" cy="22" rx="14" ry="10" fill="var(--accent-soft)" opacity="0.6" />
        </g>
      </svg>
      {/* pencil tick top-left */}
      <svg
        className="absolute top-1 left-1.5 pointer-events-none opacity-18"
        width="14"
        height="14"
        viewBox="0 0 14 14"
      >
        <path
          d="M 1 4 Q 4 2, 7 4 T 13 4"
          stroke="var(--ink)"
          strokeWidth="0.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="relative z-[1]">{children}</div>
    </div>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add src/shared/ui/ThemeCard.tsx
git commit -m "feat: add ThemeCard component with PCard watercolor styling"
```

---

### Task 3: Tab Bar Component + Page Routes

**Files:**
- Create: `src/shared/ui/TabBar.tsx`
- Create: `src/shared/ui/TabIcons.tsx`
- Modify: `src/app/(main)/layout.tsx`
- Create: `src/app/(main)/garden/page.tsx`
- Create: `src/app/(main)/milestones/page.tsx`
- Create: `src/app/(main)/calendar/page.tsx`
- Create: `src/app/(main)/stats/page.tsx`

- [ ] **Step 1: Create TabIcons — 5 SVG line icons**

Create `src/shared/ui/TabIcons.tsx`:

```tsx
interface IconProps {
  color: string;
  active: boolean;
}

export const TabIconToday = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="4.5" stroke={color} strokeWidth="1.5" fill={active ? color : "none"} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const x1 = 11 + Math.cos(rad) * 7.5;
      const y1 = 11 + Math.sin(rad) * 7.5;
      const x2 = 11 + Math.cos(rad) * 9.5;
      const y2 = 11 + Math.sin(rad) * 9.5;
      return (
        <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      );
    })}
  </svg>
);

export const TabIconGarden = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 12 C 6 10, 5 6, 6 4 C 9 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M11 12 C 16 10, 17 6, 16 4 C 13 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
    <line x1="11" y1="12" x2="11" y2="16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M5 16 L 17 16 L 15.5 19 L 6.5 19 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const TabIconFlag = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 3 L 5 20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5 3 L 17 3 L 14.5 7 L 17 11 L 5 11 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const TabIconCal = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="3" y="5" width="16" height="14" rx="2" stroke={color} strokeWidth="1.5" fill={active ? color : "none"} />
    <line x1="3" y1="9" x2="19" y2="9" stroke={active ? "#fff" : color} strokeWidth="1.5" />
    <line x1="7" y1="3" x2="7" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="15" y1="3" x2="15" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {active && <circle cx="11" cy="14" r="2" fill="#fff" />}
  </svg>
);

export const TabIconBars = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="4" y="12" width="3" height="6" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
    <rect x="9.5" y="8" width="3" height="10" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
    <rect x="15" y="4" width="3" height="14" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
  </svg>
);
```

- [ ] **Step 2: Create TabBar component**

Create `src/shared/ui/TabBar.tsx`:

```tsx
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
          const color = isActive
            ? "var(--accent)"
            : "var(--muted)";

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
```

- [ ] **Step 3: Update main layout with TabBar + theme background**

Replace `src/app/(main)/layout.tsx`:

```tsx
import { TabBar } from "@/shared/ui/TabBar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-full max-w-lg mx-auto w-full pb-28">
      {children}
      <TabBar />
    </div>
  );
};

export default MainLayout;
```

- [ ] **Step 4: Create placeholder pages for new routes**

Create `src/app/(main)/garden/page.tsx`:
```tsx
const GardenPage = () => {
  return (
    <main className="flex-1 p-4">
      <p className="text-text-soft">내 정원 (구현 예정)</p>
    </main>
  );
};

export default GardenPage;
```

Create `src/app/(main)/milestones/page.tsx`:
```tsx
const MilestonesPage = () => {
  return (
    <main className="flex-1 p-4">
      <p className="text-text-soft">마일스톤 (구현 예정)</p>
    </main>
  );
};

export default MilestonesPage;
```

Create `src/app/(main)/calendar/page.tsx`:
```tsx
const CalendarPage = () => {
  return (
    <main className="flex-1 p-4">
      <p className="text-text-soft">캘린더 (구현 예정)</p>
    </main>
  );
};

export default CalendarPage;
```

Create `src/app/(main)/stats/page.tsx`:
```tsx
const StatsPage = () => {
  return (
    <main className="flex-1 p-4">
      <p className="text-text-soft">통계 (구현 예정)</p>
    </main>
  );
};

export default StatsPage;
```

- [ ] **Step 5: Verify all routes render and tab bar navigates**

Run: `yarn dev`, visit `http://localhost:3000`, click each tab.

- [ ] **Step 6: Commit**

```bash
git add src/shared/ui/TabBar.tsx src/shared/ui/TabIcons.tsx src/app/\(main\)/layout.tsx src/app/\(main\)/garden/page.tsx src/app/\(main\)/milestones/page.tsx src/app/\(main\)/calendar/page.tsx src/app/\(main\)/stats/page.tsx
git commit -m "feat: add tab bar with 5-tab navigation and page routes"
```

---

### Task 4: Plant SVG Illustrations

**Files:**
- Create: `src/entities/creature/ui/plant/Leaf.tsx`
- Create: `src/entities/creature/ui/plant/PotSvg.tsx`
- Create: `src/entities/creature/ui/plant/Bloom.tsx`
- Create: `src/entities/creature/ui/plant/PlantCreature.tsx`
- Create: `src/entities/creature/ui/plant/variants.ts`

- [ ] **Step 1: Create variant color definitions**

Create `src/entities/creature/ui/plant/variants.ts`:

```ts
export const PLANT_VARIANTS = {
  a: {
    pot: "#b06a44",
    potDeep: "#7a3e1a",
    leaf: "#6a8a3e",
    leafDeep: "#3a541e",
    leafLight: "#a8c878",
    bloom: "#c46834",
  },
  b: {
    pot: "#6e8a96",
    potDeep: "#3e5868",
    leaf: "#8a9a48",
    leafDeep: "#566630",
    leafLight: "#bccc7a",
    bloom: "#c8a838",
  },
} as const;

export type PlantVariant = keyof typeof PLANT_VARIANTS;
```

- [ ] **Step 2: Create Leaf SVG component**

Create `src/entities/creature/ui/plant/Leaf.tsx`:

```tsx
import { useId } from "react";

interface LeafProps {
  color: string;
  deep: string;
  ink?: string;
  size?: number;
  rotate?: number;
  mirror?: boolean;
  className?: string;
}

export const Leaf = ({ color, deep, ink = "#5a4720", size = 40, rotate = 0, mirror = false, className }: LeafProps) => {
  const uid = useId();
  const h = size * 1.7;
  const leafShape = "M20 62 C 7 46 6 22 20 4 C 34 22 33 46 20 62 Z";

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 40 68"
      className={className}
      style={{
        transform: `rotate(${rotate}deg) ${mirror ? "scaleX(-1)" : ""}`,
        transformOrigin: "bottom center",
        overflow: "visible",
      }}
    >
      <defs>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <radialGradient id={`${uid}-light`} cx="0.32" cy="0.25" r="0.6">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="60%" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* outer watercolor bleed */}
      <g filter={`url(#${uid}-soft)`}>
        <path d="M20 65 C 2 46 1 18 20 0 C 39 18 38 46 20 65 Z" fill={color} opacity={0.13} />
      </g>
      {/* secondary wash */}
      <path d="M20 64 C 4 46 3 20 20 2 C 37 20 36 46 20 64 Z" fill={color} opacity={0.22} />
      {/* main pigment */}
      <path d={leafShape} fill={color} opacity={0.6} />
      {/* concentrated pigment at base */}
      <path d="M20 62 C 12 56 11 46 14 36 C 17 32 23 32 26 36 C 29 46 28 56 20 62 Z" fill={deep} opacity={0.4} />
      {/* highlight wash */}
      <ellipse cx="14" cy="22" rx="9" ry="14" fill={`url(#${uid}-light)`} />
      {/* ink contour */}
      <path d={leafShape} fill="none" stroke={ink} strokeWidth={0.6} strokeLinejoin="round" strokeLinecap="round" opacity={0.55} />
      {/* center vein */}
      <path d="M20 60 C 17 46 18 28 20 7" stroke={ink} strokeWidth={0.55} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* side veins */}
      <path d="M18 22 C 14 21 11 19 8 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M17 34 C 13 33 10 32 8 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M18 46 C 14 45 12 44 10 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
      <path d="M22 22 C 26 21 29 19 32 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M23 34 C 27 33 30 32 32 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M22 46 C 26 45 28 44 30 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
    </svg>
  );
};
```

- [ ] **Step 3: Create PotSvg component**

Create `src/entities/creature/ui/plant/PotSvg.tsx`:

```tsx
import { useId } from "react";
import { PLANT_VARIANTS, type PlantVariant } from "./variants";

interface PotSvgProps {
  variant: PlantVariant;
  size?: number;
}

export const PotSvg = ({ variant, size = 110 }: PotSvgProps) => {
  const V = PLANT_VARIANTS[variant];
  const ink = "#5a4720";
  const uid = useId();

  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 110 80" style={{ overflow: "visible" }}>
      <defs>
        <filter id={`${uid}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
      </defs>
      {/* outer wash */}
      <g filter={`url(#${uid}-soft)`}>
        <path d="M11 18 L 99 18 L 89 76 L 21 76 Z" fill={V.pot} opacity={0.18} />
      </g>
      {/* main fill */}
      <path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill={V.pot} opacity={0.78} />
      {/* darker shade */}
      <path d="M55 20 L 96 20 L 86 73 L 55 73 Z" fill={V.potDeep} opacity={0.18} />
      {/* bottom pool */}
      <path d="M24 60 L 86 60 L 86 73 L 24 73 Z" fill={V.potDeep} opacity={0.28} />
      {/* highlight */}
      <path d="M18 24 L 38 24 L 36 60 L 22 60 Z" fill="#fff" opacity={0.22} />
      {/* ink outline */}
      <path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill="none" stroke={ink} strokeWidth={0.7} strokeLinejoin="round" opacity={0.6} />
      {/* rim */}
      <ellipse cx="55" cy="20" rx="42" ry="4" fill="none" stroke={ink} strokeWidth={0.7} opacity={0.6} />
      <ellipse cx="55" cy="20" rx="42" ry="4" fill={V.pot} opacity={0.4} />
      {/* cross-hatch shadow */}
      <g opacity={0.18}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={66 + i * 4} y1={26 + i * 0.5} x2={78 + i * 2} y2={68 + i * 0.5} stroke={ink} strokeWidth={0.4} />
        ))}
      </g>
      {/* soil */}
      <ellipse cx="55" cy="20" rx="36" ry="2.5" fill="#3a2810" opacity={0.85} />
      {[
        { x: 30, y: 19.5 }, { x: 40, y: 20.5 }, { x: 50, y: 19 },
        { x: 60, y: 20.5 }, { x: 70, y: 19.5 }, { x: 80, y: 20.5 },
      ].map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={0.5} fill="#1a1208" opacity={0.6} />
      ))}
    </svg>
  );
};
```

- [ ] **Step 4: Create Bloom component**

Create `src/entities/creature/ui/plant/Bloom.tsx`:

```tsx
import { useId } from "react";

interface BloomProps {
  color: string;
  ink?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const Bloom = ({ color, ink = "#5a4720", size = 14, className, style }: BloomProps) => {
  const uid = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} style={{ overflow: "visible", ...style }}>
      <defs>
        <filter id={`${uid}-soft`}>
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-soft)`}>
        <circle cx="8" cy="8" r="6" fill={color} opacity={0.25} />
      </g>
      <circle cx="8" cy="8" r="4.5" fill={color} opacity={0.7} />
      <circle cx="8" cy="8" r="4" fill="none" stroke={ink} strokeWidth={0.55} opacity={0.6} />
      <circle cx="8" cy="8" r="1.2" fill={ink} opacity={0.8} />
    </svg>
  );
};
```

- [ ] **Step 5: Create PlantCreature composite component**

Create `src/entities/creature/ui/plant/PlantCreature.tsx`:

```tsx
import { PLANT_VARIANTS, type PlantVariant } from "./variants";
import { Leaf } from "./Leaf";
import { PotSvg } from "./PotSvg";
import { Bloom } from "./Bloom";

interface PlantCreatureProps {
  stage?: number;
  size?: number;
  variant?: PlantVariant;
}

export const PlantCreature = ({ stage = 4, size = 200, variant = "a" }: PlantCreatureProps) => {
  const V = PLANT_VARIANTS[variant];
  const potSize = size * 0.62;
  const leafSize = size * (0.18 + stage * 0.04);
  const stemBase = size * 0.08 + potSize * 0.05;

  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      {/* ground shadow */}
      <div
        style={{
          position: "absolute",
          bottom: size * 0.06,
          left: "50%",
          width: size * 0.65,
          height: 5,
          borderRadius: "50%",
          background: "rgba(58,47,28,0.14)",
          transform: "translateX(-50%)",
          filter: "blur(3px)",
        }}
      />
      {/* pot */}
      <div style={{ position: "absolute", bottom: size * 0.08, left: "50%", transform: "translateX(-50%)" }}>
        <PotSvg variant={variant} size={potSize} />
      </div>
      {/* leaves */}
      {stage >= 1 && (
        <div
          style={{
            position: "absolute",
            bottom: stemBase,
            left: "50%",
            transform: "translateX(-50%)",
            width: size,
            height: size,
            pointerEvents: "none",
          }}
        >
          {stage >= 3 && (
            <>
              <div style={{ position: "absolute", bottom: 0, left: `calc(50% - ${leafSize * 0.42 + 22}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={-46} />
              </div>
              <div style={{ position: "absolute", bottom: 0, right: `calc(50% - ${leafSize * 0.42 + 22}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={46} mirror />
              </div>
            </>
          )}
          {stage >= 2 && (
            <>
              <div style={{ position: "absolute", bottom: 0, left: `calc(50% - ${leafSize * 0.42 + 4}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={-20} />
              </div>
              <div style={{ position: "absolute", bottom: 0, right: `calc(50% - ${leafSize * 0.42 + 4}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={20} mirror />
              </div>
            </>
          )}
          {/* center leaf */}
          <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", transformOrigin: "bottom center" }}>
            <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * (stage >= 2 ? 1.05 : 0.85)} />
          </div>
          {/* blooms */}
          {stage >= 4 && (
            <>
              <Bloom
                color={V.bloom}
                size={14}
                style={{ position: "absolute", bottom: leafSize * 1.5, left: "50%", transform: "translateX(-150%)" }}
              />
              <Bloom
                color={V.bloom}
                size={16}
                style={{ position: "absolute", bottom: leafSize * 1.4, left: "50%", transform: "translateX(40%)" }}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};
```

- [ ] **Step 6: Commit**

```bash
git add src/entities/creature/ui/plant/
git commit -m "feat: add Plant SVG illustrations (Leaf, Pot, Bloom, PlantCreature)"
```

---

### Task 5: Decorative Components (Wobble)

**Files:**
- Create: `src/shared/ui/Wobble.tsx`

- [ ] **Step 1: Create Wobble underline component**

Create `src/shared/ui/Wobble.tsx`:

```tsx
interface WobbleProps {
  width?: number;
  color?: string;
  strokeWidth?: number;
}

export const Wobble = ({ width = 60, color = "var(--accent-deep)", strokeWidth = 0.8 }: WobbleProps) => (
  <svg width={width} height="6" viewBox={`0 0 ${width} 6`} className="block overflow-visible">
    <path
      d={`M 2 3 Q ${width * 0.18} 0.8, ${width * 0.35} 3 T ${width * 0.65} 3 T ${width - 2} 3`}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      opacity={0.7}
    />
  </svg>
);
```

- [ ] **Step 2: Commit**

```bash
git add src/shared/ui/Wobble.tsx
git commit -m "feat: add Wobble decorative underline component"
```

---

### Task 6: Restyle Home → Today Screen (오늘의 정원)

**Files:**
- Modify: `src/features/home/ui/HomeContent.tsx`

The Today screen is the main landing page showing: greeting, terrarium hero card, today's action items, and this-week-at-a-glance. This replaces the current "내 목표" goal list.

- [ ] **Step 1: Rewrite HomeContent with Plant Today design**

Replace `src/features/home/ui/HomeContent.tsx`:

```tsx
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

  const handleToggle = (actionId: string) => {
    toggleLog(actionId, today);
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
                      +10cm ✓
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
```

- [ ] **Step 2: Verify Today screen renders**

Run: `yarn dev`, visit `http://localhost:3000`.

- [ ] **Step 3: Commit**

```bash
git add src/features/home/ui/HomeContent.tsx
git commit -m "feat: restyle Today screen with Plant theme"
```

---

### Task 7: Restyle Goal Creation Wizard

**Files:**
- Modify: `src/features/create-goal/ui/WizardStepGoal.tsx`
- Modify: `src/features/create-goal/ui/WizardStepMilestone.tsx`
- Modify: `src/features/create-goal/ui/WizardStepAction.tsx`
- Modify: `src/features/create-goal/ui/WizardStepComplete.tsx`
- Modify: `src/features/create-goal/ui/WizardHistory.tsx`
- Modify: `src/features/create-goal/ui/GoalWizard.tsx`

These files all use hardcoded indigo/white/gray colors. Replace with theme CSS variables.

- [ ] **Step 1: Restyle WizardStepGoal**

In `WizardStepGoal.tsx`, replace all Tailwind color classes:
- `border-indigo-500` → inline `border-color: var(--accent)`
- `bg-white` → inline `background: var(--surface)`
- `text-indigo-600` → inline `color: var(--accent-deep)`
- `bg-gray-100` → inline `background: var(--bg-wash)`
- `focus:ring-indigo-300` → inline `--tw-ring-color: var(--accent-soft)`
- `bg-indigo-500 text-white` on button → inline `background: var(--accent); color: var(--on-accent)`

Replace `src/features/create-goal/ui/WizardStepGoal.tsx`:

```tsx
"use client";

import { useState } from "react";
import type { WizardGoalData } from "../model/useWizardFlow";

interface WizardStepGoalProps {
  initialData?: WizardGoalData;
  onSubmit: (data: WizardGoalData) => void;
}

export const WizardStepGoal = ({ initialData, onSubmit }: WizardStepGoalProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>STEP 1</div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>목표가 무엇인가요?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>달성하고 싶은 목표와 기한을 알려주세요</p>

      <input
        type="text"
        placeholder="예: 5K 마라톤 완주"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg p-3 mb-3 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full rounded-lg p-3 mb-4 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 2: Restyle WizardStepMilestone**

Replace `src/features/create-goal/ui/WizardStepMilestone.tsx`:

```tsx
"use client";

import { useState } from "react";
import type { WizardMilestoneData } from "../model/useWizardFlow";

interface WizardStepMilestoneProps {
  milestoneIndex: number;
  initialData?: WizardMilestoneData;
  onSubmit: (data: WizardMilestoneData) => void;
}

export const WizardStepMilestone = ({ milestoneIndex, initialData, onSubmit }: WizardStepMilestoneProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [targetDate, setTargetDate] = useState(initialData?.targetDate ?? "");

  const handleSubmit = () => {
    if (!title.trim() || !targetDate) return;
    onSubmit({ title: title.trim(), targetDate });
  };

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>
        마일스톤 {milestoneIndex + 1}
      </div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>이 목표를 위한 마일스톤은?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>목표에 한 발짝 다가가기 위한 중간 단계를 설정하세요</p>

      <input
        type="text"
        placeholder="예: 3K 9분 페이스로 쉬지 않고 뛰기"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg p-3 mb-3 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <input
        type="month"
        value={targetDate}
        onChange={(e) => setTargetDate(e.target.value)}
        className="w-full rounded-lg p-3 mb-4 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || !targetDate}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 3: Restyle WizardStepAction**

Replace `src/features/create-goal/ui/WizardStepAction.tsx`:

```tsx
"use client";

import { useState } from "react";
import type { WizardActionData } from "../model/useWizardFlow";

interface WizardStepActionProps {
  initialData?: WizardActionData;
  onSubmit: (data: WizardActionData) => void;
}

const UNIT_OPTIONS: { value: WizardActionData["frequencyUnit"]; label: string }[] = [
  { value: "day", label: "일" },
  { value: "week", label: "주" },
  { value: "month", label: "월" },
];

export const WizardStepAction = ({ initialData, onSubmit }: WizardStepActionProps) => {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [frequency, setFrequency] = useState(initialData?.frequency ?? 3);
  const [frequencyUnit, setFrequencyUnit] = useState<WizardActionData["frequencyUnit"]>(
    initialData?.frequencyUnit ?? "week"
  );

  const handleSubmit = () => {
    if (!title.trim() || frequency < 1) return;
    onSubmit({ title: title.trim(), frequency, frequencyUnit });
  };

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>행동 설정</div>
      <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>마일스톤을 위해 어떤 행동을 반복할 건가요?</h2>
      <p className="text-sm mb-4" style={{ color: "var(--text-soft)" }}>예: 주 3회 3K 뛰기</p>

      <input
        type="text"
        placeholder="행동을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg p-3 mb-3 text-sm outline-none"
        style={{ background: "var(--bg-wash)", color: "var(--text)" }}
      />

      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-soft)" }}>반복 주기</label>
          <div className="flex rounded-lg overflow-hidden" style={{ background: "var(--bg-wash)" }}>
            {UNIT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFrequencyUnit(opt.value)}
                className="flex-1 py-2 text-sm font-medium transition-colors"
                style={{
                  background: frequencyUnit === opt.value ? "var(--accent)" : "transparent",
                  color: frequencyUnit === opt.value ? "var(--on-accent)" : "var(--text-soft)",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="w-20">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-soft)" }}>횟수</label>
          <input
            type="number"
            min={1}
            value={frequency}
            onChange={(e) => setFrequency(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full rounded-lg p-2 text-sm text-center outline-none"
            style={{ background: "var(--bg-wash)", color: "var(--text)" }}
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!title.trim() || frequency < 1}
        className="w-full py-3 rounded-xl font-semibold disabled:opacity-40"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        다음 →
      </button>
    </div>
  );
};
```

- [ ] **Step 4: Restyle WizardStepComplete**

Replace `src/features/create-goal/ui/WizardStepComplete.tsx`:

```tsx
"use client";

interface WizardStepCompleteProps {
  onAddMilestone: () => void;
  onFinish: () => void;
}

export const WizardStepComplete = ({ onAddMilestone, onFinish }: WizardStepCompleteProps) => {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "2px solid var(--accent)" }}
    >
      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-deep)" }}>다음 단계</div>
      <h2 className="text-lg font-bold mb-4" style={{ color: "var(--text)" }}>마일스톤을 더 추가할까요?</h2>

      <div className="space-y-3">
        <button
          onClick={onAddMilestone}
          className="w-full py-3 rounded-xl font-semibold transition-colors"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent-deep)",
            border: "2px solid var(--track)",
          }}
        >
          🏅 마일스톤 추가하기
        </button>
        <button
          onClick={onFinish}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "var(--accent)", color: "var(--on-accent)" }}
        >
          ✅ 완료
        </button>
      </div>
    </div>
  );
};
```

- [ ] **Step 5: Restyle WizardHistory**

Replace `src/features/create-goal/ui/WizardHistory.tsx`:

```tsx
"use client";

import type { WizardEntry, WizardGoalData, WizardMilestoneData, WizardActionData } from "../model/useWizardFlow";

interface WizardHistoryProps {
  entries: WizardEntry[];
  onEdit: (index: number) => void;
}

const STEP_LABELS: Record<string, string> = {
  goal: "목표",
  milestone: "마일스톤",
  action: "행동",
};

const formatEntryContent = (entry: WizardEntry): { title: string; subtitle: string } => {
  switch (entry.type) {
    case "goal": {
      const data = entry.data as WizardGoalData;
      return { title: data.title, subtitle: `목표 날짜: ${data.targetDate}` };
    }
    case "milestone": {
      const data = entry.data as WizardMilestoneData;
      return { title: data.title, subtitle: `기한: ${data.targetDate}` };
    }
    case "action": {
      const data = entry.data as WizardActionData;
      const unitLabel = data.frequencyUnit === "week" ? "주" : data.frequencyUnit === "day" ? "일" : "월";
      return { title: data.title, subtitle: `${unitLabel} ${data.frequency}회` };
    }
    default:
      return { title: "", subtitle: "" };
  }
};

export const WizardHistory = ({ entries, onEdit }: WizardHistoryProps) => {
  return (
    <div className="space-y-2 mb-4">
      {entries.map((entry, index) => {
        const { title, subtitle } = formatEntryContent(entry);
        const label = STEP_LABELS[entry.type] ?? entry.type;

        return (
          <button
            key={index}
            onClick={() => onEdit(index)}
            className="w-full text-left rounded-xl p-3 opacity-70 hover:opacity-100 transition-opacity"
            style={{ background: "var(--accent-soft)" }}
          >
            <div className="text-xs font-semibold mb-1" style={{ color: "var(--accent-deep)" }}>
              {label.toUpperCase()} {entry.milestoneIndex !== undefined && entry.type !== "goal" ? `${entry.milestoneIndex + 1}` : ""}
            </div>
            <div className="font-semibold text-sm" style={{ color: "var(--text)" }}>{title}</div>
            <div className="text-xs" style={{ color: "var(--text-soft)" }}>{subtitle}</div>
          </button>
        );
      })}
    </div>
  );
};
```

- [ ] **Step 6: Update GoalWizard container background**

In `src/features/create-goal/ui/GoalWizard.tsx`, the container `<div className="flex flex-col min-h-full p-4">` needs no color changes (it inherits from body). No changes needed.

- [ ] **Step 7: Verify wizard flow renders with theme**

Run: `yarn dev`, navigate to `/goals/new`, step through the wizard.

- [ ] **Step 8: Commit**

```bash
git add src/features/create-goal/ui/
git commit -m "feat: restyle goal creation wizard with Plant theme"
```

---

### Task 8: Restyle GoalCard

**Files:**
- Modify: `src/entities/goal/ui/GoalCard.tsx`

- [ ] **Step 1: Replace GoalCard with themed version**

Replace `src/entities/goal/ui/GoalCard.tsx`:

```tsx
"use client";

import Link from "next/link";
import type { Goal } from "@/shared/types";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { formatMonth } from "@/shared/lib/date";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";

interface GoalCardProps {
  goal: Goal;
  variant?: PlantVariant;
}

export const GoalCard = ({ goal, variant = "a" }: GoalCardProps) => {
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goal.id);
  const completedCount = milestones.filter((m) => m.isCompleted).length;
  const totalCount = milestones.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <Link href={`/goals/${goal.id}`} className="block">
      <ThemeCard className="p-3.5 flex gap-3 items-start">
        <div
          className="w-[90px] h-[90px] rounded-[14px] flex items-end justify-center shrink-0 overflow-hidden"
          style={{
            background: "linear-gradient(180deg, var(--surface-soft) 0%, var(--bg-wash) 100%)",
            border: "0.5px solid color-mix(in srgb, var(--ink) 12%, transparent)",
          }}
        >
          <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={94} variant={variant} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline">
            <h3 className="text-[17px] font-bold tracking-tight" style={{ color: "var(--text)" }}>
              {goal.title}
            </h3>
            <span className="font-[family-name:var(--font-accent)] text-[17px] font-bold" style={{ color: "var(--accent-deep)" }}>
              stage {Math.min(goal.creatureLevel, 4)}
            </span>
          </div>
          <div className="font-[family-name:var(--font-accent)] text-[14px]" style={{ color: "var(--muted)" }}>
            {formatMonth(goal.targetDate)}
          </div>
          <div className="mt-2.5 h-[3px] rounded-full overflow-hidden" style={{ background: "var(--track)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
            />
          </div>
          <div className="flex gap-2 mt-2 text-[11px] items-center" style={{ color: "var(--muted)" }}>
            <span>마일스톤 <strong style={{ color: "var(--text)" }}>{completedCount}/{totalCount}</strong></span>
          </div>
        </div>
      </ThemeCard>
    </Link>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add src/entities/goal/ui/GoalCard.tsx
git commit -m "feat: restyle GoalCard with Plant theme and PlantCreature illustration"
```

---

### Task 9: Restyle Shared UI Components

**Files:**
- Modify: `src/shared/ui/SegmentedControl.tsx`
- Modify: `src/entities/action/ui/ActionCheckItem.tsx`
- Modify: `src/entities/milestone/ui/MilestoneCard.tsx`

- [ ] **Step 1: Restyle SegmentedControl**

Replace `src/shared/ui/SegmentedControl.tsx`:

```tsx
"use client";

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({ options, selected, onChange }: SegmentedControlProps<T>) => {
  return (
    <div className="flex rounded-lg p-1" style={{ background: "var(--bg-wash)" }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className="flex-1 py-1.5 text-sm font-medium rounded-md transition-colors"
          style={{
            background: selected === opt.value ? "var(--surface)" : "transparent",
            color: selected === opt.value ? "var(--text)" : "var(--muted)",
            boxShadow: selected === opt.value ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
```

- [ ] **Step 2: Restyle ActionCheckItem**

Replace `src/entities/action/ui/ActionCheckItem.tsx`:

```tsx
"use client";

import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";
import { ThemeCard } from "@/shared/ui/ThemeCard";

interface ActionCheckItemProps {
  action: Action;
  onToggle: (actionId: string, date: string) => void;
  onMemoToggle: (actionId: string) => void;
  showMemo: boolean;
}

export const ActionCheckItem = ({ action, onToggle, onMemoToggle, showMemo }: ActionCheckItemProps) => {
  const today = getToday();
  const log = useActionStore((s) => s.getLogByDate)(action.id, today);
  const updateLogMemo = useActionStore((s) => s.updateLogMemo);
  const isChecked = log?.completed ?? false;

  return (
    <ThemeCard className="p-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(action.id, today)}
          className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors text-xs"
          style={{
            background: isChecked ? "var(--accent)" : "transparent",
            borderColor: isChecked ? "var(--accent)" : "var(--track)",
            color: isChecked ? "var(--on-accent)" : "transparent",
          }}
        >
          {isChecked && "✓"}
        </button>
        <span
          className="flex-1 text-sm"
          style={{
            color: "var(--text)",
            textDecoration: isChecked ? "line-through" : "none",
            opacity: isChecked ? 0.45 : 1,
          }}
        >
          {action.title}
        </span>
        <button onClick={() => onMemoToggle(action.id)} className="text-xs" style={{ color: "var(--muted)" }}>
          📝
        </button>
      </div>
      {showMemo && (
        <input
          type="text"
          placeholder="메모 (선택)"
          value={log?.memo ?? ""}
          onChange={(e) => updateLogMemo(action.id, today, e.target.value)}
          className="mt-2 w-full rounded-lg p-2 text-sm outline-none"
          style={{ background: "var(--bg-wash)", color: "var(--text)" }}
        />
      )}
    </ThemeCard>
  );
};
```

- [ ] **Step 3: Restyle MilestoneCard**

Replace `src/entities/milestone/ui/MilestoneCard.tsx`:

```tsx
"use client";

import type { Milestone } from "@/shared/types";
import { useActionStore } from "@/entities/action/model/store";
import { formatMonth } from "@/shared/lib/date";

interface MilestoneCardProps {
  milestone: Milestone;
  isCurrent: boolean;
  onComplete: () => void;
}

export const MilestoneCard = ({ milestone, isCurrent, onComplete }: MilestoneCardProps) => {
  const actions = useActionStore((s) => s.getActionsByMilestoneId)(milestone.id);

  return (
    <div
      className="rounded-xl p-4 transition-colors"
      style={{
        background: milestone.isCompleted
          ? "var(--accent-soft)"
          : isCurrent
            ? "var(--surface)"
            : "var(--bg-wash)",
        border: milestone.isCompleted
          ? "2px solid var(--accent)"
          : isCurrent
            ? "2px solid var(--accent-deep)"
            : "2px solid var(--track)",
        opacity: !milestone.isCompleted && !isCurrent ? 0.6 : 1,
      }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold" style={{ color: "var(--text)" }}>
            {milestone.isCompleted ? "✓" : "🏅"} {milestone.title}
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-soft)" }}>기한: {formatMonth(milestone.targetDate)}</p>
        </div>
        {isCurrent && !milestone.isCompleted && (
          <button
            onClick={onComplete}
            className="text-xs px-3 py-1 rounded-lg font-medium"
            style={{ background: "var(--accent)", color: "var(--on-accent)" }}
          >
            달성!
          </button>
        )}
      </div>
      {actions.length > 0 && (
        <div className="mt-2 text-sm" style={{ color: "var(--text-soft)" }}>
          {actions.map((a) => {
            const unitLabel = a.frequencyUnit === "week" ? "주" : a.frequencyUnit === "day" ? "일" : "월";
            return <span key={a.id} className="mr-2">👣 {a.title} ({unitLabel} {a.frequency}회)</span>;
          })}
        </div>
      )}
    </div>
  );
};
```

- [ ] **Step 4: Commit**

```bash
git add src/shared/ui/SegmentedControl.tsx src/entities/action/ui/ActionCheckItem.tsx src/entities/milestone/ui/MilestoneCard.tsx
git commit -m "feat: restyle SegmentedControl, ActionCheckItem, MilestoneCard with Plant theme"
```

---

### Task 10: Restyle Calendar Views

**Files:**
- Modify: `src/features/view-calendar/ui/MonthView.tsx`
- Modify: `src/features/view-calendar/ui/WeekView.tsx`
- Modify: `src/features/view-calendar/ui/CalendarView.tsx`

- [ ] **Step 1: Restyle MonthView**

Replace `src/features/view-calendar/ui/MonthView.tsx`:

```tsx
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
          <div key={d} className="text-center text-xs py-1" style={{ color: "var(--muted)" }}>{d}</div>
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
          const isPast = date < today && !isCompleted;
          return (
            <div
              key={date}
              className="aspect-square flex items-center justify-center rounded-xl text-sm font-semibold"
              style={{
                background: isCompleted
                  ? "var(--accent)"
                  : isPast
                    ? "var(--miss-bg)"
                    : "transparent",
                color: isCompleted
                  ? "var(--on-accent)"
                  : isPast
                    ? "var(--miss)"
                    : isToday
                      ? "var(--text)"
                      : "var(--muted)",
                border: isToday ? "2px solid var(--text)" : "none",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Restyle WeekView**

Replace `src/features/view-calendar/ui/WeekView.tsx`:

```tsx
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
```

- [ ] **Step 3: Restyle CalendarView header**

Replace `src/features/view-calendar/ui/CalendarView.tsx`:

```tsx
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
        <h3 className="font-bold text-sm" style={{ color: "var(--text)" }}>캘린더</h3>
        <SegmentedControl options={CALENDAR_OPTIONS} selected={mode} onChange={setMode} />
      </div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={goToPrev} className="px-2" style={{ color: "var(--muted)" }}>‹</button>
        <span className="text-sm font-medium" style={{ color: "var(--text)" }}>{monthLabel}</span>
        <button onClick={goToNext} className="px-2" style={{ color: "var(--muted)" }}>›</button>
      </div>
      {mode === "month" ? (
        <MonthView dates={dates} completedDates={completedDates} firstDayOffset={firstDayOfMonth} />
      ) : (
        <WeekView dates={dates} completedDates={completedDates} />
      )}
    </div>
  );
};
```

- [ ] **Step 4: Commit**

```bash
git add src/features/view-calendar/ui/
git commit -m "feat: restyle calendar views with Plant theme"
```

---

### Task 11: Restyle GoalDetailContent

**Files:**
- Modify: `src/features/goal-detail/ui/GoalDetailContent.tsx`

- [ ] **Step 1: Replace GoalDetailContent with themed version**

Replace the style-related parts of `src/features/goal-detail/ui/GoalDetailContent.tsx`. Keep the existing logic (handleActionToggle, store hooks) intact. Only change JSX styling:

```tsx
"use client";

import Link from "next/link";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { MilestoneCard } from "@/entities/milestone/ui/MilestoneCard";
import { DailyActionList } from "@/features/check-action/ui/DailyActionList";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import { formatMonth } from "@/shared/lib/date";
import { CalendarView } from "@/features/view-calendar/ui/CalendarView";
import { ShareButton } from "@/features/share-progress/ui/ShareButton";
import { ThemeCard } from "@/shared/ui/ThemeCard";

interface GoalDetailContentProps {
  goalId: string;
}

export const GoalDetailContent = ({ goalId }: GoalDetailContentProps) => {
  const goal = useGoalStore((s) => s.getGoalById)(goalId);
  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const allActions = useActionStore((s) => {
    const milestoneIds = milestones.map((m) => m.id);
    return s.actions.filter((a) => milestoneIds.includes(a.milestoneId));
  });
  const completeMilestone = useMilestoneStore((s) => s.completeMilestone);
  const toggleLog = useActionStore((s) => s.toggleLog);
  const getLogByDate = useActionStore((s) => s.getLogByDate);

  if (!goal) {
    return (
      <main className="flex-1 p-4 text-center py-20">
        <p style={{ color: "var(--muted)" }}>목표를 찾을 수 없습니다</p>
        <Link href="/" className="font-medium mt-2 inline-block" style={{ color: "var(--accent)" }}>홈으로 돌아가기</Link>
      </main>
    );
  }

  const currentMilestone = milestones.find((m) => !m.isCompleted);

  const handleActionToggle = (actionId: string, date: string) => {
    const existingLog = getLogByDate(actionId, date);
    const wasCompleted = existingLog?.completed ?? false;

    toggleLog(actionId, date);

    if (!wasCompleted) {
      useGoalStore.setState((state) => ({
        goals: state.goals.map((g) =>
          g.id === goalId ? { ...g, creatureLevel: g.creatureLevel + 1 } : g
        ),
      }));
    }
  };

  return (
    <main className="flex-1 px-[18px] pt-[18px]">
      <div className="flex items-center gap-2 mb-6 px-1.5">
        <Link href="/" style={{ color: "var(--muted)" }}>←</Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold" style={{ color: "var(--text)" }}>{goal.title}</h1>
          <p className="text-xs" style={{ color: "var(--text-soft)" }}>{formatMonth(goal.targetDate)} 목표</p>
        </div>
        <Link
          href={`/goals/${goalId}/edit`}
          className="text-xs px-3 py-1 rounded-lg"
          style={{ color: "var(--text-soft)", border: "1px solid var(--track)" }}
        >
          수정
        </Link>
        <ShareButton goal={goal} milestones={milestones} />
      </div>

      {/* Creature display */}
      <ThemeCard className="p-6 mb-6">
        <div className="flex justify-center">
          <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={200} />
        </div>
        <p className="text-center text-sm mt-2 font-[family-name:var(--font-accent)]" style={{ color: "var(--muted)" }}>
          stage {Math.min(goal.creatureLevel, 4)}
        </p>
      </ThemeCard>

      {/* Today's actions */}
      <div className="mb-6">
        <DailyActionList goalId={goalId} onActionToggle={handleActionToggle} />
      </div>

      {/* Milestones */}
      <div>
        <h3 className="font-bold text-sm mb-2 px-1.5" style={{ color: "var(--text)" }}>마일스톤</h3>
        <div className="space-y-2">
          {milestones.map((milestone) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              isCurrent={currentMilestone?.id === milestone.id}
              onComplete={() => completeMilestone(milestone.id)}
            />
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="mt-6 mb-6">
        <CalendarView actions={allActions} />
      </div>
    </main>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add src/features/goal-detail/ui/GoalDetailContent.tsx
git commit -m "feat: restyle GoalDetailContent with Plant theme"
```

---

### Task 12: Restyle DailyActionList Header

**Files:**
- Modify: `src/features/check-action/ui/DailyActionList.tsx`

- [ ] **Step 1: Update DailyActionList colors**

Replace `src/features/check-action/ui/DailyActionList.tsx`:

```tsx
"use client";

import { useState } from "react";
import { useActionStore } from "@/entities/action/model/store";
import { ActionCheckItem } from "@/entities/action/ui/ActionCheckItem";
import { useMilestoneStore } from "@/entities/milestone/model/store";

interface DailyActionListProps {
  goalId: string;
  onActionToggle: (actionId: string, date: string) => void;
}

export const DailyActionList = ({ goalId, onActionToggle }: DailyActionListProps) => {
  const [openMemoId, setOpenMemoId] = useState<string | null>(null);

  const milestones = useMilestoneStore((s) => s.getMilestonesByGoalId)(goalId);
  const currentMilestone = milestones.find((m) => !m.isCompleted);
  const actions = useActionStore((s) =>
    currentMilestone ? s.getActionsByMilestoneId(currentMilestone.id) : []
  );

  const handleMemoToggle = (actionId: string) => {
    setOpenMemoId((prev) => (prev === actionId ? null : actionId));
  };

  if (!currentMilestone || actions.length === 0) {
    return <p className="text-sm" style={{ color: "var(--muted)" }}>현재 진행 중인 행동이 없습니다</p>;
  }

  return (
    <div>
      <h3 className="font-bold text-sm mb-2 px-1.5" style={{ color: "var(--text)" }}>오늘의 행동</h3>
      <div className="space-y-2">
        {actions.map((action) => (
          <ActionCheckItem
            key={action.id}
            action={action}
            onToggle={onActionToggle}
            showMemo={openMemoId === action.id}
            onMemoToggle={handleMemoToggle}
          />
        ))}
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add src/features/check-action/ui/DailyActionList.tsx
git commit -m "feat: restyle DailyActionList with Plant theme"
```
