import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware.js';
import { stripeConfig } from '../config/stripe.js';

export const createPaymentIntent = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { amount } = req.body;
  try {
    const paymentIntent = await stripeConfig.createPaymentIntent(amount);
    res.status(200).json({
      success: true,
      data: paymentIntent
    });
  } catch (error) {
    next(error);
  }
};
