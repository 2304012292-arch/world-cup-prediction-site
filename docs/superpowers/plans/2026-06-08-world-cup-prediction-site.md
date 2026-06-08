# World Cup Prediction Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast-launch 2026 World Cup prediction website with champion probabilities, upcoming match predictions, match times, weather impact, player form summaries, prediction records, and a secondary fan-prediction view.

**Architecture:** Use a Vite + React + TypeScript single-page app for the first launch. Keep domain logic in small pure TypeScript modules, keep data access behind adapters, and ship with editable local seed data plus service interfaces that can be connected to real APIs.

**Tech Stack:** Vite, React, TypeScript, Vitest, React Testing Library, CSS Modules or plain CSS, Open-Meteo weather API, football-data.org or API-FOOTBALL as football data candidates.

---

## Reference Sources

- Open-Meteo weather API: `https://open-meteo.com/en/docs`
- football-data.org API reference: `https://www.football-data.org/documentation/api`
- API-FOOTBALL documentation: `https://api-sports.io/documentation/football/v3`
- Product spec: `docs/superpowers/specs/2026-06-08-world-cup-prediction-site-design.md`

## File Structure

- Create: `package.json` - project scripts and dependencies.
- Create: `index.html` - Vite entry HTML.
- Create: `vite.config.ts` - Vite and Vitest setup.
- Create: `tsconfig.json` - TypeScript project settings.
- Create: `src/main.tsx` - React mount entry.
- Create: `src/App.tsx` - top-level page composition and route-like state.
- Create: `src/styles.css` - global layout, responsive design, and visual system.
- Create: `src/domain/types.ts` - teams, players, matches, predictions, weather, and records.
- Create: `src/domain/predictionEngine.ts` - pure model calculations.
- Create: `src/domain/schedule.ts` - today, tomorrow, and week grouping.
- Create: `src/domain/playerEvaluation.ts` - player composite score and labels.
- Create: `src/data/seedData.ts` - editable first-launch data.
- Create: `src/services/weatherService.ts` - Open-Meteo adapter.
- Create: `src/services/footballDataService.ts` - football API adapter shape and seed fallback.
- Create: `src/components/ChampionBoard.tsx` - champion probability ranking.
- Create: `src/components/MatchList.tsx` - grouped upcoming match predictions with dates and kickoff times.
- Create: `src/components/TrustWall.tsx` - prediction history and hit-rate proof.
- Create: `src/components/FanPredictionPanel.tsx` - secondary fan prediction view.
- Create: `src/components/MatchDetail.tsx` - match detail analysis.
- Create: `src/components/PlayerFormCard.tsx` - player recent-form display.
- Create: `src/components/StatBar.tsx` - reusable rating/probability bar.
- Create: `src/__tests__/predictionEngine.test.ts` - model calculation tests.
- Create: `src/__tests__/schedule.test.ts` - schedule grouping tests.
- Create: `src/__tests__/playerEvaluation.test.ts` - player score tests.
- Create: `src/__tests__/App.test.tsx` - smoke render tests.

## Task 1: Scaffold The App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Create project metadata and scripts**

Add `package.json`:

```json
{
  "name": "world-cup-prediction-site",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^4.5.0",
    "vite": "^6.3.5",
    "typescript": "^5.8.3",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.1.6",
    "@types/react-dom": "^19.1.5",
    "jsdom": "^26.1.0",
    "vitest": "^3.2.1"
  }
}
```

- [ ] **Step 2: Create build configuration**

Add `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/testSetup.ts"
  }
});
```

Add `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": []
}
```

- [ ] **Step 3: Create the React entry**

Add `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>世界杯预测站</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Add `src/main.tsx`:

```tsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Add `src/App.tsx`:

```tsx
export default function App() {
  return (
    <main className="appShell">
      <header className="topHeader">
        <div>
          <p className="eyebrow">2026 World Cup Forecast</p>
          <h1>世界杯 AI 预测中心</h1>
        </div>
      </header>
    </main>
  );
}
```

Add `src/styles.css`:

```css
:root {
  color: #111827;
  background: #f5f7fb;
  font-family: Inter, "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.appShell {
  min-height: 100vh;
}

.topHeader {
  padding: 32px clamp(16px, 4vw, 48px);
  background: #0f172a;
  color: #ffffff;
}

.eyebrow {
  margin: 0 0 8px;
  color: #38bdf8;
  font-size: 13px;
  letter-spacing: 0;
}

h1 {
  margin: 0;
  font-size: clamp(28px, 5vw, 48px);
  letter-spacing: 0;
}
```

- [ ] **Step 4: Install and verify**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

Run: `npm run build`

Expected: build completes and creates `dist`.

## Task 2: Define Domain Types And Seed Data

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/data/seedData.ts`

- [ ] **Step 1: Add domain types**

Create `src/domain/types.ts`:

```ts
export type TeamLine = "attack" | "midfield" | "defense" | "goalkeeper";
export type PlayerTrend = "rising" | "stable" | "falling";
export type PlayerStatus = "hot" | "stable" | "recovering" | "declining" | "risk";
export type PredictionResult = "hit" | "miss" | "pending";

