import { useState } from 'react';

const CATEGORIES = ['Work', 'Personal', 'Learning', 'Errands'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const FILTERS = ['all', 'active', 'completed'];

export function TaskSection({ tasks, onAddTask, onToggleTask, onEditTask, onDeleteTask, onClearCompleted }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active' && task.completed) return false;
    if (filter === 'completed' && !task.completed) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddTask({ title: trimmed, category, priority });
    setTitle('');
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditingText(task.title);
  }

  function saveEdit(id) {
    const trimmed = editingText.trim();
    if (trimmed) {
      onEditTask(id, trimmed);
    }
    setEditingId(null);
    setEditingText('');
  }

  return (
    <section className="panel" aria-labelledby="tasks-heading">
      <div className="hero-banner">
        <div>
          <h1 id="tasks-heading">Stay focused, right in your browser.</h1>
          <p className="muted">
            Organize daily tasks and save everything locally with zero backend setup.
          </p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{tasks.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{activeCount}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="input-main"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Task title"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Task category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
        >
          {PRIORITIES.map((level) => (
            <option key={level} value={level}>
              {level} Priority
            </option>
          ))}
        </select>
        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </form>

      <div className="toolbar">
        <div className="filter-group" role="group" aria-label="Filter tasks">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-btn ${filter === item ? 'is-active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          <input
            type="search"
            className="search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search tasks"
          />
          {completedCount > 0 && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onClearCompleted}
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>No matching tasks found. Add one above or adjust your filters.</p>
        </div>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.completed ? 'is-completed' : ''}`}
            >
              <label className="task-check">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                />
                <span className="checkmark" aria-hidden="true" />
              </label>

              <div className="task-body">
                {editingId === task.id ? (
                  <input
                    type="text"
                    className="edit-input"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => saveEdit(task.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(task.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    autoFocus
                  />
                ) : (
                  <span className="task-title">{task.title}</span>
                )}
                <div className="task-meta">
                  <span className="badge">{task.category}</span>
                  <span className={`badge badge-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
              </div>

              <div className="task-actions">
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => startEdit(task)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-icon btn-danger"
                  onClick={() => onDeleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

