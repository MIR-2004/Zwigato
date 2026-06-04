import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware.js';
import { ApiError } from '../utils/ApiError.js';

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(403, `User role '${req.user?.role || 'guest'}' is not authorized to access this resource`));
    }
    next();
  };
};
