# React Native Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 기존 Next.js 웹앱을 Expo 기반 React Native 앱으로 포팅. 기능과 UI 디자인 동일 유지.

**Architecture:** Expo Router(파일 기반 라우팅) + Zustand(상태관리) + react-native-svg(일러스트) + react-native-calendars(캘린더). 비즈니스 로직과 API 레이어는 기존 코드 그대로 복사. UI 컴포넌트만 RN으로 재작성.

**Tech Stack:** Expo SDK, expo-router, zustand, date-fns, react-native-svg, react-native-calendars, expo-linear-gradient, expo-font, json-server

**Source project (참조용):** `/Users/kyuung/Desktop/milestone-tracker/`
**New project:** `/Users/kyuung/Desktop/milestone-tracker-app/`

---

### Task 1: Project Scaffold + Dependencies + Copy Reusable Files

**Files:**
- Create: `milestone-tracker-app/` (Expo project)
- Copy: `src/shared/types/`, `src/shared/api/`, `src/shared/lib/`, stores, `db.json`

- [ ] **Step 1: Create Expo project**

```bash
cd ~/Desktop
npx create-expo-app@latest milestone-tracker-app --template blank-typescript
cd milestone-tracker-app
```

- [ ] **Step 2: Install dependencies**

```bash
npx expo install expo-router expo-font expo-linear-gradient react-native-svg react-native-calendars react-native-safe-area-context react-native-screens expo-status-bar expo-splash-screen
npm install zustand date-fns @expo-google-fonts/ibm-plex-sans-kr @expo-google-fonts/caveat
npm install -D json-server
```

- [ ] **Step 3: Configure app.json for expo-router**

Replace `app.json`:

```json
{
  "expo": {
    "name": "Milestone Tracker",
    "slug": "milestone-tracker",
    "version": "1.0.0",
    "scheme": "milestone-tracker",
    "platforms": ["ios", "android"],
    "ios": { "bundleIdentifier": "com.milestone.tracker" },
    "android": { "package": "com.milestone.tracker" },
    "plugins": ["expo-router"],
    "experiments": { "typedRoutes": true }
  }
}
```

- [ ] **Step 4: Set up tsconfig paths**

Replace `tsconfig.json`:

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx", ".expo/types/**/*.ts", "expo-env.d.ts"]
}
```

- [ ] **Step 5: Add package.json scripts**

Add to `package.json` scripts:

```json
{
  "scripts": {
    "start": "npx concurrently \"npm run api\" \"npx expo start\"",
    "api": "json-server db.json --port 4000",
    "android": "expo start --android",
    "ios": "expo start --ios"
  }
}
```

Also install concurrently: `npm install -D concurrently`

- [ ] **Step 6: Create src directory structure**

```bash
mkdir -p src/shared/{types,api,lib,theme,ui,providers}
mkdir -p src/entities/{goal/{model,ui},milestone/{model,ui},action/{model,ui},creature/ui/plant}
mkdir -p src/features/{home/ui,check-action/ui,create-goal/{model,ui},goal-detail/ui,goal-edit/ui,view-calendar/ui,share-progress/ui}
```

- [ ] **Step 7: Copy reusable files from web project**

Copy these files **unchanged** from `~/Desktop/milestone-tracker/`:

```bash
# Types
cp ../milestone-tracker/src/shared/types/index.ts src/shared/types/

# API
cp ../milestone-tracker/src/shared/api/client.ts src/shared/api/
cp ../milestone-tracker/src/shared/api/index.ts src/shared/api/

# Lib
cp ../milestone-tracker/src/shared/lib/date.ts src/shared/lib/
cp ../milestone-tracker/src/shared/lib/id.ts src/shared/lib/

# Stores (remove "use client" directive from each)
cp ../milestone-tracker/src/entities/goal/model/store.ts src/entities/goal/model/
cp ../milestone-tracker/src/entities/milestone/model/store.ts src/entities/milestone/model/
cp ../milestone-tracker/src/entities/action/model/store.ts src/entities/action/model/

# Creature variants
cp ../milestone-tracker/src/entities/creature/ui/plant/variants.ts src/entities/creature/ui/plant/

# Wizard flow hook
cp ../milestone-tracker/src/features/create-goal/model/useWizardFlow.ts src/features/create-goal/model/

# db.json
cp ../milestone-tracker/db.json .
```

- [ ] **Step 8: Remove "use client" directives from copied store files**

Remove the `"use client";` line from the top of:
- `src/entities/goal/model/store.ts`
- `src/entities/milestone/model/store.ts`
- `src/entities/action/model/store.ts`

Also remove `"use client";` from `src/features/create-goal/model/useWizardFlow.ts`.

- [ ] **Step 9: Verify project compiles**

```bash
npx expo start
```

Press `i` for iOS simulator or `a` for Android. Verify blank app loads.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold Expo project with shared logic from web app"
```

