import { useMemo, useState } from "react";
import { ChampionBoard } from "./components/ChampionBoard";
import { DataConfigPanel } from "./components/DataConfigPanel";
import { MatchDetail } from "./components/MatchDetail";
import { MatchList } from "./components/MatchList";
import { TrustWall } from "./components/TrustWall";
import { championPredictions, matches, matchPredictions, players, predictionRecords, teams, venues } from "./data/seedData";
import { buildMatchPrediction } from "./domain/predictionEngine";

export default function App() {
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const generatedPredictions = useMemo(
    () => matches.map((match) => matchPredictions.find((prediction) => prediction.matchId === match.id) ?? buildMatchPrediction(match, teams, players)),
    []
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
          <strong>6/11 20:00 法国 vs 巴西</strong>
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
