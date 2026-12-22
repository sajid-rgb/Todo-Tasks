import TaskActions from './TaskActions';

// Server Component: renders one task. Only the buttons are a Client Component.
export default function TaskItem({ task }) {
  const done = task.status === 'done';
  return (
    <li className={`card task ${task.status}`}>
      <div className="task-main">
        <span className="task-title">{task.title}</span>
        <div className="meta">
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          <span className={`badge status-${task.status}`}>{done ? 'Done' : 'To do'}</span>
          <time className="muted" dateTime={task.created_at}>
            {new Date(task.created_at).toLocaleString()}
          </time>
        </div>
      </div>
      <TaskActions task={task} />
    </li>
  );
}
