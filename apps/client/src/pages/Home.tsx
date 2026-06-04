import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { restaurantApi } from '../api/restaurantApi.js';
import { Card, GlassBox } from '@gourmet/ui';
import Loader from '../components/common/Loader.jsx';

export const Home: React.FC = () => {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res: any = await restaurantApi.getRestaurants();
        if (res.success) {
          setRestaurants(res.data);
        }
      } catch (err) {
        console.error('Failed to load restaurants:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  const cuisinesList = ['All', 'French', 'Gastronomy', 'Japanese', 'Organic', 'Healthy', 'Fusion'];

  // Filtering Logic
  const filteredRestaurants = restaurants.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = !selectedCuisine || selectedCuisine === 'All' || r.cuisines.includes(selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="relative min-h-screen pb-20">
      {/* Dynamic Overlay when search is focused */}
      <div 
        className={`fixed inset-0 z-30 bg-[#0e0e0e]/75 backdrop-blur-[6px] transition-opacity duration-500 pointer-events-none ${
          isSearchFocused ? 'opacity-100' : 'opacity-0'
        }`} 
      />

      {/* Decorative luxury gradient spotlights */}
      <div className="absolute w-[600px] h-[600px] bg-primary/3 rounded-full blur-[140px] top-12 left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 pt-12 relative z-10">
        {/* Editorial Hero Title */}
        <div className="text-center flex flex-col gap-4 mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-on-surface leading-tight">
            Michelin-Starred Dining,<br />
            <span className="text-primary italic font-medium font-display">Delivered Logistically</span>
          </h1>
          <p className="font-sans text-on-surface-variant max-w-xl mx-auto text-base md:text-lg leading-relaxed">
            Enter a realm of exquisite culinary curation. Bringing haute gastronomy directly to your salon with micro-seasonal ingredients.
          </p>
        </div>

        {/* Quick Discovery Search Section (Z-index high to sit above dim overlay) */}
        <div className={`mx-auto max-w-2xl mb-20 relative z-30 transition-transform duration-500 ${isSearchFocused ? 'scale-105' : ''}`}>
          <GlassBox intensity="high" className="flex items-center px-6 py-4 border border-white/10 shadow-2xl">
            <Search className="text-on-surface-variant mr-4 shrink-0" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              placeholder="Search gourmet cellars, chefs or dishes..."
              className="bg-transparent text-on-surface text-base w-full outline-none placeholder:text-on-surface-variant/40"
            />
          </GlassBox>
          
          {/* Cuisine Pill Selectors */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {cuisinesList.map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine === 'All' ? null : cuisine)}
                className={`font-sans text-xs font-semibold py-2 px-4 rounded-full cursor-pointer transition-all duration-300 ${
                  (selectedCuisine === cuisine || (cuisine === 'All' && !selectedCuisine))
                    ? 'bg-primary text-on-surface shadow-[0_4px_10px_rgba(255,107,53,0.25)]'
                    : 'bg-surface-medium text-on-surface-variant border border-white/5 hover:border-white/15 hover:text-on-surface'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Curation List */}
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-on-surface">Today's Gourmet Curation</h2>
            <span className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">
              {filteredRestaurants.length} Restaurants Open
            </span>
          </div>

          {loading ? (
            <Loader />
          ) : filteredRestaurants.length === 0 ? (
            <div className="text-center py-20 bg-surface-low rounded-2xl border border-white/5">
              <p className="text-on-surface-variant font-display text-lg italic">
                No matching gourmet cellars found in your area.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRestaurants.map((restaurant) => (
                <Card 
                  key={restaurant._id}
                  image={restaurant.image}
                  title={restaurant.name}
                  description={restaurant.description}
                  rating={restaurant.rating}
                  tags={restaurant.cuisines}
                  actionText="View Menu"
                  onAction={() => navigate(`/restaurant/${restaurant._id}`)}
                  onClick={() => navigate(`/restaurant/${restaurant._id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
