import { Server } from 'socket.io';
import { logger } from '../utils/logger.js';

let ioInstance: Server | null = null;

export const initSocket = (server: any) => {
  ioInstance = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  ioInstance.on('connection', (socket) => {
    logger.info(`Socket client connected: ${socket.id}`);

    // Client joins order tracking channel
    socket.on('joinOrderTracking', (orderId: string) => {
      socket.join(orderId);
      logger.info(`Socket client ${socket.id} joined tracking for order: ${orderId}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Socket client disconnected: ${socket.id}`);
    });
  });

  return ioInstance;
};

export const getSocketIO = () => {
  return ioInstance;
};
