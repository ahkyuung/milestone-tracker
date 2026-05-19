# React Native Migration Design Spec

## Overview

기존 Next.js 웹앱을 Expo (Managed) 기반 React Native 앱으로 포팅한다. 기능과 UI 디자인은 동일하게 유지하되, 웹 전용 API(CSS 변수, HTML 요소)를 RN 네이티브로 전환한다.

## 1. 프로젝트 구조

```
milestone-tracker-app/
├── app/                        # Expo Router (파일 기반 라우팅)
│   ├── _layout.tsx             # Root layout + DataProvider
│   ├── (tabs)/
│   │   ├── _layout.tsx         # 5탭 TabBar (커스텀)
│   │   ├── index.tsx           # 오늘의 정원
│   │   ├── garden.tsx          # 내 정원
│   │   ├── milestones.tsx      # 마일스톤
│   │   ├── calendar.tsx        # 캘린더
│   │   └── stats.tsx           # 통계
│   └── goals/
│       ├── new.tsx             # Goal Creation Wizard
│       ├── [goalId].tsx        # Goal Detail
│       └── [goalId]/edit.tsx   # Goal Edit
├── src/
│   ├── entities/
│   │   ├── goal/
│   │   │   ├── model/store.ts          # 그대로
│   │   │   └── ui/GoalCard.tsx         # RN 재작성
│   │   ├── milestone/
│   │   │   ├── model/store.ts          # 그대로
│   │   │   └── ui/MilestoneCard.tsx    # RN 재작성
│   │   ├── action/
│   │   │   ├── model/store.ts          # 그대로
│   │   │   └── ui/ActionCheckItem.tsx  # RN 재작성
│   │   └── creature/ui/plant/          # react-native-svg로 변환
│   │       ├── variants.ts             # 그대로
│   │       ├── Leaf.tsx
│   │       ├── PotSvg.tsx
│   │       ├── Bloom.tsx
│   │       └── PlantCreature.tsx
│   ├── features/
│   │   ├── home/ui/HomeContent.tsx         # RN 재작성
│   │   ├── check-action/ui/DailyActionList.tsx  # RN 재작성
│   │   ├── create-goal/
│   │   │   ├── model/useWizardFlow.ts      # 그대로
│   │   │   └── ui/                         # RN 재작성 (5파일)
│   │   ├── goal-detail/ui/GoalDetailContent.tsx  # RN 재작성
│   │   ├── goal-edit/ui/GoalEditContent.tsx      # RN 재작성
│   │   ├── view-calendar/
│   │   │   ├── model/useCalendar.ts        # 삭제 (react-native-calendars로 대체)
│   │   │   └── ui/CalendarView.tsx         # RN 재작성
│   │   └── share-progress/ui/ShareButton.tsx  # RN 재작성 (react-native Share API)
│   └── shared/
│       ├── api/
│       │   ├── client.ts       # 그대로
│       │   └── index.ts        # 그대로
│       ├── lib/
│       │   ├── date.ts         # 그대로
│       │   └── id.ts           # 그대로
│       ├── types/
│       │   └── index.ts        # 그대로
│       ├── theme/
│       │   └── index.ts        # NEW: JS 테마 객체
│       ├── providers/
│       │   └── DataProvider.tsx # 그대로 (react → react-native import만 변경)
│       └── ui/
│           ├── ThemeCard.tsx    # RN 재작성 (expo-linear-gradient + react-native-svg)
│           ├── TabBar.tsx       # RN 재작성 (Expo Router 커스텀 탭바)
│           ├── TabIcons.tsx     # react-native-svg로 변환
│           └── Wobble.tsx       # react-native-svg로 변환
├── assets/
│   └── fonts/                  # expo-font로 로드
├── db.json                     # 그대로
└── package.json
```

## 2. 재사용 (변경 없음)

그대로 복사하여 사용하는 파일들:

| 파일 | 이유 |
|------|------|
| `shared/types/index.ts` | 순수 TS 타입 |
| `shared/api/client.ts` | fetch 기반, RN에서 동일 |
| `shared/api/index.ts` | 위와 동일 |
| `shared/lib/date.ts` | date-fns, 플랫폼 무관 |
| `shared/lib/id.ts` | 순수 함수 |
| `entities/goal/model/store.ts` | zustand, 플랫폼 무관 |
| `entities/milestone/model/store.ts` | 위와 동일 |
| `entities/action/model/store.ts` | 위와 동일 |
| `entities/creature/ui/plant/variants.ts` | 순수 데이터 |
| `features/create-goal/model/useWizardFlow.ts` | 순수 React hook |
| `db.json` | json-server 시드 데이터 |

## 3. 테마 시스템

CSS 변수 → JS 테마 객체로 전환.

```ts
// src/shared/theme/index.ts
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
```

## 4. 네비게이션

Expo Router의 파일 기반 라우팅 사용.

