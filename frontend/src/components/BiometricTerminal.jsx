import { useState } from "react";

// BiometricTerminal.jsx
// Simulates a physical biometric scanner (fingerprint / face / RFID).
// After a short "scanning" delay it fires the onPunch callback.

/**
 * Props:
 *  employees – array of employee objects ({ id, name, ... })
 *  onPunch   – called with { empId, empName, mode, time } after a successful scan
 */
export default function BiometricTerminal({ employees, onPunch }) {
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || "");
  const [scanMode,      setScanMode]      = useState("Check In");
  const [scanState,     setScanState]     = useState("idle");  // idle | scanning | success
  const [lastScan,      setLastScan]      = useState(null);

  function handleScan() {
    if (scanState === "scanning") return;

    setScanState("scanning");

    // Simulate a 1.8-second scan delay
    setTimeout(() => {
      const employee  = employees.find((e) => e.id === selectedEmpId);
      const scanResult = {
        empId:   selectedEmpId,
        empName: employee?.name || "Unknown",
        mode:    scanMode,
        time:    new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      };

      setScanState("success");
      setLastScan(scanResult);
      onPunch?.(scanResult);

      // Reset to idle after showing the result
      setTimeout(() => setScanState("idle"), 2500);
    }, 1800);
  }

  const ringClass = scanState === "scanning" ? "scanning" : scanState === "success" ? "success" : "";

  return (
    <div className="biometric-panel">
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-muted)", letterSpacing: ".1em", textTransform: "uppercase" }}>
        Biometric Terminal
      </div>

      {/* Scan ring */}
      <div className={`biometric-ring ${ringClass}`}>
        {scanState === "scanning" ? "⏳" : scanState === "success" ? "✅" : "👆"}
      </div>

      {/* Status text */}
      <div
        style={{
          fontSize: 12,
          color: scanState === "success" ? "var(--color-success)" : scanState === "scanning" ? "var(--color-primary)" : "var(--color-text-muted)",
          fontWeight: 600,
          fontFamily: "var(--font-mono)",
          textAlign: "center",
        }}
      >
        {scanState === "scanning" ? "SCANNING…" : scanState === "success" ? `✓ ${lastScan?.mode} — ${lastScan?.empName}` : "READY TO SCAN"}
      </div>

      {/* Employee selector */}
      <select
        className="form-control"
        value={selectedEmpId}
        onChange={(e) => setSelectedEmpId(e.target.value)}
        disabled={scanState === "scanning"}
      >
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>{emp.name}</option>
        ))}
      </select>

      {/* Mode selector */}
      <select
        className="form-control"
        value={scanMode}
        onChange={(e) => setScanMode(e.target.value)}
        disabled={scanState === "scanning"}
      >
        {["Check In", "Check Out", "Break Start", "Break End"].map((mode) => (
          <option key={mode}>{mode}</option>
        ))}
      </select>

      {/* Scan button */}
      <button
        className="btn btn-primary"
        style={{ width: "100%" }}
        onClick={handleScan}
        disabled={scanState === "scanning"}
      >
        {scanState === "scanning" ? "Scanning…" : "Simulate Scan"}
      </button>

      {/* Last scan result */}
      {lastScan && scanState !== "scanning" && (
        <div
          style={{
            width: "100%",
            padding: "8px 10px",
            background: "var(--color-success-bg)",
            borderRadius: "var(--radius-sm)",
            border: "1px solid #6ee7b7",
            fontSize: 12,
            color: "var(--color-success)",
            fontWeight: 600,
          }}
        >
          ✓ {lastScan.mode} — {lastScan.empName} at {lastScan.time}
        </div>
      )}
    </div>
  );
}
