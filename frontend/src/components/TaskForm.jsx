import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
};

export default function TaskForm({
  open,
  onClose,
  onSave,
  editingTask,
  saving,
}) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : "",
      });
    } else setForm(emptyForm);
    setError("");
  }, [editingTask, open]);

  if (!open) return null;

  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      setError("Please enter a title with at least 2 characters.");
      return;
    }
    if (form.dueDate && new Date(`${form.dueDate}T23:59:59`) < new Date()) {
      setError("Due date cannot be in the past.");
      return;
    }
    setError("");
    await onSave({
      ...form,
      title: form.title.trim(),
      dueDate: form.dueDate || null,
    });
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">
              {editingTask ? "UPDATE TASK" : "NEW TASK"}
            </p>
            <h2 id="form-title">
              {editingTask ? "Edit task" : "Create a task"}
            </h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        <form onSubmit={submit} className="task-form">
          <label>
            Task title <span>*</span>
            <input
              name="title"
              value={form.title}
              onChange={change}
              maxLength="100"
              placeholder="e.g. Complete React assignment"
              autoFocus
            />
          </label>
          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={change}
              maxLength="500"
              rows="3"
              placeholder="Add a few details..."
            />
          </label>
          <div className="form-row">
            <label>
              Priority
              <select name="priority" value={form.priority} onChange={change}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>
              Due date
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={change}
              />
            </label>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="form-actions">
            <button
              type="button"
              className="button button-light"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="button button-primary" disabled={saving}>
              {saving
                ? "Saving..."
                : editingTask
                  ? "Save changes"
                  : "Create task"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
