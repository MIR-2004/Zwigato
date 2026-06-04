import jwt from 'jsonwebtoken';

export const generateToken = (userId: string, role: string) => {
  const secret = process.env.JWT_SECRET || 'premium_gourmet_motion_delivery_jwt_secret_key_2026';
  return jwt.sign({ id: userId, role }, secret, {
    expiresIn: '30d'
  });
};
