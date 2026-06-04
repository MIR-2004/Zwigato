import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError.js';

export const validateRegistration = (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return next(new ApiError(400, 'Name, email and password are required'));
  }
  next();
};
