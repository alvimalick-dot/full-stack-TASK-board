import { useState, useEffect, useCallback } from "react";
import TaskColumn from "./components/TaskColumn";
import TaskModal from "./components/TaskModal";
import Toast from "./components/Toast";
import "./App.css";

const API_BASE = "http://localhost:8000/api";
const STATUSES = ["Pending", "In Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleError = (err, fallback = "Something went wrong.") => {
    console.error(err);
    setError(fallback);
    showToast(fallback, "error");
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/tasks`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setTasks(await res.json());
    } catch (err) {
      handleError(err, "Failed to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const newTask = await res.json();
      setTasks((prev) => [newTask, ...prev]);
      showToast("Task created successfully.");
      setModalOpen(false);
    } catch (err) {
      handleError(err, "Failed to create task.");
    }
  };

  const updateTask = async (id, payload) => {
    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const updated = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      showToast("Task updated.");
      setEditingTask(null);
      setModalOpen(false);
    } catch (err) {
      handleError(err, "Failed to update task.");
    }
  };

  const cycleStatus = async (task) => {
    const next = STATUSES[(STATUSES.indexOf(task.status) + 1) % STATUSES.length];
    await updateTask(task.id, { status: next });
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast("Task removed.", "info");
    } catch (err) {
      handleError(err, "Failed to delete task.");
    }
  };

  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const tasksByStatus = (s) => tasks.filter((t) => t.status === s);

  const counts = {
    pending:   tasksByStatus("Pending").length,
    progress:  tasksByStatus("In Progress").length,
    completed: tasksByStatus("Completed").length,
  };

  return (
    <div className="app">

      <header className="header">
        <div className="header-inner">

          <div className="header-brand">
            <div className="brand-logo">📋</div>
            <div className="brand-text">
              <span className="brand-name">TaskBoard</span>
              <span className="brand-tagline">Project Management</span>
            </div>
          </div>

          <div className="header-center">
            <div className="stat-pill pending">
              <span className="stat-dot" /> {counts.pending} Pending
            </div>
            <div className="stat-divider" />
            <div className="stat-pill progress">
              <span className="stat-dot" /> {counts.progress} In Progress
            </div>
            <div className="stat-divider" />
            <div className="stat-pill completed">
              <span className="stat-dot" /> {counts.completed} Done
            </div>
          </div>

          <div className="header-meta">
            <span className="total-badge"><strong>{tasks.length}</strong> total tasks</span>
            <button className="btn-primary" onClick={openCreate}>+ New Task</button>
          </div>

        </div>
      </header>

      {loading && (
        <div className="status-bar loading">
          <span className="pulse-dot" /> Loading your board…
        </div>
      )}
      {error && !loading && (
        <div className="status-bar error">
          ⚠ {error}{" "}
          <button className="retry-btn" onClick={fetchTasks}>Retry</button>
        </div>
      )}

      <div className="board-wrapper">
        <div className="board-header">
          <div>
            <h2 className="board-title">My Workspace</h2>
            <p className="board-subtitle">{tasks.length} tasks across {STATUSES.length} stages</p>
          </div>
        </div>

        <main className="board">
          {STATUSES.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={tasksByStatus(status)}
              totalTasks={tasks.length}
              onCycleStatus={cycleStatus}
              onEdit={openEdit}
              onDelete={deleteTask}
            />
          ))}
        </main>
      </div>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSubmit={editingTask ? (p) => updateTask(editingTask.id, p) : createTask}
          onClose={() => { setModalOpen(false); setEditingTask(null); }}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
