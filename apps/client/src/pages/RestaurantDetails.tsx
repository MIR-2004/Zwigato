import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ShoppingBag } from 'lucide-react';
import { restaurantApi } from '../api/restaurantApi.js';
import { useCart } from '../hooks/useCart.js';
import { Card, GlassBox } from '@gourmet/ui';
import Loader from '../components/common/Loader.jsx';

export const RestaurantDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (id) {
          const res: any = await restaurantApi.getRestaurantById(id);
          if (res.success) {
            setRestaurant(res.data);
          }
        }
      } catch (err) {
        console.error('Failed to load restaurant details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <Loader />;
  if (!restaurant) {
    return (
      <div className="mx-auto max-w-7xl px-8 py-20 text-center">
        <h2 className="font-display text-2xl mb-4">Restaurant Not Found</h2>
        <Link to="/" className="text-primary hover:underline">Back to Curations</Link>
      </div>
    );
  }

  // Get categories from menu items
  const categories = ['All', ...new Set(restaurant.menu.map((item: any) => item.category))] as string[];

  const filteredMenu = restaurant.menu.filter((item: any) => 
    activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <div className="pb-20">
      {/* Editorial Luxury Banner Hero */}
      <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
        <img 
          src={restaurant.bannerImage} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        
        {/* Float Overlays */}
        <div className="absolute top-6 left-6 md:left-12">
          <Link to="/" className="inline-flex items-center gap-1.5 bg-bg/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-on-surface hover:bg-bg transition-colors">
            <ChevronLeft size={14} />
            <span>Curations</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 -mt-24 relative z-10">
        <GlassBox intensity="high" className="p-8 border border-white/5 shadow-2xl mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {restaurant.cuisines.map((cuisine: string) => (
                <span key={cuisine} className="bg-primary/10 text-primary-dim border border-primary/20 text-[10px] font-bold py-0.5 px-2 rounded-full uppercase tracking-wider">
                  {cuisine}
                </span>
              ))}
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-on-surface leading-tight">
              {restaurant.name}
            </h1>
            <p className="font-sans text-sm text-on-surface-variant max-w-2xl leading-relaxed">
              {restaurant.description}
            </p>
            <div className="text-xs text-on-surface-variant font-semibold">
              Location: {restaurant.address}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0 bg-surface-low border border-white/5 rounded-2xl p-4 text-center min-w-[120px]">
            <span className="star-icon text-3xl">★</span>
            <span className="text-xl font-bold text-on-surface">{restaurant.rating.toFixed(1)}</span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">Michelin Rating</span>
          </div>
        </GlassBox>

        {/* Menu category filter */}
        <div className="flex gap-4 border-b border-white/5 pb-4 mb-8 overflow-x-auto whitespace-nowrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-sans text-sm font-semibold pb-2 border-b-2 px-1 cursor-pointer transition-colors duration-300 ${
                activeCategory === category
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map((item: any) => (
            <Card 
              key={item._id}
              image={item.image}
              title={item.name}
              description={item.description}
              price={item.price}
              rating={item.rating}
              tags={item.tags}
              actionText="Add to Sommelier Collection"
              onAction={() => {
                addToCart({
                  id: item._id,
                  restaurantId: restaurant._id,
                  name: item.name,
                  description: item.description,
                  price: item.price,
                  image: item.image,
                  category: item.category,
                  tags: item.tags,
                  rating: item.rating
                });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
