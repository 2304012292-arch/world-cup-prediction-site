import { matches, players, teams } from "../data/seedData";
import type { FootballDataSnapshot } from "../domain/types";

function isSnapshot(value: unknown): value is FootballDataSnapshot {
  if (!value || typeof value !== "object") return false;
  const snapshot = value as FootballDataSnapshot;
  return Array.isArray(snapshot.teams) && Array.isArray(snapshot.matches) && Array.isArray(snapshot.players);
}

export function getSeedFootballDataSnapshot(): FootballDataSnapshot {
  return {
    teams,
    matches,
    players
  };
}

export async function loadFootballDataSnapshot(): Promise<FootballDataSnapshot> {
  try {
    const response = await fetch("/api/football-snapshot");
    if (!response.ok) return getSeedFootballDataSnapshot();

    const data = (await response.json()) as unknown;
    return isSnapshot(data) ? data : getSeedFootballDataSnapshot();
  } catch {
    return getSeedFootballDataSnapshot();
  }
}