---

### Task 2: Theme System + Fonts + Root Layout + DataProvider

**Files:**
- Create: `src/shared/theme/index.ts`
- Create: `src/shared/providers/DataProvider.tsx`
- Create: `app/_layout.tsx`

- [ ] **Step 1: Create theme object**

Create `src/shared/theme/index.ts`:

```ts
export const theme = {
  bg: "#f5edd0",
  bgWash: "#ede2bd",
  surface: "#fbf5dd",
  surfaceSoft: "#f7eec8",
  ink: "#5a4720",
  inkSoft: "#7a6240",
  text: "#3a2e15",
  textSoft: "#6a5a3a",
  muted: "#a89674",
  accent: "#7a8c4a",
  accentDeep: "#566a32",
  accentSoft: "#dde0c0",
  onAccent: "#fbf5dd",
  track: "#e2d4a8",
  miss: "#a87a4a",
  missBg: "rgba(168,122,74,0.16)",
  variantA: {
    pot: "#b06a44",
    potDeep: "#7a3e1a",
    leaf: "#6a8a3e",
    leafDeep: "#3a541e",
    leafLight: "#a8c878",
    bloom: "#c46834",
  },
  variantB: {
    pot: "#6e8a96",
    potDeep: "#3e5868",
    leaf: "#8a9a48",
    leafDeep: "#566630",
    leafLight: "#bccc7a",
    bloom: "#c8a838",
  },
} as const;

export const fonts = {
  body: "IBMPlexSansKR_400Regular",
  bodyMedium: "IBMPlexSansKR_500Medium",
  bodySemiBold: "IBMPlexSansKR_600SemiBold",
  bodyBold: "IBMPlexSansKR_700Bold",
  accent: "Caveat_400Regular",
  accentMedium: "Caveat_500Medium",
  accentSemiBold: "Caveat_600SemiBold",
  accentBold: "Caveat_700Bold",
} as const;
```

- [ ] **Step 2: Create DataProvider**

Create `src/shared/providers/DataProvider.tsx`:

```tsx
import { useEffect, useState, type ReactNode } from "react";
import { View, Text } from "react-native";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import { theme, fonts } from "@/shared/theme";

export const DataProvider = ({ children }: { children: ReactNode }) => {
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
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 32, backgroundColor: theme.bg }}>
        <Text style={{ fontSize: 14, fontFamily: fonts.bodySemiBold, color: theme.text, marginBottom: 4 }}>
          서버에 연결할 수 없습니다
        </Text>
        <Text style={{ fontSize: 12, fontFamily: fonts.body, color: theme.muted }}>
          json-server가 실행 중인지 확인하세요 (yarn api)
        </Text>
      </View>
    );
  }

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.bg }}>
        <Text style={{ fontSize: 18, fontFamily: fonts.accentSemiBold, color: theme.muted }}>loading...</Text>
      </View>
    );
  }

  return <>{children}</>;
};
```

- [ ] **Step 3: Create root layout with fonts**

Create `app/_layout.tsx`:

```tsx
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import {
  IBMPlexSansKR_400Regular,
  IBMPlexSansKR_500Medium,
  IBMPlexSansKR_600SemiBold,
  IBMPlexSansKR_700Bold,
} from "@expo-google-fonts/ibm-plex-sans-kr";
import {
  Caveat_400Regular,
  Caveat_500Medium,
  Caveat_600SemiBold,
  Caveat_700Bold,
} from "@expo-google-fonts/caveat";
import { DataProvider } from "@/shared/providers/DataProvider";
import { theme } from "@/shared/theme";

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    IBMPlexSansKR_400Regular,
    IBMPlexSansKR_500Medium,
    IBMPlexSansKR_600SemiBold,
    IBMPlexSansKR_700Bold,
    Caveat_400Regular,
    Caveat_500Medium,
    Caveat_600SemiBold,
    Caveat_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <DataProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.bg } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="goals/new" options={{ presentation: "modal" }} />
        <Stack.Screen name="goals/[goalId]" />
        <Stack.Screen name="goals/[goalId]/edit" />
      </Stack>
    </DataProvider>
  );
};

export default RootLayout;
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add theme system, fonts, root layout, DataProvider"
```

---

### Task 3: SVG Components (react-native-svg)

