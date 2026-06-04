import { Request, Response, NextFunction } from 'express';

// Stub rate limiter middleware that passes request next
export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  next();
};
