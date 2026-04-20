import { useState } from "react";
import Toggle from "../components/Toggle";

// SettingsPage.jsx – app settings: toggles, work-time rules, ESSL integration panel.

export default function SettingsPage({
  showToast,
  esslStatus,
  onSaveEsslConfig,
  onConnectEssl,
  onDisconnectEssl,
  onPullEsslLogs,
  onSyncEssl,
  onSeedEmployees,
}) {
  // ── Toggle settings ───────────────────────────────────────
  const [settings, setSettings] = useState({
    biometric:       true,
    faceRecognition: false,
    rfid:            true,
    emailAlerts:     true,
    smsAlerts:       false,
    pushAlerts:      true,
    autoSync:        true,
    darkMode:        false,
  });

  // ── Work time rules ───────────────────────────────────────
  const [workRules, setWorkRules] = useState({
    standardHours:   8,
    overtimeThreshold: 9,
    lateGrace:       10,
    earlyLeaveGrace: 10,
    breakDuration:   60,
  });

  // ── ESSL config ───────────────────────────────────────────
  const [esslConfig, setEsslConfig] = useState({ host: "", port: "4370", password: "" });

  function toggleSetting(key) {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function handleSaveWorkRules() {
    showToast("Work time rules saved.");
  }

  async function handleSaveEssl() {
    try {
      await onSaveEsslConfig(esslConfig);
      showToast("ESSL configuration saved.");
    } catch {
      showToast("Failed to save ESSL config.", "error");
    }
  }

  async function handleConnectEssl() {
    try {
      await onConnectEssl(esslConfig);
      showToast("ESSL device connected!");
    } catch {
      showToast("Could not connect to ESSL device.", "error");
    }
  }

  async function handleDisconnectEssl() {
    try {
      await onDisconnectEssl();
      showToast("ESSL device disconnected.", "warning");
    } catch {
      showToast("Failed to disconnect.", "error");
    }
  }

  async function handlePullLogs() {
    try {
      await onPullEsslLogs();
      showToast("Attendance logs pulled from device!");
    } catch {
      showToast("Failed to pull logs.", "error");
    }
  }

  async function handleSyncEssl() {
    try {
      await onSyncEssl();
      showToast("Device synced successfully!");
    } catch {
      showToast("Sync failed.", "error");
    }
  }

  // Device connection status indicator
  const isConnected = esslStatus?.connected === true;

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* ── Biometric & Access Settings ── */}
        <div className="card">
          <div className="card-header"><div className="card-title">Biometric & Access</div></div>
          <div className="card-body settings-section">
            {[
              ["biometric",       "Biometric Authentication",  "Enable fingerprint-based check-in and check-out"],
              ["faceRecognition", "Face Recognition",          "Use facial recognition for attendance (requires camera)"],
              ["rfid",            "RFID / Card Access",        "Allow access using RFID cards and badges"],
            ].map(([key, label, desc]) => (
              <div key={key} className="settings-row">
                <div>
                  <div className="settings-row-label">{label}</div>
                  <div className="settings-row-desc">{desc}</div>
                </div>
                <Toggle isOn={settings[key]} onToggle={() => toggleSetting(key)} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Notification Settings ── */}
        <div className="card">
          <div className="card-header"><div className="card-title">Notifications</div></div>
          <div className="card-body settings-section">
            {[
              ["emailAlerts", "Email Alerts",       "Receive attendance and access event emails"],
              ["smsAlerts",   "SMS Alerts",          "Get SMS notifications for denied access events"],
              ["pushAlerts",  "Push Notifications",  "In-app real-time notifications"],
              ["autoSync",    "Auto Sync Device",    "Automatically sync ESSL device logs every 5 minutes"],
            ].map(([key, label, desc]) => (
              <div key={key} className="settings-row">
                <div>
                  <div className="settings-row-label">{label}</div>
                  <div className="settings-row-desc">{desc}</div>
                </div>
                <Toggle isOn={settings[key]} onToggle={() => toggleSetting(key)} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Work Time Rules ── */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Work Time Rules</div>
            <button className="btn btn-primary btn-small" onClick={handleSaveWorkRules}>Save</button>
          </div>
          <div className="card-body">
            {[
              ["standardHours",      "Standard Hours / Day",    "hours", 1, 24],
              ["overtimeThreshold",  "Overtime After (hrs)",    "hours", 1, 24],
              ["lateGrace",          "Late Grace Period",        "min",   0, 60],
              ["earlyLeaveGrace",    "Early Leave Grace",        "min",   0, 60],
              ["breakDuration",      "Default Break Duration",   "min",   0, 120],
            ].map(([key, label, unit, min, max]) => (
              <div key={key} className="form-group">
                <label className="form-label">{label}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input
                    className="form-control"
                    type="number"
                    min={min}
                    max={max}
                    value={workRules[key]}
                    onChange={(e) => setWorkRules((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                    style={{ width: 100 }}
                  />
                  <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── ESSL Device Integration ── */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">ESSL Device Integration</div>
              <div className="card-subtitle">ZKTeco / ESSL TCP/IP biometric terminals</div>
            </div>
            <span className={`badge badge-dot ${isConnected ? "badge-present" : "badge-denied"}`}>
              {isConnected ? "Connected" : "Offline"}
            </span>
          </div>
          <div className="card-body">
            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Device IP / Host</label>
                <input className="form-control" placeholder="192.168.1.100" value={esslConfig.host} onChange={(e) => setEsslConfig({ ...esslConfig, host: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Port</label>
                <input className="form-control" type="number" placeholder="4370" value={esslConfig.port} onChange={(e) => setEsslConfig({ ...esslConfig, port: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Device Password (optional)</label>
              <input className="form-control" type="password" placeholder="Leave blank if none" value={esslConfig.password} onChange={(e) => setEsslConfig({ ...esslConfig, password: e.target.value })} />
            </div>

            <div className="btn-group" style={{ flexWrap: "wrap" }}>
              <button className="btn btn-outline btn-small" onClick={handleSaveEssl}>Save Config</button>
              {!isConnected ? (
                <button className="btn btn-primary btn-small" onClick={handleConnectEssl}>Connect</button>
              ) : (
                <button className="btn btn-danger btn-small" onClick={handleDisconnectEssl}>Disconnect</button>
              )}
              <button className="btn btn-outline btn-small" onClick={handlePullLogs} disabled={!isConnected}>Pull Logs</button>
              <button className="btn btn-outline btn-small" onClick={handleSyncEssl}  disabled={!isConnected}>Sync Device</button>
            </div>

            {/* Last sync info */}
            {esslStatus?.lastSync && (
              <div style={{ marginTop: 12, fontSize: 12, color: "var(--color-text-muted)" }}>
                Last sync: <strong>{esslStatus.lastSync}</strong>
                {esslStatus.recordsPulled != null && <> · {esslStatus.recordsPulled} records pulled</>}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Danger zone ── */}
      <div className="card" style={{ marginTop: 20, border: "1px solid #fecaca" }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ color: "var(--color-danger)" }}>Danger Zone</div>
            <div className="card-subtitle">Irreversible actions — use with caution</div>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>Seed Demo Employees</div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>
                Populate the system with 8 sample employees for testing (won't replace existing records).
              </div>
            </div>
            <button className="btn btn-danger btn-small" onClick={() => onSeedEmployees && onSeedEmployees()}>Seed Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
