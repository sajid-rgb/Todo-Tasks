import TaskItem from './TaskItem';

export default function TaskList({ tasks, loading, filter, onToggle, onDelete }) {
  if (loading && tasks.length === 0) return <p className="muted">Loading…</p>;
  if (tasks.length === 0) {
    return <p className="muted">No tasks{filter !== 'all' ? ` marked "${filter}"` : ''} yet.</p>;
  }
  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
