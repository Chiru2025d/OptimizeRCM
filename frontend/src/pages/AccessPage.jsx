import { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import { ACCESS_ZONES } from "../data/constants";

// AccessPage.jsx – zone overview + access event log + add-log modal.

export default function AccessPage({ accessLogs, setAccessLogs, showToast, onAddLog, globalSearch }) {
  const [searchText, setSearchText]   = useState("");
  const [zoneFilter, setZoneFilter]   = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for the new-log modal
  const [formData, setFormData] = useState({
    emp: "", empId: "", zone: "Main Entrance", method: "Card", status: "Granted",
  });

  useEffect(() => { setSearchText(globalSearch || ""); }, [globalSearch]);

  // ── Filter rows ────────────────────────────────────────────
  const filteredLogs = accessLogs.filter((log) => {
    const q = searchText.toLowerCase();
    const matchesText = !q || log.emp.toLowerCase().includes(q) || log.empId?.toLowerCase().includes(q);
    const matchesZone = zoneFilter === "All" || log.zone === zoneFilter;
    return matchesText && matchesZone;
  });

  // Zone stats for the overview grid
  const zoneCounts = ACCESS_ZONES.reduce((acc, zone) => {
    const granted = accessLogs.filter((l) => l.zone === zone.zone && l.status === "Granted").length;
    const denied  = accessLogs.filter((l) => l.zone === zone.zone && l.status === "Denied").length;
    return { ...acc, [zone.zone]: { granted, denied } };
  }, {});

  const totalGranted = accessLogs.filter((l) => l.status === "Granted").length;
  const totalDenied  = accessLogs.filter((l) => l.status === "Denied").length;

  // ── Add log handler ────────────────────────────────────────
  async function handleAddLog() {
    if (!formData.emp.trim()) {
      showToast("Employee name is required.", "error");
      return;
    }
    const newLog = {
      id:     `AC${Date.now()}`,
      emp:    formData.emp.trim(),
      empId:  formData.empId.trim() || `EMP${Math.floor(Math.random() * 900 + 100)}`,
      zone:   formData.zone,
      method: formData.method,
      status: formData.status,
      time:   new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      date:   new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    try {
      await onAddLog(newLog);
      showToast(`Access log added for ${newLog.emp}`);
      setShowAddModal(false);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to add log", "error");
    }
  }

  return (
    <div>
      {/* ── Add log modal ── */}
      {showAddModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowAddModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">Log Access Event</div>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Employee Name *</label>
                  <input className="form-control" placeholder="Full name" value={formData.emp} onChange={(e) => setFormData({ ...formData, emp: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Employee ID</label>
                  <input className="form-control" placeholder="EMP001" value={formData.empId} onChange={(e) => setFormData({ ...formData, empId: e.target.value })} />
                </div>
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Zone</label>
                  <select className="form-control" value={formData.zone} onChange={(e) => setFormData({ ...formData, zone: e.target.value })}>
                    {ACCESS_ZONES.map((z) => <option key={z.zone}>{z.zone}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Method</label>
                  <select className="form-control" value={formData.method} onChange={(e) => setFormData({ ...formData, method: e.target.value })}>
                    {["Card", "Biometric", "PIN", "Face", "Manual"].map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-control" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option>Granted</option>
                  <option>Denied</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddLog}>Log Event</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="🔑" value={accessLogs.length} label="Total Events"    color="blue"   />
        <StatCard icon="✅" value={totalGranted}       label="Access Granted"  color="green"  />
        <StatCard icon="🚫" value={totalDenied}        label="Access Denied"   color="red"    />
        <StatCard icon="🏢" value={ACCESS_ZONES.length} label="Zones Monitored" color="purple" />
      </div>

      {/* ── Zone grid overview ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginBottom: 20 }}>
        {ACCESS_ZONES.map((zone) => {
          const counts = zoneCounts[zone.zone] || { granted: 0, denied: 0 };
          const hasDenied = counts.denied > 0;
          return (
            <div key={zone.zone} className="zone-card card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 28 }}>{zone.icon}</div>
                <span className={`badge ${hasDenied ? "badge-denied" : "badge-granted"}`}>{hasDenied ? "Alert" : "Clear"}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#0f172a", marginBottom: 4 }}>{zone.zone}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                <span style={{ fontSize: 11, color: "var(--color-success)", fontWeight: 700 }}>✓ {counts.granted}</span>
                <span style={{ fontSize: 11, color: "var(--color-danger)",  fontWeight: 700 }}>✗ {counts.denied}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Access event log table ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Access Event Log</div>
            <div className="card-subtitle">{filteredLogs.length} of {accessLogs.length} events</div>
          </div>
          <div className="btn-group">
            <div className="search-box">
              <span style={{ color: "var(--color-text-muted)", fontSize: 14 }}>🔍</span>
              <input placeholder="Search employee…" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
            </div>
            <select className="filter-select" value={zoneFilter} onChange={(e) => setZoneFilter(e.target.value)}>
              <option>All</option>
              {ACCESS_ZONES.map((z) => <option key={z.zone}>{z.zone}</option>)}
            </select>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>+ Log Event</button>
          </div>
        </div>

        <div className="table-scroll">
          {filteredLogs.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>🔐</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>No access events found</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Employee</th><th>Zone</th><th>Method</th><th>Date</th><th>Time</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <div className="employee-cell">
                        <div className="avatar avatar-color-0">{log.emp[0] || "?"}</div>
                        <div>
                          <div className="emp-name">{log.emp}</div>
                          <div className="emp-sub">{log.empId || "—"}</div>
                        </div>
                      </div>
                    </td>
                    <td>{log.zone}</td>
                    <td><span className="tag-chip">{log.method}</span></td>
                    <td style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{log.date || "—"}</td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{log.time}</td>
                    <td>
                      <span className={`badge badge-${log.status === "Granted" ? "granted" : "denied"}`}>{log.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
