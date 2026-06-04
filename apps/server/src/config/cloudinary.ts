import { logger } from '../utils/logger.js';

export const cloudinaryConfig = {
  uploadImage: async (fileBase64: string): Promise<string> => {
    logger.info('Simulating Cloudinary upload...');
    // Return a beautiful mock food picture
    return 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop';
  }
};
