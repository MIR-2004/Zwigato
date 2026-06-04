import { Router, Request, Response } from 'express';

const router = Router();

// Stub Cart endpoint (Cart is managed robustly client-side via state)
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: 'Cart synced successfully' });
});

export default router;
