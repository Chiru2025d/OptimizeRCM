import { useState } from "react";

// Login.jsx – the sign-in screen shown before the main app.
// Demo credentials are pre-filled; clicking "Sign In" triggers onLogin.

export default function Login({ onLogin }) {
  const [email,   setEmail]   = useState("admin@optimizercm.com");
  const [password, setPassword] = useState("admin123");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  function handleSubmit() {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulated 1.2-second auth delay (replace with real API call when ready)
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Brand header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32, justifyContent: "center" }}>
          <div className="logo-icon">
            <svg viewBox="0 0 24 24">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: "var(--color-text)" }}>OptimizeRCM</div>
            <div style={{ fontSize: 10, color: "var(--color-text-muted)" }}>Workforce Control System</div>
          </div>
        </div>

        <div style={{ fontSize: 22, fontWeight: 800, textAlign: "center", marginBottom: 6 }}>Welcome Back 👋</div>
        <div style={{ fontSize: 13, color: "var(--color-text-muted)", textAlign: "center", marginBottom: 28 }}>
          Sign in to access your dashboard
        </div>

        {/* Error message */}
        {error && (
          <div
            style={{
              background: "var(--color-danger-bg)",
              border: "1px solid #fca5a5",
              borderRadius: "var(--radius-md)",
              padding: "10px 14px",
              fontSize: 13,
              color: "var(--color-danger)",
              marginBottom: 16,
            }}
          >
            ⚠️ {error}
          </div>
        )}

        {/* Form fields */}
        <div style={{ display: "grid", gap: 14, marginBottom: 20 }}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: "100%", padding: "11px", fontSize: 14, justifyContent: "center" }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign In →"}
        </button>

        <div style={{ marginTop: 20, textAlign: "center", fontSize: 12, color: "var(--color-text-muted)" }}>
          Demo credentials pre-filled — just click Sign In.
        </div>
      </div>
    </div>
  );
}
