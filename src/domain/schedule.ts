import type { Match } from "./types";

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function dayDifference(target: Date, now: Date) {
  const dayMs = 24 * 60 * 60 * 1000;
  return Math.floor((startOfLocalDay(target) - startOfLocalDay(now)) / dayMs);
}

export function groupMatchesByTimeWindow(matches: Match[], now = new Date()) {
  const sorted = [...matches].sort((a, b) => new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime());

  return {
    today: sorted.filter((match) => dayDifference(new Date(match.kickoff), now) === 0),
    tomorrow: sorted.filter((match) => dayDifference(new Date(match.kickoff), now) === 1),
    thisWeek: sorted.filter((match) => {
      const diff = dayDifference(new Date(match.kickoff), now);
      return diff >= 2 && diff <= 7;
    })
  };
}

export function formatKickoff(kickoff: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(kickoff));
}
