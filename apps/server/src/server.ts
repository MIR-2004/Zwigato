import http from 'http';
import dotenv from 'dotenv';
import { app } from './app.js';
import { connectDB } from './config/db.js';
import { initSocket } from './sockets/orderTracking.js';
import { logger } from './utils/logger.js';

import path from 'path';

// Load environmental config
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const PORT = process.env.PORT || 5001;

const server = http.createServer(app);

// Initialize Socket.io order tracking
initSocket(server);

// Start server after database connection
const startServer = async () => {
  await connectDB();
  
  server.listen(PORT, () => {
    logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
};

startServer();
