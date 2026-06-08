import { matches, players, teams } from "../data/seedData";
import type { Match, Player, Team } from "../domain/types";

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
