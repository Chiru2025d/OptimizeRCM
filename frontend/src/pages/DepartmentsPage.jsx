import { useState } from "react";
import StatCard from "../components/StatCard";
import DepartmentModal from "../components/DepartmentModal";
import ConfirmModal from "../components/ConfirmModal";
import { DEPT_COLORS } from "../data/constants";

// DepartmentsPage.jsx – department cards + full table + add/edit/delete.

export default function DepartmentsPage({
  departments,
  employees,
  showToast,
  onAddDepartment,
  onUpdateDepartment,
  onDeleteDepartment,
}) {
  const [modalData,    setModalData]    = useState(null);  // null | "add" | dept object
  const [deleteTarget, setDeleteTarget] = useState(null);  // dept to confirm-delete
  const [searchText,   setSearchText]   = useState("");

  const filteredDepts = departments.filter((d) =>
    d.name.toLowerCase().includes(searchText.toLowerCase()) ||
    d.head?.toLowerCase().includes(searchText.toLowerCase())
  );

  async function handleAdd(formData) {
    try {
      await onAddDepartment(formData);
      showToast(`Department "${formData.name}" added!`);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to add department", "error");
    }
  }

  async function handleEdit(original, formData) {
    try {
      await onUpdateDepartment(original.id, formData);
      showToast("Department updated!");
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to update department", "error");
    }
  }

  async function handleDelete(deptId) {
    try {
      await onDeleteDepartment(deptId);
      showToast("Department removed.", "warning");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.response?.data?.message || "Failed to delete department", "error");
    }
  }

  return (
    <div>
      {/* Add modal */}
      {modalData === "add" && (
        <DepartmentModal employees={employees} onClose={() => setModalData(null)} onSave={handleAdd} />
      )}

      {/* Edit modal */}
      {modalData && modalData !== "add" && (
        <DepartmentModal
          department={modalData}
          employees={employees}
          onClose={() => setModalData(null)}
          onSave={(formData) => handleEdit(modalData, formData)}
        />
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Department"
          message={`Remove <strong>${deleteTarget.name}</strong>? All employee assignments will be cleared.`}
          onConfirm={() => handleDelete(deleteTarget.id)}
          onClose={() => setDeleteTarget(null)}
          danger
        />
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="🏢" value={departments.length}                                     label="Departments"  color="purple" />
        <StatCard icon="👥" value={employees.length}                                        label="Total Staff"   color="blue"   />
        <StatCard icon="✅" value={employees.filter((e) => e.status === "Active").length}   label="Active Staff"  color="green"  />
        <StatCard icon="📊" value={Math.round(employees.length / Math.max(1, departments.length))} label="Avg Team Size" color="orange" />
      </div>

      {/* ── Department cards grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14, marginBottom: 24 }}>
        {departments.map((dept, index) => {
          const memberCount = employees.filter((e) => e.dept === dept.name).length;
          const colorSet    = DEPT_COLORS[index % DEPT_COLORS.length];
          return (
            <div key={dept.id} className="dept-shift-card card" style={{ padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 14, background: colorSet.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                  {dept.icon || "🏢"}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{dept.name}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{memberCount} members</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginBottom: 4 }}>Head: <strong style={{ color: "#0f172a" }}>{dept.head || "—"}</strong></div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginBottom: 12, lineHeight: 1.5 }}>{dept.description || "No description provided."}</div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.min(100, (memberCount / Math.max(1, dept.headCount || memberCount + 2)) * 100)}%`, background: colorSet.fill }} />
              </div>
              <div style={{ fontSize: 10, color: "var(--color-text-faint)", marginTop: 4, marginBottom: 12 }}>
                {memberCount} / {dept.headCount || memberCount + 2} capacity
              </div>
              <div className="btn-group">
                <button className="btn btn-outline btn-small" onClick={() => setModalData(dept)}>Edit</button>
                <button className="btn btn-danger  btn-small" onClick={() => setDeleteTarget(dept)}>Delete</button>
              </div>
            </div>
          );
        })}

        {/* Add new department card */}
        <div
          className="add-new-card card"
          style={{ padding: 18, minHeight: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          onClick={() => setModalData("add")}
        >
          <div style={{ fontSize: 36, marginBottom: 10, opacity: .4 }}>+</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text-muted)" }}>Add Department</div>
        </div>
      </div>

      {/* ── Department table ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">All Departments</div>
            <div className="card-subtitle">{filteredDepts.length} entries</div>
          </div>
          <div className="btn-group">
            <div className="search-box">
              <span style={{ color: "var(--color-text-muted)", fontSize: 14 }}>🔍</span>
              <input placeholder="Search…" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
            </div>
            <button className="btn btn-primary" onClick={() => setModalData("add")}>+ Add Department</button>
          </div>
        </div>

        <div className="table-scroll">
          {filteredDepts.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>🏢</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>No departments found</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Department</th><th>Head</th><th>Members</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredDepts.map((dept, index) => {
                  const memberCount = employees.filter((e) => e.dept === dept.name).length;
                  const colorSet    = DEPT_COLORS[index % DEPT_COLORS.length];
                  return (
                    <tr key={dept.id}>
                      <td>
                        <div className="employee-cell">
                          <div style={{ width: 36, height: 36, borderRadius: 10, background: colorSet.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                            {dept.icon || "🏢"}
                          </div>
                          <div>
                            <div className="emp-name">{dept.name}</div>
                            <div className="emp-sub">{dept.description?.slice(0, 40) || "—"}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: "var(--color-text-muted)" }}>{dept.head || "—"}</td>
                      <td>
                        <span className="badge badge-info">{memberCount} employees</span>
                      </td>
                      <td>
                        <span className="badge badge-dot badge-active">Active</span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-outline btn-small btn-icon-only" onClick={() => setModalData(dept)}>✏️</button>
                          <button className="btn btn-danger  btn-small btn-icon-only" onClick={() => setDeleteTarget(dept)}>🗑️</button>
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
