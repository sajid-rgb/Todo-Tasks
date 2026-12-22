import { createApp } from './app.js';
import { config } from './config/index.js';

createApp({ corsOrigin: config.clientOrigin }).listen(config.port, () => {
  console.log(`Task API listening on http://localhost:${config.port} (CORS: ${config.clientOrigin})`);
});
