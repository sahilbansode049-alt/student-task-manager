import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCheck,
  CircleDashed,
  ClipboardList,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import TaskForm from "./components/TaskForm.jsx";
import TaskCard from "./components/TaskCard.jsx";
import {
  createTask,
  fetchTasks,
  removeTask,
  updateTask,
} from "./services/taskService.js";

const filters = ["All", "Pending", "In Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchTasks({ search, status, priority });
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not load tasks. Check that the backend and MongoDB are running.",
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, priority]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "Pending").length,
      progress: tasks.filter((t) => t.status === "In Progress").length,
      completed: tasks.filter((t) => t.status === "Completed").length,
    }),
    [tasks],
  );

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const saveTask = async (payload) => {
    try {
      setSaving(true);
      if (editingTask) await updateTask(editingTask._id, payload);
      else await createTask(payload);
      setOpen(false);
      setEditingTask(null);
      showNotice(
        editingTask
          ? "Task updated successfully."
          : "Task created successfully.",
      );
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`))
      return;
    try {
      await removeTask(task._id);
      showNotice("Task deleted.");
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const changeStatus = async (task) => {
    const next = task.status === "Completed" ? "Pending" : "Completed";
    try {
      await updateTask(task._id, { status: next });
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task status.");
    }
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setOpen(true);
  };
  const startCreate = () => {
    setEditingTask(null);
    setOpen(true);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-mark">
            <ClipboardList size={21} />
          </span>
          <span>
            taskly<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="side-label">WORKSPACE</div>
        <button className="side-link active">
          <ClipboardList size={17} />
          My tasks
        </button>
        <div className="sidebar-note">
          <Sparkles size={17} />
          <p>
            <strong>Small steps matter.</strong>
            <br />
            Keep moving, one task at a time.
          </p>
        </div>
        <div className="sidebar-footer">
          <span className="avatar">S</span>
          <span>
            <strong>Student workspace</strong>
            <small>Personal planner</small>
          </span>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>My tasks</h1>
          </div>
          <button className="button button-primary" onClick={startCreate}>
            <Plus size={17} /> Add task
          </button>
        </header>
        <section className="welcome">
          <div>
            <p className="eyebrow welcome-eyebrow">STAY ON TRACK</p>
            <h2>Make today count.</h2>
            <p>
              Plan your work, focus on what matters, and celebrate your
              progress.
            </p>
          </div>
          <div className="welcome-art">
            <CheckCheck size={58} strokeWidth={1.2} />
          </div>
        </section>

        <section className="stats-grid" aria-label="Task summary">
          <div className="stat-card">
            <span className="stat-icon icon-purple">
              <ClipboardList size={18} />
            </span>
            <span className="stat-label">Tasks shown</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-icon icon-orange">
              <CircleDashed size={18} />
            </span>
            <span className="stat-label">Pending</span>
            <strong>{stats.pending}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-icon icon-blue">
              <AlertCircle size={18} />
            </span>
            <span className="stat-label">In progress</span>
            <strong>{stats.progress}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-icon icon-green">
              <CheckCheck size={18} />
            </span>
            <span className="stat-label">Completed</span>
            <strong>{stats.completed}</strong>
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <h2>Task list</h2>
              <p>Manage your assignments and daily goals.</p>
            </div>
            <span className="task-count">
              {stats.total} {stats.total === 1 ? "task" : "tasks"}
            </span>
          </div>
          <div className="toolbar">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                aria-label="Search tasks"
              />
            </div>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              aria-label="Filter by priority"
            >
              <option value="All">All priorities</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="filter-tabs">
            {filters.map((item) => (
              <button
                key={item}
                className={
                  status === item ? "filter-tab selected" : "filter-tab"
                }
                onClick={() => setStatus(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {error && (
            <div className="alert-error" role="alert">
              {error}
              <button onClick={loadTasks}>Retry</button>
            </div>
          )}
          {notice && (
            <div className="toast" role="status">
              {notice}
            </div>
          )}
          {loading ? (
            <div className="empty-state">
              <div className="loader" />
              <p>Loading your tasks...</p>
            </div>
          ) : tasks.length ? (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={startEdit}
                  onDelete={deleteTask}
                  onStatusChange={changeStatus}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                <ClipboardList size={27} />
              </span>
              <h3>No tasks found</h3>
              <p>
                {search || status !== "All" || priority !== "All"
                  ? "Try changing your search or filters."
                  : "Create your first task and get started."}
              </p>
              {!search && status === "All" && priority === "All" && (
                <button className="button button-primary" onClick={startCreate}>
                  <Plus size={16} /> Create your first task
                </button>
              )}
            </div>
          )}
        </section>
        <footer className="footer">
          Built to help students stay organised <span>·</span> Taskly
        </footer>
      </section>
      <TaskForm
        open={open}
        onClose={() => {
          setOpen(false);
          setEditingTask(null);
        }}
        onSave={saveTask}
        editingTask={editingTask}
        saving={saving}
      />
    </main>
  );
}
