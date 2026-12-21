import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const overdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "Completed";
  const date = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "No due date";
  return (
    <article
      className={`task-card ${task.status === "Completed" ? "task-completed" : ""}`}
    >
      <button
        className={`complete-toggle ${task.status === "Completed" ? "is-done" : ""}`}
        onClick={() => onStatusChange(task)}
        aria-label={
          task.status === "Completed" ? "Mark pending" : "Mark completed"
        }
      >
        {task.status === "Completed" && <Check size={15} />}
      </button>
      <div className="task-main">
        <div className="task-title-line">
          <h3>{task.title}</h3>
          <span className={`priority priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <div className="task-meta">
          <span className={overdue ? "overdue" : ""}>
            <CalendarDays size={14} />
            {overdue ? `Overdue · ${date}` : date}
          </span>
          <span
            className={`status status-${task.status.toLowerCase().replace(" ", "-")}`}
          >
            {task.status}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <button
          className="icon-button"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
        >
          <Pencil size={16} />
        </button>
        <button
          className="icon-button danger-hover"
          onClick={() => onDelete(task)}
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
