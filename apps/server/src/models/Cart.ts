import mongoose, { Schema } from 'mongoose';

const CartSchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [{
    menuItemId: { type: Schema.Types.ObjectId, ref: 'Food', required: true },
    quantity: { type: Number, required: true, default: 1 }
  }]
});

export const Cart = mongoose.model('Cart', CartSchema);
export default Cart;