**Files:**
- Create: `src/shared/ui/Wobble.tsx`
- Create: `src/shared/ui/TabIcons.tsx`
- Create: `src/entities/creature/ui/plant/Leaf.tsx`
- Create: `src/entities/creature/ui/plant/PotSvg.tsx`
- Create: `src/entities/creature/ui/plant/Bloom.tsx`
- Create: `src/entities/creature/ui/plant/PlantCreature.tsx`

All SVG conversions follow the same pattern: `<svg>` → `<Svg>`, `<path>` → `<Path>`, `<circle>` → `<Circle>`, etc. `useId()` → `useId()` from React (works in RN). CSS `style` → RN `style`. `className` removed.

**Note:** react-native-svg does NOT support `<filter>` or `<feGaussianBlur>`. These are removed and approximated with opacity adjustments.

- [ ] **Step 1: Create Wobble**

Create `src/shared/ui/Wobble.tsx`:

```tsx
import Svg, { Path } from "react-native-svg";
import { theme } from "@/shared/theme";

interface WobbleProps {
  width?: number;
  color?: string;
  strokeWidth?: number;
}

export const Wobble = ({ width = 60, color = theme.accentDeep, strokeWidth = 0.8 }: WobbleProps) => (
  <Svg width={width} height={6} viewBox={`0 0 ${width} 6`}>
    <Path
      d={`M 2 3 Q ${width * 0.18} 0.8, ${width * 0.35} 3 T ${width * 0.65} 3 T ${width - 2} 3`}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      opacity={0.7}
    />
  </Svg>
);
```

- [ ] **Step 2: Create TabIcons**

Create `src/shared/ui/TabIcons.tsx`:

```tsx
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

interface IconProps {
  color: string;
  active: boolean;
}

export const TabIconToday = ({ color, active }: IconProps) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Circle cx={11} cy={11} r={4.5} stroke={color} strokeWidth={1.5} fill={active ? color : "none"} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <Line
          key={deg}
          x1={11 + Math.cos(rad) * 7.5}
          y1={11 + Math.sin(rad) * 7.5}
          x2={11 + Math.cos(rad) * 9.5}
          y2={11 + Math.sin(rad) * 9.5}
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      );
    })}
  </Svg>
);

export const TabIconGarden = ({ color, active }: IconProps) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Path d="M11 12 C 6 10, 5 6, 6 4 C 9 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
    <Path d="M11 12 C 16 10, 17 6, 16 4 C 13 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
    <Line x1={11} y1={12} x2={11} y2={16} stroke={color} strokeWidth={1.4} strokeLinecap="round" />
    <Path d="M5 16 L 17 16 L 15.5 19 L 6.5 19 Z" fill={active ? color : "none"} stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
  </Svg>
);

export const TabIconFlag = ({ color, active }: IconProps) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Path d="M5 3 L 5 20" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    <Path d="M5 3 L 17 3 L 14.5 7 L 17 11 L 5 11 Z" fill={active ? color : "none"} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
  </Svg>
);

export const TabIconCal = ({ color, active }: IconProps) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Rect x={3} y={5} width={16} height={14} rx={2} stroke={color} strokeWidth={1.5} fill={active ? color : "none"} />
    <Line x1={3} y1={9} x2={19} y2={9} stroke={active ? "#fff" : color} strokeWidth={1.5} />
    <Line x1={7} y1={3} x2={7} y2={6} stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    <Line x1={15} y1={3} x2={15} y2={6} stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    {active && <Circle cx={11} cy={14} r={2} fill="#fff" />}
  </Svg>
);

export const TabIconBars = ({ color, active }: IconProps) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Rect x={4} y={12} width={3} height={6} rx={0.5} fill={active ? color : "none"} stroke={color} strokeWidth={1.5} />
    <Rect x={9.5} y={8} width={3} height={10} rx={0.5} fill={active ? color : "none"} stroke={color} strokeWidth={1.5} />
    <Rect x={15} y={4} width={3} height={14} rx={0.5} fill={active ? color : "none"} stroke={color} strokeWidth={1.5} />
  </Svg>
);
```

- [ ] **Step 3: Create Leaf (simplified — no SVG filters)**

Create `src/entities/creature/ui/plant/Leaf.tsx`:

