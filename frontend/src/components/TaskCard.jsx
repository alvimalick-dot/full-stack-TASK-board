import "./TaskCard.css";

const NEXT_STATUS = {
  Pending: { label: "Start →", bgVar: "--amber-bg", borderVar: "--amber-border", colorVar: "--amber" },
  "In Progress": { label: "Complete →", bgVar: "--violet-bg", borderVar: "--violet-border", colorVar: "--violet" },
  Completed: { label: "Reset ↺", bgVar: "--emerald-bg", borderVar: "--emerald-border", colorVar: "--emerald" },
};

function formatDate(iso) {
  const d = new Date(iso);
  const diffMin = Math.floor((Date.now() - d) / 60000);
  if (diffMin < 1)  return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const hr = Math.floor(diffMin / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function TaskCard({ task, accentColor, onCycleStatus, onEdit, onDelete }) {
  const next = NEXT_STATUS[task.status];

  return (
    <div className="card">
      <div className="card-accent" style={{ background: accentColor }} />

      <div className="card-top">
        <div className="card-title-wrap">
          <span className="card-id">#{task.id}</span>
          <h3 className="card-title">{task.title}</h3>
        </div>
        <button className="card-delete" onClick={onDelete} title="Delete" aria-label="Delete task">
          ✕
        </button>
      </div>

      {task.description && (
        <p className="card-desc">{task.description}</p>
      )}

      <div className="card-footer">
        <span className="card-date">🕐 {formatDate(task.created_at)}</span>
        <div className="card-actions">
          <button className="btn-ghost" onClick={onEdit}>Edit</button>
          <button
            className="btn-cycle"
            style={{
              background: `var(${next.bgVar})`,
              borderColor: `var(${next.borderVar})`,
              color: `var(${next.colorVar})`,
            }}
            onClick={onCycleStatus}
          >
            {next.label}
          </button>
        </div>
      </div>
    </div>
  );
}
