import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, ClipboardList } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';
import { useCart } from '../../hooks/useCart.js';
import { GlassBox } from '@gourmet/ui';

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sticky top-0 left-0 right-0 z-40 px-4 md:px-8 py-4">
      <GlassBox intensity="medium" className="mx-auto max-w-7xl px-6 py-4 flex justify-between items-center border border-white/5 shadow-lg">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-xl font-bold tracking-wider text-on-surface group-hover:text-primary transition-colors">
            GOURMET <span className="text-primary font-light">MOTION</span>
          </span>
        </Link>

        {/* Navigation Elements */}
        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 text-sm font-semibold transition-colors">
                <ClipboardList size={16} />
                <span className="hidden sm:inline">Orders</span>
              </Link>

              <Link to="/cart" className="relative text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 text-sm font-semibold transition-colors">
                <ShoppingBag size={16} />
                <span className="hidden sm:inline">Cart</span>
                {itemCount > 0 && (
                  <span className="absolute -top-2.5 -right-2 bg-primary text-on-surface text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {itemCount}
                  </span>
                )}
              </Link>

              <Link to="/profile" className="text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 text-sm font-semibold transition-colors">
                <User size={16} />
                <span className="hidden sm:inline">{user?.name?.split(' ')[0] || 'Profile'}</span>
              </Link>

              <button 
                onClick={handleLogout}
                className="text-on-surface-variant hover:text-primary cursor-pointer flex items-center gap-1.5 text-sm font-semibold transition-colors"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-on-surface-variant hover:text-on-surface text-sm font-semibold transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="bg-primary text-on-surface px-4 py-2 rounded-md text-sm font-semibold shadow-[0_4px_10px_rgba(255,107,53,0.15)] hover:bg-[#ff8052] transition-all duration-300">
                Register
              </Link>
            </>
          )}
        </div>
      </GlassBox>
    </div>
  );
};

export default Navbar;
