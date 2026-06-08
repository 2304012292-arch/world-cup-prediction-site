import { describe, expect, it } from "vitest";
import { matches, players, teams } from "../data/seedData";
import { buildMatchPrediction } from "../domain/predictionEngine";

describe("buildMatchPrediction", () => {
  it("returns win probabilities that add up to 100", () => {
    const prediction = buildMatchPrediction(matches[0], teams, players);

    expect(prediction.homeWin + prediction.draw + prediction.awayWin).toBe(100);
  });

  it("includes confidence, score, upset risk, and explanations", () => {
    const prediction = buildMatchPrediction(matches[0], teams, players);

    expect(prediction.confidence).toBeGreaterThan(0);
    expect(prediction.recommendedScore).toMatch(/^[0-9]-[0-9]$/);
    expect(prediction.upsetRisk).toBeGreaterThanOrEqual(0);
    expect(prediction.reasons).toHaveLength(3);
  });
});
