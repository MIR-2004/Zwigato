import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CreditCard, Truck, ChevronLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart.js';
import { orderApi } from '../api/orderApi.js';
import { useAuth } from '../hooks/useAuth.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { GlassBox, Button } from '@gourmet/ui';

export const Checkout: React.FC = () => {
  const { cartItems, clearCart, subtotal, tax, deliveryFee, total } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState(user?.addresses?.[0] || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return <Navigate to="/" replace />;
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) {
      setError('Please provide a delivery collection address');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const orderItems = cartItems.map((item) => ({
        menuItemId: item.menuItem.id,
        name: item.menuItem.name,
        price: item.menuItem.price,
        quantity: item.quantity
      }));

      const payload = {
        restaurantId: cartItems[0].menuItem.restaurantId,
        restaurantName: "Haute Restaurant", // Seeded restaurant name will be loaded properly from API
        items: orderItems,
        subtotal,
        tax,
        deliveryFee,
        total,
        deliveryAddress: address
      };

      const res: any = await orderApi.createOrder(payload);
      if (res.success) {
        clearCart();
        navigate('/orders');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to place gourmet order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 md:px-8 py-12">
      <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-4">
        <button onClick={() => navigate('/cart')} className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
          <ChevronLeft size={20} />
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-on-surface">Secure Checkout</h1>
      </div>

      {error && (
        <div className="bg-red-500/15 border border-red-500/25 text-red-400 p-3 rounded-lg text-xs font-semibold text-center mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Form: Details */}
        <div className="flex flex-col gap-6">
          <GlassBox intensity="medium" className="p-6 border border-white/5">
            <h2 className="font-display text-lg font-semibold text-on-surface border-b border-white/5 pb-3 mb-5 flex items-center gap-2">
              <Truck size={18} className="text-primary" />
              <span>Logistics Delivery</span>
            </h2>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                Collection Address
              </label>
              <textarea 
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Where should the sommelier dispatch the courier? (e.g. 123 Luxury Avenue, Penthouse B)"
                className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/30 resize-none"
              />
            </div>
          </GlassBox>

          <GlassBox intensity="medium" className="p-6 border border-white/5">
            <h2 className="font-display text-lg font-semibold text-on-surface border-b border-white/5 pb-3 mb-5 flex items-center gap-2">
              <CreditCard size={18} className="text-primary" />
              <span>Haute Payment Portal</span>
            </h2>
            
            <div className="bg-surface-low border border-white/5 rounded-lg p-4 text-xs font-semibold text-on-surface-variant">
              Order processed securely under sandbox. In sandbox, card charges are simulated as approved.
            </div>
          </GlassBox>
        </div>

        {/* Right Form: Summary */}
        <GlassBox intensity="high" className="p-6 border border-white/5 shadow-2xl h-fit">
          <h2 className="font-display text-lg font-semibold text-on-surface border-b border-white/5 pb-3 mb-5">
            Curation Details
          </h2>

          <div className="flex flex-col gap-4 mb-6 max-h-[160px] overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.menuItem.id} className="flex justify-between items-center text-sm font-semibold">
                <span className="text-on-surface-variant truncate max-w-[180px]">
                  {item.menuItem.name} <span className="text-xs text-primary ml-1">x{item.quantity}</span>
                </span>
                <span className="text-on-surface">{formatCurrency(item.menuItem.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-sm font-semibold border-t border-white/5 pt-4 mb-6">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Logistical Tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Curation Fee</span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="border-t border-white/5 pt-3 mt-1 flex justify-between text-base font-bold text-on-surface">
              <span>Total Curation Charge</span>
              <span className="text-primary-dim">{formatCurrency(total)}</span>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={submitting} 
            variant="primary" 
            className="w-full py-4 text-base"
          >
            {submitting ? 'Confirming Logistics...' : 'Place Haute Order'}
          </Button>
        </GlassBox>
      </form>
    </div>
  );
};

export default Checkout;
