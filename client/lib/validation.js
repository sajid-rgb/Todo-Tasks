import { MAX_TITLE_LENGTH, PRIORITIES } from './constants';

/** Returns an object of field errors; empty when the form is valid. */
export function validateTaskForm({ title, priority }) {
  const errors = {};
  const trimmed = title.trim();
  if (!trimmed) errors.title = 'Title is required';
  else if (trimmed.length > MAX_TITLE_LENGTH) errors.title = `Title must be at most ${MAX_TITLE_LENGTH} characters`;
  if (!PRIORITIES.includes(priority)) errors.priority = 'Please choose a priority';
  return errors;
}
