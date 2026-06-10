import type { FootballDataSnapshot } from "../shared/footballData";

interface VercelResponseLike {
  setHeader(name: string, value: string): void;
  status(code: number): VercelResponseLike;
  json(body: unknown): void;
}

const fallbackSnapshot: FootballDataSnapshot = {
  teams: [],
  matches: [],
  players: []
};

interface TheSportsDbEvent {
  idEvent: string;
  strTimestamp?: string;
  strHomeTeam?: string;
  strAwayTeam?: string;
  strVenue?: string;
  strLeague?: string;
  strSeason?: string;
  intHomeScore?: string;
  intAwayScore?: string;
}

interface TheSportsDbResponse {
  events?: TheSportsDbEvent[];
}

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "s-maxage=300, stale-while-revalidate=600"
    }
  });
}

async function loadTheSportsDbSnapshot(): Promise<FootballDataSnapshot> {
  const apiKey = process.env.THESPORTSDB_API_KEY || "3";
  const response = await fetch(`https://www.thesportsdb.com/api/v1/json/${apiKey}/eventsnextleague.php?id=4429`);

  if (!response.ok) {
    return fallbackSnapshot;
  }

  const data = (await response.json()) as TheSportsDbResponse;
  const events = data.events ?? [];
  const teamNames = Array.from(new Set(events.flatMap((event) => [event.strHomeTeam, event.strAwayTeam]).filter(Boolean))) as string[];
  const teams = teamNames.map((name, index) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    flag: name.slice(0, 1),
    group: "-",
    strengths: { attack: 75, midfield: 75, defense: 75, goalkeeper: 75 },
    climateFit: { hot: 70, cold: 70, humid: 70, rain: 70, altitude: 70 },
    tactics: index % 2 === 0 ? ["控球", "边路推进"] : ["防守反击", "定位球"]
  }));
  const teamIdByName = new Map(teams.map((team) => [team.name, team.id]));

  return {
    teams,
    matches: events.map((event) => ({
      id: event.idEvent,
      homeTeamId: teamIdByName.get(event.strHomeTeam ?? "") ?? "unknown-home",
      awayTeamId: teamIdByName.get(event.strAwayTeam ?? "") ?? "unknown-away",
      kickoff: event.strTimestamp ? `${event.strTimestamp}+00:00` : new Date().toISOString(),
      venueId: "world-cup-venue",
      stage: event.strLeague ?? "世界杯"
    })),
    players: []
  };
}

async function buildSnapshotResponse() {
  const snapshot = await loadTheSportsDbSnapshot();

  if (snapshot.matches.length > 0) {
    return { status: 200, body: snapshot };
  }

  return { status: 200, body: fallbackSnapshot };
}

export default async function handler(_request?: unknown, response?: VercelResponseLike) {
  const result = await buildSnapshotResponse();

  if (response) {
    response.setHeader("cache-control", "s-maxage=300, stale-while-revalidate=600");
    response.status(result.status).json(result.body);
    return;
  }

  return jsonResponse(result.status, result.body);
}
