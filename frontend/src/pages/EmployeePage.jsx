import { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import EmployeeModal from "../components/EmployeeModal";
import ConfirmModal from "../components/ConfirmModal";
import { getInitials } from "../utils/timeHelpers";

// EmployeePage.jsx – full employee directory with add / edit / delete.

export default function EmployeePage({
  employees,
  departments,
  shifts,
  showToast,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
  globalSearch,
}) {
  const [searchText,    setSearchText]    = useState("");
  const [deptFilter,    setDeptFilter]    = useState("All");
  const [statusFilter,  setStatusFilter]  = useState("All");
  const [modalData,     setModalData]     = useState(null);   // null | "add" | employee object
  const [deleteTarget,  setDeleteTarget]  = useState(null);   // employee to confirm-delete

  // Sync the global topbar search into the local search field
  useEffect(() => { setSearchText(globalSearch || ""); }, [globalSearch]);

  // Filter employees by search text, department, and status
  const filteredEmployees = employees.filter((emp) => {
    const matchesText   = emp.name.toLowerCase().includes(searchText.toLowerCase())
                       || emp.id.toLowerCase().includes(searchText.toLowerCase())
                       || emp.dept.toLowerCase().includes(searchText.toLowerCase());
    const matchesDept   = deptFilter   === "All" || emp.dept   === deptFilter;
    const matchesStatus = statusFilter === "All" || emp.status === statusFilter;
    return matchesText && matchesDept && matchesStatus;
  });

  // Department list for the filter dropdown
  const deptOptions = ["All", ...departments.map((d) => d.name)];

  // ── CRUD handlers ──────────────────────────────────────────

  async function handleAdd(formData) {
    try {
      await onAddEmployee(formData);
      showToast(`${formData.name} added!`);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to add employee", "error");
    }
  }

  async function handleEdit(originalEmployee, formData) {
    try {
      await onUpdateEmployee(originalEmployee.id, formData);
      showToast("Employee updated!");
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to update employee", "error");
    }
  }

  async function handleDelete(employeeId) {
    try {
      await onDeleteEmployee(employeeId);
      showToast("Employee removed.", "warning");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to delete employee", "error");
    }
  }

  return (
    <div>
      {/* Add modal */}
      {modalData === "add" && (
        <EmployeeModal
          departments={departments}
          shifts={shifts}
          onClose={() => setModalData(null)}
          onSave={handleAdd}
        />
      )}

      {/* Edit modal – modalData is an employee object when editing */}
      {modalData && modalData !== "add" && (
        <EmployeeModal
          employee={modalData}
          departments={departments}
          shifts={shifts}
          onClose={() => setModalData(null)}
          onSave={(formData) => handleEdit(modalData, formData)}
        />
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Employee"
          message={`Remove <strong>${deleteTarget.name}</strong>? This cannot be undone.`}
          onConfirm={() => handleDelete(deleteTarget.id)}
          onClose={() => setDeleteTarget(null)}
          danger
        />
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="👥" value={employees.length}                               label="Total"       color="purple" />
        <StatCard icon="✅" value={employees.filter((e) => e.status === "Active").length}   label="Active"  color="green"  />
        <StatCard icon="🏖️" value={employees.filter((e) => e.status === "On Leave").length} label="On Leave" color="orange" />
        <StatCard icon="🏢" value={[...new Set(employees.map((e) => e.dept))].length}       label="Departments" color="blue" />
      </div>

      {/* ── Employee directory ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Employee Directory</div>
            <div className="card-subtitle">{filteredEmployees.length} of {employees.length} shown</div>
          </div>
          <div className="btn-group">
            {/* Search box */}
            <div className="search-box">
              <span style={{ color: "var(--color-text-muted)", fontSize: 14 }}>🔍</span>
              <input
                placeholder="Search…"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            {/* Department filter */}
            <select className="filter-select" value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              {deptOptions.map((d) => <option key={d}>{d}</option>)}
            </select>
            {/* Status filter */}
            <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {["All", "Active", "On Leave", "Inactive"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="btn btn-primary" onClick={() => setModalData("add")}>+ Add Employee</button>
          </div>
        </div>

        <div className="table-scroll">
          {filteredEmployees.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>👥</div>
              <div style={{ fontWeight: 600, fontSize: 15, color: "var(--color-text)", marginBottom: 6 }}>No employees found</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th><th>Department</th><th>Role</th><th>Shift</th>
                  <th>Access</th><th>Status</th><th>Joined</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} onClick={() => setModalData(emp)}>
                    <td>
                      <div className="employee-cell">
                        <div className={`avatar ${emp.av}`}>{emp.ini || getInitials(emp.name)}</div>
                        <div>
                          <div className="emp-name">{emp.name}</div>
                          <div className="emp-sub">{emp.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: "var(--color-text-muted)" }}>{emp.dept}</td>
                    <td>{emp.role}</td>
                    <td><span className="tag-chip" style={{ fontSize: 11 }}>{emp.shift}</span></td>
                    <td>
                      <span className={`badge ${emp.access === "Level 5" || emp.access === "Level 4" ? "badge-high-access" : "badge-info"}`}>
                        {emp.access}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-dot badge-${emp.status === "Active" ? "active" : emp.status === "On Leave" ? "leave" : "inactive"}`}>
                        {emp.status}
                      </span>
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-muted)" }}>{emp.join}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="btn-group">
                        <button className="btn btn-outline btn-small btn-icon-only" onClick={() => setModalData(emp)}>✏️</button>
                        <button className="btn btn-danger  btn-small btn-icon-only" onClick={() => setDeleteTarget(emp)}>🗑️</button>
                      </div>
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
