import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ChevronLeft, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../hooks/useCart.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { GlassBox, Button } from '@gourmet/ui';

export const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, tax, deliveryFee, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8 py-12">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-on-surface-variant hover:text-on-surface transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-on-surface">Your Collection</h1>
        </div>
        {cartItems.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-xs text-on-surface-variant hover:text-primary cursor-pointer font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <Trash2 size={14} />
            <span>Clear Collection</span>
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <GlassBox intensity="medium" className="p-16 text-center border border-white/5">
          <p className="font-display text-lg italic text-on-surface-variant mb-6">
            Your collection cellar is currently empty.
          </p>
          <Link to="/">
            <Button variant="primary">Explore Menus</Button>
          </Link>
        </GlassBox>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items list */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cartItems.map((item) => (
              <GlassBox key={item.menuItem.id} intensity="low" className="p-5 border border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={item.menuItem.image} 
                    alt={item.menuItem.name} 
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex flex-col">
                    <h3 className="font-display text-base font-semibold text-on-surface">{item.menuItem.name}</h3>
                    <span className="text-xs text-on-surface-variant">{item.menuItem.category}</span>
                    <span className="text-sm font-bold text-primary-dim mt-1">{formatCurrency(item.menuItem.price)}</span>
                  </div>
                </div>
                
                {/* Quantity adjuster */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-surface-low border border-white/5 rounded-md px-2 py-1">
                    <button 
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      className="text-on-surface-variant hover:text-on-surface cursor-pointer p-1"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-sans text-sm font-bold text-on-surface px-3">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      className="text-on-surface-variant hover:text-on-surface cursor-pointer p-1"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.menuItem.id)}
                    className="text-on-surface-variant hover:text-red-400 cursor-pointer p-2 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </GlassBox>
            ))}
          </div>

          {/* Pricing Summary */}
          <div className="flex flex-col gap-6">
            <GlassBox intensity="high" className="p-6 border border-white/5 shadow-2xl">
              <h2 className="font-display text-lg font-semibold text-on-surface border-b border-white/5 pb-3 mb-4">
                Collection Summary
              </h2>
              
              <div className="flex flex-col gap-3 text-sm font-semibold mb-6">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Logistical Tax (8%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Delivery Curation Fee</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                <div className="border-t border-white/5 pt-3 mt-1 flex justify-between text-base font-bold text-on-surface">
                  <span>Total</span>
                  <span className="text-primary-dim">{formatCurrency(total)}</span>
                </div>
              </div>

              <Button 
                variant="primary" 
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 flex justify-center items-center gap-2"
              >
                <span>Haute Checkout</span>
                <ArrowRight size={16} />
              </Button>
            </GlassBox>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
