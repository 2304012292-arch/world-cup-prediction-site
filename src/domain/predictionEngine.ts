import type { Match, MatchPrediction, Player, Team } from "./types";

function average(values: number[]) {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function teamStrength(team: Team) {
  return team.strengths.attack * 0.3 + team.strengths.midfield * 0.25 + team.strengths.defense * 0.25 + team.strengths.goalkeeper * 0.2;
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
  const remaining = 100 - Math.round(draw);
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
