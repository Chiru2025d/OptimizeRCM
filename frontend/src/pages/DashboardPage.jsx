import DonutChart from "../components/DonutChart";
import BiometricTerminal from "../components/BiometricTerminal";
import { calcWorkTime, getInitials } from "../utils/timeHelpers";
import { GRADIENTS } from "../data/constants";

// DashboardPage.jsx
// The home screen: KPI cards, attendance chart, donut, access log, and biometric terminal.

export default function DashboardPage({ employees, attendance, accessLogs, dashboardData, navigateTo }) {
  const presentCount  = attendance.filter((a) => a.status === "Present").length;
  const absentCount   = attendance.filter((a) => a.status === "Absent").length;
  const onLeaveCount  = attendance.filter((a) => a.status === "On Leave").length;
  const deniedCount   = accessLogs.filter((l) => l.status === "Denied").length;
  const attendancePct = employees.length ? Math.round((presentCount / employees.length) * 100) : 0;

  // Donut chart data
  const donutData = [
    { label: "Present",  value: presentCount, color: "var(--color-primary)" },
    { label: "On Leave", value: onLeaveCount,  color: "#f59e0b" },
    { label: "Absent",   value: absentCount,   color: "#f87171" },
  ];
  const donutTotal = donutData.reduce((s, d) => s + d.value, 0);

  // Top KPI cards
  const kpiCards = [
    { icon: "👥", value: employees.length, title: "Total Employee",    trend: `↑ ${attendancePct}% Present`, bg: "#fff6ec", iconBg: "#f59e0b", trendColor: "#16a34a" },
    { icon: "✅", value: presentCount,      title: "Checked In",        trend: "↑ Active Now",               bg: "#eef8ff", iconBg: "#0ea5e9", trendColor: "#0284c7" },
    { icon: "🏖️", value: onLeaveCount,     title: "On Leave",           trend: "↓ Planned",                  bg: "#fff8e7", iconBg: "#fbbf24", trendColor: "#d97706" },
    { icon: "🚫", value: deniedCount,       title: "Denied Access",      trend: "↓ Security",                 bg: "#eafaf3", iconBg: "#10b981", trendColor: "#059669" },
    { icon: "⏱️", value: `${attendancePct}%`, title: "Attendance Rate", trend: "↑ Monthly",                  bg: "#fff1ef", iconBg: "#f97316", trendColor: "#dc2626" },
  ];

  // Monthly attendance bar chart data
  const trends = dashboardData?.trends || {};
  const monthlyPct = trends.monthlyAttendance?.length
    ? trends.monthlyAttendance
    : [89, 90, 88, 91, 92, 90, 93, 94, 92];

  const presentBars = monthlyPct.map((v) => Math.max(20, Math.round(v * 4)));
  const absentBars  = monthlyPct.map((v) => Math.max(10, Math.round((100 - v) * 2.6)));
  const lateBars    = monthlyPct.map((v, i) => Math.max(8, Math.round((100 - v) * 1.8) + (i % 2 ? 6 : 0)));
  const maxBar      = Math.max(...presentBars, ...absentBars, ...lateBars, 1);

  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];

  return (
    <div>
      {/* Page heading */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-.02em", lineHeight: 1.05, color: "#0f172a" }}>Dashboard</div>
          <div style={{ marginTop: 6, fontSize: 13, color: "#64748b" }}>
            {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "2-digit", year: "numeric" })}
          </div>
        </div>
        <button className="btn btn-primary" style={{ padding: "10px 16px", fontWeight: 700 }} onClick={() => navigateTo("employees")}>
          + Add Employee
        </button>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(140px, 1fr))", gap: 14, marginBottom: 20 }}>
        {kpiCards.map((card) => (
          <div key={card.title} className="card" style={{ padding: "16px 14px", background: card.bg }}>
            <div style={{ width: 40, height: 40, borderRadius: 22, background: card.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "#fff", marginBottom: 12 }}>
              {card.icon}
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1, color: "#0f172a", marginBottom: 8 }}>{card.value}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{card.title}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: card.trendColor, marginTop: 6 }}>{card.trend}</div>
          </div>
        ))}

        {/* Alert card */}
        <div className="card" style={{ padding: "16px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f8fbff" }}>
          <div>
            <div style={{ fontSize: 26, marginBottom: 6 }}>📢</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", lineHeight: 1.1 }}>Create Alert</div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>Send attendance or device notices to all employees.</div>
          </div>
          <button className="btn btn-primary btn-small" onClick={() => navigateTo("settings")} style={{ marginTop: 12 }}>
            Create Now
          </button>
        </div>
      </div>

      {/* ── Attendance chart + Donut ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1.05fr", gap: 16, marginBottom: 20 }}>
        {/* Monthly bar chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Attendance Structure</div>
            <button className="btn btn-outline btn-small" onClick={() => navigateTo("reports")}>Download Report</button>
          </div>
          <div className="card-body">
            <div style={{ height: 240, display: "flex", gap: 10, alignItems: "end", paddingTop: 8 }}>
              {presentBars.map((_, index) => {
                const b1 = Math.round((presentBars[index] / maxBar) * 180);
                const b2 = Math.round((absentBars[index]  / maxBar) * 180);
                const b3 = Math.round((lateBars[index]    / maxBar) * 180);
                return (
                  <div key={monthLabels[index] || index} style={{ flex: 1, minWidth: 0, textAlign: "center" }}>
                    <div style={{ height: 190, display: "flex", alignItems: "end", justifyContent: "center", gap: 4 }}>
                      <div style={{ width: 9, height: `${b1}px`, borderRadius: 999, background: "#2563eb" }} />
                      <div style={{ width: 9, height: `${b2}px`, borderRadius: 999, background: "#f97316" }} />
                      <div style={{ width: 9, height: `${b3}px`, borderRadius: 999, background: "#38bdf8" }} />
                    </div>
                    <div style={{ fontSize: 11, color: "var(--color-text-faint)", marginTop: 8 }}>{monthLabels[index] || ""}</div>
                  </div>
                );
              })}
            </div>
            {/* Legend */}
            <div style={{ display: "flex", gap: 18, alignItems: "center", justifyContent: "center", marginTop: 14, fontSize: 12, color: "#64748b", fontWeight: 700, flexWrap: "wrap" }}>
              {[["#2563eb","Present"],["#f97316","Absent"],["#38bdf8","Late"]].map(([color, label]) => (
                <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 9, height: 9, borderRadius: 99, background: color, display: "inline-block" }} />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Donut chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Company Attendance Mix</div>
            <div className="card-subtitle">Today</div>
          </div>
          <div className="card-body">
            <DonutChart data={donutData} />
            <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
              {donutData.map((item) => {
                const share = donutTotal ? Math.round((item.value / donutTotal) * 100) : 0;
                return (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#475569" }}>
                      <span style={{ width: 10, height: 10, borderRadius: 99, background: item.color, display: "inline-block" }} />
                      {item.label}
                    </div>
                    <strong style={{ color: "#0f172a" }}>{share}%</strong>
                  </div>
                );
              })}
            </div>
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 14 }} onClick={() => navigateTo("reports")}>
              Download Report
            </button>
          </div>
        </div>
      </div>

      {/* ── Access log + Attendance table ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Recent access events */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Access Events</div>
            <button className="btn btn-outline btn-small" onClick={() => navigateTo("access")}>View All</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {accessLogs.slice(0, 6).map((log, index) => (
              <div key={log.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderBottom: "1px solid var(--color-border)" }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: GRADIENTS[index % GRADIENTS.length], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>
                  {log.status === "Granted" ? "OK" : "NO"}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="emp-name">{log.emp}</div>
                  <div className="emp-sub">{log.zone}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={`badge badge-${log.status === "Granted" ? "granted" : "denied"}`}>{log.status}</span>
                  <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>{log.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employee attendance table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Employee Attendance</div>
            <button className="btn btn-outline btn-small" onClick={() => navigateTo("attendance")}>Open Attendance</button>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Employee</th><th>In</th><th>Out</th><th>Net</th><th>Method</th><th>Status</th></tr>
              </thead>
              <tbody>
                {attendance.slice(0, 5).map((record) => {
                  const workTime = calcWorkTime(record.checkIn, record.checkOut, record.breaks);
                  const emp      = employees.find((e) => e.id === record.empId);
                  return (
                    <tr key={record.empId}>
                      <td>
                        <div className="employee-cell">
                          <div className={`avatar ${emp?.av || "avatar-color-0"}`}>{getInitials(record.name)}</div>
                          <div>
                            <div className="emp-name">{record.name}</div>
                            <div className="emp-sub">{record.empId}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-success)" }}>{record.checkIn || "—"}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>{record.checkOut || (record.checkIn ? "●" : "—")}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 600, color: "var(--color-primary)" }}>{workTime.net}</td>
                      <td style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{record.method}</td>
                      <td>
                        <span className={`badge badge-dot badge-${record.status === "Present" ? "present" : record.status === "Absent" ? "absent" : "leave"}`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Biometric terminal ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Biometric Terminal</div>
          <div className="btn-group">
            <button className="btn btn-outline btn-small" onClick={() => navigateTo("settings")}>Device Settings</button>
            <button className="btn btn-primary btn-small" onClick={() => navigateTo("settings")}>Sync ESSL</button>
          </div>
        </div>
        <div className="card-body">
          <BiometricTerminal employees={employees} />
        </div>
      </div>
    </div>
  );
}
