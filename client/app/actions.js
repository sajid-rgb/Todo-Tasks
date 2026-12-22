'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTaskStatus } from '@/lib/api';

// Server Actions. Each one calls the Express API, then re-renders the page with fresh data.
// They return { error } so the client component can show the API's error message.

async function run(action) {
  try {
    await action();
  } catch (err) {
    return { error: err.message };
  }
  revalidatePath('/');
  return { ok: true, at: Date.now() };
}

export async function createTaskAction(_prevState, formData) {
  const title = String(formData.get('title') ?? '');
  const priority = String(formData.get('priority') ?? '');
  // The Express API validates title and priority and returns a 400 message if they are wrong.
  return run(() => createTask(title, priority));
}

export async function setStatusAction(_prevState, formData) {
  return run(() => updateTaskStatus(formData.get('id'), formData.get('status')));
}

export async function deleteTaskAction(_prevState, formData) {
  return run(() => deleteTask(formData.get('id')));
}
