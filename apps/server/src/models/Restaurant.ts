import mongoose, { Schema } from 'mongoose';

const RestaurantSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  address: { type: String, required: true },
  rating: { type: Number, default: 4.5 },
  cuisines: [{ type: String }],
  logo: { type: String, required: true },
  image: { type: String, required: true },
  bannerImage: { type: String, required: true }
});

export const Restaurant = mongoose.model('Restaurant', RestaurantSchema);
export default Restaurant;
