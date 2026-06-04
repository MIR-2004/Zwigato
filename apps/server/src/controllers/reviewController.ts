import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware.js';
import { Review } from '../models/Review.js';
import { Food } from '../models/Food.js';

export const createReview = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { foodId, rating, comment } = req.body;
  try {
    const review = await Review.create({
      userId: req.user.id,
      userName: req.user.name,
      foodId,
      rating,
      comment
    });

    // Append to Food model reviews array
    await Food.findByIdAndUpdate(foodId, {
      $push: {
        reviews: {
          userId: req.user.id,
          userName: req.user.name,
          rating,
          comment
        }
      }
    });

    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    next(error);
  }
};
