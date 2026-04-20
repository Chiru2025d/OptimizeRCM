import { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import DonutChart from "../components/DonutChart";
import BiometricTerminal from "../components/BiometricTerminal";
import { calcWorkTime, getInitials, timeToMinutes, minutesToLabel } from "../utils/timeHelpers";
import { dashboardService } from "../services/api";

// AttendancePage.jsx
// Shows the live attendance log, biometric terminal, time-slot board with
// late / overtime / undertime flags, and a session punch log.

export default function AttendancePage({ employees, attendance, showToast, onBiometricPunch, globalSearch }) {
  const [statusFilter,  setStatusFilter]  = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);   // opened in time-breakdown modal
  const [sessionPunches, setSessionPunches] = useState([]);     // punches made in this session
  const [slotFilter,    setSlotFilter]    = useState("All");
  const [slotSearch,    setSlotSearch]    = useState("");
  const [shiftStart,    setShiftStart]    = useState("09:00");
  const [targetHours,   setTargetHours]   = useState(8);
  const [selectedEmpId, setSelectedEmpId] = useState("");
  const [reviewedMap,   setReviewedMap]   = useState({});       // { empId: boolean }
  const [timeslotSummary, setTimeslotSummary] = useState(null); // from backend /timeslots/overview

  // Sync global search into slot board search
  useEffect(() => { setSlotSearch(globalSearch || ""); }, [globalSearch]);

  // Auto-select first employee
  useEffect(() => {
    if (!selectedEmpId && employees.length) setSelectedEmpId(employees[0].id);
  }, [selectedEmpId, employees]);

  // Keep the time-breakdown modal up to date when attendance refreshes
  useEffect(() => {
    if (!selectedRecord) return;
    const updated = attendance.find((a) => a.empId === selectedRecord.empId);
    if (updated) setSelectedRecord(updated);
  }, [attendance, selectedRecord]);

  // Fetch live overview stats from backend whenever params change
  useEffect(() => {
    let mounted = true;
    async function loadOverview() {
      try {
        const res = await dashboardService.getTimeslotOverview({ shiftStart, targetHours });
        if (mounted) setTimeslotSummary(res.data?.data || null);
      } catch {
        if (mounted) setTimeslotSummary(null);
      }
    }
    loadOverview();
    return () => { mounted = false; };
  }, [shiftStart, targetHours, attendance]);

  // ── Computed row data for the time-slot board ──────────────

  // Build a lookup from session punches so each row can show the last live scan
  const lastPunchByEmp = sessionPunches.reduce((acc, punch) => {
    if (!acc[punch.empId]) acc[punch.empId] = punch;
    return acc;
  }, {});

  const slotRows = employees.map((emp) => {
    const record = attendance.find((a) => a.empId === emp.id) || {
      empId: emp.id, name: emp.name, checkIn: null, checkOut: null, breaks: [],
      status: emp.status === "On Leave" ? "On Leave" : "Absent", method: "—",
    };

    const workTime  = calcWorkTime(record.checkIn, record.checkOut, record.breaks || []);
    const targetMin = Math.max(1, Number(targetHours) || 8) * 60;

    // Parse net work minutes from the formatted string
    const netMin = (() => {
      const match = String(workTime.net).match(/(\d+)h\s(\d+)m/);
      return match ? Number(match[1]) * 60 + Number(match[2]) : null;
    })();

    const deltaMin = netMin === null ? null : netMin - targetMin;
    const lateMin  = record.checkIn ? Math.max(0, timeToMinutes(record.checkIn) - timeToMinutes(shiftStart)) : 0;

    return {
      ...record,
      emp,
      net:         workTime.net,
      breakTime:   workTime.breakTime,
      netMin,
      deltaMin,
      lateMin,
      lastPunch:   lastPunchByEmp[emp.id] || null,
      isLate:      lateMin > 0,
      isOvertime:  deltaMin !== null && deltaMin > 30,
      isUndertime: deltaMin !== null && deltaMin < -30 && record.status === "Present",
    };
  });

  // Apply slot board filters
  const filteredSlotRows = slotRows.filter((row) => {
    const q = slotSearch.trim().toLowerCase();
    const matchesText = !q || row.name.toLowerCase().includes(q)
                            || row.empId.toLowerCase().includes(q)
                            || row.emp.dept.toLowerCase().includes(q);
    if (!matchesText) return false;
    if (slotFilter === "All")       return true;
    if (slotFilter === "Late")      return row.isLate;
    if (slotFilter === "Overtime")  return row.isOvertime;
    if (slotFilter === "Undertime") return row.isUndertime;
    return row.status === slotFilter;
  });

  // Team-level stats
  const presentCount    = slotRows.filter((r) => r.status === "Present").length;
  const totalNetMin     = slotRows.reduce((sum, r) => sum + (r.netMin || 0), 0);
  const avgNetMin       = presentCount ? Math.round(totalNetMin / presentCount) : 0;
  const lateCount       = slotRows.filter((r) => r.isLate).length;
  const overtimeCount   = slotRows.filter((r) => r.isOvertime).length;

  const selectedSlotRow = slotRows.find((r) => r.empId === selectedEmpId) || null;

  // Donut data
  const donutData = [
    { label: "Present",  value: attendance.filter((a) => a.status === "Present").length,  color: "var(--color-primary)" },
    { label: "Absent",   value: attendance.filter((a) => a.status === "Absent").length,   color: "#f87171" },
    { label: "On Leave", value: attendance.filter((a) => a.status === "On Leave").length, color: "#f59e0b" },
  ];

  // ── Biometric punch handler ────────────────────────────────
  async function handlePunch(punchData) {
    setSessionPunches((prev) => [{ ...punchData, id: Date.now() }, ...prev.slice(0, 9)]);
    setSelectedEmpId(punchData.empId);
    try {
      await onBiometricPunch(punchData);
      showToast(`${punchData.mode} — ${punchData.empName}`);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to sync attendance", "error");
    }
  }

  return (
    <div>
      {/* ── Time-breakdown modal ── */}
      {selectedRecord && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setSelectedRecord(null)}>
          <div className="modal-box">
            <div className="modal-header">
              <div>
                <div className="modal-title">⏱ Time Breakdown</div>
                <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>{selectedRecord.name}</div>
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedRecord(null)}>×</button>
            </div>
            <div className="modal-body">
              {(() => {
                const wt = calcWorkTime(selectedRecord.checkIn, selectedRecord.checkOut, selectedRecord.breaks);
                return (
                  <div>
                    <div style={{ background: "var(--color-surface-2)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 14 }}>
                      {[
                        ["Check In",        selectedRecord.checkIn  || "—",         false],
                        ["Check Out",       selectedRecord.checkOut || "Still active", false],
                        ["Gross Hours",     wt.gross,                                false],
                        ["Break Time",      wt.breakTime,                            false],
                        ["Net Work Hours",  wt.net,                                  true],
                      ].map(([key, val, highlight]) => (
                        <div key={key} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--color-border)" }}>
                          <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{key}</span>
                          <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "var(--font-mono)", color: highlight ? "var(--color-primary)" : "var(--color-text)" }}>
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                    {selectedRecord.breaks?.map((b, i) => (
                      <div key={i} style={{ padding: "8px 12px", background: "var(--color-warning-bg)", borderRadius: "var(--radius-sm)", marginBottom: 6, fontSize: 13 }}>
                        ☕ Break {i + 1}: {b.s} → {b.e || "Ongoing"}
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setSelectedRecord(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="📅" value={new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" })} label="Today"            color="purple" />
        <StatCard icon="✅" value={presentCount}                                                                  label="Present"           color="green"  />
        <StatCard icon="⏱️" value={minutesToLabel(totalNetMin)}                                                  label="Team Net Hours"    color="blue"   />
        <StatCard icon="📈" value={minutesToLabel(avgNetMin)}                                                    label="Avg Productive"    color="orange" />
      </div>

      {/* ── Attendance log + Biometric / Donut / Alerts ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Attendance log table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Attendance Log</div>
            <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {["All", "Present", "Absent", "On Leave"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Employee</th><th>In</th><th>Out</th><th>Break</th><th>Net</th><th>Status</th></tr>
              </thead>
              <tbody>
                {attendance
                  .filter((a) => statusFilter === "All" || a.status === statusFilter)
                  .map((record) => {
                    const wt  = calcWorkTime(record.checkIn, record.checkOut, record.breaks);
                    const emp = employees.find((e) => e.id === record.empId);
                    return (
                      <tr key={record.empId} onClick={() => setSelectedRecord(record)}>
                        <td>
                          <div className="employee-cell">
                            <div className={`avatar ${emp?.av || "avatar-color-0"}`}>{getInitials(record.name)}</div>
                            <div>
                              <div className="emp-name">{record.name}</div>
                              <div className="emp-sub">{record.method}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-success)" }}>{record.checkIn || "—"}</td>
                        <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>{record.checkOut || (record.checkIn ? "●" : "—")}</td>
                        <td style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-warning)" }}>{wt.breakTime !== "0h 0m" ? wt.breakTime : "—"}</td>
                        <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 600, color: "var(--color-primary)" }}>{wt.net}</td>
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

        {/* Right column: biometric, donut, alert counts */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">Biometric Terminal</div></div>
            <div className="card-body"><BiometricTerminal employees={employees} onPunch={handlePunch} /></div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Distribution</div></div>
            <div className="card-body"><DonutChart data={donutData} /></div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Lead Alerts</div></div>
            <div className="card-body" style={{ display: "grid", gap: 10 }}>
              {[
                ["Late Arrivals",    timeslotSummary?.late      ?? lateCount,     "var(--color-info-bg)"],
                ["Overtime Staff",   timeslotSummary?.overtime  ?? overtimeCount, "var(--color-warning-bg)"],
                ["Reviewed Today",   Object.values(reviewedMap).filter(Boolean).length, "var(--color-success-bg)"],
                ["Avg Net Hours",    timeslotSummary?.avgNetHours ?? minutesToLabel(avgNetMin), "#f8fafc"],
              ].map(([label, val, bg]) => (
                <div key={label} style={{ padding: "10px 12px", borderRadius: 12, background: bg, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span>{label}</span>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Time slot board ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1.45fr .95fr", gap: 16, marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Team Time Slot Board</div>
              <div className="card-subtitle">Card scans update each employee row automatically</div>
            </div>
            <div className="btn-group">
              <div className="search-box">
                <span style={{ color: "var(--color-text-muted)", fontSize: 14 }}>🔎</span>
                <input placeholder="Search employee / dept" value={slotSearch} onChange={(e) => setSlotSearch(e.target.value)} />
              </div>
              <select className="filter-select" value={slotFilter} onChange={(e) => setSlotFilter(e.target.value)}>
                {["All", "Present", "Absent", "On Leave", "Late", "Overtime", "Undertime"].map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
          </div>

          {/* Shift configuration inputs */}
          <div style={{ display: "flex", gap: 8, padding: "0 20px 12px", flexWrap: "wrap" }}>
            <label style={{ fontSize: 12, color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
              Shift Start
              <input className="form-control" type="time" value={shiftStart} onChange={(e) => setShiftStart(e.target.value)} style={{ width: 130, padding: "7px 8px" }} />
            </label>
            <label style={{ fontSize: 12, color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
              Target Hours
              <input className="form-control" type="number" min="1" max="14" value={targetHours} onChange={(e) => setTargetHours(e.target.value)} style={{ width: 100, padding: "7px 8px" }} />
            </label>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Employee</th><th>In</th><th>Out</th><th>Last Scan</th><th>Net</th><th>Delta</th><th>Flags</th><th>Review</th></tr>
              </thead>
              <tbody>
                {filteredSlotRows.map((row) => {
                  const deltaText  = row.deltaMin === null ? "—" : `${row.deltaMin > 0 ? "+" : ""}${minutesToLabel(Math.abs(row.deltaMin))}`;
                  const deltaColor = row.deltaMin === null ? "var(--color-text-muted)" : row.deltaMin > 30 ? "var(--color-success)" : row.deltaMin < -30 ? "var(--color-danger)" : "var(--color-text)";
                  return (
                    <tr
                      key={row.empId}
                      onClick={() => setSelectedEmpId(row.empId)}
                      style={{ background: selectedEmpId === row.empId ? "#f8fbff" : "transparent" }}
                    >
                      <td>
                        <div className="employee-cell">
                          <div className={`avatar ${row.emp?.av || "avatar-color-0"}`}>{getInitials(row.name)}</div>
                          <div>
                            <div className="emp-name">{row.name}</div>
                            <div className="emp-sub">{row.empId} · {row.emp?.dept || "—"}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-success)" }}>{row.checkIn || "—"}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>{row.checkOut || (row.checkIn ? "●" : "—")}</td>
                      <td style={{ fontSize: 12, color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
                        {row.lastPunch ? `${row.lastPunch.mode} ${row.lastPunch.time}` : "—"}
                      </td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--color-primary)" }}>{row.net}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: deltaColor }}>{deltaText}</td>
                      <td>
                        <div className="btn-group" style={{ gap: 4 }}>
                          {row.isLate      && <span className="badge badge-warning">Late {row.lateMin}m</span>}
                          {row.isOvertime  && <span className="badge badge-granted">OT</span>}
                          {row.isUndertime && <span className="badge badge-denied">Short</span>}
                          {!row.isLate && !row.isOvertime && !row.isUndertime && <span className="badge badge-info">Normal</span>}
                        </div>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button
                          className={`btn btn-small ${reviewedMap[row.empId] ? "btn-primary" : "btn-outline"}`}
                          onClick={() => setReviewedMap((prev) => ({ ...prev, [row.empId]: !prev[row.empId] }))}
                        >
                          {reviewedMap[row.empId] ? "Reviewed" : "Mark"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Employee live detail panel */}
        <div className="card">
          <div className="card-header"><div className="card-title">Employee Live Section</div></div>
          <div className="card-body">
            {!selectedSlotRow ? (
              <div style={{ color: "var(--color-text-muted)", fontSize: 13 }}>Select an employee from the Time Slot Board.</div>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--color-surface-2)", borderRadius: 12 }}>
                  <div className={`avatar ${selectedSlotRow.emp?.av || "avatar-color-0"}`} style={{ width: 36, height: 36, fontSize: 11 }}>
                    {getInitials(selectedSlotRow.name)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{selectedSlotRow.name}</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{selectedSlotRow.empId} · {selectedSlotRow.emp?.role || "Employee"}</div>
                  </div>
                </div>

                <div style={{ background: "var(--color-surface-2)", borderRadius: 12, padding: "10px 12px" }}>
                  {[
                    ["Check In",   selectedSlotRow.checkIn   || "—"],
                    ["Check Out",  selectedSlotRow.checkOut  || "—"],
                    ["Break",      selectedSlotRow.breakTime],
                    ["Net Hours",  selectedSlotRow.net],
                    ["Status",     selectedSlotRow.status],
                  ].map(([key, val]) => (
                    <div key={key} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--color-border)", fontSize: 12 }}>
                      <span style={{ color: "var(--color-text-muted)" }}>{key}</span>
                      <strong style={{ fontFamily: "var(--font-mono)", color: key === "Net Hours" ? "var(--color-primary)" : "var(--color-text)" }}>{val}</strong>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: "10px 12px",
                    background: selectedSlotRow.lastPunch ? "var(--color-success-bg)" : "var(--color-info-bg)",
                    borderRadius: 12,
                    border: `1px solid ${selectedSlotRow.lastPunch ? "#86efac" : "#bfdbfe"}`,
                  }}
                >
                  <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 4, textTransform: "uppercase", fontWeight: 700, letterSpacing: ".05em" }}>
                    Last Scan Event
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text)" }}>
                    {selectedSlotRow.lastPunch
                      ? `${selectedSlotRow.lastPunch.mode} at ${selectedSlotRow.lastPunch.time}`
                      : "No live scan in this session"}
                  </div>
                </div>

                <button className="btn btn-primary" onClick={() => setSelectedRecord(attendance.find((a) => a.empId === selectedSlotRow.empId) || selectedSlotRow)}>
                  Open Time Breakdown
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Session punch log (visible only when punches exist) ── */}
      {sessionPunches.length > 0 && (
        <div className="card">
          <div className="card-header"><div className="card-title">Session Punch Log</div></div>
          <div className="table-scroll">
            <table className="data-table">
              <thead><tr><th>Employee</th><th>Event</th><th>Time</th></tr></thead>
              <tbody>
                {sessionPunches.map((punch) => (
                  <tr key={punch.id}>
                    <td style={{ fontWeight: 600 }}>{punch.empName}</td>
                    <td>
                      <span className={`badge ${punch.mode === "Check In" ? "badge-present" : punch.mode === "Check Out" ? "badge-absent" : "badge-warning"}`}>
                        {punch.mode}
                      </span>
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-primary)" }}>{punch.time}</td>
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
