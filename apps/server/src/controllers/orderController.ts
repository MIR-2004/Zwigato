import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware.js';
import { Order } from '../models/Order.js';
import { ApiError } from '../utils/ApiError.js';
import { getSocketIO } from '../sockets/orderTracking.js';

export const createOrder = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { restaurantId, restaurantName, items, subtotal, tax, deliveryFee, total, deliveryAddress } = req.body;
  try {
    const order: any = await Order.create({
      customerId: req.user.id,
      customerName: req.user.name,
      restaurantId,
      restaurantName,
      items,
      subtotal,
      tax,
      deliveryFee,
      total,
      deliveryAddress,
      paymentStatus: 'completed' // Assuming sandbox successful checkout
    });

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const orders = await Order.find({ customerId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return next(new ApiError(404, 'Order not found'));
    }
    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { status, trackingStage } = req.body;
  try {
    const order: any = await Order.findById(req.params.id);
    if (!order) {
      return next(new ApiError(404, 'Order not found'));
    }

    if (status) order.status = status;
    if (trackingStage !== undefined) order.trackingStage = trackingStage;

    await order.save();

    // Trigger Socket.IO real-time notification
    const io = getSocketIO();
    if (io) {
      io.to(order._id.toString()).emit('orderStatusChanged', {
        orderId: order._id,
        status: order.status,
        trackingStage: order.trackingStage
      });
      io.emit('adminOrderUpdate', order);
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};
