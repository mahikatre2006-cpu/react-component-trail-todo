import { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';

const ALL_TAGS = ['React', 'CSS', 'JavaScript', 'Backend', 'Design', 'Testing', 'DevOps', 'API'];

export default function AddTaskBar({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [tag, setTag] = useState('React');

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), priority, tag });
    setTitle('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="add-task-bar" id="add-task-bar" role="form" aria-label="Add new task">
      <div className="add-task-top">
        <Plus size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true" />
        <input
          id="add-task-input"
          className="add-task-input"
          type="text"
          placeholder="Add a new coding task…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKey}
          aria-label="New task title"
          autoComplete="off"
        />
      </div>
      <div className="add-task-actions">
        <select
          id="add-task-priority-select"
          className="task-meta-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🔵 Low</option>
        </select>

        <select
          id="add-task-tag-select"
          className="task-meta-select"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          aria-label="Task tag"
        >
          {ALL_TAGS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <button
          id="add-task-submit-btn"
          className="add-btn"
          onClick={handleAdd}
          disabled={!title.trim()}
          aria-label="Add task"
          type="button"
        >
          <Plus size={14} />
          Add Task
        </button>
      </div>
    </div>
  );
}
