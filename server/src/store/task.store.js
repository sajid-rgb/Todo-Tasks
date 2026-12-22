/**
 * In-memory task store. Data resets when the server restarts.
 * Swap this file for a database-backed store with the same methods to persist data.
 */
export function createTaskStore() {
  let tasks = [];
  let nextId = 1;

  return {
    list({ status } = {}) {
      return tasks
        .filter((t) => status === undefined || t.status === status)
        .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);
    },

    findById(id) {
      return tasks.find((t) => t.id === id) ?? null;
    },

    create({ title, priority }) {
      const task = {
        id: nextId++,
        title,
        priority,
        status: 'todo',
        created_at: new Date().toISOString(),
      };
      tasks.push(task);
      return task;
    },

    updateStatus(id, status) {
      const task = this.findById(id);
      if (task) task.status = status;
      return task;
    },

    remove(id) {
      const before = tasks.length;
      tasks = tasks.filter((t) => t.id !== id);
      return tasks.length < before;
    },
  };
}
