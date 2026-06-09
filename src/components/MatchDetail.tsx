import { useEffect, useState } from "react";
import { formatKickoff } from "../domain/schedule";
import { evaluatePlayer } from "../domain/playerEvaluation";
import type { Match, MatchPrediction, MatchWeather, Player, Team, Venue } from "../domain/types";
import { fetchVenueWeather, getFallbackWeather } from "../services/weatherService";
import { FanPredictionPanel } from "./FanPredictionPanel";
import { PlayerFormCard } from "./PlayerFormCard";
import { StatBar } from "./StatBar";

interface MatchDetailProps {
  match: Match;
  teams: Team[];
  venue?: Venue;
  prediction?: MatchPrediction;
  players: Player[];
  onBack: () => void;
}

export function MatchDetail({ match, teams, venue, prediction, players, onBack }: MatchDetailProps) {
  const [weather, setWeather] = useState<MatchWeather>(getFallbackWeather());
  const [weatherSource, setWeatherSource] = useState<"loading" | "live" | "fallback">("loading");
  const home = teams.find((team) => team.id === match.homeTeamId);
  const away = teams.find((team) => team.id === match.awayTeamId);

  useEffect(() => {
    let cancelled = false;
    setWeather(getFallbackWeather());
    setWeatherSource("loading");

    if (!venue) {
      setWeatherSource("fallback");
      return;
    }

    fetchVenueWeather(venue, match.kickoff).then((nextWeather) => {
      if (cancelled) return;
      setWeather(nextWeather);
      setWeatherSource(nextWeather.impactSummary.includes("默认") ? "fallback" : "live");
    });

    return () => {
      cancelled = true;
    };
  }, [match.kickoff, venue]);

  if (!home || !away) return null;

  const keyPlayers = players.filter((player) => player.teamId === home.id || player.teamId === away.id).slice(0, 6);
  const playerEvaluations = keyPlayers.map((player) => ({ player, evaluation: evaluatePlayer(player) }));
  const bestPlayer = [...playerEvaluations].sort((a, b) => b.evaluation.score - a.evaluation.score)[0];
  const riskPlayer =
    playerEvaluations.find((item) => item.evaluation.status === "risk" || item.evaluation.status === "declining") ??
    [...playerEvaluations].sort((a, b) => a.evaluation.score - b.evaluation.score)[0];
  const decidingPlayer =
    [...playerEvaluations].sort((a, b) => b.player.importance * b.evaluation.score - a.player.importance * a.evaluation.score)[0];
  const leader =
    (prediction?.homeWin ?? 0) >= (prediction?.awayWin ?? 0)
      ? `${home.name}不败方向`
      : `${away.name}不败方向`;
  const weatherEdge = home.climateFit.humid >= away.climateFit.humid ? home.name : away.name;
  const lineLabels = {
    attack: "锋线",
    midfield: "中场",
    defense: "防线",
    goalkeeper: "门将"
  } as const;
  const weakestLine = (team: Team) =>
    (Object.entries(team.strengths) as Array<[keyof Team["strengths"], number]>).sort((a, b) => a[1] - b[1])[0];
  const homeWeakness = weakestLine(home);
  const awayWeakness = weakestLine(away);
  const homeRiskPlayer = playerEvaluations
    .filter((item) => item.player.teamId === home.id)
    .sort((a, b) => a.evaluation.score - b.evaluation.score)[0];
  const awayRiskPlayer = playerEvaluations
    .filter((item) => item.player.teamId === away.id)
    .sort((a, b) => a.evaluation.score - b.evaluation.score)[0];
  const upsetRisk = prediction?.upsetRisk ?? 0;
  const drawRisk = prediction?.draw ?? 0;
  const upsetLevel = upsetRisk >= 38 ? "高" : upsetRisk >= 28 ? "中" : "低";
  const upsetTarget =
    upsetRisk >= 28
      ? `${home.name}与${away.name}差距不大，平局或一球小胜概率偏高。`
      : "双方差距相对清晰，冷门风险暂时可控。";
  const modelWeights = [
    { label: "球队硬实力", value: 30, note: "前中后场与门将基础评分" },
    { label: "球员状态", value: 20, note: "核心球员近 3 场表现" },
    { label: "阵线对位", value: 15, note: "锋线、中场、防线相克关系" },
    { label: "天气环境", value: 10, note: "温度、湿度、降雨、风速" },
    { label: "赛程体能", value: 10, note: "休息时间与旅途消耗" },
    { label: "伤停停赛", value: 10, note: "主力缺席与轮换风险" },
    { label: "市场校准", value: 5, note: "只用于防止概率偏离过大" }
  ];
  const updateCheckpoints = [
    { time: "开球前 24 小时", title: "天气与伤停初版", note: "更新天气趋势、伤病名单和赛程体能。" },
    { time: "开球前 75 分钟", title: "首发阵容确认", note: "根据首发、替补和阵型重新校准概率。" },
    { time: "开球前 15 分钟", title: "最终预测锁定", note: "保存赛前公开记录，赛后进入命中率统计。" }
  ];

  return (
    <div className="pageGrid detailPage">
      <button className="backButton" onClick={onBack}>
        返回首页
      </button>
      <section className="panel matchDetailHero">
        <div className="matchHeroMain">
          <p className="matchTime">
            {formatKickoff(match.kickoff)} · {venue?.name} · {venue?.city}
          </p>
          <h2>
            {home.name} vs {away.name}
          </h2>
          <p className="muted">{match.stage}</p>
          <div className="verdictBox">
            <span>模型倾向</span>
            <strong>{leader}</strong>
            <em>
              推荐比分
              <b>{prediction?.recommendedScore ?? "生成中"}</b>
            </em>
          </div>
        </div>
        <div className="matchHeroSide">
          <div>
            <span>信心指数</span>
            <strong>{prediction?.confidence ?? 0}%</strong>
          </div>
          <div>
            <span>爆冷风险</span>
            <strong>{prediction?.upsetRisk ?? 0}%</strong>
          </div>
        </div>
      </section>

      <section className="panel probabilityPanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">胜平负概率</p>
          <h2>赛前结论</h2>
        </div>
        <div className="detailStats">
          <StatBar label={`${home.name}胜`} value={prediction?.homeWin ?? 0} />
          <StatBar label="平局" value={prediction?.draw ?? 0} />
          <StatBar label={`${away.name}胜`} value={prediction?.awayWin ?? 0} />
        </div>
      </section>

      <section className="panel insightPanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">模型解释</p>
          <h2>三条核心理由</h2>
        </div>
        <ol className="reasonList">
          {(prediction?.reasons ?? ["预测生成中", "等待赛前阵容", "等待天气更新"]).map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ol>
      </section>

      <section className="detailSplit">
        <article className="panel">
          <div className="sectionTitle">
            <p className="eyebrow dark">天气环境</p>
            <h2>比赛条件影响</h2>
          </div>
          <div className="weatherVerdict">
            <span>环境倾向 · {weatherSource === "live" ? "实时天气" : weatherSource === "loading" ? "读取中" : "默认评估"}</span>
            <strong>{weatherEdge}小幅有利</strong>
            <p>{weather.impactSummary}</p>
          </div>
          <div className="weatherGrid">
            <div>
              <strong>{Math.round(weather.temperatureC)}°C</strong>
              <span>预计温度</span>
            </div>
            <div>
              <strong>{Math.round(weather.humidityPercent)}%</strong>
              <span>湿度</span>
            </div>
            <div>
              <strong>{Math.round(weather.precipitationProbability)}%</strong>
              <span>降雨概率</span>
            </div>
            <div>
              <strong>{Math.round(weather.windKmh)}km/h</strong>
              <span>风速</span>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="sectionTitle">
            <p className="eyebrow dark">阵线对位</p>
            <h2>前中后场强弱</h2>
          </div>
          <div className="lineMatchups">
            <StatBar label={`${home.name}锋线`} value={home.strengths.attack} />
            <StatBar label={`${away.name}防线`} value={away.strengths.defense} />
            <StatBar label={`${home.name}中场`} value={home.strengths.midfield} />
            <StatBar label={`${away.name}中场`} value={away.strengths.midfield} />
          </div>
        </article>
      </section>

      <section className="panel weaknessPanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">突破口</p>
          <h2>球队短板与针对点</h2>
        </div>
        <div className="weaknessGrid">
          <article>
            <span>{home.name}短板</span>
            <strong>{lineLabels[homeWeakness[0]]}相对薄弱</strong>
            <p>{away.name}可重点冲击{home.name}{lineLabels[homeWeakness[0]]}，尤其在转换进攻和二点球阶段制造压力。</p>
          </article>
          <article>
            <span>{away.name}短板</span>
            <strong>{lineLabels[awayWeakness[0]]}相对薄弱</strong>
            <p>{home.name}可针对{away.name}{lineLabels[awayWeakness[0]]}做文章，优先寻找局部一对一和身后空间。</p>
          </article>
          <article>
            <span>人物突破口</span>
            <strong>{homeRiskPlayer?.player.name ?? "暂无明显风险"}</strong>
            <p>{homeRiskPlayer ? `${away.name}可以尝试压迫这一区域：该球员近 3 场综合 ${homeRiskPlayer.evaluation.score}，状态${homeRiskPlayer.evaluation.label}。` : "等待首发和球员状态更新。"}</p>
          </article>
          <article>
            <span>人物突破口</span>
            <strong>{awayRiskPlayer?.player.name ?? "暂无明显风险"}</strong>
            <p>{awayRiskPlayer ? `${home.name}可以尝试压迫这一区域：该球员近 3 场综合 ${awayRiskPlayer.evaluation.score}，状态${awayRiskPlayer.evaluation.label}。` : "等待首发和球员状态更新。"}</p>
          </article>
        </div>
      </section>

      <section className="panel upsetPanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">冷门预警</p>
          <h2>这场有没有坑</h2>
        </div>
        <div className="upsetGrid">
          <div className="upsetScore">
            <span>风险等级</span>
            <strong>{upsetLevel}</strong>
            <p>爆冷风险 {upsetRisk}%</p>
          </div>
          <div>
            <span>最需要小心</span>
            <strong>平局拉扯</strong>
            <p>当前平局概率 {drawRisk}%，如果上半场节奏偏慢，比赛会更接近五五开。</p>
          </div>
          <div>
            <span>预警理由</span>
            <strong>阵线短板 + 环境变量</strong>
            <p>{upsetTarget}</p>
          </div>
        </div>
      </section>

      <section className="panel modelPanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">模型权重</p>
          <h2>这场预测参考了什么</h2>
        </div>
        <div className="weightGrid">
          {modelWeights.map((item) => (
            <div className="weightItem" key={item.label}>
              <div>
                <strong>{item.label}</strong>
                <span>{item.value}%</span>
              </div>
              <div className="weightTrack">
                <span style={{ width: `${item.value}%` }} />
              </div>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
        <p className="muted">模型会优先看球队实力和球员状态，赔率只做小比例校准，不直接照抄市场观点。</p>
      </section>

      <section className="panel updatePanel">
        <div className="sectionTitle">
          <p className="eyebrow dark">赛前更新节点</p>
          <h2>什么时候回来刷新</h2>
        </div>
        <div className="checkpointGrid">
          {updateCheckpoints.map((item) => (
            <div key={item.time}>
              <span>{item.time}</span>
              <strong>{item.title}</strong>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <p className="eyebrow dark">关键球员</p>
          <h2>近 3 场综合评估</h2>
        </div>
        <div className="playerSummary">
          <div>
            <span>状态最佳</span>
            <strong>{bestPlayer?.player.name ?? "暂无"}</strong>
            <p>{bestPlayer ? `${bestPlayer.evaluation.label}，综合 ${bestPlayer.evaluation.score}` : "等待数据更新"}</p>
          </div>
          <div>
            <span>风险点</span>
            <strong>{riskPlayer?.player.name ?? "暂无"}</strong>
            <p>{riskPlayer ? `${riskPlayer.evaluation.label}，趋势${riskPlayer.evaluation.trendLabel}` : "暂无明显风险"}</p>
          </div>
          <div>
            <span>关键人</span>
            <strong>{decidingPlayer?.player.name ?? "暂无"}</strong>
            <p>{decidingPlayer ? "可能直接影响比赛走势" : "等待阵容确认"}</p>
          </div>
        </div>
        <div className="playerGrid">
          {keyPlayers.map((player) => (
            <PlayerFormCard player={player} key={player.id} />
          ))}
        </div>
      </section>

      <section className="panel predictionReceipt">
        <div className="sectionTitle">
          <p className="eyebrow dark">赛前凭证</p>
          <h2>预测记录</h2>
        </div>
        <div className="receiptGrid">
          <div>
            <span>模型版本</span>
            <strong>{prediction?.modelVersion ?? "v0.1"}</strong>
          </div>
          <div>
            <span>生成时间</span>
            <strong>{prediction ? formatKickoff(prediction.generatedAt) : "等待生成"}</strong>
          </div>
          <div>
            <span>赛后状态</span>
            <strong>等待赛果</strong>
          </div>
        </div>
        <p className="muted">这条预测会保留赛前时间，比赛结束后自动进入命中率统计。</p>
      </section>

      <FanPredictionPanel homeName={home.name} awayName={away.name} />
    </div>
  );
}
