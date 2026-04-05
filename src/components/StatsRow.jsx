import { useMemo } from 'react';
import { CheckCircle2, Clock, AlertTriangle, BarChart3 } from 'lucide-react';

export default function StatsRow({ tasks }) {
  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const inProgress = tasks.filter((t) => !t.done && t.priority === 'high').length;
    const overdue = tasks.filter((t) => !t.done && t.priority === 'medium').length;
    return { total, done, inProgress, overdue };
  }, [tasks]);

  return (
    <div className="stats-row" id="stats-row" role="region" aria-label="Task statistics">
      <div className="stat-card accent" id="stat-total">
        <BarChart3 size={16} style={{ color: 'var(--accent)', marginBottom: 4 }} />
        <span className="stat-card-num">{stats.total}</span>
        <span className="stat-card-label">Total Tasks</span>
      </div>
      <div className="stat-card blue" id="stat-done">
        <CheckCircle2 size={16} style={{ color: 'var(--blue)', marginBottom: 4 }} />
        <span className="stat-card-num">{stats.done}</span>
        <span className="stat-card-label">Completed</span>
      </div>
      <div className="stat-card yellow" id="stat-in-progress">
        <Clock size={16} style={{ color: 'var(--yellow)', marginBottom: 4 }} />
        <span className="stat-card-num">{stats.inProgress}</span>
        <span className="stat-card-label">High Priority</span>
      </div>
      <div className="stat-card red" id="stat-overdue">
        <AlertTriangle size={16} style={{ color: 'var(--red)', marginBottom: 4 }} />
        <span className="stat-card-num">{stats.overdue}</span>
        <span className="stat-card-label">Medium Priority</span>
      </div>
    </div>
  );
}
