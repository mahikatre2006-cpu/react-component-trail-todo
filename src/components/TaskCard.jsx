import { useState } from 'react';
import { Check, Trash2, Pencil, Save, X } from 'lucide-react';

export default function TaskCard({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(task.title);

  const handleSave = () => {
    if (editVal.trim()) {
      onEdit(task.id, editVal.trim());
    }
    setEditing(false);
  };

  const handleEditKey = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') { setEditing(false); setEditVal(task.title); }
  };

  const dateLabel = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <article
      className={`task-card priority-${task.priority}${task.done ? ' done' : ''}`}
      id={`task-card-${task.id}`}
      aria-label={`Task: ${task.title}`}
    >
      {/* Checkbox */}
      <button
        className={`task-checkbox${task.done ? ' checked' : ''}`}
        id={`task-checkbox-${task.id}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
        aria-checked={task.done}
        role="checkbox"
        type="button"
      >
        {task.done && <Check size={12} color="#070b0a" strokeWidth={3} />}
      </button>

      {/* Body */}
      <div className="task-body">
        {editing ? (
          <input
            id={`task-edit-input-${task.id}`}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(94,210,156,0.4)',
              borderRadius: 6,
              color: 'var(--text-primary)',
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              padding: '4px 8px',
              outline: 'none',
              width: '100%',
            }}
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={handleEditKey}
            autoFocus
            aria-label="Edit task title"
          />
        ) : (
          <p className="task-title">{task.title}</p>
        )}

        <div className="task-meta">
          <span className="task-tag">{task.tag}</span>
          <span className={`task-priority-badge ${task.priority}`}>
            {task.priority}
          </span>
          <span className="task-date">
            {dateLabel}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        {editing ? (
          <>
            <button
              className="task-action-btn edit"
              id={`task-save-btn-${task.id}`}
              onClick={handleSave}
              aria-label="Save edit"
              type="button"
            >
              <Save size={14} />
            </button>
            <button
              className="task-action-btn"
              id={`task-cancel-edit-btn-${task.id}`}
              onClick={() => { setEditing(false); setEditVal(task.title); }}
              aria-label="Cancel edit"
              type="button"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <button
            className="task-action-btn edit"
            id={`task-edit-btn-${task.id}`}
            onClick={() => setEditing(true)}
            aria-label="Edit task"
            type="button"
          >
            <Pencil size={14} />
          </button>
        )}
        <button
          className="task-action-btn danger"
          id={`task-delete-btn-${task.id}`}
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          type="button"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </article>
  );
}
