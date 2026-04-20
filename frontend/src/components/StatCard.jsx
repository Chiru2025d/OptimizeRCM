// StatCard.jsx – a single KPI card with icon, value, label, and optional trend line.

/**
 * Props:
 *  icon     - emoji or JSX
 *  value    - display value (number or string)
 *  label    - descriptive label below the value
 *  trend    - optional trend text
 *  trendDir - "up" | "down" | "neutral"  (controls colour)
 *  color    - "purple" | "green" | "red" | "orange" | "blue"
 */
export default function StatCard({ icon, value, label, trend, trendDir = "neutral", color = "purple" }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon color-${color}`}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {trend && (
        <div className={`stat-trend trend-${trendDir}`}>
          {trendDir === "up" ? "↑" : trendDir === "down" ? "↓" : "•"} {trend}
        </div>
      )}
    </div>
  );
}
