import { MAX_TITLE_LENGTH, PRIORITIES, STATUSES } from '../config/constants.js';
import { badRequest } from '../utils/httpError.js';

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function requireObjectBody(body) {
  if (!isPlainObject(body)) throw badRequest('Request body must be a JSON object');
}

/** Validates a POST body and returns the cleaned { title, priority }. */
export function validateCreateTask(body) {
  requireObjectBody(body);
  const { title, priority } = body;

  if (title === undefined || title === null || (typeof title === 'string' && title.trim() === '')) {
    throw badRequest('Title is required');
  }
  if (typeof title !== 'string') throw badRequest('Title must be a string');

  const cleanTitle = title.trim();
  if (cleanTitle.length > MAX_TITLE_LENGTH) {
    throw badRequest(`Title must be at most ${MAX_TITLE_LENGTH} characters`);
  }
  if (!PRIORITIES.includes(priority)) {
    throw badRequest('Priority must be low, medium or high');
  }
  return { title: cleanTitle, priority };
}

/** Validates a PATCH body and returns the new status. */
export function validateStatusUpdate(body) {
  requireObjectBody(body);
  if (!STATUSES.includes(body.status)) throw badRequest('Status must be todo or done');
  return body.status;
}

/** Validates the optional ?status= filter. */
export function validateStatusFilter(status) {
  if (status !== undefined && !STATUSES.includes(status)) {
    throw badRequest('Status must be todo or done');
  }
  return status;
}

/** Parses an :id route param. Returns null for anything that is not a positive integer. */
export function parseId(idParam) {
  return /^\d+$/.test(idParam) ? Number(idParam) : null;
}
