import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../App";

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  function mockWeather() {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("/api/football-snapshot")) {
          return Promise.reject(new Error("use seed data"));
        }

        return Promise.resolve({
          ok: true,
          json: async () => ({
            hourly: {
              time: ["2026-06-11T20:00"],
              temperature_2m: [26],
              relative_humidity_2m: [62],
              precipitation_probability: [18],
              wind_speed_10m: [14]
            }
          })
        });
      })
    );
  }

  it("renders the prediction homepage", () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("use seed data")));
    render(<App />);

    expect(screen.getByRole("heading", { name: "世界杯智能预测中心" })).toBeInTheDocument();
    expect(screen.getByText("冠军概率榜")).toBeInTheDocument();
    expect(screen.getByText("今日和即将比赛预测")).toBeInTheDocument();
    expect(screen.getByText("预测战绩墙")).toBeInTheDocument();
  });

  it("shows upset warning details after opening a match", async () => {
    mockWeather();
    render(<App />);

    await userEvent.click(screen.getByRole("button", { name: /法国 vs 巴西/ }));

    expect(screen.getByText("冷门预警")).toBeInTheDocument();
    expect(screen.getByText(/风险等级/)).toBeInTheDocument();
  });

  it("shows model factor weights after opening a match", async () => {
    mockWeather();
    render(<App />);

    await userEvent.click(screen.getByRole("button", { name: /法国 vs 巴西/ }));

    expect(screen.getByText("模型权重")).toBeInTheDocument();
    expect(screen.getByText("球队硬实力")).toBeInTheDocument();
  });

  it("shows pre-match update checkpoints after opening a match", async () => {
    mockWeather();
    render(<App />);

    await userEvent.click(screen.getByRole("button", { name: /法国 vs 巴西/ }));

    expect(screen.getByText("赛前更新节点")).toBeInTheDocument();
    expect(screen.getByText("开球前 75 分钟")).toBeInTheDocument();
  });

  it("opens the data maintenance page from the homepage", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("use seed data")));
    render(<App />);

    await screen.findByRole("button", { name: "数据维护" });

    await userEvent.click(screen.getByRole("button", { name: "数据维护" }));

    expect(screen.getByRole("heading", { name: "预测数据配置台" })).toBeInTheDocument();
    expect(screen.getByText("真实数据源")).toBeInTheDocument();
  });

  it("updates the homepage when remote schedule data loads", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          teams: [
            { id: "mexico", name: "Mexico", flag: "M", group: "-", strengths: { attack: 75, midfield: 75, defense: 75, goalkeeper: 75 }, climateFit: { hot: 70, cold: 70, humid: 70, rain: 70, altitude: 70 }, tactics: ["控球"] },
            { id: "south-africa", name: "South Africa", flag: "S", group: "-", strengths: { attack: 75, midfield: 75, defense: 75, goalkeeper: 75 }, climateFit: { hot: 70, cold: 70, humid: 70, rain: 70, altitude: 70 }, tactics: ["防反"] }
          ],
          matches: [{ id: "2391728", homeTeamId: "mexico", awayTeamId: "south-africa", kickoff: "2026-06-11T19:00:00+00:00", venueId: "world-cup-venue", stage: "FIFA World Cup" }],
          players: []
        })
      })
    );

    render(<App />);

    expect((await screen.findAllByText(/Mexico vs South Africa/)).length).toBeGreaterThan(0);
    expect(screen.getByText("数据源：真实赛程")).toBeInTheDocument();
  });
});
