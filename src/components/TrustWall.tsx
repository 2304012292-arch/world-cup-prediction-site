import type { PredictionRecord } from "../domain/types";

interface TrustWallProps {
  records: PredictionRecord[];
}

export function TrustWall({ records }: TrustWallProps) {
  const completed = records.filter((record) => record.result !== "pending");
  const hits = completed.filter((record) => record.result === "hit").length;
  const hitRate = completed.length === 0 ? 0 : Math.round((hits / completed.length) * 100);

  return (
    <section className="panel trustWall">
      <div className="sectionTitle">
        <p className="eyebrow dark">赛前凭证</p>
        <h2>预测战绩墙</h2>
      </div>
      <div className="trustGrid">
        <div>
          <strong>{records.length}</strong>
          <span>赛前公开预测</span>
        </div>
        <div>
          <strong>{hitRate}%</strong>
          <span>胜平负命中率</span>
        </div>
        <div>
          <strong>{hits}</strong>
          <span>已命中场次</span>
        </div>
      </div>
      <p className="muted">所有预测保留赛前发布时间，赛后自动进入战绩统计。</p>
    </section>
  );
}
