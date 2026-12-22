'use client';

import { useCallback, useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, updateTaskStatus } from '@/lib/api';

/** Loads tasks for the current filter and exposes actions that refresh the list. */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setTasks(await getTasks(filter));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Runs an API call, then reloads the list. Shows the error and returns false on failure.
  const run = useCallback(
    async (action) => {
      try {
        await action();
        setError('');
        await refresh();
        return true;
      } catch (err) {
        setError(err.message);
        return false;
      }
    },
    [refresh],
  );

  return {
    tasks,
    filter,
    setFilter,
    loading,
    error,
    clearError: () => setError(''),
    addTask: (title, priority) => run(() => createTask(title, priority)),
    toggleTask: (task) => run(() => updateTaskStatus(task.id, task.status === 'done' ? 'todo' : 'done')),
    removeTask: (task) => run(() => deleteTask(task.id)),
  };
}
