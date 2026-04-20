// Toggle.jsx – a simple on/off toggle switch.
// Calls onToggle(newValue) when clicked.

export default function Toggle({ isOn, onToggle }) {
  return (
    <div
      className={`toggle-switch ${isOn ? "on" : ""}`}
      onClick={() => onToggle(!isOn)}
      role="switch"
      aria-checked={isOn}
    >
      <div className="toggle-knob" />
    </div>
  );
}
