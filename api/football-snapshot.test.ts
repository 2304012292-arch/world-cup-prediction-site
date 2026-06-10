import { describe, expect, it, vi } from "vitest";
import handler from "./football-snapshot";

describe("football-snapshot API", () => {
  it("maps TheSportsDB events into a football snapshot", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          events: [
            {
              idEvent: "2391728",
              strTimestamp: "2026-06-11T19:00:00",
              strHomeTeam: "Mexico",
              strAwayTeam: "South Africa",
              strLeague: "FIFA World Cup"
            }
          ]
        })
      })
    );

    const response = await handler();
    if (!response) {
      throw new Error("Expected handler to return a Response in direct-call mode");
    }
    const snapshot = await response.json();

    expect(snapshot.matches[0].homeTeamId).toBe("mexico");
    expect(snapshot.matches[0].awayTeamId).toBe("south-africa");
    expect(snapshot.teams.map((team: { name: string }) => team.name)).toContain("Mexico");
  });
});
