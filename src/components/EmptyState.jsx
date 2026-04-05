import { ClipboardList } from 'lucide-react';

export default function EmptyState({ message }) {
  return (
    <div className="empty-state" id="empty-state" role="status" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">
        <ClipboardList size={22} />
      </div>
      <h3>No tasks here</h3>
      <p>{message || 'Add your first coding task to get started on your journey.'}</p>
    </div>
  );
}