```tsx
import { View } from "react-native";
import Svg, { Path, Ellipse } from "react-native-svg";

interface LeafProps {
  color: string;
  deep: string;
  ink?: string;
  size?: number;
  rotate?: number;
  mirror?: boolean;
}

export const Leaf = ({ color, deep, ink = "#5a4720", size = 40, rotate = 0, mirror = false }: LeafProps) => {
  const h = size * 1.7;
  const leafShape = "M20 62 C 7 46 6 22 20 4 C 34 22 33 46 20 62 Z";

  return (
    <View style={{ transform: [{ rotate: `${rotate}deg` }, { scaleX: mirror ? -1 : 1 }] }}>
      <Svg width={size} height={h} viewBox="0 0 40 68">
        {/* outer wash (no filter, use lower opacity) */}
        <Path d="M20 65 C 2 46 1 18 20 0 C 39 18 38 46 20 65 Z" fill={color} opacity={0.1} />
        {/* secondary wash */}
        <Path d="M20 64 C 4 46 3 20 20 2 C 37 20 36 46 20 64 Z" fill={color} opacity={0.22} />
        {/* main pigment */}
        <Path d={leafShape} fill={color} opacity={0.6} />
        {/* concentrated base */}
        <Path d="M20 62 C 12 56 11 46 14 36 C 17 32 23 32 26 36 C 29 46 28 56 20 62 Z" fill={deep} opacity={0.4} />
        {/* highlight */}
        <Ellipse cx={14} cy={22} rx={9} ry={14} fill="#fff" opacity={0.25} />
        {/* ink contour */}
        <Path d={leafShape} fill="none" stroke={ink} strokeWidth={0.6} strokeLinejoin="round" strokeLinecap="round" opacity={0.55} />
        {/* center vein */}
        <Path d="M20 60 C 17 46 18 28 20 7" stroke={ink} strokeWidth={0.55} fill="none" strokeLinecap="round" opacity={0.55} />
        {/* side veins */}
        <Path d="M18 22 C 14 21 11 19 8 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
        <Path d="M17 34 C 13 33 10 32 8 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
        <Path d="M18 46 C 14 45 12 44 10 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
        <Path d="M22 22 C 26 21 29 19 32 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
        <Path d="M23 34 C 27 33 30 32 32 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
        <Path d="M22 46 C 26 45 28 44 30 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
      </Svg>
    </View>
  );
};
```

- [ ] **Step 4: Create PotSvg**

Create `src/entities/creature/ui/plant/PotSvg.tsx`:

```tsx
import Svg, { Path, Ellipse, Line, Circle, G } from "react-native-svg";
import { PLANT_VARIANTS, type PlantVariant } from "./variants";

interface PotSvgProps {
  variant: PlantVariant;
  size?: number;
}

export const PotSvg = ({ variant, size = 110 }: PotSvgProps) => {
  const V = PLANT_VARIANTS[variant];
  const ink = "#5a4720";

  return (
    <Svg width={size} height={size * 0.72} viewBox="0 0 110 80">
      <Path d="M11 18 L 99 18 L 89 76 L 21 76 Z" fill={V.pot} opacity={0.18} />
      <Path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill={V.pot} opacity={0.78} />
      <Path d="M55 20 L 96 20 L 86 73 L 55 73 Z" fill={V.potDeep} opacity={0.18} />
      <Path d="M24 60 L 86 60 L 86 73 L 24 73 Z" fill={V.potDeep} opacity={0.28} />
      <Path d="M18 24 L 38 24 L 36 60 L 22 60 Z" fill="#fff" opacity={0.22} />
      <Path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill="none" stroke={ink} strokeWidth={0.7} strokeLinejoin="round" opacity={0.6} />
      <Ellipse cx={55} cy={20} rx={42} ry={4} fill="none" stroke={ink} strokeWidth={0.7} opacity={0.6} />
      <Ellipse cx={55} cy={20} rx={42} ry={4} fill={V.pot} opacity={0.4} />
      <G opacity={0.18}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Line key={i} x1={66 + i * 4} y1={26 + i * 0.5} x2={78 + i * 2} y2={68 + i * 0.5} stroke={ink} strokeWidth={0.4} />
        ))}
      </G>
      <Ellipse cx={55} cy={20} rx={36} ry={2.5} fill="#3a2810" opacity={0.85} />
      {[
        { x: 30, y: 19.5 }, { x: 40, y: 20.5 }, { x: 50, y: 19 },
        { x: 60, y: 20.5 }, { x: 70, y: 19.5 }, { x: 80, y: 20.5 },
      ].map((d, i) => (
        <Circle key={i} cx={d.x} cy={d.y} r={0.5} fill="#1a1208" opacity={0.6} />
      ))}
    </Svg>
  );
};
```

- [ ] **Step 5: Create Bloom**

Create `src/entities/creature/ui/plant/Bloom.tsx`:

```tsx
import Svg, { Circle } from "react-native-svg";

interface BloomProps {
  color: string;
  ink?: string;
  size?: number;
}

export const Bloom = ({ color, ink = "#5a4720", size = 14 }: BloomProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Circle cx={8} cy={8} r={6} fill={color} opacity={0.25} />
    <Circle cx={8} cy={8} r={4.5} fill={color} opacity={0.7} />
    <Circle cx={8} cy={8} r={4} fill="none" stroke={ink} strokeWidth={0.55} opacity={0.6} />
    <Circle cx={8} cy={8} r={1.2} fill={ink} opacity={0.8} />
  </Svg>
);
```

