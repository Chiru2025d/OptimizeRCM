import { useState } from "react";
import StatCard from "../components/StatCard";

// TaskPage.jsx – Kanban board with 3 columns: Pending / In Progress / Completed.

const INITIAL_TASKS = [
  { id: "T001", title: "Update Employee Handbook",    assignee: "HR Team",     priority: "High",   status: "Pending",     due: "2024-07-10" },
  { id: "T002", title: "Configure ESSL Biometrics",   assignee: "IT Support",  priority: "Urgent", status: "In Progress", due: "2024-07-05" },
  { id: "T003", title: "Q2 Payroll Processing",       assignee: "Finance",     priority: "High",   status: "Completed",   due: "2024-06-30" },
  { id: "T004", title: "New Hire Onboarding — July",  assignee: "HR Team",     priority: "Medium", status: "Pending",     due: "2024-07-15" },
  { id: "T005", title: "Security Audit — Access Logs",assignee: "Security",    priority: "Urgent", status: "In Progress", due: "2024-07-08" },
  { id: "T006", title: "Performance Review Templates",assignee: "HR Team",     priority: "Low",    status: "Completed",   due: "2024-07-01" },
  { id: "T007", title: "Server Maintenance Window",   assignee: "IT Support",  priority: "High",   status: "Pending",     due: "2024-07-20" },
];

const PRIORITY_ORDER    = ["Urgent", "High", "Medium", "Low"];
const PRIORITY_COLORS   = { Urgent: "badge-denied", High: "badge-warning", Medium: "badge-info", Low: "badge-active" };
const COLUMNS = ["Pending", "In Progress", "Completed"];
const COLUMN_ICONS = { Pending: "📋", "In Progress": "⚙️", Completed: "✅" };

export default function TaskPage({ showToast }) {
  const [tasks,      setTasks]      = useState(INITIAL_TASKS);
  const [showModal,  setShowModal]  = useState(false);
  const [formData,   setFormData]   = useState({ title: "", assignee: "", priority: "Medium", due: "" });
  const [draggedId,  setDraggedId]  = useState(null);  // drag-and-drop across columns

  // ── CRUD ──────────────────────────────────────────────────

  function handleAddTask() {
    if (!formData.title.trim()) { showToast("Title is required.", "error"); return; }
    const newTask = {
      id:       `T${Date.now()}`,
      title:    formData.title.trim(),
      assignee: formData.assignee.trim() || "Unassigned",
      priority: formData.priority,
      status:   "Pending",
      due:      formData.due || "—",
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Task "${newTask.title}" created.`);
    setShowModal(false);
    setFormData({ title: "", assignee: "", priority: "Medium", due: "" });
  }

  function advanceTask(id) {
    setTasks((prev) => prev.map((t) => {
      if (t.id !== id) return t;
      const next = t.status === "Pending" ? "In Progress" : t.status === "In Progress" ? "Completed" : "Completed";
      return { ...t, status: next };
    }));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast("Task removed.", "warning");
  }

  // Drag-and-drop handlers
  function onDragStart(id) { setDraggedId(id); }

  function onDrop(targetColumn) {
    if (!draggedId) return;
    setTasks((prev) => prev.map((t) => t.id === draggedId ? { ...t, status: targetColumn } : t));
    setDraggedId(null);
  }

  const tasksByColumn = (col) => tasks
    .filter((t) => t.status === col)
    .sort((a, b) => PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority));

  return (
    <div>
      {/* ── Add task modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">New Task</div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Task Title *</label>
                <input className="form-control" placeholder="e.g. Update security policy" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Assignee</label>
                  <input className="form-control" placeholder="Team or person name" value={formData.assignee} onChange={(e) => setFormData({ ...formData, assignee: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-control" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
                    {PRIORITY_ORDER.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input className="form-control" type="date" value={formData.due} onChange={(e) => setFormData({ ...formData, due: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddTask}>Create Task</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="📋" value={tasks.length}                                              label="Total Tasks"   color="purple" />
        <StatCard icon="⏳" value={tasks.filter((t) => t.status === "Pending").length}       label="Pending"       color="orange" />
        <StatCard icon="⚙️" value={tasks.filter((t) => t.status === "In Progress").length}   label="In Progress"   color="blue"   />
        <StatCard icon="✅" value={tasks.filter((t) => t.status === "Completed").length}      label="Completed"     color="green"  />
      </div>

      {/* ── Kanban board ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#0f172a" }}>Task Board</div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Task</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {COLUMNS.map((col) => {
          const colTasks = tasksByColumn(col);
          return (
            <div
              key={col}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(col)}
              style={{ background: "var(--color-surface-2)", borderRadius: 16, padding: "16px 14px", minHeight: 300 }}
            >
              {/* Column header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{COLUMN_ICONS[col]}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>{col}</span>
                </div>
                <span className="badge badge-info">{colTasks.length}</span>
              </div>

              {/* Task cards */}
              {colTasks.length === 0 ? (
                <div style={{ textAlign: "center", padding: "24px 0", color: "var(--color-text-faint)", fontSize: 13 }}>
                  Drop tasks here
                </div>
              ) : (
                colTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => onDragStart(task.id)}
                    className="card"
                    style={{ padding: 14, marginBottom: 10, cursor: "grab", userSelect: "none" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#0f172a", lineHeight: 1.4, flex: 1, paddingRight: 8 }}>{task.title}</div>
                      <span className={`badge ${PRIORITY_COLORS[task.priority]}`} style={{ flexShrink: 0 }}>{task.priority}</span>
                    </div>

                    <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginBottom: 4 }}>👤 {task.assignee}</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-faint)", marginBottom: 10, fontFamily: "var(--font-mono)" }}>
                      Due: {task.due}
                    </div>

                    <div className="btn-group">
                      {task.status !== "Completed" && (
                        <button className="btn btn-primary btn-small" onClick={() => advanceTask(task.id)}>
                          {task.status === "Pending" ? "Start" : "Complete"}
                        </button>
                      )}
                      <button className="btn btn-danger btn-small btn-icon-only" onClick={() => deleteTask(task.id)}>🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
