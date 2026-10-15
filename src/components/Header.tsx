import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  ShieldCheck,
  Phone,
  Menu,
  X,
  ChevronDown,
  Layers,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CategoryIcon } from './CategoryIcon';
import { formatKES } from '../utils/shopLogic';

export const Header: React.FC = () => {
  const {
    settings,
    categories,
    cart,
    wishlistIds,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    setIsCartDrawerOpen,
    currentUser,
    login,
    logout,
    products,
  } = useShop();

  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [selectedSearchCategory, setSelectedSearchCategory] = useState<string>('all');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Live filtered search suggestions
  const searchSuggestions = searchQuery.trim().length > 1
    ? products
        .filter((p) => {
          const matchCategory = selectedSearchCategory === 'all' || p.category === selectedSearchCategory;
          const matchText =
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
          return matchCategory && matchText;
        })
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView('shop', { filterType: selectedSearchCategory !== 'all' ? selectedSearchCategory : undefined });
      setIsSearchFocused(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#07162D] text-white shadow-xl">
      {/* Top Utility Announcement Bar */}
      <div className="bg-[#050f20] px-4 py-1.5 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-slate-300">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#FACC15]" /> Delivery Across All 47 Counties in Kenya
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#FACC15]" /> Instant Safaricom M-Pesa Checkout
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={`https://wa.me/${settings.officialPhone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FACC15] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-white">{settings.officialPhone}</span>
            </a>

            <button
              onClick={() => setActiveView('order_tracking')}
              className="hover:text-[#FACC15] transition-colors"
            >
              Track Order
            </button>

            {/* Quick Demo Role Switcher */}
            <div className="flex items-center gap-1 text-[11px] bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
              <span className="text-slate-400">Mode:</span>
              <button
                onClick={() => login('admin@ragroup.co.ke', 'admin', 'Admin Daniel')}
                className={`px-1.5 py-0.5 rounded font-medium transition-colors ${
                  currentUser?.role === 'admin' ? 'bg-[#FACC15] text-[#07162D]' : 'hover:text-white'
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => login('daniel.kariuki@gmail.com', 'customer', 'Daniel Kariuki')}
                className={`px-1.5 py-0.5 rounded font-medium transition-colors ${
                  currentUser?.role === 'customer' ? 'bg-[#2563EB] text-white' : 'hover:text-white'
                }`}
              >
                Customer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Top Navigation Bar (Zone 1 - Zone 2 - Zone 3) */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => setActiveView('home')}
          className="flex items-center gap-2.5 text-left shrink-0 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#FACC15] p-0.5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#07162D] rounded-[7px] flex items-center justify-center font-extrabold text-white text-base tracking-tighter">
              RA
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-extrabold tracking-tight text-white leading-none">RA GROUP</span>
              <span className="text-xs font-semibold px-1.5 py-0.2 bg-[#FACC15] text-[#07162D] rounded tracking-wider">KENYA</span>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">General Shop</p>
          </div>
        </button>

        {/* Zone 2: Intelligent Search Bar */}
        <div ref={searchContainerRef} className="relative flex-1 max-w-2xl hidden md:block">
          <form onSubmit={handleSearchSubmit} className="flex items-center">
            <div className="relative flex-1 flex items-center bg-white rounded-lg overflow-hidden shadow-inner">
              {/* Category selector dropdown */}
              <select
                aria-label="Filter search by category"
                value={selectedSearchCategory}
                onChange={(e) => setSelectedSearchCategory(e.target.value)}
                className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-2.5 border-r border-slate-200 outline-none hover:bg-slate-200 cursor-pointer max-w-[140px] truncate"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Search across 25+ categories, electronics, appliances, hardware, cars..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-slate-400 hover:text-slate-600 text-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="submit"
                aria-label="Execute search"
                className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 transition-colors flex items-center justify-center"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Autocomplete Suggestions Overlay */}
          {isSearchFocused && searchSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden z-50 text-slate-800">
              <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Matching Products
              </div>
              {searchSuggestions.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setActiveView('product_detail', { productId: product.id });
                    setIsSearchFocused(false);
                  }}
                  className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-blue-50 cursor-pointer border-b border-slate-100 transition-colors"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-10 h-10 object-cover rounded bg-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">{product.name}</p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span>{product.brand}</span>
                      <span>·</span>
                      <span className="font-semibold text-[#2563EB] tabular-nums">
                        {formatKES(product.discountedPrice ?? product.regularPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={handleSearchSubmit}
                className="w-full text-center py-2 text-xs font-semibold text-[#2563EB] hover:bg-blue-50/80 transition-colors"
              >
                View all results for "{searchQuery}"
              </button>
            </div>
          )}
        </div>

        {/* Zone 3: Navigation Actions */}
        <div className="flex items-center gap-3 md:gap-5 shrink-0">
          {/* User Account / Profile */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 hover:text-[#FACC15] transition-colors focus:outline-none"
            >
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden lg:block text-left text-xs leading-tight">
                <p className="text-[10px] text-slate-400">
                  {currentUser ? `Hi, ${currentUser.name.split(' ')[0]}` : 'Welcome'}
                </p>
                <p className="font-semibold text-white truncate max-w-[100px]">
                  {currentUser?.role === 'admin' ? 'Admin Portal' : 'My Account'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
            </button>

            {/* User Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white text-slate-800 rounded-lg shadow-2xl border border-slate-100 py-2 z-50">
                {currentUser ? (
                  <>
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      <span className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded ${
                        currentUser.role === 'admin' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {currentUser.role === 'admin' ? 'Administrator' : 'Verified Customer'}
                      </span>
                    </div>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          setActiveView('admin');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 text-indigo-600 flex items-center gap-2"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" /> Open Admin Dashboard
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setActiveView('customer_dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-50 text-slate-700"
                    >
                      My Dashboard & Orders
                    </button>
                    <button
                      onClick={() => {
                        setActiveView('order_tracking');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-50 text-slate-700"
                    >
                      Track My Package
                    </button>
                    <div className="border-t border-slate-100 my-1"></div>
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <div className="p-3 space-y-2">
                    <p className="text-xs text-slate-600">Sign in to track orders and save your wishlist</p>
                    <button
                      onClick={() => {
                        login('daniel.kariuki@gmail.com', 'customer', 'Daniel Kariuki');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full py-1.5 bg-[#2563EB] text-white text-xs font-semibold rounded hover:bg-blue-600 transition-colors"
                    >
                      Sign In as Customer
                    </button>
                    <button
                      onClick={() => {
                        login('admin@ragroup.co.ke', 'admin', 'Admin Daniel');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full py-1.5 bg-slate-100 text-slate-800 text-xs font-semibold rounded hover:bg-slate-200 transition-colors"
                    >
                      Sign In as Admin
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Icon */}
          <button
            onClick={() => setActiveView('customer_dashboard', { filterType: 'wishlist' })}
            className="relative p-2 text-slate-300 hover:text-[#FACC15] transition-colors focus:outline-none"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="flex items-center gap-2.5 bg-[#2563EB] hover:bg-blue-600 text-white px-3.5 py-2 rounded-lg font-semibold text-xs shadow-md transition-all active:scale-95"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FACC15] text-[#07162D] text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Cart</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
          >
            {isMobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Secondary Bar with Mega-Menu & Main Category Navigation */}
      <div className="bg-[#0c1f3d] border-t border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs font-medium">
          {/* All Categories Mega Trigger */}
          <div className="relative">
            <button
              onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
              className="flex items-center gap-2.5 bg-[#2563EB] hover:bg-blue-600 text-white px-4 py-2.5 font-bold transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>All 25 Categories</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Mega Menu Dropdown */}
            {isMegaMenuOpen && (
              <div
                onMouseLeave={() => setIsMegaMenuOpen(false)}
                className="absolute left-0 top-full w-[880px] bg-white text-slate-800 shadow-2xl rounded-b-xl border border-slate-200 z-50 p-6 grid grid-cols-3 gap-6 max-h-[580px] overflow-y-auto"
              >
                {categories.map((category) => (
                  <div key={category.id} className="space-y-1.5">
                    <button
                      onClick={() => {
                        setActiveView('category', { categorySlug: category.slug });
                        setIsMegaMenuOpen(false);
                      }}
                      className="font-bold text-slate-900 hover:text-[#2563EB] text-xs flex items-center gap-2 w-full text-left transition-colors"
                    >
                      <CategoryIcon slug={category.slug} className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                      <span className="truncate">{category.name}</span>
                    </button>
                    <ul className="pl-3 space-y-1 text-[11px] text-slate-600">
                      {category.subcategories.slice(0, 4).map((sub) => (
                        <li key={sub}>
                          <button
                            onClick={() => {
                              setActiveView('shop', { filterType: category.slug });
                              setIsMegaMenuOpen(false);
                            }}
                            className="hover:text-[#2563EB] transition-colors truncate block max-w-[240px]"
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Category / Page Links */}
          <nav className="flex items-center gap-6 text-slate-200 font-medium">
            <button
              onClick={() => setActiveView('home')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'home' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveView('shop')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'shop' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              All Products
            </button>
            <button
              onClick={() => setActiveView('shop', { filterType: 'flash_sales' })}
              className="hover:text-[#FACC15] transition-colors py-2.5 flex items-center gap-1 text-amber-300 font-semibold"
            >
              <Sparkles className="w-3 h-3 text-[#FACC15]" /> Flash Deals
            </button>
            <button
              onClick={() => setActiveView('real_estate')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'real_estate' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              Real Estate & Land
            </button>
            <button
              onClick={() => setActiveView('vehicle_hire')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'vehicle_hire' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              Vehicle Hire
            </button>
            <button
              onClick={() => setActiveView('services')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'services' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              Services & Quotations
            </button>
            <button
              onClick={() => setActiveView('about')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'about' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              About RA Group
            </button>
            <button
              onClick={() => setActiveView('contact')}
              className={`hover:text-[#FACC15] transition-colors py-2.5 ${activeView === 'contact' ? 'text-[#FACC15] font-bold border-b-2 border-[#FACC15]' : ''}`}
            >
              Contact Us
            </button>
          </nav>

          {/* Admin Fast Direct Access */}
          {currentUser?.role === 'admin' && (
            <button
              onClick={() => setActiveView('admin')}
              className="text-[#FACC15] hover:underline font-semibold flex items-center gap-1 py-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Control Panel
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileNavOpen && (
        <div className="md:hidden bg-[#07162D] border-t border-slate-800 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex items-center bg-white rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-sm text-slate-900 outline-none"
            />
            <button type="submit" className="bg-[#2563EB] text-white px-3 py-2">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => { setActiveView('home'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Home
            </button>
            <button
              onClick={() => { setActiveView('shop'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Shop All
            </button>
            <button
              onClick={() => { setActiveView('real_estate'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Real Estate
            </button>
            <button
              onClick={() => { setActiveView('vehicle_hire'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Vehicle Hire
            </button>
            <button
              onClick={() => { setActiveView('services'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Services
            </button>
            <button
              onClick={() => { setActiveView('order_tracking'); setIsMobileNavOpen(false); }}
              className="p-2 text-left bg-slate-800 rounded text-slate-200"
            >
              Track Order
            </button>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <p className="text-xs font-semibold text-slate-400 mb-2">Browse Categories</p>
            <div className="max-h-48 overflow-y-auto space-y-1.5 text-xs text-slate-300">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveView('category', { categorySlug: c.slug });
                    setIsMobileNavOpen(false);
                  }}
                  className="block w-full text-left py-1 hover:text-[#FACC15] truncate"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