- [ ] **Step 6: Create PlantCreature**

Create `src/entities/creature/ui/plant/PlantCreature.tsx`:

```tsx
import { View } from "react-native";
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
    <View style={{ width: size, height: size, position: "relative" }}>
      {/* ground shadow */}
      <View
        style={{
          position: "absolute",
          bottom: size * 0.06,
          left: "50%",
          width: size * 0.65,
          height: 5,
          borderRadius: 50,
          backgroundColor: "rgba(58,47,28,0.14)",
          transform: [{ translateX: -(size * 0.65) / 2 }],
        }}
      />
      {/* pot */}
      <View style={{ position: "absolute", bottom: size * 0.08, left: "50%", transform: [{ translateX: -potSize / 2 }] }}>
        <PotSvg variant={variant} size={potSize} />
      </View>
      {/* leaves */}
      {stage >= 1 && (
        <View style={{ position: "absolute", bottom: stemBase, left: 0, right: 0, alignItems: "center" }}>
          {stage >= 3 && (
            <>
              <View style={{ position: "absolute", bottom: 0, left: size / 2 - leafSize * 0.42 - 22 }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={-46} />
              </View>
              <View style={{ position: "absolute", bottom: 0, right: size / 2 - leafSize * 0.42 - 22 }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={46} mirror />
              </View>
            </>
          )}
          {stage >= 2 && (
            <>
              <View style={{ position: "absolute", bottom: 0, left: size / 2 - leafSize * 0.42 - 4 }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={-20} />
              </View>
              <View style={{ position: "absolute", bottom: 0, right: size / 2 - leafSize * 0.42 - 4 }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={20} mirror />
              </View>
            </>
          )}
          {/* center leaf */}
          <View style={{ position: "absolute", bottom: 0 }}>
            <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * (stage >= 2 ? 1.05 : 0.85)} />
          </View>
          {/* blooms */}
          {stage >= 4 && (
            <>
              <View style={{ position: "absolute", bottom: leafSize * 1.5, left: size / 2 - 20 }}>
                <Bloom color={V.bloom} size={14} />
              </View>
              <View style={{ position: "absolute", bottom: leafSize * 1.4, left: size / 2 + 6 }}>
                <Bloom color={V.bloom} size={16} />
              </View>
            </>
          )}
        </View>
      )}
    </View>
  );
};
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: convert SVG components to react-native-svg"
```

---

### Task 4: ThemeCard + Tab Navigation

**Files:**
- Create: `src/shared/ui/ThemeCard.tsx`
- Create: `app/(tabs)/_layout.tsx`

- [ ] **Step 1: Create ThemeCard**

Create `src/shared/ui/ThemeCard.tsx`:

```tsx
import type { ReactNode } from "react";
import { View, StyleSheet, type ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Ellipse, Path } from "react-native-svg";
import { theme } from "@/shared/theme";

interface ThemeCardProps {
  children: ReactNode;
  style?: ViewStyle;
}

export const ThemeCard = ({ children, style }: ThemeCardProps) => (
  <View style={[styles.container, style]}>
    <LinearGradient
      colors={["#fdf8e0", theme.surface, theme.surfaceSoft]}
      locations={[0, 0.7, 1]}
      start={{ x: 0.18, y: 0.12 }}
      end={{ x: 0.82, y: 0.88 }}
      style={StyleSheet.absoluteFill}
    />
    {/* watercolor stain */}
    <View style={styles.stain}>
      <Svg width={34} height={34} viewBox="0 0 34 34">
        <Ellipse cx={22} cy={22} rx={14} ry={10} fill={theme.accentSoft} opacity={0.4} />
      </Svg>
    </View>
    {/* pencil tick */}
    <View style={styles.tick}>
      <Svg width={14} height={14} viewBox="0 0 14 14">
        <Path d="M 1 4 Q 4 2, 7 4 T 13 4" stroke={theme.ink} strokeWidth={0.5} fill="none" strokeLinecap="round" />
      </Svg>
    </View>
    <View style={styles.content}>{children}</View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 18,
    borderWidth: 0.5,
    borderColor: "rgba(90,71,32,0.1)",
    shadowColor: "#3a2f1c",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  stain: { position: "absolute", bottom: -1, right: -1, opacity: 0.5 },
  tick: { position: "absolute", top: 4, left: 6, opacity: 0.18 },
  content: { position: "relative", zIndex: 1 },
});
```

