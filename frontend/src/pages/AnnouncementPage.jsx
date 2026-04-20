import { useState } from "react";
import StatCard from "../components/StatCard";

// AnnouncementPage.jsx – company-wide announcement board with create modal.

const PRIORITY_OPTIONS = ["Normal", "Important", "Urgent"];
const AUDIENCE_OPTIONS = ["All Employees", "Management", "IT Department", "HR Department", "Operations"];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: "AN001",
    title: "Mid-Year Performance Review Schedule",
    message: "All department heads must submit their team evaluation forms by July 15. Individual sessions will run July 18–22.",
    audience: "All Employees",
    priority: "Important",
    author: "HR Department",
    date: "2024-07-01",
  },
  {
    id: "AN002",
    title: "Biometric Device Maintenance",
    message: "The fingerprint terminals in Block A will be offline on July 6 (Saturday) for firmware upgrades. Use PIN backup during this period.",
    audience: "All Employees",
    priority: "Normal",
    author: "IT Department",
    date: "2024-07-02",
  },
  {
    id: "AN003",
    title: "Emergency Evacuation Drill",
    message: "A mandatory fire drill is scheduled for July 8 at 3:30 PM. Please vacate via designated exits and assemble at the parking lot.",
    audience: "All Employees",
    priority: "Urgent",
    author: "Admin",
    date: "2024-07-03",
  },
];

function priorityBadgeClass(priority) {
  if (priority === "Urgent")    return "badge-denied";
  if (priority === "Important") return "badge-warning";
  return "badge-info";
}

export default function AnnouncementPage({ showToast }) {
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [showModal, setShowModal]         = useState(false);
  const [formData, setFormData]           = useState({
    title: "", message: "", audience: "All Employees", priority: "Normal",
  });

  function handleCreate() {
    if (!formData.title.trim()) {
      showToast("Title is required.", "error");
      return;
    }
    const newAnnouncement = {
      id:       `AN${Date.now()}`,
      title:    formData.title.trim(),
      message:  formData.message.trim(),
      audience: formData.audience,
      priority: formData.priority,
      author:   "You",
      date:     new Date().toISOString().slice(0, 10),
    };
    setAnnouncements((prev) => [newAnnouncement, ...prev]);
    showToast("Announcement posted!");
    setShowModal(false);
    setFormData({ title: "", message: "", audience: "All Employees", priority: "Normal" });
  }

  function handleDelete(id) {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    showToast("Announcement removed.", "warning");
  }

  return (
    <div>
      {/* ── Create modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">📢 New Announcement</div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  className="form-control"
                  placeholder="Announcement subject…"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={4}
                  placeholder="Write the full announcement here…"
                  style={{ resize: "vertical" }}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Audience</label>
                  <select className="form-control" value={formData.audience} onChange={(e) => setFormData({ ...formData, audience: e.target.value })}>
                    {AUDIENCE_OPTIONS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-control" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
                    {PRIORITY_OPTIONS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreate}>Post Announcement</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="📢" value={announcements.length}                                            label="Total"     color="purple" />
        <StatCard icon="🚨" value={announcements.filter((a) => a.priority === "Urgent").length}    label="Urgent"    color="red"    />
        <StatCard icon="⚠️" value={announcements.filter((a) => a.priority === "Important").length} label="Important" color="orange" />
        <StatCard icon="ℹ️" value={announcements.filter((a) => a.priority === "Normal").length}   label="Normal"    color="blue"   />
      </div>

      {/* ── Announcements list ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Announcements</div>
            <div className="card-subtitle">{announcements.length} posted</div>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Announcement</button>
        </div>

        <div style={{ padding: "8px 0" }}>
          {announcements.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>📢</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>No announcements yet</div>
            </div>
          ) : (
            announcements.map((a) => (
              <div key={a.id} style={{ padding: "18px 22px", borderBottom: "1px solid var(--color-border)", display: "flex", gap: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: a.priority === "Urgent" ? "#fef2f2" : a.priority === "Important" ? "#fffbeb" : "#eff6ff",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}>
                  {a.priority === "Urgent" ? "🚨" : a.priority === "Important" ? "⚠️" : "📋"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{a.title}</div>
                    <span className={`badge ${priorityBadgeClass(a.priority)}`}>{a.priority}</span>
                    <span className="badge badge-info">{a.audience}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--color-text-muted)", margin: "6px 0", lineHeight: 1.55 }}>{a.message}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-faint)" }}>By {a.author} · {a.date}</div>
                </div>
                <button className="btn btn-danger btn-small btn-icon-only" onClick={() => handleDelete(a.id)}>🗑️</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
