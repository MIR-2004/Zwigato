import { Request, Response, NextFunction } from 'express';
import { Food } from '../models/Food.js';
import { ApiError } from '../utils/ApiError.js';

export const getFoods = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const foods = await Food.find({});
    res.status(200).json({
      success: true,
      data: foods
    });
  } catch (error) {
    next(error);
  }
};

export const createFood = async (req: Request, res: Response, next: NextFunction) => {
  const { restaurantId, name, description, price, image, category, tags } = req.body;
  try {
    const food = await Food.create({
      restaurantId,
      name,
      description,
      price,
      image,
      category,
      tags
    });

    res.status(201).json({
      success: true,
      data: food
    });
  } catch (error) {
    next(error);
  }
};

export const updateFood = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!food) {
      return next(new ApiError(404, 'Food item not found'));
    }
    res.status(200).json({
      success: true,
      data: food
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFood = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return next(new ApiError(404, 'Food item not found'));
    }
    res.status(200).json({
      success: true,
      message: 'Food item deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
