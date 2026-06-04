import mongoose, { Schema } from 'mongoose';

const ReviewSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  foodId: { type: Schema.Types.ObjectId, ref: 'Food', required: true },
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export const Review = mongoose.model('Review', ReviewSchema);
export default Review;
