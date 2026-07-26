import app from './app.js';
import { config } from './config/env.js';

const server = app.listen(config.port, () => {
  console.log(`
  ======================================================
  🚀 FRD App Clone Backend Server Running
  ------------------------------------------------------
  🌐 Environment : ${config.nodeEnv}
  📡 Listening on: http://localhost:${config.port}
  ❤️ Health Check: http://localhost:${config.port}/api/v1/health
  ======================================================
  `);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception thrown:', err);
  process.exit(1);
});

export default server;