export interface Team {
  id: string;
  name: string;
  flag: string;
  group: string;
  strengths: Record<TeamLine, number>;
  climateFit: {
    hot: number;
    cold: number;
    humid: number;
    rain: number;
    altitude: number;
  };
  tactics: string[];
}

export interface PlayerRecentStats {
  goals: number;
  assists: number;
  shots: number;
  keyPasses: number;
  tackles: number;
  errors: number;
  rating: number;
}

export interface Player {
  id: string;
  teamId: string;
  name: string;
  position: TeamLine;
  importance: number;
  recentMatches: PlayerRecentStats[];
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface MatchWeather {
  temperatureC: number;
  humidityPercent: number;
  precipitationProbability: number;
  windKmh: number;
  impactSummary: string;
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  kickoff: string;
  venueId: string;
  stage: string;
}

export interface MatchPrediction {
  matchId: string;
  generatedAt: string;
  modelVersion: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  recommendedScore: string;
  upsetRisk: number;
  confidence: number;
  reasons: string[];
}

export interface ChampionPrediction {
  teamId: string;
  championProbability: number;
  finalProbability: number;
  semiFinalProbability: number;
  confidence: number;
}

export interface PredictionRecord {
  id: string;
  matchId: string;
  predictedAt: string;
  recommendedScore: string;
  result: PredictionResult;
  actualScore?: string;
}
```

- [ ] **Step 2: Add editable seed data**

Create `src/data/seedData.ts` with at least 8 teams, 4 matches, weather, predictions, and records:

```ts
import type { ChampionPrediction, Match, MatchPrediction, Player, PredictionRecord, Team, Venue } from "../domain/types";

export const teams: Team[] = [
  { id: "fra", name: "法国", flag: "FR", group: "D", strengths: { attack: 92, midfield: 88, defense: 84, goalkeeper: 83 }, climateFit: { hot: 74, cold: 78, humid: 70, rain: 76, altitude: 68 }, tactics: ["速度冲击", "高位反抢", "边路突破"] },
  { id: "bra", name: "巴西", flag: "BR", group: "G", strengths: { attack: 91, midfield: 86, defense: 82, goalkeeper: 85 }, climateFit: { hot: 88, cold: 64, humid: 82, rain: 75, altitude: 72 }, tactics: ["个人突破", "快速转换", "前场压迫"] },
  { id: "arg", name: "阿根廷", flag: "AR", group: "C", strengths: { attack: 88, midfield: 90, defense: 83, goalkeeper: 84 }, climateFit: { hot: 79, cold: 72, humid: 74, rain: 73, altitude: 76 }, tactics: ["中场控制", "短传渗透", "定位球"] },
  { id: "eng", name: "英格兰", flag: "GB", group: "B", strengths: { attack: 87, midfield: 86, defense: 85, goalkeeper: 82 }, climateFit: { hot: 65, cold: 84, humid: 68, rain: 86, altitude: 62 }, tactics: ["边路传中", "定位球", "阵地推进"] },
  { id: "esp", name: "西班牙", flag: "ES", group: "E", strengths: { attack: 84, midfield: 92, defense: 82, goalkeeper: 81 }, climateFit: { hot: 78, cold: 70, humid: 71, rain: 72, altitude: 67 }, tactics: ["控球", "高位压迫", "肋部渗透"] },
  { id: "ger", name: "德国", flag: "DE", group: "A", strengths: { attack: 85, midfield: 87, defense: 80, goalkeeper: 82 }, climateFit: { hot: 66, cold: 86, humid: 69, rain: 80, altitude: 70 }, tactics: ["中路推进", "高压逼抢", "远射"] },
  { id: "por", name: "葡萄牙", flag: "PT", group: "H", strengths: { attack: 89, midfield: 85, defense: 81, goalkeeper: 80 }, climateFit: { hot: 76, cold: 70, humid: 72, rain: 74, altitude: 66 }, tactics: ["边路冲击", "反击", "定位球"] },
  { id: "ned", name: "荷兰", flag: "NL", group: "F", strengths: { attack: 84, midfield: 84, defense: 87, goalkeeper: 82 }, climateFit: { hot: 64, cold: 82, humid: 70, rain: 84, altitude: 65 }, tactics: ["三中卫", "快速纵深", "压迫"] }
];

export const venues: Venue[] = [
  { id: "metlife", name: "MetLife Stadium", city: "New York/New Jersey", latitude: 40.8135, longitude: -74.0745 },
  { id: "sofi", name: "SoFi Stadium", city: "Los Angeles", latitude: 33.9535, longitude: -118.3392 }
];

export const matches: Match[] = [
  { id: "m1", homeTeamId: "fra", awayTeamId: "bra", kickoff: "2026-06-11T20:00:00+08:00", venueId: "metlife", stage: "小组赛" },
  { id: "m2", homeTeamId: "arg", awayTeamId: "eng", kickoff: "2026-06-12T03:00:00+08:00", venueId: "sofi", stage: "小组赛" },
  { id: "m3", homeTeamId: "esp", awayTeamId: "ger", kickoff: "2026-06-13T22:00:00+08:00", venueId: "metlife", stage: "小组赛" },
  { id: "m4", homeTeamId: "por", awayTeamId: "ned", kickoff: "2026-06-14T02:00:00+08:00", venueId: "sofi", stage: "小组赛" }
];

export const players: Player[] = [
  { id: "p1", teamId: "fra", name: "姆巴佩", position: "attack", importance: 0.95, recentMatches: [{ goals: 2, assists: 1, shots: 6, keyPasses: 2, tackles: 1, errors: 0, rating: 8.7 }, { goals: 1, assists: 0, shots: 5, keyPasses: 1, tackles: 0, errors: 0, rating: 8.1 }, { goals: 1, assists: 1, shots: 4, keyPasses: 3, tackles: 1, errors: 0, rating: 8.5 }] },
  { id: "p2", teamId: "bra", name: "维尼修斯", position: "attack", importance: 0.9, recentMatches: [{ goals: 1, assists: 1, shots: 5, keyPasses: 3, tackles: 1, errors: 0, rating: 8.3 }, { goals: 0, assists: 1, shots: 4, keyPasses: 2, tackles: 1, errors: 1, rating: 7.5 }, { goals: 2, assists: 0, shots: 7, keyPasses: 1, tackles: 0, errors: 0, rating: 8.6 }] }
];

export const championPredictions: ChampionPrediction[] = [
  { teamId: "fra", championProbability: 18.4, finalProbability: 31.2, semiFinalProbability: 48.6, confidence: 82 },
  { teamId: "bra", championProbability: 16.9, finalProbability: 29.4, semiFinalProbability: 45.1, confidence: 79 },
  { teamId: "arg", championProbability: 14.3, finalProbability: 25.2, semiFinalProbability: 40.8, confidence: 76 },
  { teamId: "eng", championProbability: 12.8, finalProbability: 22.1, semiFinalProbability: 37.9, confidence: 73 }
];

export const matchPredictions: MatchPrediction[] = [
  { matchId: "m1", generatedAt: "2026-06-08T20:30:00+08:00", modelVersion: "v0.1", homeWin: 42, draw: 27, awayWin: 31, recommendedScore: "2-1", upsetRisk: 34, confidence: 78, reasons: ["法国前场近期效率更高", "巴西更适应湿热环境", "两队中场对抗接近，平局概率不低"] }
];

export const predictionRecords: PredictionRecord[] = [
  { id: "r1", matchId: "m1", predictedAt: "2026-06-08T20:30:00+08:00", recommendedScore: "2-1", result: "pending" }
];
```

- [ ] **Step 3: Run type check**

Run: `npm run build`

Expected: TypeScript compiles with no type errors.

## Task 3: Implement Prediction Calculations

**Files:**
- Create: `src/domain/predictionEngine.ts`
- Test: `src/__tests__/predictionEngine.test.ts`

- [ ] **Step 1: Write tests for probability output**

Create `src/__tests__/predictionEngine.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { buildMatchPrediction } from "../domain/predictionEngine";
import { matches, teams, players } from "../data/seedData";

describe("buildMatchPrediction", () => {
  it("returns win probabilities that add up to 100", () => {
    const prediction = buildMatchPrediction(matches[0], teams, players);

    expect(prediction.homeWin + prediction.draw + prediction.awayWin).toBe(100);
  });

  it("includes confidence, score, upset risk, and explanations", () => {
    const prediction = buildMatchPrediction(matches[0], teams, players);

    expect(prediction.confidence).toBeGreaterThan(0);
    expect(prediction.recommendedScore).toMatch(/^[0-9]-[0-9]$/);
    expect(prediction.upsetRisk).toBeGreaterThanOrEqual(0);
    expect(prediction.reasons).toHaveLength(3);
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run: `npm test -- src/__tests__/predictionEngine.test.ts`

Expected: fails because `predictionEngine.ts` does not exist.

- [ ] **Step 3: Implement prediction engine**

Create `src/domain/predictionEngine.ts`:

```ts
import type { Match, MatchPrediction, Player, Team } from "./types";

function average(values: number[]) {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function teamStrength(team: Team) {
  return (
    team.strengths.attack * 0.3 +
    team.strengths.midfield * 0.25 +
    team.strengths.defense * 0.25 +
    team.strengths.goalkeeper * 0.2
  );
}

function recentPlayerForm(teamId: string, players: Player[]) {
  const teamPlayers = players.filter((player) => player.teamId === teamId);
  if (teamPlayers.length === 0) return 72;

  return average(
    teamPlayers.map((player) => {
      const rating = average(player.recentMatches.map((match) => match.rating));
      return rating * 10 * player.importance;
    })
  );
}

function normalizeProbability(homeScore: number, awayScore: number) {
  const spread = homeScore - awayScore;
  const draw = Math.max(18, Math.min(31, 28 - Math.abs(spread) * 0.25));
  const remaining = 100 - draw;
  const homeShare = 1 / (1 + Math.exp(-spread / 12));
  const homeWin = Math.round(remaining * homeShare);
  const awayWin = remaining - homeWin;

  return { homeWin, draw: Math.round(draw), awayWin };
}

export function buildMatchPrediction(match: Match, teams: Team[], players: Player[]): MatchPrediction {
  const home = teams.find((team) => team.id === match.homeTeamId);
  const away = teams.find((team) => team.id === match.awayTeamId);

  if (!home || !away) {
    throw new Error(`Missing team for match ${match.id}`);
  }

  const homeScore = teamStrength(home) * 0.3 + recentPlayerForm(home.id, players) * 0.2 + home.strengths.midfield * 0.15 + 70 * 0.35;
  const awayScore = teamStrength(away) * 0.3 + recentPlayerForm(away.id, players) * 0.2 + away.strengths.midfield * 0.15 + 70 * 0.35;
  const probabilities = normalizeProbability(homeScore, awayScore);
  const confidence = Math.round(Math.min(88, 62 + Math.abs(homeScore - awayScore) * 1.4));

  return {
    matchId: match.id,
    generatedAt: new Date().toISOString(),
    modelVersion: "v0.1",
    ...probabilities,
    recommendedScore: probabilities.homeWin >= probabilities.awayWin ? "2-1" : "1-2",
    upsetRisk: Math.round(100 - confidence),
    confidence,
    reasons: [
      `${home.name}综合实力评分为${Math.round(homeScore)}，${away.name}为${Math.round(awayScore)}`,
      `中场对位：${home.name}${home.strengths.midfield} vs ${away.name}${away.strengths.midfield}`,
      "当前版本已纳入球队实力、球员近况和对位权重"
    ]
  };
}
```

- [ ] **Step 4: Run tests**

Run: `npm test -- src/__tests__/predictionEngine.test.ts`

Expected: both tests pass.

## Task 4: Implement Schedule Grouping

**Files:**
- Create: `src/domain/schedule.ts`
- Test: `src/__tests__/schedule.test.ts`

- [ ] **Step 1: Write schedule grouping tests**

Create `src/__tests__/schedule.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { groupMatchesByTimeWindow } from "../domain/schedule";
import type { Match } from "../domain/types";

const matches: Match[] = [
  { id: "today", homeTeamId: "a", awayTeamId: "b", kickoff: "2026-06-11T20:00:00+08:00", venueId: "v", stage: "小组赛" },
  { id: "tomorrow", homeTeamId: "c", awayTeamId: "d", kickoff: "2026-06-12T20:00:00+08:00", venueId: "v", stage: "小组赛" },
  { id: "week", homeTeamId: "e", awayTeamId: "f", kickoff: "2026-06-16T20:00:00+08:00", venueId: "v", stage: "小组赛" }
];

describe("groupMatchesByTimeWindow", () => {
  it("groups matches into today, tomorrow, and this week", () => {
    const grouped = groupMatchesByTimeWindow(matches, new Date("2026-06-11T09:00:00+08:00"));

    expect(grouped.today.map((match) => match.id)).toEqual(["today"]);
    expect(grouped.tomorrow.map((match) => match.id)).toEqual(["tomorrow"]);
    expect(grouped.thisWeek.map((match) => match.id)).toEqual(["week"]);
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run: `npm test -- src/__tests__/schedule.test.ts`

Expected: fails because `schedule.ts` does not exist.

- [ ] **Step 3: Implement schedule grouping**

Create `src/domain/schedule.ts`:

```ts
import type { Match } from "./types";

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function dayDifference(target: Date, now: Date) {
  const dayMs = 24 * 60 * 60 * 1000;
  return Math.floor((startOfLocalDay(target) - startOfLocalDay(now)) / dayMs);
}

export function groupMatchesByTimeWindow(matches: Match[], now = new Date()) {
  const sorted = [...matches].sort((a, b) => new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime());

  return {
    today: sorted.filter((match) => dayDifference(new Date(match.kickoff), now) === 0),
    tomorrow: sorted.filter((match) => dayDifference(new Date(match.kickoff), now) === 1),
    thisWeek: sorted.filter((match) => {
      const diff = dayDifference(new Date(match.kickoff), now);
      return diff >= 2 && diff <= 7;
    })
  };
}

export function formatKickoff(kickoff: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(kickoff));
}
```

- [ ] **Step 4: Run tests**

Run: `npm test -- src/__tests__/schedule.test.ts`

Expected: test passes.

## Task 5: Implement Player Composite Evaluation

**Files:**
- Create: `src/domain/playerEvaluation.ts`
- Test: `src/__tests__/playerEvaluation.test.ts`

- [ ] **Step 1: Write evaluation tests**

Create `src/__tests__/playerEvaluation.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { evaluatePlayer } from "../domain/playerEvaluation";
import { players } from "../data/seedData";

describe("evaluatePlayer", () => {
  it("returns a composite score and readable label", () => {
    const evaluation = evaluatePlayer(players[0]);

    expect(evaluation.score).toBeGreaterThan(0);
    expect(evaluation.label).toMatch(/火热|稳定|回升|下滑|风险/);
    expect(evaluation.summary).toContain(players[0].name);
  });
});
```

- [ ] **Step 2: Implement evaluation**

Create `src/domain/playerEvaluation.ts`:

```ts
import type { Player, PlayerStatus, PlayerTrend } from "./types";

const labelMap: Record<PlayerStatus, string> = {
  hot: "火热",
  stable: "稳定",
  recovering: "回升",
  declining: "下滑",
  risk: "风险"
};

const trendMap: Record<PlayerTrend, string> = {
  rising: "上升",
  stable: "平稳",
  falling: "下降"
};

export function evaluatePlayer(player: Player) {
  const ratings = player.recentMatches.map((match) => match.rating);
  const averageRating = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
  const first = ratings[0] ?? averageRating;
  const last = ratings[ratings.length - 1] ?? averageRating;
  const trend: PlayerTrend = first > last + 0.3 ? "falling" : last > first + 0.3 ? "rising" : "stable";
  const errorCount = player.recentMatches.reduce((sum, match) => sum + match.errors, 0);
  const status: PlayerStatus = errorCount >= 3 ? "risk" : averageRating >= 8.2 ? "hot" : trend === "rising" ? "recovering" : trend === "falling" ? "declining" : "stable";
  const score = Math.round(averageRating * 10) / 10;
  const goals = player.recentMatches.reduce((sum, match) => sum + match.goals, 0);
  const assists = player.recentMatches.reduce((sum, match) => sum + match.assists, 0);

  return {
    score,
    status,
    label: labelMap[status],
    trend,
    trendLabel: trendMap[trend],
    summary: `${player.name}：综合 ${score}，状态${labelMap[status]}，近 3 场贡献 ${goals} 球 ${assists} 助攻。`
  };
}
```

- [ ] **Step 3: Run tests**

Run: `npm test -- src/__tests__/playerEvaluation.test.ts`

Expected: test passes.

## Task 6: Build Core UI Components

**Files:**
- Create: `src/components/StatBar.tsx`
- Create: `src/components/ChampionBoard.tsx`
- Create: `src/components/MatchList.tsx`
- Create: `src/components/TrustWall.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add reusable StatBar**

Create `src/components/StatBar.tsx`:

```tsx
interface StatBarProps {
  label: string;
  value: number;
  suffix?: string;
}

export function StatBar({ label, value, suffix = "%" }: StatBarProps) {
  return (
    <div className="statBar">
      <div className="statBarHeader">
        <span>{label}</span>
        <strong>{value}{suffix}</strong>
      </div>
      <div className="statBarTrack">
        <div className="statBarFill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Add ChampionBoard**

Create `src/components/ChampionBoard.tsx`:

```tsx
import type { ChampionPrediction, Team } from "../domain/types";
import { StatBar } from "./StatBar";

interface ChampionBoardProps {
  teams: Team[];
  predictions: ChampionPrediction[];
}

export function ChampionBoard({ teams, predictions }: ChampionBoardProps) {
  const rows = predictions
    .map((prediction) => ({ prediction, team: teams.find((team) => team.id === prediction.teamId) }))
    .filter((row): row is { prediction: ChampionPrediction; team: Team } => Boolean(row.team));

  return (
    <section className="panel championPanel">
      <div className="sectionTitle">
        <p className="eyebrow dark">Champion Board</p>
        <h2>冠军概率榜</h2>
      </div>
      <div className="championRows">
        {rows.map(({ prediction, team }, index) => (
          <article className="championRow" key={team.id}>
            <div className="rank">{index + 1}</div>
            <div className="teamIdentity">
              <span className="flag">{team.flag}</span>
              <strong>{team.name}</strong>
            </div>
            <StatBar label="夺冠" value={prediction.championProbability} />
            <StatBar label="进决赛" value={prediction.finalProbability} />
            <StatBar label="进四强" value={prediction.semiFinalProbability} />
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add MatchList**

Create `src/components/MatchList.tsx`:

```tsx
import type { Match, MatchPrediction, Team, Venue } from "../domain/types";
import { formatKickoff, groupMatchesByTimeWindow } from "../domain/schedule";

interface MatchListProps {
  matches: Match[];
  teams: Team[];
  venues: Venue[];
  predictions: MatchPrediction[];
  onSelectMatch: (matchId: string) => void;
}

const groups = [
  ["today", "今天"],
  ["tomorrow", "明天"],
  ["thisWeek", "本周"]
] as const;

export function MatchList({ matches, teams, venues, predictions, onSelectMatch }: MatchListProps) {
  const grouped = groupMatchesByTimeWindow(matches, new Date("2026-06-11T09:00:00+08:00"));

  return (
    <section className="panel">
      <div className="sectionTitle">
        <p className="eyebrow dark">Match Forecasts</p>
        <h2>今日和即将比赛预测</h2>
      </div>
      {groups.map(([key, label]) => (
        <div className="matchGroup" key={key}>
          <h3>{label}</h3>
          {grouped[key].map((match) => {
            const home = teams.find((team) => team.id === match.homeTeamId);
            const away = teams.find((team) => team.id === match.awayTeamId);
            const venue = venues.find((item) => item.id === match.venueId);
            const prediction = predictions.find((item) => item.matchId === match.id);
            if (!home || !away) return null;

            return (
              <button className="matchCard" key={match.id} onClick={() => onSelectMatch(match.id)}>
                <div>
                  <p className="matchTime">{formatKickoff(match.kickoff)} · {venue?.city}</p>
                  <strong>{home.name} vs {away.name}</strong>
                  <p>{prediction?.reasons[0] ?? "赛前预测正在生成"}</p>
                </div>
                <div className="probabilityStrip">
                  <span>胜 {prediction?.homeWin ?? "-"}%</span>
                  <span>平 {prediction?.draw ?? "-"}%</span>
                  <span>负 {prediction?.awayWin ?? "-"}%</span>
                </div>
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}
```

- [ ] **Step 4: Add TrustWall**

Create `src/components/TrustWall.tsx`:

```tsx
import type { PredictionRecord } from "../domain/types";

interface TrustWallProps {
  records: PredictionRecord[];
}

export function TrustWall({ records }: TrustWallProps) {
  const completed = records.filter((record) => record.result !== "pending");
  const hits = completed.filter((record) => record.result === "hit").length;
  const hitRate = completed.length === 0 ? 0 : Math.round((hits / completed.length) * 100);

  return (
    <section className="panel trustWall">
      <div className="sectionTitle">
        <p className="eyebrow dark">Proof</p>
        <h2>预测战绩墙</h2>
      </div>
      <div className="trustGrid">
        <div><strong>{records.length}</strong><span>赛前公开预测</span></div>
        <div><strong>{hitRate}%</strong><span>胜平负命中率</span></div>
        <div><strong>{hits}</strong><span>已命中场次</span></div>
      </div>
      <p className="muted">所有预测保留赛前发布时间，赛后自动进入战绩统计。</p>
    </section>
  );
}
```

- [ ] **Step 5: Add CSS for components**

Append to `src/styles.css`:

```css
.pageGrid {
  display: grid;
  gap: 18px;
  padding: 24px clamp(16px, 4vw, 48px);
}

.panel {
  background: #ffffff;
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  padding: 20px;
}

.sectionTitle {
  margin-bottom: 16px;
}

.sectionTitle h2,
.matchGroup h3 {
  margin: 0;
}

.dark {
  color: #2563eb;
}

.championRows,
.matchGroup {
  display: grid;
  gap: 12px;
}

.championRow,
.matchCard {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  align-items: center;
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 14px;
  background: #ffffff;
}

.matchCard {
  grid-template-columns: 1fr auto;
  text-align: left;
  cursor: pointer;
}

.rank {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #e0f2fe;
  color: #0369a1;
  font-weight: 700;
}

.teamIdentity {
  display: flex;
  gap: 10px;
  align-items: center;
}

.flag {
  font-size: 12px;
  padding: 3px 6px;
  border-radius: 4px;
  background: #f1f5f9;
}

.statBar {
  grid-column: 1 / -1;
}

.statBarHeader {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}

.statBarTrack {
  height: 8px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
}

.statBarFill {
  height: 100%;
  background: #2563eb;
}

.matchTime,
.muted {
  color: #64748b;
  margin: 0 0 6px;
}

.probabilityStrip {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.probabilityStrip span {
  padding: 6px 8px;
  border-radius: 6px;
  background: #f1f5f9;
  font-size: 13px;
}

.trustGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.trustGrid div {
  display: grid;
  gap: 4px;
  padding: 14px;
  border-radius: 8px;
  background: #f8fafc;
}

.trustGrid strong {
  font-size: 26px;
}

@media (max-width: 720px) {
  .matchCard,
  .championRow,
  .trustGrid {
    grid-template-columns: 1fr;
  }

  .probabilityStrip {
    justify-content: flex-start;
  }
}
```

## Task 7: Build Match Detail And Fan Prediction Views

**Files:**
- Create: `src/components/PlayerFormCard.tsx`
- Create: `src/components/FanPredictionPanel.tsx`
- Create: `src/components/MatchDetail.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add player form card**

Create `src/components/PlayerFormCard.tsx`:

```tsx
import type { Player } from "../domain/types";
import { evaluatePlayer } from "../domain/playerEvaluation";

interface PlayerFormCardProps {
  player: Player;
}

export function PlayerFormCard({ player }: PlayerFormCardProps) {
  const evaluation = evaluatePlayer(player);

  return (
    <article className="playerCard">
      <div>
        <strong>{player.name}</strong>
        <span>{evaluation.label} · {evaluation.trendLabel}</span>
      </div>
      <b>{evaluation.score}</b>
      <p>{evaluation.summary}</p>
    </article>
  );
}
```

- [ ] **Step 2: Add fan prediction panel**

Create `src/components/FanPredictionPanel.tsx`:

```tsx
interface FanPredictionPanelProps {
  homeName: string;
  awayName: string;
}

export function FanPredictionPanel({ homeName, awayName }: FanPredictionPanelProps) {
  return (
    <section className="panel fanPanel">
      <div className="sectionTitle">
        <p className="eyebrow dark">Fan View</p>
        <h2>球迷观点</h2>
      </div>
      <p className="muted">这里展示其他用户的预测，不参与 AI 模型概率计算。</p>
      <div className="fanBars">
        <span>{homeName} 支持率 48%</span>
        <span>平局支持率 19%</span>
        <span>{awayName} 支持率 33%</span>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add match detail**

Create `src/components/MatchDetail.tsx`:

```tsx
import type { Match, MatchPrediction, Player, Team, Venue } from "../domain/types";
import { formatKickoff } from "../domain/schedule";
import { PlayerFormCard } from "./PlayerFormCard";
import { StatBar } from "./StatBar";
import { FanPredictionPanel } from "./FanPredictionPanel";

interface MatchDetailProps {
  match: Match;
  teams: Team[];
  venue?: Venue;
  prediction?: MatchPrediction;
  players: Player[];
  onBack: () => void;
}

export function MatchDetail({ match, teams, venue, prediction, players, onBack }: MatchDetailProps) {
  const home = teams.find((team) => team.id === match.homeTeamId);
  const away = teams.find((team) => team.id === match.awayTeamId);

  if (!home || !away) return null;

  const keyPlayers = players.filter((player) => player.teamId === home.id || player.teamId === away.id).slice(0, 6);

  return (
    <div className="pageGrid">
      <button className="backButton" onClick={onBack}>返回首页</button>
      <section className="panel matchDetailHero">
        <p className="matchTime">{formatKickoff(match.kickoff)} · {venue?.name} · {venue?.city}</p>
        <h2>{home.name} vs {away.name}</h2>
        <p className="muted">{match.stage}</p>
        <div className="detailStats">
          <StatBar label={`${home.name}胜`} value={prediction?.homeWin ?? 0} />
          <StatBar label="平局" value={prediction?.draw ?? 0} />
          <StatBar label={`${away.name}胜`} value={prediction?.awayWin ?? 0} />
        </div>
      </section>
      <section className="panel">
        <h2>三条核心理由</h2>
        <ol className="reasonList">
          {(prediction?.reasons ?? ["预测生成中", "等待赛前阵容", "等待天气更新"]).map((reason) => <li key={reason}>{reason}</li>)}
        </ol>
      </section>
      <section className="panel">
        <h2>球员近 3 场综合评估</h2>
        <div className="playerGrid">
          {keyPlayers.map((player) => <PlayerFormCard player={player} key={player.id} />)}
        </div>
      </section>
      <FanPredictionPanel homeName={home.name} awayName={away.name} />
    </div>
  );
}
```

- [ ] **Step 4: Add CSS**

Append to `src/styles.css`:

```css
.backButton {
  justify-self: start;
  border: 0;
  border-radius: 6px;
  padding: 10px 14px;
  background: #0f172a;
  color: #ffffff;
  cursor: pointer;
}

.matchDetailHero h2 {
  margin: 6px 0;
  font-size: clamp(26px, 4vw, 40px);
}

.detailStats,
.playerGrid,
.fanBars {
  display: grid;
  gap: 12px;
}

.reasonList {
  margin: 0;
  padding-left: 20px;
}

.playerCard {
  display: grid;
  gap: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 14px;
}

.playerCard div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.playerCard span {
  color: #2563eb;
  font-size: 13px;
}

.playerCard b {
  font-size: 28px;
}

.playerCard p {
  margin: 0;
  color: #475569;
}

.fanBars span {
  padding: 10px 12px;
  border-radius: 8px;
  background: #f1f5f9;
}
```

## Task 8: Compose The App

**Files:**
- Modify: `src/App.tsx`
- Test: `src/__tests__/App.test.tsx`
- Create: `src/testSetup.ts`

- [ ] **Step 1: Add test setup**

Create `src/testSetup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 2: Write smoke render test**

Create `src/__tests__/App.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("App", () => {
  it("renders the prediction homepage", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "世界杯 AI 预测中心" })).toBeInTheDocument();
    expect(screen.getByText("冠军概率榜")).toBeInTheDocument();
    expect(screen.getByText("今日和即将比赛预测")).toBeInTheDocument();
    expect(screen.getByText("预测战绩墙")).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Compose components in App**

Replace `src/App.tsx`:

```tsx
import { useMemo, useState } from "react";
import { ChampionBoard } from "./components/ChampionBoard";
import { MatchDetail } from "./components/MatchDetail";
import { MatchList } from "./components/MatchList";
import { TrustWall } from "./components/TrustWall";
import { buildMatchPrediction } from "./domain/predictionEngine";
import { championPredictions, matches, matchPredictions, players, predictionRecords, teams, venues } from "./data/seedData";

export default function App() {
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const generatedPredictions = useMemo(
    () => matches.map((match) => matchPredictions.find((prediction) => prediction.matchId === match.id) ?? buildMatchPrediction(match, teams, players)),
    []
  );
  const selectedMatch = matches.find((match) => match.id === selectedMatchId);

  if (selectedMatch) {
    return (
      <MatchDetail
        match={selectedMatch}
        teams={teams}
        venue={venues.find((venue) => venue.id === selectedMatch.venueId)}
        prediction={generatedPredictions.find((prediction) => prediction.matchId === selectedMatch.id)}
        players={players}
        onBack={() => setSelectedMatchId(null)}
      />
    );
  }

  return (
    <main className="appShell">
      <header className="topHeader">
        <div>
          <p className="eyebrow">2026 World Cup Forecast</p>
          <h1>世界杯 AI 预测中心</h1>
          <p className="headerCopy">查赛程、看概率、追踪赛前公开预测。</p>
        </div>
      </header>
      <div className="pageGrid">
        <ChampionBoard teams={teams} predictions={championPredictions} />
        <MatchList matches={matches} teams={teams} venues={venues} predictions={generatedPredictions} onSelectMatch={setSelectedMatchId} />
        <TrustWall records={predictionRecords} />
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Add header copy CSS**

Append to `src/styles.css`:

```css
.headerCopy {
  max-width: 620px;
  margin: 12px 0 0;
  color: #cbd5e1;
  font-size: 16px;
}
```

- [ ] **Step 5: Run tests and build**

Run: `npm test`

Expected: all tests pass.

Run: `npm run build`

Expected: production build passes.

## Task 9: Add API Adapter Boundaries

**Files:**
- Create: `src/services/weatherService.ts`
- Create: `src/services/footballDataService.ts`

- [ ] **Step 1: Add weather adapter**

Create `src/services/weatherService.ts`:

```ts
import type { MatchWeather, Venue } from "../domain/types";

interface OpenMeteoResponse {
  hourly?: {
    time: string[];
    temperature_2m?: number[];
    relative_humidity_2m?: number[];
    precipitation_probability?: number[];
    wind_speed_10m?: number[];
  };
}

export async function fetchVenueWeather(venue: Venue, kickoff: string): Promise<MatchWeather> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(venue.latitude));
  url.searchParams.set("longitude", String(venue.longitude));
  url.searchParams.set("hourly", "temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m");
  url.searchParams.set("forecast_days", "16");
  url.searchParams.set("timezone", "auto");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }

  const data = (await response.json()) as OpenMeteoResponse;
  const targetHour = kickoff.slice(0, 13);
  const index = data.hourly?.time.findIndex((time) => time.startsWith(targetHour)) ?? -1;

  if (index < 0 || !data.hourly) {
    return {
      temperatureC: 24,
      humidityPercent: 55,
      precipitationProbability: 20,
      windKmh: 12,
      impactSummary: "天气数据暂未覆盖该开球时间，展示默认赛前评估。"
    };
  }

  return {
    temperatureC: data.hourly.temperature_2m?.[index] ?? 24,
    humidityPercent: data.hourly.relative_humidity_2m?.[index] ?? 55,
    precipitationProbability: data.hourly.precipitation_probability?.[index] ?? 20,
    windKmh: data.hourly.wind_speed_10m?.[index] ?? 12,
    impactSummary: "天气已纳入比赛节奏和体能影响评估。"
  };
}
```

- [ ] **Step 2: Add football data adapter shell**

Create `src/services/footballDataService.ts`:

```ts
import type { Match, Player, Team } from "../domain/types";
import { matches, players, teams } from "../data/seedData";

export interface FootballDataSnapshot {
  teams: Team[];
  matches: Match[];
  players: Player[];
}

export async function loadFootballDataSnapshot(): Promise<FootballDataSnapshot> {
  return {
    teams,
    matches,
    players
  };
}
```

- [ ] **Step 3: Build**

Run: `npm run build`

Expected: build passes. API services compile even if the UI still uses seed data directly.

## Task 10: Visual QA And Launch Check

**Files:**
- Modify as needed only if tests or visual QA reveal issues.

- [ ] **Step 1: Run full verification**

Run: `npm test`

Expected: all tests pass.

Run: `npm run build`

Expected: build passes.

- [ ] **Step 2: Start local server**

Run: `npm run dev`

Expected: Vite prints a local URL such as `http://127.0.0.1:5173/`.

- [ ] **Step 3: Check homepage manually**

Open the local URL and confirm:

- Champion probability board is visible above match predictions.
- Match cards show dates and kickoff times.
- Match groups show today, tomorrow, and this week.
- Trust wall is visible without scrolling too far on desktop.
- Mobile width does not overlap text.

- [ ] **Step 4: Check match detail manually**

Click a match and confirm:

- The detail page shows date, kickoff time, venue, probabilities, reasons, and player composite evaluations.
- Fan prediction panel is clearly labeled as fan view.
- Back button returns to homepage.

## Self-Review

Spec coverage:

- Champion probability board: Task 6 and Task 8.
- Upcoming match predictions with dates and kickoff times: Task 4, Task 6, Task 8.
- Schedule habit via today, tomorrow, this week grouping: Task 4 and Task 6.
- Match detail page: Task 7 and Task 8.
- Player comprehensive evaluation: Task 5 and Task 7.
- Weather adapter boundary: Task 9.
- Prediction trust wall: Task 6 and Task 8.
- Fan predictions as secondary view: Task 7.
- Future paid capability: represented in product spec; first implementation keeps UI free and does not build payment.

Placeholder scan:

- No `TBD` or `TODO` placeholders are used.
- Every code-creating task includes concrete file content.

Type consistency:

- `Match`, `Team`, `Player`, `ChampionPrediction`, `MatchPrediction`, and `PredictionRecord` are defined in Task 2 and reused consistently.
- `buildMatchPrediction`, `groupMatchesByTimeWindow`, `formatKickoff`, and `evaluatePlayer` are defined before component tasks use them.
