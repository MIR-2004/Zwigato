import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError.js';

export const validateOrderPlacement = (req: Request, res: Response, next: NextFunction) => {
  const { restaurantId, items, total, deliveryAddress } = req.body;
  if (!restaurantId || !items || !total || !deliveryAddress) {
    return next(new ApiError(400, 'Restaurant, order items, total, and delivery address are required'));
  }
  next();
};
