import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { matches, matchPredictions, teams, venues } from "../data/seedData";
import { MatchList } from "../components/MatchList";

describe("MatchList", () => {
  it("prioritizes the recommended score over model explanations", () => {
    render(<MatchList matches={matches} teams={teams} venues={venues} predictions={matchPredictions} onSelectMatch={vi.fn()} />);

    expect(screen.getByText("2-1")).toBeInTheDocument();
    expect(screen.queryByText(matchPredictions[0].reasons[0])).not.toBeInTheDocument();
  });
});
