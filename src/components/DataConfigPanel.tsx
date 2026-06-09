import { useEffect, useState } from "react";
import type { Team } from "../domain/types";

interface DataConfigPanelProps {
  teams: Team[];
  onBack: () => void;
}

const STORAGE_KEY = "world-cup-data-config";

interface ConfigState {
  apiProvider: string;
  apiKeyLabel: string;
  manualNotes: string;
}

const defaultConfig: ConfigState = {
  apiProvider: "API-FOOTBALL",
  apiKeyLabel: "未配置",
  manualNotes: "天气适应性、战术标签、核心球员重要性先由人工维护；正式上线后接后台保存。"
};

function loadConfig() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? ({ ...defaultConfig, ...JSON.parse(saved) } as ConfigState) : defaultConfig;
  } catch {
    return defaultConfig;
  }
}

export function DataConfigPanel({ teams, onBack }: DataConfigPanelProps) {
  const [config, setConfig] = useState<ConfigState>(loadConfig);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  return (
    <main className="pageGrid configPage">
      <button className="backButton" onClick={onBack}>
        返回首页
      </button>

      <section className="panel configHero">
        <p className="eyebrow dark">数据维护</p>
        <h1>预测数据配置台</h1>
        <p className="muted">用于快速上线宣传版：真实接口负责赛程、伤停、阵容和赔率；人工维护负责球队评分、战术标签和天气适应性。</p>
      </section>

      <section className="configGrid">
        <article className="panel">
          <div className="sectionTitle">
            <p className="eyebrow dark">接口状态</p>
            <h2>真实数据源</h2>
          </div>
          <label className="configField">
            <span>足球数据接口</span>
            <select value={config.apiProvider} onChange={(event) => setConfig({ ...config, apiProvider: event.target.value })}>
              <option>API-FOOTBALL</option>
              <option>football-data.org</option>
              <option>暂用本地数据</option>
            </select>
          </label>
          <label className="configField">
            <span>接口密钥状态</span>
            <input value={config.apiKeyLabel} onChange={(event) => setConfig({ ...config, apiKeyLabel: event.target.value })} />
          </label>
          <p className="muted">正式上线时，真实密钥应放在服务器环境变量里，不直接暴露在网页前端。</p>
        </article>

        <article className="panel">
          <div className="sectionTitle">
            <p className="eyebrow dark">天气接口</p>
            <h2>Open-Meteo</h2>
          </div>
          <div className="sourceList">
            <div>
              <strong>无需密钥</strong>
              <span>已接入比赛详情页，用于温度、湿度、降雨和风速。</span>
            </div>
            <div>
              <strong>开球前 24 小时刷新</strong>
              <span>用于判断天气对哪一队更有利。</span>
            </div>
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <p className="eyebrow dark">人工维护</p>
          <h2>球队基础评分</h2>
        </div>
        <div className="teamConfigTable">
          {teams.map((team) => (
            <div key={team.id}>
              <strong>{team.name}</strong>
              <span>锋线 {team.strengths.attack}</span>
              <span>中场 {team.strengths.midfield}</span>
              <span>防线 {team.strengths.defense}</span>
              <span>门将 {team.strengths.goalkeeper}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="sectionTitle">
          <p className="eyebrow dark">维护备注</p>
          <h2>上线前要确认什么</h2>
        </div>
        <textarea
          className="configTextarea"
          value={config.manualNotes}
          onChange={(event) => setConfig({ ...config, manualNotes: event.target.value })}
        />
      </section>
    </main>
  );
}
