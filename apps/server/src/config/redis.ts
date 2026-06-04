import { logger } from '../utils/logger.js';

export const redisConfig = {
  get: async (key: string): Promise<string | null> => {
    logger.info(`Redis cache get for key: ${key}`);
    return null;
  },
  set: async (key: string, value: string, expireSeconds?: number): Promise<void> => {
    logger.info(`Redis cache set for key: ${key}`);
  }
};
