import { notFound } from '../utils/httpError.js';
import {
  parseId,
  validateCreateTask,
  validateStatusFilter,
  validateStatusUpdate,
} from '../validators/task.validator.js';

export function createTaskController(store) {
  function getTaskOr404(idParam) {
    const id = parseId(idParam);
    const task = id === null ? null : store.findById(id);
    if (!task) throw notFound();
    return task;
  }

  return {
    // GET /api/tasks?status=todo|done
    list(req, res) {
      const status = validateStatusFilter(req.query.status);
      res.status(200).json(store.list({ status }));
    },

    // POST /api/tasks
    create(req, res) {
      const data = validateCreateTask(req.body);
      res.status(201).json(store.create(data));
    },

    // PATCH /api/tasks/:id
    updateStatus(req, res) {
      const task = getTaskOr404(req.params.id);
      const status = validateStatusUpdate(req.body);
      res.status(200).json(store.updateStatus(task.id, status));
    },

    // DELETE /api/tasks/:id
    remove(req, res) {
      const task = getTaskOr404(req.params.id);
      store.remove(task.id);
      res.status(204).end();
    },
  };
}