- [ ] **Step 2: Create tab layout with custom TabBar**

Create `app/(tabs)/_layout.tsx`:

```tsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Tabs, type BottomTabBarProps } from "expo-router/tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabIconToday, TabIconGarden, TabIconFlag, TabIconCal, TabIconBars } from "@/shared/ui/TabIcons";
import { theme, fonts } from "@/shared/theme";

const ICON_MAP: Record<string, typeof TabIconToday> = {
  index: TabIconToday,
  garden: TabIconGarden,
  milestones: TabIconFlag,
  calendar: TabIconCal,
  stats: TabIconBars,
};

const LABEL_MAP: Record<string, string> = {
  index: "오늘",
  garden: "내 정원",
  milestones: "마일스톤",
  calendar: "캘린더",
  stats: "통계",
};

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const isActive = state.index === index;
          const color = isActive ? theme.accent : theme.muted;
          const Icon = ICON_MAP[route.name] ?? TabIconToday;
          const label = LABEL_MAP[route.name] ?? route.name;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <Icon color={color} active={isActive} />
              <Text style={[styles.label, { color, fontFamily: isActive ? fonts.bodyBold : fonts.bodyMedium }]}>
                {label}
              </Text>
              {isActive && <View style={styles.indicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const TabsLayout = () => (
  <Tabs
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Tabs.Screen name="index" />
    <Tabs.Screen name="garden" />
    <Tabs.Screen name="milestones" />
    <Tabs.Screen name="calendar" />
    <Tabs.Screen name="stats" />
  </Tabs>
);

export default TabsLayout;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  bar: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 12,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 6,
    backgroundColor: theme.surface,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 4,
  },
  tab: {
    alignItems: "center",
    gap: 2,
    minWidth: 56,
    paddingVertical: 6,
    paddingHorizontal: 4,
    position: "relative",
  },
  label: {
    fontSize: 10,
    letterSpacing: -0.1,
  },
  indicator: {
    position: "absolute",
    bottom: -2,
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.accent,
  },
});
```

- [ ] **Step 3: Create placeholder tab pages**

Create `app/(tabs)/index.tsx`:
```tsx
import { View, Text } from "react-native";
import { theme } from "@/shared/theme";
const TodayPage = () => <View style={{ flex: 1, padding: 16 }}><Text style={{ color: theme.textSoft }}>오늘 (구현 예정)</Text></View>;
export default TodayPage;
```

Create `app/(tabs)/garden.tsx`:
```tsx
import { View, Text } from "react-native";
import { theme } from "@/shared/theme";
const GardenPage = () => <View style={{ flex: 1, padding: 16 }}><Text style={{ color: theme.textSoft }}>내 정원 (구현 예정)</Text></View>;
export default GardenPage;
```

Create `app/(tabs)/milestones.tsx`:
```tsx
import { View, Text } from "react-native";
import { theme } from "@/shared/theme";
const MilestonesPage = () => <View style={{ flex: 1, padding: 16 }}><Text style={{ color: theme.textSoft }}>마일스톤 (구현 예정)</Text></View>;
export default MilestonesPage;
```

Create `app/(tabs)/calendar.tsx`:
```tsx
import { View, Text } from "react-native";
import { theme } from "@/shared/theme";
const CalendarPage = () => <View style={{ flex: 1, padding: 16 }}><Text style={{ color: theme.textSoft }}>캘린더 (구현 예정)</Text></View>;
export default CalendarPage;
```

Create `app/(tabs)/stats.tsx`:
```tsx
import { View, Text } from "react-native";
import { theme } from "@/shared/theme";
const StatsPage = () => <View style={{ flex: 1, padding: 16 }}><Text style={{ color: theme.textSoft }}>통계 (구현 예정)</Text></View>;
export default StatsPage;
```

- [ ] **Step 4: Verify tabs render and navigate**

```bash
npx expo start
```

