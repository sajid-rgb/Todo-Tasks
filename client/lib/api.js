import { API_URL } from './constants';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch {
    throw new Error(`Cannot reach the API at ${API_URL}. Is the server running?`);
  }

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {
    // non-JSON response; handled below
  }
  if (!res.ok) {
    throw new Error(data?.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export const getTasks = (status) =>
  request(`/api/tasks${status && status !== 'all' ? `?status=${status}` : ''}`);

export const createTask = (title, priority) =>
  request('/api/tasks', { method: 'POST', body: JSON.stringify({ title, priority }) });

export const updateTaskStatus = (id, status) =>
  request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });

export const deleteTask = (id) => request(`/api/tasks/${id}`, { method: 'DELETE' });
