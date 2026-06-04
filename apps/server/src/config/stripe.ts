import { logger } from '../utils/logger.js';

export const stripeConfig = {
  createPaymentIntent: async (amount: number): Promise<{ id: string; clientSecret: string }> => {
    logger.info(`Stripe payment intent created for amount: $${(amount / 100).toFixed(2)}`);
    return {
      id: `pi_mock_${Math.random().toString(36).substring(7)}`,
      clientSecret: `pi_mock_secret_${Math.random().toString(36).substring(7)}`
    };
  }
};
