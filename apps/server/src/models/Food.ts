import mongoose, { Schema } from 'mongoose';

const FoodSchema = new Schema({
  restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }], // ['organic', 'vegan', 'gluten-free', 'chef-special']
  rating: { type: Number, default: 5 },
  reviews: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    userName: { type: String },
    rating: { type: Number },
    comment: { type: String },
    createdAt: { type: Date, default: Date.now }
  }]
});

export const Food = mongoose.model('Food', FoodSchema);
export default Food;
