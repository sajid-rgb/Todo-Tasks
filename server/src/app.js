import express from 'express';
import cors from 'cors';
import { createTaskRouter } from './routes/task.routes.js';
import { createTaskStore } from './store/task.store.js';
import { notFoundHandler } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp({ corsOrigin = 'http://localhost:3000', store = createTaskStore() } = {}) {
  const app = express();

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.use('/api/tasks', createTaskRouter(store));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
