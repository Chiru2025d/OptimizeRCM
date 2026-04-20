import { useState } from "react";
import { ACCESS_LEVELS } from "../data/constants";

// EmployeeModal.jsx – Add or Edit an employee.
// Reused for both the "Add" and "Edit" flows;
// if `employee` prop is provided, the form is pre-filled for editing.

/**
 * Props:
 *  employee       – existing employee object (undefined when adding new)
 *  departments    – array of department objects
 *  shifts         – array of shift objects
 *  onClose        – close the modal without saving
 *  onSave(data)   – called with the form data when the user submits
 */
export default function EmployeeModal({ employee, departments, shifts, onClose, onSave }) {
  // Build dropdown option lists from loaded departments / shifts,
  // falling back to default values if data hasn't loaded yet
  const deptOptions  = departments.length ? departments.map((d) => d.name)  : ["Engineering", "HR", "Finance", "Operations", "Security"];
  const shiftOptions = shifts.length      ? shifts.map((s) => s.name)       : ["Morning Shift", "Evening Shift", "Night Shift", "General Shift"];

  const [form, setForm] = useState(
    employee || {
      name:   "",
      dept:   deptOptions[0],
      role:   "",
      shift:  shiftOptions[0],
      status: "Active",
      access: "Level 2",
      phone:  "",
      email:  "",
    }
  );

  // Update a single field in the form
  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const isValid = form.name.trim() && form.role.trim() && form.email.trim();

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">{employee ? "Edit Employee" : "Add Employee"}</div>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Form */}
        <div className="modal-body">
          <div style={{ display: "grid", gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className="form-control"
                placeholder="e.g. Rahul Kumar"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Department</label>
                <select className="form-control" value={form.dept} onChange={(e) => updateField("dept", e.target.value)}>
                  {deptOptions.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Role *</label>
                <input
                  className="form-control"
                  placeholder="Developer"
                  value={form.role}
                  onChange={(e) => updateField("role", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Shift</label>
                <select className="form-control" value={form.shift} onChange={(e) => updateField("shift", e.target.value)}>
                  {shiftOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Access Level</label>
                <select className="form-control" value={form.access} onChange={(e) => updateField("access", e.target.value)}>
                  {ACCESS_LEVELS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  className="form-control"
                  type="email"
                  placeholder="email@company.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={form.status} onChange={(e) => updateField("status", e.target.value)}>
                {["Active", "On Leave", "Inactive"].map((s) => <option key={s}>{s}</option>)}
              </select>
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
            {employee ? "Save Changes" : "Add Employee"}
          </button>
        </div>
      </div>
    </div>
  );
}