- **5탭**: `(tabs)/_layout.tsx`에서 `<Tabs>` + 커스텀 `tabBar` 컴포넌트
- **스택**: 목표 상세/수정/생성은 `goals/` 폴더에서 스택 네비게이션
- 탭바 디자인: 웹과 동일한 플로팅 필 카드 스타일 (하단 safe area 대응)

```tsx
// app/(tabs)/_layout.tsx
<Tabs tabBar={(props) => <CustomTabBar {...props} />}>
  <Tabs.Screen name="index" options={{ title: "오늘" }} />
  <Tabs.Screen name="garden" options={{ title: "내 정원" }} />
  <Tabs.Screen name="milestones" options={{ title: "마일스톤" }} />
  <Tabs.Screen name="calendar" options={{ title: "캘린더" }} />
  <Tabs.Screen name="stats" options={{ title: "통계" }} />
</Tabs>
```

## 5. 주요 변환 패턴

### 5.1 HTML → RN 매핑

| 웹 | RN |
|----|-----|
| `<div>` | `<View>` |
| `<span>`, `<p>`, `<h1>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` |
| `<input>` | `<TextInput>` |
| `<Link href>` | `<Link href>` (expo-router) 또는 `router.push()` |
| `<svg>` | react-native-svg 컴포넌트 |
| CSS `className` | `StyleSheet.create()` |
| `style={{ ... }}` | `StyleSheet` 또는 인라인 (동일 패턴) |

### 5.2 SVG 변환 (PlantCreature 등)

```tsx
// 웹
<svg width={size} height={h} viewBox="0 0 40 68">
  <path d="..." fill={color} />
</svg>

// RN
import Svg, { Path } from "react-native-svg";
<Svg width={size} height={h} viewBox="0 0 40 68">
  <Path d="..." fill={color} />
</Svg>
```

SVG 컴포넌트(Leaf, PotSvg, Bloom, PlantCreature, Wobble, TabIcons, ThemeCard 장식)는 모두 이 패턴으로 변환. 구조와 props는 동일하게 유지.

### 5.3 ThemeCard

```tsx
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Ellipse, Path } from "react-native-svg";

// radial gradient는 RN에서 정확히 지원 안 됨
// → LinearGradient로 근사 + 배경색 조합
```

### 5.4 캘린더

react-calendar → react-native-calendars의 `<Calendar>` 컴포넌트.

```tsx
import { Calendar } from "react-native-calendars";

<Calendar
  markedDates={markedDates}
  onDayPress={(day) => setSelectedDate(day.dateString)}
  theme={{
    calendarBackground: "transparent",
    todayTextColor: theme.text,
    dayTextColor: theme.textSoft,
    arrowColor: theme.muted,
    // ...
  }}
/>
```

`markedDates` 객체로 완료된 날짜에 도트 표시, 선택된 날짜 하이라이트.

### 5.5 폰트

```tsx
// app/_layout.tsx
import { useFonts } from "expo-font";
import { IBMPlexSansKR_400Regular, ... } from "@expo-google-fonts/ibm-plex-sans-kr";
import { Caveat_400Regular, ... } from "@expo-google-fonts/caveat";
```

테마 객체에 폰트 패밀리 참조 추가:
```ts
export const fonts = {
  body: "IBMPlexSansKR_500Medium",
  bodyBold: "IBMPlexSansKR_700Bold",
  accent: "Caveat_600SemiBold",
};
```

### 5.6 Share 기능

html-to-image 기반 SNS 공유 → RN의 `Share` API 또는 `react-native-view-shot` + `Share`.

## 6. 핵심 의존성

| 패키지 | 용도 |
|--------|------|
| `expo` | 런타임 |
| `expo-router` | 파일 기반 라우팅 |
| `zustand` | 상태 관리 (그대로) |
| `date-fns` | 날짜 유틸 (그대로) |
| `react-native-svg` | SVG 일러스트 |
| `react-native-calendars` | 캘린더 |
| `expo-linear-gradient` | ThemeCard 그라데이션 |
| `expo-font` | 커스텀 폰트 |
| `@expo-google-fonts/ibm-plex-sans-kr` | 본문 폰트 |
| `@expo-google-fonts/caveat` | 악센트 폰트 |
| `json-server` | dev 서버 (그대로) |

## 7. API / json-server

변경 없음. RN에서 fetch로 동일하게 접근. 개발 시:
- json-server: `yarn api` (port 4000)
- Expo dev: `npx expo start`

RN 시뮬레이터에서 localhost 접근:
- iOS Simulator: `http://localhost:4000` (그대로)
- Android Emulator: `http://10.0.2.2:4000` (Android 전용 localhost alias)

`client.ts`의 `BASE_URL`을 환경변수 또는 Platform.select로 분기.

## 8. 스코프 외

- 위젯 (별도 스펙으로 진행)
- Firebase 연동
- 푸시 알림
- 오프라인 지원 / 캐싱
- 다크모드
- 앱스토어 배포 설정
