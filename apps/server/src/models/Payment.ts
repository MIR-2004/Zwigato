import mongoose, { Schema } from 'mongoose';

const PaymentSchema = new Schema({
  orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  stripePaymentIntentId: { type: String },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

export const Payment = mongoose.model('Payment', PaymentSchema);
export default Payment;
