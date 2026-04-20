// ConfirmModal.jsx – a simple yes/no confirmation dialog.

/**
 * Props:
 *  title    – modal heading
 *  message  – body text (supports HTML via dangerouslySetInnerHTML)
 *  onConfirm – called when the user clicks the action button
 *  onClose   – called when the user cancels or clicks the backdrop
 *  danger    – if true, the confirm button is styled as destructive (red)
 */
export default function ConfirmModal({ title, message, onConfirm, onClose, danger = false }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 360 }}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* We use dangerouslySetInnerHTML only for internal static strings (never user input) */}
          <p
            style={{ fontSize: 14, color: "var(--color-text-muted)" }}
            dangerouslySetInnerHTML={{ __html: message }}
          />
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button
            className={`btn ${danger ? "btn-danger" : "btn-primary"}`}
            onClick={onConfirm}
          >
            {danger ? "Delete" : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
