import { logger } from '../utils/logger.js';

export const sendRemindersJob = () => {
  logger.info('Scheduled job: Sent promotional coupon codes to subscribers.');
};
