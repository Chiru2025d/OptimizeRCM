// Toast.jsx – floating notification stack shown at top-right.
// Toasts auto-dismiss; clicking one also removes it.

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-stack">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-item ${toast.type === "error" ? "toast-error" : toast.type === "warning" ? "toast-warning" : ""}`}
          onClick={() => removeToast(toast.id)}
        >
          <span style={{ fontSize: 16 }}>
            {toast.type === "error" ? "❌" : toast.type === "warning" ? "⚠️" : "✅"}
          </span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
