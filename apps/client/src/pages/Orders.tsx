import React, { useState, useEffect } from 'react';
import { orderApi } from '../api/orderApi.js';
import { getSocket } from '../services/socket.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { GlassBox } from '@gourmet/ui';
import { CheckCircle, Clock, Truck, ChefHat, MapPin } from 'lucide-react';
import Loader from '../components/common/Loader.jsx';

export const Orders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res: any = await orderApi.getMyOrders();
      if (res.success) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Listen to Socket.IO real-time updates for tracking orders!
  useEffect(() => {
    const socket = getSocket();
    
    // Connect to room for each active order
    orders.forEach((order) => {
      if (order.status !== 'delivered' && order.status !== 'cancelled') {
        socket.emit('joinOrderTracking', order._id);
      }
    });

    socket.on('orderStatusChanged', (data: any) => {
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === data.orderId
            ? { ...order, status: data.status, trackingStage: data.trackingStage }
            : order
        )
      );
    });

    return () => {
      socket.off('orderStatusChanged');
    };
  }, [orders]);

  const stages = [
    { label: 'Received', icon: Clock },
    { label: 'Preparing', icon: ChefHat },
    { label: 'Out for Delivery', icon: Truck },
    { label: 'Delivered', icon: CheckCircle }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 md:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-on-surface mb-8 border-b border-white/5 pb-4">
        Your Haute Orders
      </h1>

      {loading ? (
        <Loader />
      ) : orders.length === 0 ? (
        <GlassBox intensity="medium" className="p-16 text-center border border-white/5">
          <p className="font-display text-lg italic text-on-surface-variant">
            No culinary deliveries found in your account.
          </p>
        </GlassBox>
      ) : (
        <div className="flex flex-col gap-8">
          {orders.map((order) => {
            const isActive = order.status !== 'delivered' && order.status !== 'cancelled';
            const progressPercent = (order.trackingStage / 3) * 100;

            return (
              <GlassBox key={order._id} intensity={isActive ? "high" : "low"} className={`p-6 border ${isActive ? 'border-primary/20 shadow-xl' : 'border-white/5'}`}>
                {/* Header */}
                <div className="flex justify-between items-start flex-wrap gap-4 border-b border-white/5 pb-4 mb-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-on-surface">Order from {order.restaurantName}</h3>
                    <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mt-1">ID: #{order._id.substring(12)}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-primary-dim">{formatCurrency(order.total)}</span>
                    <p className="text-xs text-on-surface-variant mt-1">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Items */}
                <div className="flex flex-col gap-2 mb-6">
                  {order.items.map((item: any) => (
                    <div key={item.menuItemId} className="flex justify-between items-center text-xs font-semibold text-on-surface-variant">
                      <span>{item.name} <span className="text-[10px] text-primary">x{item.quantity}</span></span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Live Tracking Progress Bar */}
                {isActive && (
                  <div className="bg-surface-low border border-white/5 rounded-2xl p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Tracking</span>
                      <span className="text-xs font-bold text-tertiary-dim capitalize">Status: {order.status.replace('-', ' ')}</span>
                    </div>

                    {/* Progress tracking line */}
                    <div className="relative my-8">
                      {/* Grey background line */}
                      <div className="absolute top-1/2 left-0 right-0 h-1 bg-surface-highest -translate-y-1/2 rounded-full" />
                      
                      {/* Fluid Glowing Mint Line */}
                      <div 
                        style={{ width: `${progressPercent}%` }}
                        className="absolute top-1/2 left-0 h-1 bg-tertiary shadow-[0_0_8px_#4ecdc4] -translate-y-1/2 rounded-full transition-all duration-1000 ease-out" 
                      />

                      <div className="relative flex justify-between">
                        {stages.map((stage, idx) => {
                          const StageIcon = stage.icon;
                          const completed = idx <= order.trackingStage;
                          
                          return (
                            <div key={stage.label} className="flex flex-col items-center gap-2">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center border z-10 transition-all duration-700 ${
                                completed 
                                  ? 'bg-tertiary border-tertiary text-on-tertiary shadow-[0_0_8px_#4ecdc4]' 
                                  : 'bg-surface-high border-white/10 text-on-surface-variant'
                              }`}>
                                <StageIcon size={14} />
                              </div>
                              <span className={`text-[10px] font-bold uppercase tracking-wider ${completed ? 'text-on-surface' : 'text-on-surface-variant/40'}`}>
                                {stage.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Glowing path trace simulation */}
                    <div className="flex items-center gap-3 border-t border-white/5 pt-4 text-xs font-semibold text-on-surface-variant">
                      <MapPin size={14} className="text-tertiary" />
                      <span>Destined for: <strong className="text-on-surface">{order.deliveryAddress}</strong></span>
                    </div>
                  </div>
                )}
              </GlassBox>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
