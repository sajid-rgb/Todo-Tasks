# Task app

- `server/`: Express API on http://localhost:4000
- `client/`: Next.js UI on http://localhost:3000

## Folder structure

```
server/
  src/
    index.js                     starts the HTTP server
    app.js                       builds the Express app (CORS, JSON, routes, errors)
    config/index.js              port and CORS origin from env vars
    config/constants.js          allowed priorities, statuses, title length
    routes/task.routes.js        maps URLs to controller methods
    controllers/task.controller.js  handles each request and picks the status code
    validators/task.validator.js    checks request bodies and query params
    store/task.store.js          in-memory data (swap for a database later)
    middleware/notFound.js       404 for unknown routes
    middleware/errorHandler.js   turns every error into a JSON response
    utils/httpError.js           error class with an HTTP status
  test/api.test.js

client/
  app/page.js                    Server Component: fetches tasks on the server (filter from ?status=)
  app/actions.js                 Server Actions: create, change status, delete
  app/layout.js, globals.css
  components/
    TaskList.js, TaskItem.js     Server Components
    TaskFilters.js               Server Component (links to /, /?status=todo, /?status=done)
    TaskForm.js                  Client Component (live validation, calls createTaskAction)
    TaskActions.js               Client Component (done/todo + delete buttons)
    ErrorAlert.js                Client Component (dismissible error)
  lib/api.js                     fetch calls to the Express API (run on the Next.js server)
  lib/validation.js              form validation
  lib/constants.js               API URL, priorities, filters
```

The browser never calls Express directly: the Next.js server does, in `page.js` and `actions.js`.

## Run

```bash
# terminal 1
cd server && npm install && npm run dev

# terminal 2
cd client && npm install && npm run dev
```

Then open http://localhost:3000.

Settings you can change with environment variables:
- Server: `PORT` (default `4000`), `CLIENT_ORIGIN`, the origin CORS allows (default `http://localhost:3000`)
- Client: `API_URL` (default `http://localhost:4000`), the Express URL the Next.js server calls

Tasks are kept in memory, so they are cleared when the server restarts.

## API

A task looks like `{ id, title, priority, status, created_at }`.

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/tasks?status=todo\|done` | none | 200, list with newest first | 400 for a bad status |
| POST | `/api/tasks` | `{ "title", "priority" }` | 201, the new task (status starts as `todo`) | 400 |
| PATCH | `/api/tasks/:id` | `{ "status": "todo" \| "done" }` | 200, the updated task | 400, 404 |
| DELETE | `/api/tasks/:id` | none | 204, empty body | 404 |

Validation rules:
- `title` is required, must be a string, and can be at most 1000 characters after trimming.
- `priority` must be `low`, `medium` or `high`.

Every error is JSON, for example `{"error": "Title is required"}`. Malformed JSON and other bad input return 400, never 500.

Run the API tests with `cd server && npm test`.
