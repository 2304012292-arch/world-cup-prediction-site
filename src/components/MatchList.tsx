import { formatKickoff, groupMatchesByTimeWindow } from "../domain/schedule";
import type { Match, MatchPrediction, Team, Venue } from "../domain/types";

interface MatchListProps {
  matches: Match[];
  teams: Team[];
  venues: Venue[];
  predictions: MatchPrediction[];
  onSelectMatch: (matchId: string) => void;
}

const groups = [
  ["today", "今天"],
  ["tomorrow", "明天"],
  ["thisWeek", "本周"]
] as const;

export function MatchList({ matches, teams, venues, predictions, onSelectMatch }: MatchListProps) {
  const grouped = groupMatchesByTimeWindow(matches, new Date("2026-06-11T09:00:00+08:00"));

  return (
    <section className="panel">
      <div className="sectionTitle">
        <p className="eyebrow dark">赛程预测</p>
        <h2>今日和即将比赛预测</h2>
      </div>
      {groups.map(([key, label]) => (
        <div className="matchGroup" key={key}>
          <h3>{label}</h3>
          {grouped[key].map((match) => {
            const home = teams.find((team) => team.id === match.homeTeamId);
            const away = teams.find((team) => team.id === match.awayTeamId);
            const venue = venues.find((item) => item.id === match.venueId);
            const prediction = predictions.find((item) => item.matchId === match.id);
            if (!home || !away) return null;

            return (
              <button className="matchCard" key={match.id} onClick={() => onSelectMatch(match.id)}>
                <div className="matchInfo">
                  <p className="matchTime">
                    {formatKickoff(match.kickoff)} · {venue?.city}
                  </p>
                  <strong>
                    {home.name} vs {away.name}
                  </strong>
                  <p>开赛前持续更新，点开查看详情</p>
                </div>
                <div className="scorePick">
                  <span>推荐比分</span>
                  <strong>{prediction?.recommendedScore ?? "待定"}</strong>
                  <em>信心 {prediction?.confidence ?? "-"}%</em>
                </div>
                <div className="probabilityStrip">
                  <span>胜 {prediction?.homeWin ?? "-"}%</span>
                  <span>平 {prediction?.draw ?? "-"}%</span>
                  <span>负 {prediction?.awayWin ?? "-"}%</span>
                </div>
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}