Verify 5 tabs display and switch correctly.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add ThemeCard and 5-tab navigation"
```

---

### Task 5: Entity UI Components (GoalCard, MilestoneCard, ActionCheckItem)

**Files:**
- Create: `src/entities/goal/ui/GoalCard.tsx`
- Create: `src/entities/milestone/ui/MilestoneCard.tsx`
- Create: `src/entities/action/ui/ActionCheckItem.tsx`

- [ ] **Step 1: Create GoalCard**

Create `src/entities/goal/ui/GoalCard.tsx`:

```tsx
import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import type { Goal } from "@/shared/types";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { formatMonth } from "@/shared/lib/date";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { PlantCreature } from "@/entities/creature/ui/plant/PlantCreature";
import type { PlantVariant } from "@/entities/creature/ui/plant/variants";
import { theme, fonts } from "@/shared/theme";
import { LinearGradient } from "expo-linear-gradient";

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
    <Link href={`/goals/${goal.id}`} asChild>
      <ThemeCard style={{ padding: 14, flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
        <View style={styles.avatar}>
          <LinearGradient colors={[theme.surfaceSoft, theme.bgWash]} style={StyleSheet.absoluteFill} />
          <View style={{ alignItems: "center", justifyContent: "flex-end", flex: 1 }}>
            <PlantCreature stage={Math.min(goal.creatureLevel, 4)} size={94} variant={variant} />
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }}>
            <Text style={styles.title}>{goal.title}</Text>
            <Text style={styles.stage}>stage {Math.min(goal.creatureLevel, 4)}</Text>
          </View>
          <Text style={styles.date}>{formatMonth(goal.targetDate)}</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
          </View>
          <Text style={styles.meta}>마일스톤 <Text style={{ color: theme.text, fontFamily: fonts.bodyBold }}>{completedCount}/{totalCount}</Text></Text>
        </View>
      </ThemeCard>
    </Link>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 90, height: 90, borderRadius: 14, overflow: "hidden",
    borderWidth: 0.5, borderColor: "rgba(90,71,32,0.12)",
  },
  title: { fontSize: 17, fontFamily: fonts.bodyBold, color: theme.text, letterSpacing: -0.3 },
  stage: { fontSize: 17, fontFamily: fonts.accentBold, color: theme.accentDeep },
  date: { fontSize: 14, fontFamily: fonts.accentMedium, color: theme.muted },
  progressTrack: { height: 3, borderRadius: 2, backgroundColor: theme.track, marginTop: 10, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 2, backgroundColor: theme.accent },
  meta: { fontSize: 11, fontFamily: fonts.bodyMedium, color: theme.muted, marginTop: 8 },
});
```

- [ ] **Step 2: Create MilestoneCard**

Create `src/entities/milestone/ui/MilestoneCard.tsx`:

```tsx
import { View, Text, StyleSheet } from "react-native";
import type { Milestone } from "@/shared/types";
import { useActionStore } from "@/entities/action/model/store";
import { formatMonth, getWeekDates } from "@/shared/lib/date";
import { theme, fonts } from "@/shared/theme";

interface MilestoneCardProps {
  milestone: Milestone;
  isCurrent: boolean;
}

