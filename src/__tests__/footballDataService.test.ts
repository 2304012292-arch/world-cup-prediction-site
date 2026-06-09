import { afterEach, describe, expect, it, vi } from "vitest";
import { loadFootballDataSnapshot } from "../services/footballDataService";

describe("loadFootballDataSnapshot", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("falls back to seed data when the remote snapshot fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network error")));

    const snapshot = await loadFootballDataSnapshot();

    expect(snapshot.teams.length).toBeGreaterThan(0);
    expect(snapshot.matches.length).toBeGreaterThan(0);
    expect(snapshot.players.length).toBeGreaterThan(0);
  });
});
