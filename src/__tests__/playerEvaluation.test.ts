import { describe, expect, it } from "vitest";
import { players } from "../data/seedData";
import { evaluatePlayer } from "../domain/playerEvaluation";

describe("evaluatePlayer", () => {
  it("returns a composite score and readable label", () => {
    const evaluation = evaluatePlayer(players[0]);

    expect(evaluation.score).toBeGreaterThan(0);
    expect(evaluation.label).toMatch(/火热|稳定|回升|下滑|风险/);
    expect(evaluation.summary).toContain(players[0].name);
  });
});
