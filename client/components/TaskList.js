import TaskItem from './TaskItem';

// Server Component
export default function TaskList({ tasks, filter }) {
  if (tasks.length === 0) {
    return <p className="muted">No tasks{filter !== 'all' ? ` marked "${filter}"` : ''} yet.</p>;
  }
  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
