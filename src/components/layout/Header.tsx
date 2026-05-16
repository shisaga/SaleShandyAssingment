import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Heart, Search, User, Menu, X, Zap
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { useOrderStore } from '../../store/orderStore';

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const navigate = useNavigate();

  const itemCount = useCartStore(s => s.getItemCount());
  const wishlistCount = useWishlistStore(s => s.items.length);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { isMobileMenuOpen, setMobileMenuOpen, setCartOpen } = useUIStore();
  const orders = useOrderStore(s => s.orders);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchFocused(false);
    }
  };

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/shop?category=Clothing', label: 'Clothing' },
    { to: '/shop?category=Electronics', label: 'Electronics' },
    { to: '/shop?category=Accessories', label: 'Accessories' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-xl border-bottom border-border transition-colors duration-250">
      <div className="container h-[68px] flex items-center gap-sp-6">
        <Link to="/" className="flex items-center gap-sp-2 flex-shrink-0 group" aria-label="ShopVerse home">
          <div className="w-[34px] h-[34px] bg-gradient-to-br from-accent to-accent-2 rounded-r-md grid place-items-center text-white shadow-lg shadow-accent-glow group-hover:scale-105 transition-transform">
            <Zap size={18} />
          </div>
          <span className="text-fs-lg font-extrabold tracking-tight text-text">ShopVerse</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-sp-1" aria-label="Main navigation">
          {navLinks.map(link => (
            <Link 
              key={link.to} 
              to={link.to} 
              className="px-sp-3 py-sp-2 rounded-r-md text-fs-sm font-medium text-text-2 hover:text-text hover:bg-surface transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={handleSearch}
          className={`hidden md:flex items-center gap-sp-2 bg-surface border border-border-2 rounded-full px-sp-4 py-sp-2 flex-1 max-w-[320px] transition-all ${searchFocused ? 'border-accent ring-2 ring-accent-glow' : ''}`}
          role="search"
        >
          <Search size={16} className="text-text-3 flex-shrink-0" />
          <input
            type="search"
            placeholder="Search products…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent border-none outline-none text-text text-fs-sm w-full placeholder:text-text-3"
            aria-label="Search products"
          />
        </form>

        <div className="flex items-center gap-sp-1 ml-auto flex-shrink-0">
          <Link to="/wishlist" className="relative w-10 h-10 grid place-items-center rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all" aria-label={`Wishlist (${wishlistCount} items)`}>
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] bg-accent text-white rounded-full text-[10px] font-bold grid place-items-center px-1 border-2 border-bg">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            className="relative w-10 h-10 grid place-items-center rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping cart (${itemCount} items)`}
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] bg-accent text-white rounded-full text-[10px] font-bold grid place-items-center px-1 border-2 border-bg">
                {itemCount}
              </span>
            )}
          </button>

          <div className="relative">
            <button
              className="relative w-10 h-10 grid place-items-center rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all"
              onClick={() => setIsAccountOpen(!isAccountOpen)}
              aria-label={isAuthenticated ? `Account: ${user?.name}` : 'Sign in'}
            >
              {isAuthenticated && user ? (
                <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-accent to-accent-2 text-white text-xs font-bold grid place-items-center">
                  {user.avatar || user.name[0]}
                </div>
              ) : (
                <User size={20} />
              )}
            </button>

            {isAccountOpen && (
              <div className="absolute top-[calc(100%+8px)] right-0 w-[280px] bg-bg-2 border border-border rounded-r-lg shadow-xl z-[100] animate-fade-in overflow-hidden">
                {isAuthenticated ? (
                  <>
                    <div className="p-sp-4 bg-surface border-b border-border flex flex-col">
                      <strong className="text-fs-sm text-text">{user?.name}</strong>
                      <span className="text-fs-xs text-text-3">{user?.email}</span>
                    </div>
                    <div className="p-sp-4">
                      <h4 className="text-fs-xs font-bold uppercase text-text-3 mb-sp-3">Recent Orders</h4>
                      {orders.length > 0 ? (
                        <div className="flex flex-col gap-sp-3">
                          {orders.slice(0, 3).map(order => (
                            <div key={order.id} className="flex flex-col gap-0.5">
                              <div className="flex justify-between text-fs-xs font-semibold">
                                <span>{order.id}</span>
                                <span className="text-success">will be delivered</span>
                              </div>
                              <span className="text-[10px] text-text-3">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-fs-xs text-text-3 text-center py-sp-2">No orders yet.</p>
                      )}
                    </div>
                    <div className="p-sp-4 border-t border-border">
                      <button 
                        className="w-full text-left text-fs-sm text-error font-semibold hover:opacity-80 transition-opacity" 
                        onClick={() => { logout(); setIsAccountOpen(false); }}
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="p-sp-4 border-t border-border flex">
                    <Link to="/auth" className="btn btn-primary w-full" onClick={() => setIsAccountOpen(false)}>Sign In</Link>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className="lg:hidden relative w-10 h-10 grid place-items-center rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="bg-bg-2 border-t border-border p-sp-4 flex flex-col gap-sp-1 animate-fade-in lg:hidden">
          <form onSubmit={handleSearch} className="flex items-center gap-sp-2 bg-surface border border-border-2 rounded-full px-sp-4 py-sp-3 mb-sp-2 text-text-3">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search products…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-text text-fs-sm w-full"
              aria-label="Search products"
            />
          </form>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="px-sp-4 py-sp-3 rounded-r-md text-fs-base font-medium text-text-2 hover:text-text hover:bg-surface transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
