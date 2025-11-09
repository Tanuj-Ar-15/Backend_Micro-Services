import { Server } from 'http';
import app from './app';
import config from './config/config';
import logger from './config/logger';

let server: Server | undefined;

const startServer = () => {
  try {
    // Start documentation server
    server = app.listen(config.port, () => {
      logger.info(`Vitta API Documentation Service listening on port ${config.port}`);
      logger.info(`Visit http://localhost:${config.port}/v1/docs for API documentation`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error: unknown): void => {
  logger.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);
// SIGTERM: The SIGTERM signal is sent to a process of Node.js to request its termination

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
  }
});
