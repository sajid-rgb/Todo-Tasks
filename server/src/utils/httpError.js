// An error that carries an HTTP status. Thrown by validators and controllers,
// turned into a JSON response by the error handler middleware.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const badRequest = (message) => new HttpError(400, message);
export const notFound = (message = 'Task not found') => new HttpError(404, message);
