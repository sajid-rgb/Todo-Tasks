'use client';

import ErrorAlert from '@/components/ErrorAlert';
import TaskFilters from '@/components/TaskFilters';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import { useTasks } from '@/hooks/useTasks';

export default function Home() {
  const { tasks, filter, setFilter, loading, error, clearError, addTask, toggleTask, removeTask } = useTasks();

  return (
    <main className="container">
      <h1>Tasks</h1>
      <ErrorAlert message={error} onDismiss={clearError} />
      <TaskForm onAdd={addTask} />
      <TaskFilters value={filter} onChange={setFilter} />
      <TaskList tasks={tasks} loading={loading} filter={filter} onToggle={toggleTask} onDelete={removeTask} />
    </main>
  );
}
