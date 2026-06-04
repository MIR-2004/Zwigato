import React, { useState, useEffect } from 'react';
import { GlassBox } from '@gourmet/ui';
import { ApiClient } from '@gourmet/utils';

export const Restaurants: React.FC = () => {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const client = new ApiClient('http://localhost:5001/api');
        const res: any = await client.get('/restaurants');
        if (res.success) {
          setRestaurants(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <h1 className="font-display text-3xl font-semibold text-on-surface">Restaurants Curations</h1>
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Manage Culinary Venues</span>
      </div>

      {loading ? (
        <p className="text-on-surface-variant font-display text-lg italic text-center py-20">Loading restaurants...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {restaurants.map((r) => (
            <GlassBox key={r._id} intensity="medium" className="p-6 border border-white/5 flex gap-4">
              <img src={r.logo} alt={r.name} className="w-16 h-16 object-cover rounded-2xl border border-white/10" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-xl font-bold text-on-surface">{r.name}</h3>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed truncate max-w-[280px]">{r.description}</p>
                <div className="flex items-center gap-4 text-xs font-bold text-primary-dim mt-1.5">
                  <span>★ {r.rating.toFixed(1)}</span>
                  <span className="text-on-surface-variant font-medium">{r.address}</span>
                </div>
              </div>
            </GlassBox>
          ))}
        </div>
      )}
    </div>
  );
};

export default Restaurants;
