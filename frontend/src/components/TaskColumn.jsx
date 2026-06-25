import TaskCard from "./TaskCard";
import "./TaskColumn.css";

const STATUS_META = {
  Pending:       { label: "Pending",     icon: "⏳", emptyIcon: "📭", emptyText: "No pending tasks", accentColor: "var(--amber)" },
  "In Progress": { label: "In Progress", icon: "⚡", emptyIcon: "🚀", emptyText: "Nothing in progress", accentColor: "var(--violet)" },
  Completed:     { label: "Completed",   icon: "✅", emptyIcon: "🎉", emptyText: "All caught up!", accentColor: "var(--emerald)" },
};

export default function TaskColumn({ status, tasks, totalTasks, onCycleStatus, onEdit, onDelete }) {
  const meta = STATUS_META[status];
  const progress = totalTasks > 0 ? Math.round((tasks.length / totalTasks) * 100) : 0;

  return (
    <div className="column" data-status={status}>
      <div className="column-header">
        <div className="column-header-row">
          <div className="column-icon-wrap">{meta.icon}</div>
          <h2 className="column-title">{meta.label}</h2>
          <span className="column-badge">{tasks.length}</span>
        </div>
        <div className="column-progress">
          <div className="column-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="column-empty">
            <span className="column-empty-icon">{meta.emptyIcon}</span>
            <span className="column-empty-text">{meta.emptyText}</span>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              accentColor={meta.accentColor}
              onCycleStatus={() => onCycleStatus(task)}
              onEdit={() => onEdit(task)}
              onDelete={() => onDelete(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
