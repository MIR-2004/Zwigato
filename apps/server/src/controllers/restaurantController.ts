import { Request, Response, NextFunction } from 'express';
import { Restaurant } from '../models/Restaurant.js';
import { Food } from '../models/Food.js';
import { ApiError } from '../utils/ApiError.js';

export const getRestaurants = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurants = await Restaurant.find({});
    res.status(200).json({
      success: true,
      data: restaurants
    });
  } catch (error) {
    next(error);
  }
};

export const getRestaurantById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return next(new ApiError(404, 'Restaurant not found'));
    }

    // Find the menu items for this restaurant
    const menu = await Food.find({ restaurantId: restaurant._id });

    res.status(200).json({
      success: true,
      data: {
        id: restaurant._id,
        name: restaurant.name,
        description: restaurant.description,
        address: restaurant.address,
        rating: restaurant.rating,
        cuisines: restaurant.cuisines,
        logo: restaurant.logo,
        image: restaurant.image,
        bannerImage: restaurant.bannerImage,
        menu
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createRestaurant = async (req: Request, res: Response, next: NextFunction) => {
  const { name, description, address, cuisines, logo, image, bannerImage } = req.body;
  try {
    const restaurant = await Restaurant.create({
      name,
      description,
      address,
      cuisines,
      logo,
      image,
      bannerImage
    });

    res.status(201).json({
      success: true,
      data: restaurant
    });
  } catch (error) {
    next(error);
  }
};
