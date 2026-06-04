import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const secret = process.env.JWT_SECRET || 'premium_gourmet_motion_delivery_jwt_secret_key_2026';
      const decoded: any = jwt.verify(token, secret);
      
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return next(new ApiError(401, 'Not authorized, user not found'));
      }
      next();
    } catch (error) {
      return next(new ApiError(401, 'Not authorized, token failed'));
    }
  } else {
    return next(new ApiError(401, 'Not authorized, no token provided'));
  }
};
