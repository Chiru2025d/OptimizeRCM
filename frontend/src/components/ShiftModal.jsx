import { useState } from "react";
import { DAYS_OF_WEEK, SHIFT_COLORS } from "../data/constants";
import { calcShiftDuration, calcShiftNetHours } from "../utils/timeHelpers";

// ShiftModal.jsx – Add or Edit a work shift.

/**
 * Props:
 *  shift          – existing shift object (undefined when adding new)
 *  onClose        – close the modal without saving
 *  onSave(data)   – called with the form data when the user submits
 */
export default function ShiftModal({ shift, onClose, onSave }) {
  const [form, setForm] = useState(
    shift || {
      name:      "",
      desc:      "",
      start:     "09:00",
      end:       "18:00",
      breakMins: 60,
      graceMins: 15,
      days:      ["Mon", "Tue", "Wed", "Thu", "Fri"],
      color:     0,
      status:    "Active",
    }
  );

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleDay(day) {
    setForm((prev) => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter((d) => d !== day)
        : [...prev.days, day],
    }));
  }

  const isValid = form.name.trim() && form.start && form.end;

  const shiftDuration = calcShiftDuration(form.start, form.end);
  const netHours      = calcShiftNetHours(form.start, form.end, form.breakMins);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 520 }}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">{shift ? "Edit Shift" : "Add Shift"}</div>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Form */}
        <div className="modal-body">
          <div style={{ display: "grid", gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Shift Name *</label>
              <input
                className="form-control"
                placeholder="e.g. Morning Shift"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <input
                className="form-control"
                placeholder="Short description"
                value={form.desc}
                onChange={(e) => updateField("desc", e.target.value)}
              />
            </div>

            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Start Time *</label>
                <input
                  className="form-control"
                  type="time"
                  value={form.start}
                  onChange={(e) => updateField("start", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">End Time *</label>
                <input
                  className="form-control"
                  type="time"
                  value={form.end}
                  onChange={(e) => updateField("end", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Break Duration (mins)</label>
                <input
                  className="form-control"
                  type="number"
                  min="0"
                  max="180"
                  value={form.breakMins}
                  onChange={(e) => updateField("breakMins", parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Grace Period (mins)</label>
                <input
                  className="form-control"
                  type="number"
                  min="0"
                  max="60"
                  value={form.graceMins}
                  onChange={(e) => updateField("graceMins", parseInt(e.target.value) || 0)}
                />
              </div>
            </div>

            {/* Live summary panel */}
            <div
              style={{
                background: "var(--color-primary-light)",
                borderRadius: "var(--radius-md)",
                padding: "12px 16px",
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
              }}
            >
              {[
                ["Duration",   shiftDuration],
                ["Net Work",   netHours],
                ["Grace",      `${form.graceMins} min`],
              ].map(([key, val]) => (
                <div key={key}>
                  <div style={{ fontSize: 10, color: "var(--color-primary)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em" }}>
                    {key}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "var(--color-primary-dark)", fontFamily: "var(--font-mono)" }}>
                    {val}
                  </div>
                </div>
              ))}
            </div>

            {/* Working days selector */}
            <div className="form-group">
              <label className="form-label">Working Days</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                {DAYS_OF_WEEK.map((day) => (
                  <div
                    key={day}
                    onClick={() => toggleDay(day)}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                      fontSize: 12,
                      fontWeight: 600,
                      border: "1px solid",
                      transition: "all .15s",
                      background:   form.days.includes(day) ? "var(--color-primary)" : "var(--color-surface)",
                      color:        form.days.includes(day) ? "#fff" : "var(--color-text-muted)",
                      borderColor:  form.days.includes(day) ? "var(--color-primary)" : "var(--color-border-2)",
                    }}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-row-2col">
              {/* Colour swatch picker */}
              <div className="form-group">
                <label className="form-label">Colour</label>
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  {SHIFT_COLORS.map((colorOption, index) => (
                    <div
                      key={index}
                      onClick={() => updateField("color", index)}
                      style={{
                        width: 26, height: 26, borderRadius: 6,
                        background: colorOption.bg,
                        border: `2px solid ${form.color === index ? colorOption.tx : "transparent"}`,
                        cursor: "pointer",
                        transition: "border .15s",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-control" value={form.status} onChange={(e) => updateField("status", e.target.value)}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button
            className="btn btn-primary"
            disabled={!isValid}
            onClick={() => { if (isValid) { onSave(form); onClose(); } }}
          >
            {shift ? "Save Changes" : "Add Shift"}
          </button>
        </div>
      </div>
    </div>
  );
}