export const MilestoneCard = ({ milestone, isCurrent }: MilestoneCardProps) => {
  const actions = useActionStore((s) => s.getActionsByMilestoneId)(milestone.id);
  const logs = useActionStore((s) => s.logs);

  const weekDates = new Set(getWeekDates(new Date()));
  const progressItems = actions.map((action) => {
    const actionLogs = logs.filter((l) => l.actionId === action.id && l.completed);
    const current = action.completionType === "weekly"
      ? actionLogs.filter((l) => weekDates.has(l.date)).length
      : actionLogs.length;
    return { action, current, target: action.completionTarget };
  });

  const totalCurrent = progressItems.reduce((sum, p) => sum + Math.min(p.current, p.target), 0);
  const totalTarget = progressItems.reduce((sum, p) => sum + p.target, 0);
  const progressPercent = totalTarget > 0 ? Math.min(Math.round((totalCurrent / totalTarget) * 100), 100) : 0;

  const bg = milestone.isCompleted ? theme.accentSoft : isCurrent ? theme.surface : theme.bgWash;
  const border = milestone.isCompleted ? theme.accent : isCurrent ? theme.accentDeep : theme.track;

  return (
    <View style={[styles.card, { backgroundColor: bg, borderColor: border, opacity: !milestone.isCompleted && !isCurrent ? 0.6 : 1 }]}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{milestone.title}</Text>
          <Text style={styles.date}>기한: {formatMonth(milestone.targetDate)}</Text>
        </View>
        {milestone.isCompleted ? (
          <View style={styles.badge}><Text style={styles.badgeText}>달성!</Text></View>
        ) : isCurrent && totalTarget > 0 ? (
          <Text style={styles.progress}>{totalCurrent}/{totalTarget}</Text>
        ) : null}
      </View>
      {isCurrent && !milestone.isCompleted && totalTarget > 0 && (
        <View style={{ marginTop: 10 }}>
          <View style={styles.track}><View style={[styles.fill, { width: `${progressPercent}%` }]} /></View>
          {progressItems.map(({ action, current, target }) => (
            <View key={action.id} style={styles.actionRow}>
              <Text style={styles.actionText}>{action.title}</Text>
              <Text style={styles.actionText}>{action.completionType === "weekly" ? "이번 주" : "누적"} {current}/{target}회</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 12, padding: 16, borderWidth: 2 },
  title: { fontFamily: fonts.bodyBold, fontSize: 15, color: theme.text },
  date: { fontFamily: fonts.body, fontSize: 12, color: theme.textSoft, marginTop: 4 },
  badge: { backgroundColor: theme.accent, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontFamily: fonts.bodyBold, fontSize: 12, color: theme.onAccent },
  progress: { fontFamily: fonts.accentBold, fontSize: 15, color: theme.accentDeep },
  track: { height: 3, borderRadius: 2, backgroundColor: theme.track, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 2, backgroundColor: theme.accent },
  actionRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  actionText: { fontFamily: fonts.body, fontSize: 11, color: theme.muted },
});
```

- [ ] **Step 3: Create ActionCheckItem**

Create `src/entities/action/ui/ActionCheckItem.tsx`:

```tsx
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import { useActionStore } from "@/entities/action/model/store";
import { getToday } from "@/shared/lib/date";
import type { Action } from "@/shared/types";
import { ThemeCard } from "@/shared/ui/ThemeCard";
import { theme, fonts } from "@/shared/theme";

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
    <ThemeCard style={{ padding: 12 }}>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onToggle(action.id, today)}
          style={[styles.check, { backgroundColor: isChecked ? theme.accent : "transparent", borderColor: isChecked ? theme.accent : theme.track }]}
        >
          {isChecked && <Text style={styles.checkMark}>✓</Text>}
        </TouchableOpacity>
        <Text style={[styles.title, { textDecorationLine: isChecked ? "line-through" : "none", opacity: isChecked ? 0.45 : 1 }]}>
          {action.title}
        </Text>
        <TouchableOpacity onPress={() => onMemoToggle(action.id)}>
          <Text style={styles.memo}>memo</Text>
        </TouchableOpacity>
      </View>
      {showMemo && (
        <TextInput
          placeholder="메모 (선택)"
          placeholderTextColor={theme.muted}
          value={log?.memo ?? ""}
          onChangeText={(text) => updateLogMemo(action.id, today, text)}
          style={styles.memoInput}
        />
      )}
    </ThemeCard>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  checkMark: { color: theme.onAccent, fontSize: 12 },
  title: { flex: 1, fontSize: 14, fontFamily: fonts.bodyMedium, color: theme.text },
  memo: { fontSize: 12, fontFamily: fonts.body, color: theme.muted },
  memoInput: { marginTop: 8, backgroundColor: theme.bgWash, borderRadius: 8, padding: 8, fontSize: 14, fontFamily: fonts.body, color: theme.text },
});
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add GoalCard, MilestoneCard, ActionCheckItem for RN"
```

---

### Task 6–13: Screen Pages

Tasks 6 through 13 cover the individual screen implementations. Each follows the same pattern: convert the corresponding web component from HTML/CSS to RN View/Text/StyleSheet, using `theme` and `fonts` from the theme module, and `ThemeCard` for card containers.

These tasks are:

- **Task 6:** Today screen (`app/(tabs)/index.tsx` + `src/features/home/ui/HomeContent.tsx`)
- **Task 7:** Garden page (`app/(tabs)/garden.tsx`)
- **Task 8:** Milestones page (`app/(tabs)/milestones.tsx`)
- **Task 9:** Calendar page (`app/(tabs)/calendar.tsx`) — uses `react-native-calendars`
- **Task 10:** Stats page (`app/(tabs)/stats.tsx`)
- **Task 11:** Goal Creation Wizard (`app/goals/new.tsx` + 5 wizard UI files)
- **Task 12:** Goal Detail + DailyActionList (`app/goals/[goalId].tsx` + feature files)
- **Task 13:** Goal Edit + Share (`app/goals/[goalId]/edit.tsx` + share feature)

Each task follows these conversion rules:
- `<div>` → `<View>`, `<span>/<p>/<h1>` → `<Text>`, `<button>` → `<TouchableOpacity>`
- `<input>` → `<TextInput>`, `<Link href>` → `<Link href>` (expo-router) or `router.push()`
- `className="..."` → `StyleSheet.create()` with equivalent styles
- `style={{ color: "var(--text)" }}` → `style={{ color: theme.text }}`
- `font-[family-name:var(--font-accent)]` → `fontFamily: fonts.accentSemiBold`
- `ScrollView` wrapping for scrollable content, `pb-28` → `paddingBottom: 120` (tab bar clearance)

**Each task ends with a commit.** The agent implementing these tasks should reference the corresponding web component file in the source project for exact layout, logic, and styling decisions, then convert using the patterns established in Tasks 1–5.
