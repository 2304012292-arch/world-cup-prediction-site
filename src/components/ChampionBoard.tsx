import type { ChampionPrediction, Team } from "../domain/types";
import { StatBar } from "./StatBar";

interface ChampionBoardProps {
  teams: Team[];
  predictions: ChampionPrediction[];
}

export function ChampionBoard({ teams, predictions }: ChampionBoardProps) {
  const rows = predictions
    .map((prediction) => ({ prediction, team: teams.find((team) => team.id === prediction.teamId) }))
    .filter((row): row is { prediction: ChampionPrediction; team: Team } => Boolean(row.team));

  return (
    <section className="panel championPanel">
      <div className="sectionTitle">
        <p className="eyebrow dark">冠军指数</p>
        <h2>冠军概率榜</h2>
      </div>
      <div className="championRows">
        {rows.map(({ prediction, team }, index) => (
          <article className="championRow" key={team.id}>
            <div className="rank">{index + 1}</div>
            <div className="teamIdentity">
              <span className="flag">{team.flag}</span>
              <strong>{team.name}</strong>
            </div>
            <StatBar label="夺冠" value={prediction.championProbability} />
            <StatBar label="进决赛" value={prediction.finalProbability} />
            <StatBar label="进四强" value={prediction.semiFinalProbability} />
          </article>
        ))}
      </div>
    </section>
  );
}
