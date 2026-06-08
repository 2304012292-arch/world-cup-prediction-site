interface StatBarProps {
  label: string;
  value: number;
  suffix?: string;
}

export function StatBar({ label, value, suffix = "%" }: StatBarProps) {
  return (
    <div className="statBar">
      <div className="statBarHeader">
        <span>{label}</span>
        <strong>
          {value}
          {suffix}
        </strong>
      </div>
      <div className="statBarTrack">
        <div className="statBarFill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}
