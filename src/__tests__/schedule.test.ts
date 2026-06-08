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
