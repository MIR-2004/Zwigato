import { Router } from 'express';
import { getAllUsers } from '../controllers/userController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { authorize } from '../middlewares/roleMiddleware.js';

const router = Router();

router.get('/', protect, authorize('admin'), getAllUsers);

export default router;
