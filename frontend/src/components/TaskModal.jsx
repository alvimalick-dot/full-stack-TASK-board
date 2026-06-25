import { useState, useEffect, useRef } from "react";
import "./TaskModal.css";

const STATUSES = [
  { value: "Pending",     icon: "⏳" },
  { value: "In Progress", icon: "⚡" },
  { value: "Completed",   icon: "✅" },
];

export default function TaskModal({ task, onSubmit, onClose }) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState(task?.status ?? "Pending");
  const [submitting, setSubmitting] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => { titleRef.current?.focus(); }, []);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSubmitting(true);
    await onSubmit({ title: title.trim(), description: description.trim(), status });
    setSubmitting(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
  };

  return (
    <div className="modal-overlay" onClick={onClose} onKeyDown={handleKeyDown}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={task ? "Edit task" : "Create task"}
      >
        <div className="modal-stripe" />

        <div className="modal-header">
          <div className="modal-header-left">
            <div className="modal-header-icon">{task ? "✏️" : "✨"}</div>
            <div className="modal-header-text">
              <h2>{task ? "Edit Task" : "New Task"}</h2>
              <div className="modal-header-sub">
                {task ? `Editing task #${task.id}` : "Add a new task to your board"}
              </div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <label className="field">
            <div className="field-label">
              <span>Title *</span>
              <span className="field-hint">{title.length} / 255</span>
            </div>
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              maxLength={255}
            />
          </label>

          <label className="field">
            <div className="field-label">
              <span>Description</span>
              <span className="field-hint">optional</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more context or details…"
              rows={3}
            />
          </label>

          <div className="field">
            <div className="field-label"><span>Status</span></div>
            <div className="status-selector">
              {STATUSES.map(({ value, icon }) => (
                <button
                  key={value}
                  className={`status-chip ${status === value ? "active" : ""}`}
                  data-status={value}
                  onClick={() => setStatus(value)}
                  type="button"
                >
                  {icon} {value}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={!title.trim() || submitting}
          >
            {submitting ? "Saving…" : task ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
