import "./Toast.css";

const ICONS = { success: "✓", error: "✕", info: "i" };

export default function Toast({ message, type = "success" }) {
  return (
    <div className={`toast toast--${type}`}>
      <div className="toast-icon-wrap">{ICONS[type]}</div>
      <span className="toast-message">{message}</span>
    </div>
  );
}
