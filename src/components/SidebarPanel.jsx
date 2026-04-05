import { useMemo } from 'react';
import {
  ListChecks,
  CircleCheck,
  Circle,
  Tag,
  Layers,
} from 'lucide-react';

const ALL_TAGS = ['React', 'CSS', 'JavaScript', 'Backend', 'Design', 'Testing', 'DevOps', 'API'];

export default function SidebarPanel({ tasks, filter, setFilter, activeTag, setActiveTag }) {
  const counts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  }), [tasks]);

  const priorityCounts = useMemo(() => ({
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  }), [tasks]);

  const priorityTotal = tasks.length || 1;

  const completionPct = tasks.length
    ? Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
    : 0;

  return (
    <aside className="sidebar-panel" id="sidebar-panel" aria-label="Task filters and statistics">
      {/* Filter Panel */}
      <div className="panel" id="filter-panel">
        <p className="panel-title">
          <Layers size={11} style={{ display: 'inline', marginRight: 5 }} />
          Filter Tasks
        </p>
        <div className="filter-group" role="group" aria-label="Task filter options">
          {[
            { key: 'all', label: 'All Tasks', icon: <ListChecks size={14} /> },
            { key: 'active', label: 'In Progress', icon: <Circle size={14} /> },
            { key: 'done', label: 'Completed', icon: <CircleCheck size={14} /> },
          ].map(({ key, label, icon }) => (
            <button
              key={key}
              id={`filter-btn-${key}`}
              className={`filter-btn${filter === key ? ' active' : ''}`}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              <span className="filter-btn-inner">
                {icon}
                {label}
              </span>
              <span className="filter-count">{counts[key]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Progress Panel */}
      <div className="panel" id="progress-panel">
        <p className="panel-title">Overall Progress</p>
        <div className="progress-wrapper">
          <div className="progress-header">
            <span className="progress-label">Completion</span>
            <span className="progress-pct">{completionPct}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={completionPct} aria-valuemin={0} aria-valuemax={100}>
            <div
              className="progress-fill"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Priority breakdown */}
      <div className="panel" id="priority-panel">
        <p className="panel-title">Priority Breakdown</p>
        <div className="priority-list">
          {[
            { key: 'high', label: 'High', color: 'var(--red)' },
            { key: 'medium', label: 'Medium', color: 'var(--yellow)' },
            { key: 'low', label: 'Low', color: 'var(--blue)' },
          ].map(({ key, label, color }) => (
            <div className="priority-item" key={key}>
              <span
                className="priority-item-label"
                style={{ minWidth: 64 }}
              >
                <span
                  className="priority-dot"
                  style={{ background: color }}
                />
                {label}
              </span>
              <div className="priority-bar-bg">
                <div
                  className="priority-bar"
                  style={{
                    width: `${Math.round((priorityCounts[key] / priorityTotal) * 100)}%`,
                    background: color,
                  }}
                />
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 18, textAlign: 'right' }}>
                {priorityCounts[key]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tags Panel */}
      <div className="panel" id="tags-panel">
        <p className="panel-title">
          <Tag size={11} style={{ display: 'inline', marginRight: 5 }} />
          Tags
        </p>
        <div className="tag-cloud" role="group" aria-label="Tag filters">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              id={`tag-chip-${tag.toLowerCase()}`}
              className={`tag-chip${activeTag === tag ? ' active' : ''}`}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
