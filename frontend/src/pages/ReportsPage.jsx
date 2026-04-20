import { useState } from "react";
import WeekChart from "../components/WeekChart";
import StatCard from "../components/StatCard";
import { getInitials, calcWorkTime, minutesToLabel } from "../utils/timeHelpers";
import { WEEKLY_TREND } from "../data/constants";
import { SEED_SHIFTS } from "../data/seedData";

// ReportsPage.jsx – tabbed reports: by department, individual hours, shift coverage.

const TABS = ["By Department", "Individual Hours", "Shift Coverage"];

export default function ReportsPage({ employees, attendance, shifts, showToast }) {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  // Use passed shifts prop, falling back to seed data if empty
  const allShifts = shifts?.length ? shifts : SEED_SHIFTS;

  // ── Per-department stats ──────────────────────────────────
  const depts     = [...new Set(employees.map((e) => e.dept))].sort();
  const deptStats = depts.map((dept) => {
    const deptEmployees  = employees.filter((e) => e.dept === dept);
    const deptAttendance = attendance.filter((a) => deptEmployees.some((e) => e.id === a.empId));
    const presentCount   = deptAttendance.filter((a) => a.status === "Present").length;
    const rate           = deptEmployees.length ? Math.round((presentCount / deptEmployees.length) * 100) : 0;
    return { dept, total: deptEmployees.length, present: presentCount, rate };
  });

  // ── Individual work-hour rows ─────────────────────────────
  const hourRows = employees.map((emp) => {
    const record  = attendance.find((a) => a.empId === emp.id);
    const workTime = calcWorkTime(record?.checkIn, record?.checkOut, record?.breaks);
    return { emp, record, workTime };
  }).sort((a, b) => {
    // Sort by status: Present first, then others
    const aPresent = a.record?.status === "Present" ? 0 : 1;
    const bPresent = b.record?.status === "Present" ? 0 : 1;
    return aPresent - bPresent;
  });

  // ── Shift coverage stats ──────────────────────────────────
  const shiftStats = allShifts.map((shift) => {
    const assigned = employees.filter((e) => e.shift === shift.name).length;
    const present  = attendance.filter((a) => {
      const emp = employees.find((e) => e.id === a.empId);
      return emp?.shift === shift.name && a.status === "Present";
    }).length;
    const coverage = assigned ? Math.round((present / assigned) * 100) : 0;
    return { shift, assigned, present, coverage };
  });

  // Global stats for KPI cards
  const totalPresent   = attendance.filter((a) => a.status === "Present").length;
  const attendanceRate = employees.length ? Math.round((totalPresent / employees.length) * 100) : 0;
  const avgCoverage    = shiftStats.length ? Math.round(shiftStats.reduce((s, r) => s + r.coverage, 0) / shiftStats.length) : 0;

  return (
    <div>
      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="👥" value={employees.length}    label="Total Employees"   color="purple" />
        <StatCard icon="✅" value={totalPresent}         label="Present Today"     color="green"  />
        <StatCard icon="📈" value={`${attendanceRate}%`} label="Attendance Rate"   color="blue"   />
        <StatCard icon="⏰" value={`${avgCoverage}%`}    label="Avg Shift Coverage" color="orange" />
      </div>

      {/* ── Weekly trend chart ── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header"><div className="card-title">Weekly Attendance Trend</div></div>
        <div className="card-body"><WeekChart data={WEEKLY_TREND} /></div>
      </div>

      {/* ── Tab navigation ── */}
      <div className="tab-bar" style={{ marginBottom: 16 }}>
        {TABS.map((tab) => (
          <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab: By Department ── */}
      {activeTab === "By Department" && (
        <div className="card">
          <div className="card-header"><div className="card-title">Attendance by Department</div></div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Department</th><th>Total</th><th>Present</th><th>Absent</th><th>Attendance Rate</th></tr>
              </thead>
              <tbody>
                {deptStats.map((row) => (
                  <tr key={row.dept}>
                    <td style={{ fontWeight: 700 }}>{row.dept}</td>
                    <td>{row.total}</td>
                    <td style={{ color: "var(--color-success)", fontWeight: 600 }}>{row.present}</td>
                    <td style={{ color: "var(--color-danger)",  fontWeight: 600 }}>{row.total - row.present}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 100 }}>
                          <div className="progress-fill" style={{ width: `${row.rate}%`, background: row.rate >= 80 ? "var(--color-success)" : row.rate >= 60 ? "var(--color-warning)" : "var(--color-danger)" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--font-mono)" }}>{row.rate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab: Individual Hours ── */}
      {activeTab === "Individual Hours" && (
        <div className="card">
          <div className="card-header"><div className="card-title">Individual Work Hours</div></div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Employee</th><th>Status</th><th>Check In</th><th>Check Out</th><th>Break</th><th>Net Hours</th></tr>
              </thead>
              <tbody>
                {hourRows.map(({ emp, record, workTime }) => (
                  <tr key={emp.id}>
                    <td>
                      <div className="employee-cell">
                        <div className={`avatar ${emp.av || "avatar-color-0"}`}>{getInitials(emp.name)}</div>
                        <div>
                          <div className="emp-name">{emp.name}</div>
                          <div className="emp-sub">{emp.dept}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-dot badge-${record?.status === "Present" ? "present" : record?.status === "Absent" ? "absent" : "leave"}`}>
                        {record?.status || "Absent"}
                      </span>
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-success)" }}>{record?.checkIn || "—"}</td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>{record?.checkOut || "—"}</td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-warning)" }}>
                      {workTime.breakTime !== "0h 0m" ? workTime.breakTime : "—"}
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, color: "var(--color-primary)" }}>{workTime.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab: Shift Coverage ── */}
      {activeTab === "Shift Coverage" && (
        <div className="card">
          <div className="card-header"><div className="card-title">Shift Coverage Report</div></div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Shift</th><th>Time</th><th>Assigned</th><th>Present</th><th>Coverage</th></tr>
              </thead>
              <tbody>
                {shiftStats.map(({ shift, assigned, present, coverage }) => (
                  <tr key={shift.id}>
                    <td style={{ fontWeight: 700 }}>{shift.name}</td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{shift.start} – {shift.end}</td>
                    <td>{assigned}</td>
                    <td style={{ color: "var(--color-success)", fontWeight: 600 }}>{present}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 100 }}>
                          <div className="progress-fill" style={{ width: `${coverage}%`, background: coverage >= 80 ? "var(--color-success)" : coverage >= 60 ? "var(--color-warning)" : "var(--color-danger)" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--font-mono)" }}>{coverage}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
