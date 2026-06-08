import type { Player, PlayerStatus, PlayerTrend } from "./types";

const labelMap: Record<PlayerStatus, string> = {
  hot: "火热",
  stable: "稳定",
  recovering: "回升",
  declining: "下滑",
  risk: "风险"
};

const trendMap: Record<PlayerTrend, string> = {
  rising: "上升",
  stable: "平稳",
  falling: "下降"
};

export function evaluatePlayer(player: Player) {
  const ratings = player.recentMatches.map((match) => match.rating);
  const averageRating = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
  const first = ratings[0] ?? averageRating;
  const last = ratings[ratings.length - 1] ?? averageRating;
  const trend: PlayerTrend = first > last + 0.3 ? "falling" : last > first + 0.3 ? "rising" : "stable";
  const errorCount = player.recentMatches.reduce((sum, match) => sum + match.errors, 0);
  const status: PlayerStatus = errorCount >= 3 ? "risk" : averageRating >= 8.2 ? "hot" : trend === "rising" ? "recovering" : trend === "falling" ? "declining" : "stable";
  const score = Math.round(averageRating * 10) / 10;
  const goals = player.recentMatches.reduce((sum, match) => sum + match.goals, 0);
  const assists = player.recentMatches.reduce((sum, match) => sum + match.assists, 0);

  return {
    score,
    status,
    label: labelMap[status],
    trend,
    trendLabel: trendMap[trend],
    summary: `${player.name}：综合 ${score}，状态${labelMap[status]}，近 3 场贡献 ${goals} 球 ${assists} 助攻。`
  };
}
