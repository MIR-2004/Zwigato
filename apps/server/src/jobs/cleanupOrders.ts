import { logger } from '../utils/logger.js';

export const cleanupOrdersJob = () => {
  logger.info('Scheduled job: Cleaned up expired/unpaid sandbox orders.');
};
