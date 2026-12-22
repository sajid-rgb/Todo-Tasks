export default function TaskItem({ task, onToggle, onDelete }) {
  const done = task.status === 'done';
  return (
    <li className={`card task ${task.status}`}>
      <div className="task-main">
        <span className="task-title">{task.title}</span>
        <div className="meta">
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          <span className={`badge status-${task.status}`}>{done ? 'Done' : 'To do'}</span>
          <span className="muted">{new Date(task.created_at).toLocaleString()}</span>
        </div>
      </div>
      <div className="actions">
        <button type="button" onClick={() => onToggle(task)}>
          {done ? 'Mark as to do' : 'Mark as done'}
        </button>
        <button type="button" className="danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </li>
  );
}
