import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError.js';

export const validatePayment = (req: Request, res: Response, next: NextFunction) => {
  const { amount } = req.body;
  if (!amount) {
    return next(new ApiError(400, 'Payment amount is required'));
  }
  next();
};
