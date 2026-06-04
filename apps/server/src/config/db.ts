import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gourmet-motion-delivery';
    const conn = await mongoose.connect(mongoUri);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    logger.error(`MongoDB Connection Error: ${error.message}`);
    logger.warn('----------------------------------------------------');
    logger.warn('Please ensure MongoDB is running locally on port 27017');
    logger.warn('or provide a remote MONGO_URI in your root .env file.');
    logger.warn('To start local MongoDB on mac: brew services start mongodb-community');
    logger.warn('----------------------------------------------------');
    process.exit(1);
  }
};
