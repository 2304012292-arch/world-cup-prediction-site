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

export interface FootballDataSnapshot {
  teams: Team[];
  matches: Match[];
  players: Player[];
}
