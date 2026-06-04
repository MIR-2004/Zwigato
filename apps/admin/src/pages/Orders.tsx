import React, { useState, useEffect } from 'react';
import { GlassBox, Button } from '@gourmet/ui';
import { ApiClient } from '@gourmet/utils';
import { io } from 'socket.io-client';
import { Check, ArrowRight, Play, CheckCircle, Filter } from 'lucide-react';

export const Orders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [selectedRestId, setSelectedRestId] = useState('all');
  const [loading, setLoading] = useState(true);
  
  const client = new ApiClient('http://localhost:5001/api');

  const fetchOrders = async () => {
    try {
      const res: any = await client.get('/orders/all');
      if (res.success) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurants = async () => {
    try {
      const res: any = await client.get('/restaurants');
      if (res.success) {
        setRestaurants(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchRestaurants();

    // Listen to Socket.IO for real-time order updates
    const socket = io('http://localhost:5001');
    
    socket.on('adminOrderUpdate', (updatedOrder: any) => {
      setOrders((prev) => {
        const exists = prev.some((o) => o._id === updatedOrder._id);
        if (exists) {
          return prev.map((o) => (o._id === updatedOrder._id ? updatedOrder : o));
        } else {
          return [updatedOrder, ...prev];
        }
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const advanceOrder = async (orderId: string, currentStatus: string) => {
    let nextStatus = '';
    let nextStage = 0;

    if (currentStatus === 'pending') {
      nextStatus = 'preparing';
      nextStage = 1;
    } else if (currentStatus === 'preparing') {
      nextStatus = 'out-for-delivery';
      nextStage = 2;
    } else if (currentStatus === 'out-for-delivery') {
      nextStatus = 'delivered';
      nextStage = 3;
    }

    if (nextStatus) {
      try {
        const res: any = await client.put(`/orders/${orderId}/status`, {
          status: nextStatus,
          trackingStage: nextStage
        });
        if (res.success) {
          setOrders((prev) =>
            prev.map((o) => (o._id === orderId ? res.data : o))
          );
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredOrders = selectedRestId === 'all'
    ? orders
    : orders.filter((o) => o.restaurantId === selectedRestId);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      
      {/* Header and Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-white/5 pb-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-on-surface">Logistical Orders Queue</h1>
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mt-1">Live Order Pipeline Monitoring</p>
        </div>
        
        {/* Restaurant Filter Dropdown */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 shrink-0">
          <Filter size={14} className="text-primary-dim" />
          <select
            value={selectedRestId}
            onChange={(e) => setSelectedRestId(e.target.value)}
            className="bg-transparent border-none text-xs font-bold text-on-surface focus:outline-none cursor-pointer"
          >
            <option value="all">All Restaurants</option>
            {restaurants.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-on-surface-variant font-display text-lg italic text-center py-20">Loading orders...</p>
      ) : filteredOrders.length === 0 ? (
        <GlassBox intensity="medium" className="p-16 text-center border border-white/5">
          <p className="font-display text-lg italic text-on-surface-variant">
            No live logistical orders placed for this selection.
          </p>
        </GlassBox>
      ) : (
        <div className="flex flex-col gap-6">
          {filteredOrders.map((o) => {
            const isCompleted = o.status === 'delivered' || o.status === 'cancelled';
            
            return (
              <GlassBox key={o._id} intensity="high" className={`p-6 border ${isCompleted ? 'border-white/5 opacity-60' : 'border-primary/20'}`}>
                <div className="flex justify-between items-start flex-wrap gap-4 border-b border-white/5 pb-4 mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-on-surface">Client: {o.customerName}</h3>
                    <div className="flex items-center gap-2.5 mt-1 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      <span>ID: #{o._id.substring(12)}</span>
                      <span>•</span>
                      <span className="text-primary-dim">{o.restaurantName}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-primary-dim">{o.items.length} Culinary items</span>
                    <p className="text-xs text-on-surface-variant mt-1">Total: <strong className="text-on-surface">${o.total.toFixed(2)}</strong></p>
                  </div>
                </div>

                {/* Items detail list */}
                <div className="flex flex-col gap-1.5 mb-6 text-xs font-semibold text-on-surface-variant">
                  {o.items.map((item: any) => (
                    <div key={item.menuItemId} className="flex justify-between">
                      <span>{item.name} <span className="text-primary font-bold">x{item.quantity}</span></span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Dispatch Controls */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-white/5">
                  <div className="text-xs text-on-surface-variant font-semibold">
                    Destination: <strong className="text-on-surface">{o.deliveryAddress}</strong>
                  </div>
                  
                  {!isCompleted ? (
                    <button 
                      onClick={() => advanceOrder(o._id, o.status)}
                      className="bg-primary text-on-surface font-sans text-xs font-bold py-2.5 px-5 rounded-md cursor-pointer hover:bg-[#ff8052] transition-colors flex items-center gap-1.5 shadow-[0_4px_10px_rgba(255,107,53,0.15)]"
                    >
                      {o.status === 'pending' && (
                        <>
                          <Play size={13} />
                          <span>Prepare Culinary Creation</span>
                        </>
                      )}
                      {o.status === 'preparing' && (
                        <>
                          <ArrowRight size={13} />
                          <span>Dispatch Courier</span>
                        </>
                      )}
                      {o.status === 'out-for-delivery' && (
                        <>
                          <Check size={13} />
                          <span>Confirm Safe Delivery</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-tertiary-dim uppercase tracking-wider">
                      <CheckCircle size={14} />
                      <span>{o.status}</span>
                    </div>
                  )}
                </div>
              </GlassBox>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
