import { HttpError } from '../utils/httpError.js';

// Turns every error into a JSON response. Bad client input is always 400, never 500.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON' });
  }
  const status = err.status || err.statusCode;
  if (status >= 400 && status < 500) {
    return res.status(400).json({ error: err.expose ? err.message : 'Bad request' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
