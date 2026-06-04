import { logger } from '../utils/logger.js';

export const emailService = {
  sendReceipt: async (email: string, orderTotal: number) => {
    logger.info(`Email receipt sent to ${email} for $${orderTotal.toFixed(2)}`);
    return true;
  }
};
