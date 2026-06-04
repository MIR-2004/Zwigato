import { Router } from 'express';
import { getRestaurants, getRestaurantById, createRestaurant } from '../controllers/restaurantController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { authorize } from '../middlewares/roleMiddleware.js';

const router = Router();

router.get('/', getRestaurants);
router.get('/:id', getRestaurantById);
router.post('/', protect, authorize('admin'), createRestaurant);

export default router;
