import { logger } from '../utils/logger.js';

export const notificationService = {
  sendSMS: async (phone: string, text: string) => {
    logger.info(`Notification sent to ${phone}: ${text}`);
    return true;
  }
};
