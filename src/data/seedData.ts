import type { ChampionPrediction, Match, MatchPrediction, Player, PredictionRecord, Team, Venue } from "../domain/types";

export const teams: Team[] = [
  { id: "fra", name: "法国", flag: "法", group: "D", strengths: { attack: 92, midfield: 88, defense: 84, goalkeeper: 83 }, climateFit: { hot: 74, cold: 78, humid: 70, rain: 76, altitude: 68 }, tactics: ["速度冲击", "高位反抢", "边路突破"] },
  { id: "bra", name: "巴西", flag: "巴", group: "G", strengths: { attack: 91, midfield: 86, defense: 82, goalkeeper: 85 }, climateFit: { hot: 88, cold: 64, humid: 82, rain: 75, altitude: 72 }, tactics: ["个人突破", "快速转换", "前场压迫"] },
  { id: "arg", name: "阿根廷", flag: "阿", group: "C", strengths: { attack: 88, midfield: 90, defense: 83, goalkeeper: 84 }, climateFit: { hot: 79, cold: 72, humid: 74, rain: 73, altitude: 76 }, tactics: ["中场控制", "短传渗透", "定位球"] },
  { id: "eng", name: "英格兰", flag: "英", group: "B", strengths: { attack: 87, midfield: 86, defense: 85, goalkeeper: 82 }, climateFit: { hot: 65, cold: 84, humid: 68, rain: 86, altitude: 62 }, tactics: ["边路传中", "定位球", "阵地推进"] },
  { id: "esp", name: "西班牙", flag: "西", group: "E", strengths: { attack: 84, midfield: 92, defense: 82, goalkeeper: 81 }, climateFit: { hot: 78, cold: 70, humid: 71, rain: 72, altitude: 67 }, tactics: ["控球", "高位压迫", "肋部渗透"] },
  { id: "ger", name: "德国", flag: "德", group: "A", strengths: { attack: 85, midfield: 87, defense: 80, goalkeeper: 82 }, climateFit: { hot: 66, cold: 86, humid: 69, rain: 80, altitude: 70 }, tactics: ["中路推进", "高压逼抢", "远射"] },
  { id: "por", name: "葡萄牙", flag: "葡", group: "H", strengths: { attack: 89, midfield: 85, defense: 81, goalkeeper: 80 }, climateFit: { hot: 76, cold: 70, humid: 72, rain: 74, altitude: 66 }, tactics: ["边路冲击", "反击", "定位球"] },
  { id: "ned", name: "荷兰", flag: "荷", group: "F", strengths: { attack: 84, midfield: 84, defense: 87, goalkeeper: 82 }, climateFit: { hot: 64, cold: 82, humid: 70, rain: 84, altitude: 65 }, tactics: ["三中卫", "快速纵深", "压迫"] }
];

export const venues: Venue[] = [
  { id: "metlife", name: "大都会体育场", city: "纽约/新泽西", latitude: 40.8135, longitude: -74.0745 },
  { id: "sofi", name: "洛杉矶体育场", city: "洛杉矶", latitude: 33.9535, longitude: -118.3392 }
];

export const matches: Match[] = [
  { id: "m1", homeTeamId: "fra", awayTeamId: "bra", kickoff: "2026-06-11T20:00:00+08:00", venueId: "metlife", stage: "小组赛" },
  { id: "m2", homeTeamId: "arg", awayTeamId: "eng", kickoff: "2026-06-12T03:00:00+08:00", venueId: "sofi", stage: "小组赛" },
  { id: "m3", homeTeamId: "esp", awayTeamId: "ger", kickoff: "2026-06-13T22:00:00+08:00", venueId: "metlife", stage: "小组赛" },
  { id: "m4", homeTeamId: "por", awayTeamId: "ned", kickoff: "2026-06-14T02:00:00+08:00", venueId: "sofi", stage: "小组赛" }
];

export const players: Player[] = [
  { id: "p1", teamId: "fra", name: "姆巴佩", position: "attack", importance: 0.95, recentMatches: [{ goals: 2, assists: 1, shots: 6, keyPasses: 2, tackles: 1, errors: 0, rating: 8.7 }, { goals: 1, assists: 0, shots: 5, keyPasses: 1, tackles: 0, errors: 0, rating: 8.1 }, { goals: 1, assists: 1, shots: 4, keyPasses: 3, tackles: 1, errors: 0, rating: 8.5 }] },
  { id: "p2", teamId: "bra", name: "维尼修斯", position: "attack", importance: 0.9, recentMatches: [{ goals: 1, assists: 1, shots: 5, keyPasses: 3, tackles: 1, errors: 0, rating: 8.3 }, { goals: 0, assists: 1, shots: 4, keyPasses: 2, tackles: 1, errors: 1, rating: 7.5 }, { goals: 2, assists: 0, shots: 7, keyPasses: 1, tackles: 0, errors: 0, rating: 8.6 }] },
  { id: "p3", teamId: "arg", name: "阿尔瓦雷斯", position: "attack", importance: 0.82, recentMatches: [{ goals: 1, assists: 0, shots: 4, keyPasses: 1, tackles: 2, errors: 0, rating: 7.8 }, { goals: 0, assists: 1, shots: 3, keyPasses: 2, tackles: 1, errors: 0, rating: 7.6 }, { goals: 1, assists: 1, shots: 5, keyPasses: 2, tackles: 1, errors: 0, rating: 8.1 }] },
  { id: "p4", teamId: "eng", name: "贝林厄姆", position: "midfield", importance: 0.92, recentMatches: [{ goals: 1, assists: 1, shots: 3, keyPasses: 4, tackles: 3, errors: 0, rating: 8.4 }, { goals: 0, assists: 1, shots: 2, keyPasses: 3, tackles: 2, errors: 0, rating: 7.9 }, { goals: 1, assists: 0, shots: 3, keyPasses: 2, tackles: 4, errors: 1, rating: 8.0 }] }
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
