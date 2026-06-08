interface FanPredictionPanelProps {
  homeName: string;
  awayName: string;
}

export function FanPredictionPanel({ homeName, awayName }: FanPredictionPanelProps) {
  return (
    <section className="panel fanPanel">
      <div className="sectionTitle">
        <p className="eyebrow dark">球迷视角</p>
        <h2>球迷观点</h2>
      </div>
      <p className="muted">这里展示其他用户的预测，不参与自动模型概率计算。</p>
      <div className="fanBars">
        <span>{homeName} 支持率 48%</span>
        <span>平局支持率 19%</span>
        <span>{awayName} 支持率 33%</span>
      </div>
    </section>
  );
}
