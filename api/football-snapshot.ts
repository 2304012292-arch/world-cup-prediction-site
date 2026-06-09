import type { FootballDataSnapshot } from "../shared/footballData";

const fallbackSnapshot: FootballDataSnapshot = {
  teams: [],
  matches: [],
  players: []
};

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "s-maxage=300, stale-while-revalidate=600"
    }
  });
}

export default async function handler() {
  const apiKey = process.env.API_FOOTBALL_KEY;

  if (!apiKey) {
    return jsonResponse(200, fallbackSnapshot);
  }

  return jsonResponse(501, {
    message: "API-FOOTBALL adapter is configured but not implemented yet.",
    teams: [],
    matches: [],
    players: []
  });
}
