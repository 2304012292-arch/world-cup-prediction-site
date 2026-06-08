import { evaluatePlayer } from "../domain/playerEvaluation";
import type { Player } from "../domain/types";

interface PlayerFormCardProps {
  player: Player;
}

export function PlayerFormCard({ player }: PlayerFormCardProps) {
  const evaluation = evaluatePlayer(player);
  const goals = player.recentMatches.reduce((sum, match) => sum + match.goals, 0);
  const assists = player.recentMatches.reduce((sum, match) => sum + match.assists, 0);

  return (
    <article className="playerCard">
      <div>
        <strong>{player.name}</strong>
        <span>
          {evaluation.label} · {evaluation.trendLabel}
        </span>
      </div>
      <b>{evaluation.score}</b>
      <div className="playerMiniStats">
        <span>{goals} 球</span>
        <span>{assists} 助</span>
        <span>重要性 {Math.round(player.importance * 100)}%</span>
      </div>
      <p>{evaluation.summary}</p>
    </article>
  );
}
