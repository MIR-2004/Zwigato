import { Request, Response, NextFunction } from 'express';

// Stub upload middleware that passes request next
export const upload = (req: Request, res: Response, next: NextFunction) => {
  next();
};
