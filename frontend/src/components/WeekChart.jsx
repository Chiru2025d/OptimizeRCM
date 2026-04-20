// WeekChart.jsx – stacked bar chart showing weekly attendance (Present / Late / Absent).

/**
 * Props:
 *  data – array of { day, present, late, absent }  (from WEEKLY_TREND constant)
 */
export default function WeekChart({ data }) {
  const maxValue = Math.max(...data.map((d) => d.present + d.absent + d.late));

  // Convert a count to a pixel height relative to the chart's 90px max
  const barHeight = (value) => `${Math.round((value / maxValue) * 90)}px`;

  return (
    <div>
      {/* Bars */}
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 110 }}>
        {data.map((day, index) => (
          <div
            key={index}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
          >
            {/* Stacked segments: absent on top, then late, then present at bottom */}
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                height: 96,
                gap: 1,
              }}
            >
              <div style={{ height: barHeight(day.absent), background: "#fca5a5", borderRadius: "3px 3px 0 0", minHeight: day.absent ? 3 : 0 }} />
              <div style={{ height: barHeight(day.late),   background: "#fcd34d", borderRadius: "3px 3px 0 0", minHeight: day.late   ? 3 : 0 }} />
              <div style={{ height: barHeight(day.present),background: "var(--color-primary)", borderRadius: "3px 3px 0 0", minHeight: day.present ? 3 : 0 }} />
            </div>
            <div style={{ fontSize: 10, color: "var(--color-text-muted)", fontWeight: 600 }}>{day.day}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
        {[
          ["var(--color-primary)", "Present"],
          ["#fcd34d",              "Late"],
          ["#fca5a5",              "Absent"],
        ].map(([color, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: color }} />
            <span style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
