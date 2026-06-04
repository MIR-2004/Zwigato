import mongoose, { Schema } from 'mongoose';

const CouponSchema = new Schema({
  code: { type: String, required: true, unique: true },
  discountPercent: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  expiryDate: { type: Date }
});

export const Coupon = mongoose.model('Coupon', CouponSchema);
export default Coupon;
