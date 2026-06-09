import { useEffect, useMemo, useState } from "react";
import { ChampionBoard } from "./components/ChampionBoard";
import { DataConfigPanel } from "./components/DataConfigPanel";
import { MatchDetail } from "./components/MatchDetail";
import { MatchList } from "./components/MatchList";
import { TrustWall } from "./components/TrustWall";
import { championPredictions, matchPredictions, predictionRecords, venues } from "./data/seedData";
import { buildMatchPrediction } from "./domain/predictionEngine";
import type { FootballDataSnapshot } from "./domain/types";
import { getSeedFootballDataSnapshot, loadFootballDataSnapshot } from "./services/footballDataService";

export default function App() {
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [snapshot, setSnapshot] = useState<FootballDataSnapshot>(getSeedFootballDataSnapshot());
  const [dataSource, setDataSource] = useState<"本地数据" | "真实赛程">("本地数据");
  const { teams, matches, players } = snapshot;

  useEffect(() => {
    let cancelled = false;

    loadFootballDataSnapshot().then((nextSnapshot) => {
      if (cancelled) return;
      setSnapshot(nextSnapshot);
      setDataSource(nextSnapshot.matches.some((match) => match.id !== "m1") ? "真实赛程" : "本地数据");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const generatedPredictions = useMemo(
    () => matches.map((match) => matchPredictions.find((prediction) => prediction.matchId === match.id) ?? buildMatchPrediction(match, teams, players)),
    [matches, players, teams]
  );
  const selectedMatch = matches.find((match) => match.id === selectedMatchId);

  if (showConfig) {
    return <DataConfigPanel teams={teams} onBack={() => setShowConfig(false)} />;
  }

  if (selectedMatch) {
    return (
      <MatchDetail
        match={selectedMatch}
        teams={teams}
        venue={venues.find((venue) => venue.id === selectedMatch.venueId)}
        prediction={generatedPredictions.find((prediction) => prediction.matchId === selectedMatch.id)}
        players={players}
        onBack={() => setSelectedMatchId(null)}
      />
    );
  }

  return (
    <main className="appShell">
      <header className="topHeader">
        <div className="topHeaderInner">
          <p className="eyebrow">2026 世界杯赛事情报</p>
          <h1>世界杯智能预测中心</h1>
          <p className="headerCopy">查赛程、看概率、追踪赛前公开预测。首页优先展示自动模型，球迷预测作为独立观点入口。</p>
        </div>
        <div className="nextMatchBadge">
          <span>下一场焦点战</span>
          <strong>{matches[0] ? `${new Date(matches[0].kickoff).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })} ${teams.find((team) => team.id === matches[0].homeTeamId)?.name ?? "主队"} vs ${teams.find((team) => team.id === matches[0].awayTeamId)?.name ?? "客队"}` : "等待赛程"}</strong>
          <small>数据源：{dataSource}</small>
          <button onClick={() => setShowConfig(true)}>数据维护</button>
        </div>
      </header>
      <div className="pageGrid">
        <ChampionBoard teams={teams} predictions={championPredictions} />
        <MatchList matches={matches} teams={teams} venues={venues} predictions={generatedPredictions} onSelectMatch={setSelectedMatchId} />
        <TrustWall records={predictionRecords} />
      </div>
    </main>
  );
}
