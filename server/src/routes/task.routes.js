import { Router } from 'express';
import { createTaskController } from '../controllers/task.controller.js';

export function createTaskRouter(store) {
  const controller = createTaskController(store);
  const router = Router();

  router.get('/', controller.list);
  router.post('/', controller.create);
  router.patch('/:id', controller.updateStatus);
  router.delete('/:id', controller.remove);

  return router;
}
