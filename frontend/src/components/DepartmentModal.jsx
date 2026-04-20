import { useState } from "react";
import { DEPT_COLORS } from "../data/constants";

// DepartmentModal.jsx – Add or Edit a department.

/**
 * Props:
 *  department     – existing department object (undefined when adding new)
 *  employees      – full employee list (used to pick a department head)
 *  onClose        – close the modal without saving
 *  onSave(data)   – called with the form data when the user submits
 */
export default function DepartmentModal({ department, employees, onClose, onSave }) {
  const [form, setForm] = useState(
    department || {
      name:   "",
      head:   "",
      headId: "",
      desc:   "",
      loc:    "",
      color:  0,
      status: "Active",
    }
  );

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleHeadChange(empId) {
    const selectedEmp = employees.find((e) => e.id === empId);
    setForm((prev) => ({
      ...prev,
      headId: empId,
      head:   selectedEmp?.name || "",
    }));
  }

  const isValid = form.name.trim();

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">{department ? "Edit Department" : "Add Department"}</div>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Form */}
        <div className="modal-body">
          <div style={{ display: "grid", gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Department Name *</label>
              <input
                className="form-control"
                placeholder="e.g. Marketing"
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
                <label className="form-label">Department Head</label>
                <select className="form-control" value={form.headId} onChange={(e) => handleHeadChange(e.target.value)}>
                  <option value="">— Select —</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  className="form-control"
                  placeholder="e.g. Floor 2"
                  value={form.loc}
                  onChange={(e) => updateField("loc", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2col">
              {/* Colour swatch picker */}
              <div className="form-group">
                <label className="form-label">Colour Theme</label>
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  {DEPT_COLORS.map((colorOption, index) => (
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
            {department ? "Save Changes" : "Add Department"}
          </button>
        </div>
      </div>
    </div>
  );
}
