// Read on the Next.js server only (Server Components and Server Actions call the API).
export const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const MAX_TITLE_LENGTH = 1000;
export const PRIORITIES = ['low', 'medium', 'high'];
export const STATUSES = ['todo', 'done'];

export const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To do' },
  { value: 'done', label: 'Done' },
];
