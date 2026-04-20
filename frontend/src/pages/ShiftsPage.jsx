import { useState } from "react";
import StatCard from "../components/StatCard";
import ShiftModal from "../components/ShiftModal";
import ConfirmModal from "../components/ConfirmModal";
import { SHIFT_COLORS } from "../data/constants";
import { calcShiftDuration, calcShiftNetHours } from "../utils/timeHelpers";

// ShiftsPage.jsx – shift cards + table + add/edit/delete.

export default function ShiftsPage({
  shifts,
  employees,
  showToast,
  onAddShift,
  onUpdateShift,
  onDeleteShift,
}) {
  const [modalData,    setModalData]    = useState(null);  // null | "add" | shift object
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function handleAdd(formData) {
    try {
      await onAddShift(formData);
      showToast(`Shift "${formData.name}" added!`);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to add shift", "error");
    }
  }

  async function handleEdit(original, formData) {
    try {
      await onUpdateShift(original.id, formData);
      showToast("Shift updated!");
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to update shift", "error");
    }
  }

  async function handleDelete(shiftId) {
    try {
      await onDeleteShift(shiftId);
      showToast("Shift removed.", "warning");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to delete shift", "error");
    }
  }

  return (
    <div>
      {/* Add modal */}
      {modalData === "add" && (
        <ShiftModal onClose={() => setModalData(null)} onSave={handleAdd} />
      )}

      {/* Edit modal */}
      {modalData && modalData !== "add" && (
        <ShiftModal
          shift={modalData}
          onClose={() => setModalData(null)}
          onSave={(formData) => handleEdit(modalData, formData)}
        />
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Shift"
          message={`Remove shift <strong>${deleteTarget.name}</strong>? Employees assigned to this shift will need reassignment.`}
          onConfirm={() => handleDelete(deleteTarget.id)}
          onClose={() => setDeleteTarget(null)}
          danger
        />
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="⏰" value={shifts.length}      label="Total Shifts"    color="purple" />
        <StatCard icon="👥" value={employees.length}    label="Employees"       color="blue"   />
        <StatCard icon="🌙" value={shifts.filter((s) => s.name?.toLowerCase().includes("night")).length}  label="Night Shifts"  color="orange" />
        <StatCard icon="🌅" value={shifts.filter((s) => s.name?.toLowerCase().includes("morning") || s.name?.toLowerCase().includes("day")).length} label="Day Shifts" color="green" />
      </div>

      {/* ── Shift cards grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14, marginBottom: 24 }}>
        {shifts.map((shift, index) => {
          const colorSet   = SHIFT_COLORS[index % SHIFT_COLORS.length];
          const duration   = calcShiftDuration(shift.start, shift.end);
          const netHours   = calcShiftNetHours(shift.start, shift.end, shift.breakMins || 0);
          const empCount   = employees.filter((e) => e.shift === shift.name).length;
          const daysLabel  = (shift.days || []).join(", ") || "Mon–Fri";
          return (
            <div key={shift.id} className="dept-shift-card card" style={{ padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 14, background: colorSet.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                  {shift.icon || "⏰"}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{shift.name}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
                    {shift.start || "—"} – {shift.end || "—"}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 12 }}>
                {[
                  ["Gross Duration", duration],
                  ["Net Hours",      netHours],
                  ["Break",          `${shift.breakMins || 0} min`],
                  ["Grace",          `${shift.graceMins || 0} min`],
                ].map(([label, val]) => (
                  <div key={label} style={{ padding: "6px 8px", background: "var(--color-surface-2)", borderRadius: 8, fontSize: 11 }}>
                    <div style={{ color: "var(--color-text-muted)", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontWeight: 700, color: "#0f172a", fontFamily: "var(--font-mono)" }}>{val}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 6 }}>Days: <strong>{daysLabel}</strong></div>
              <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 12 }}>
                <span className="badge badge-info">{empCount} employees</span>
              </div>

              <div className="btn-group">
                <button className="btn btn-outline btn-small" onClick={() => setModalData(shift)}>Edit</button>
                <button className="btn btn-danger  btn-small" onClick={() => setDeleteTarget(shift)}>Delete</button>
              </div>
            </div>
          );
        })}

        {/* Add shift card */}
        <div
          className="add-new-card card"
          style={{ padding: 18, minHeight: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          onClick={() => setModalData("add")}
        >
          <div style={{ fontSize: 36, marginBottom: 10, opacity: .4 }}>+</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text-muted)" }}>Add Shift</div>
        </div>
      </div>

      {/* ── Shifts table ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Shifts</div>
          <button className="btn btn-primary" onClick={() => setModalData("add")}>+ Add Shift</button>
        </div>

        <div className="table-scroll">
          {shifts.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>⏰</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>No shifts defined</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Shift</th><th>Time</th><th>Net Hrs</th><th>Break</th><th>Grace</th><th>Days</th><th>Employees</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {shifts.map((shift, index) => {
                  const colorSet = SHIFT_COLORS[index % SHIFT_COLORS.length];
                  const empCount = employees.filter((e) => e.shift === shift.name).length;
                  return (
                    <tr key={shift.id}>
                      <td>
                        <div className="employee-cell">
                          <div style={{ width: 36, height: 36, borderRadius: 10, background: colorSet.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                            {shift.icon || "⏰"}
                          </div>
                          <div>
                            <div className="emp-name">{shift.name}</div>
                            <div className="emp-sub">{calcShiftDuration(shift.start, shift.end)} gross</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{shift.start} – {shift.end}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--color-primary)" }}>
                        {calcShiftNetHours(shift.start, shift.end, shift.breakMins || 0)}
                      </td>
                      <td style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{shift.breakMins || 0} min</td>
                      <td style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{shift.graceMins || 0} min</td>
                      <td><span className="tag-chip" style={{ fontSize: 11 }}>{(shift.days || []).join(", ") || "Mon–Fri"}</span></td>
                      <td><span className="badge badge-info">{empCount}</span></td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-outline btn-small btn-icon-only" onClick={() => setModalData(shift)}>✏️</button>
                          <button className="btn btn-danger  btn-small btn-icon-only" onClick={() => setDeleteTarget(shift)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
