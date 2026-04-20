import { useState } from "react";
import StatCard from "../components/StatCard";

// RecruitmentPage.jsx – applicant pipeline with approve / reject actions.

const STAGES  = ["Applied", "Screening", "Interview", "Offer", "Hired", "Rejected"];
const DEPTS   = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations", "IT"];
const ROLES   = ["Frontend Developer", "Backend Developer", "HR Manager", "Sales Rep", "Financial Analyst", "DevOps Engineer", "UI/UX Designer"];

const INITIAL_APPLICANTS = [
  { id: "REC001", name: "Arjun Mehta",    role: "Frontend Developer",  dept: "Engineering", stage: "Interview",  applied: "2024-06-20", score: 82 },
  { id: "REC002", name: "Priya Nair",     role: "HR Manager",          dept: "HR",          stage: "Screening",  applied: "2024-06-22", score: 75 },
  { id: "REC003", name: "Rahul Das",      role: "Backend Developer",   dept: "Engineering", stage: "Offer",      applied: "2024-06-18", score: 90 },
  { id: "REC004", name: "Sneha Sharma",   role: "UI/UX Designer",      dept: "IT",          stage: "Applied",    applied: "2024-06-25", score: 68 },
  { id: "REC005", name: "Kiran Thomas",   role: "Sales Rep",           dept: "Sales",       stage: "Hired",      applied: "2024-06-10", score: 88 },
  { id: "REC006", name: "Ananya Pillai",  role: "Financial Analyst",   dept: "Finance",     stage: "Rejected",   applied: "2024-06-12", score: 55 },
];

function stageBadgeClass(stage) {
  if (stage === "Hired")    return "badge-present";
  if (stage === "Rejected") return "badge-denied";
  if (stage === "Offer")    return "badge-granted";
  if (stage === "Interview") return "badge-warning";
  return "badge-info";
}

export default function RecruitmentPage({ showToast }) {
  const [applicants,   setApplicants]   = useState(INITIAL_APPLICANTS);
  const [showModal,    setShowModal]    = useState(false);
  const [stageFilter,  setStageFilter]  = useState("All");
  const [formData,     setFormData]     = useState({ name: "", role: ROLES[0], dept: DEPTS[0], stage: "Applied", score: "" });

  const filteredApplicants = stageFilter === "All"
    ? applicants
    : applicants.filter((a) => a.stage === stageFilter);

  function handleApprove(id) {
    setApplicants((prev) => prev.map((a) => a.id === id ? { ...a, stage: a.stage === "Offer" ? "Hired" : "Offer" } : a));
    showToast("Applicant advanced to next stage.");
  }

  function handleReject(id) {
    setApplicants((prev) => prev.map((a) => a.id === id ? { ...a, stage: "Rejected" } : a));
    showToast("Applicant marked as rejected.", "warning");
  }

  function handleAddApplicant() {
    if (!formData.name.trim()) { showToast("Name is required.", "error"); return; }
    const newApplicant = {
      id:      `REC${Date.now()}`,
      name:    formData.name.trim(),
      role:    formData.role,
      dept:    formData.dept,
      stage:   formData.stage,
      applied: new Date().toISOString().slice(0, 10),
      score:   Number(formData.score) || 0,
    };
    setApplicants((prev) => [newApplicant, ...prev]);
    showToast(`${newApplicant.name} added to pipeline.`);
    setShowModal(false);
    setFormData({ name: "", role: ROLES[0], dept: DEPTS[0], stage: "Applied", score: "" });
  }

  return (
    <div>
      {/* ── Add applicant modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">Add Applicant</div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-control" placeholder="John Smith" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Role</label>
                  <select className="form-control" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <select className="form-control" value={formData.dept} onChange={(e) => setFormData({ ...formData, dept: e.target.value })}>
                    {DEPTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Stage</label>
                  <select className="form-control" value={formData.stage} onChange={(e) => setFormData({ ...formData, stage: e.target.value })}>
                    {STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Screening Score (0–100)</label>
                  <input className="form-control" type="number" min="0" max="100" placeholder="e.g. 82" value={formData.score} onChange={(e) => setFormData({ ...formData, score: e.target.value })} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddApplicant}>Add Applicant</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="📋" value={applicants.length}                                           label="Total"    color="purple" />
        <StatCard icon="🤝" value={applicants.filter((a) => a.stage === "Hired").length}       label="Hired"    color="green"  />
        <StatCard icon="🔍" value={applicants.filter((a) => a.stage === "Interview").length}   label="Interview" color="blue"  />
        <StatCard icon="🚫" value={applicants.filter((a) => a.stage === "Rejected").length}    label="Rejected"  color="red"   />
      </div>

      {/* ── Pipeline stage pills ── */}
      <div className="tab-bar" style={{ marginBottom: 20 }}>
        {["All", ...STAGES].map((stage) => (
          <button
            key={stage}
            className={`tab-btn ${stageFilter === stage ? "active" : ""}`}
            onClick={() => setStageFilter(stage)}
          >
            {stage}
          </button>
        ))}
      </div>

      {/* ── Applicant table ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Recruitment Pipeline</div>
            <div className="card-subtitle">{filteredApplicants.length} applicant{filteredApplicants.length !== 1 ? "s" : ""}</div>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Applicant</button>
        </div>

        <div className="table-scroll">
          {filteredApplicants.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>📋</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>No applicants in this stage</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Applicant</th><th>Role</th><th>Department</th><th>Stage</th><th>Score</th><th>Applied</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredApplicants.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <div className="employee-cell">
                        <div className="avatar avatar-color-0">{a.name[0]}</div>
                        <div>
                          <div className="emp-name">{a.name}</div>
                          <div className="emp-sub">{a.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{a.role}</td>
                    <td><span className="tag-chip" style={{ fontSize: 11 }}>{a.dept}</span></td>
                    <td><span className={`badge ${stageBadgeClass(a.stage)}`}>{a.stage}</span></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-track" style={{ width: 60 }}>
                          <div className="progress-fill" style={{ width: `${a.score}%`, background: a.score >= 80 ? "var(--color-success)" : a.score >= 60 ? "var(--color-warning)" : "var(--color-danger)" }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)" }}>{a.score}%</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>{a.applied}</td>
                    <td>
                      {a.stage !== "Hired" && a.stage !== "Rejected" && (
                        <div className="btn-group">
                          <button className="btn btn-primary  btn-small" onClick={() => handleApprove(a.id)}>Approve</button>
                          <button className="btn btn-danger   btn-small" onClick={() => handleReject(a.id)}>Reject</button>
                        </div>
                      )}
                      {(a.stage === "Hired" || a.stage === "Rejected") && (
                        <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Finalised</span>
                      )}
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
