// DonutChart.jsx – SVG donut chart with a legend.
// Renders one arc segment per data entry.

/**
 * Props:
 *  data – array of { label, value, color }
 */
export default function DonutChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

  const RADIUS        = 50;
  const CENTER_X      = 65;
  const CENTER_Y      = 65;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  let offsetAngle = 0;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
      {/* SVG donut */}
      <div className="donut-wrapper">
        <svg width="130" height="130" viewBox="0 0 130 130">
          {/* Background track */}
          <circle
            cx={CENTER_X} cy={CENTER_Y} r={RADIUS}
            fill="none" stroke="var(--color-surface-2)" strokeWidth="14"
          />
          {/* Coloured segments */}
          {data.map((segment, index) => {
            const pct  = segment.value / total;
            const dash = pct * CIRCUMFERENCE;

            const element = (
              <circle
                key={index}
                cx={CENTER_X} cy={CENTER_Y} r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
                strokeDashoffset={CIRCUMFERENCE * (-offsetAngle + 0.25)}
                strokeLinecap="round"
              />
            );

            offsetAngle += pct;
            return element;
          })}
        </svg>

        {/* Centre label */}
        <div className="donut-center-label">
          <div style={{ fontSize: 22, fontWeight: 800, color: "var(--color-text)" }}>{total}</div>
          <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>Total</div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ flex: 1, minWidth: 120 }}>
        {data.map((segment, index) => (
          <div key={index} className="legend-row">
            <div className="legend-color-dot" style={{ background: segment.color }} />
            <span style={{ flex: 1, fontSize: 13, color: "var(--color-text-muted)" }}>{segment.label}</span>
            <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--font-mono)" }}>{segment.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
