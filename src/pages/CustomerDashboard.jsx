import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  ShoppingBag, 
  User, 
  LogOut, 
  Percent, 
  ChevronRight,
  TrendingUp,
  Grid
} from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import { useCart } from '../context/CartContext';
import CartDrawer from '../components/CartDrawer';
import { apiFetch } from '../utils/api';

const CATEGORIES = [
  { id: 'all', name: 'All Foods', emoji: '🍔' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burgers', emoji: '🍔' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣' },
  { id: 'salad', name: 'Salads', emoji: '🥗' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰' },
  { id: 'drinks', name: 'Drinks', emoji: '🥤' }
];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([1, 3]);
  const [userName] = useState(localStorage.getItem('registered_name') || 'Alex Mercer');

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { toggleCartDrawer, cartTotalItems } = useCart();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const res = await apiFetch('/api/restaurants');
        if (!res.ok) {
          throw new Error('Failed to load restaurants');
        }
        const data = await res.json();
        setRestaurants(data);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('biteswift_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('registered_name');
    localStorage.removeItem('registered_email');
    localStorage.removeItem('biteswift_cart');
    navigate('/');
  };

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          restaurant.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'all') return matchesSearch;
    
    const cat = selectedCategory.toLowerCase();
    const resCat = restaurant.category.toLowerCase();
    
    let matchesCategory = false;
    if (cat === 'pizza' && resCat.includes('pizza')) matchesCategory = true;
    if (cat === 'burger' && (resCat.includes('burger') || resCat.includes('fries'))) matchesCategory = true;
    if (cat === 'sushi' && resCat.includes('sushi')) matchesCategory = true;
    if (cat === 'salad' && (resCat.includes('salad') || resCat.includes('healthy'))) matchesCategory = true;
    if (cat === 'desserts' && (resCat.includes('dessert') || resCat.includes('bakery'))) matchesCategory = true;
    if (cat === 'drinks' && resCat.includes('drink')) matchesCategory = true;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col animate-fadeIn">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm px-4 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="bg-gradient-to-r from-brand-accent to-brand-600 text-white font-black text-xl p-2 rounded-xl shadow-md">
              BS
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 hidden sm:inline">
              Bite<span className="text-brand-accent">Swift</span>
            </span>
          </div>

          {/* Delivery Location Finder */}
          <div className="hidden md:flex items-center gap-2 text-slate-600 bg-slate-100 px-4 py-2 rounded-full text-sm font-medium">
            <MapPin size={16} className="text-brand-accent" />
            <span>Deliver to: 104 Baker Street, London</span>
            <ChevronRight size={14} />
          </div>

          {/* User Info & Cart */}
          <div className="flex items-center gap-4">
            {/* Search Toggle (Mobile) */}
            <div className="relative flex items-center bg-slate-100 px-3 py-2 rounded-xl text-slate-600 w-48 sm:w-64">
              <Search size={18} className="text-slate-400 mr-2 shrink-0" />
              <input 
                type="text" 
                placeholder="Search dishes, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full text-slate-800 placeholder-slate-400"
              />
            </div>

            {/* Cart Icon */}
            <button 
              onClick={toggleCartDrawer}
              className="relative p-2.5 bg-slate-100 hover:bg-brand-100 hover:text-brand-accent text-slate-600 rounded-xl transition-all duration-200"
            >
              <ShoppingBag size={20} />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-accent text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white animate-pulse">
                  {cartTotalItems}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-accent to-orange-400 text-white flex items-center justify-center font-bold shadow-inner">
                {userName.charAt(0)}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs text-slate-400 font-medium">Welcome back,</p>
                <p className="text-sm font-bold text-slate-800 leading-tight">{userName}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-8 space-y-8">
        
        {/* Banner Section */}
        <section className="relative bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl overflow-hidden shadow-xl text-white p-8 lg:p-12">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/10 rounded-full filter blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 right-1/3 w-60 h-60 bg-yellow-500/10 rounded-full filter blur-2xl -mb-20"></div>

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-1 bg-brand-accent/20 border border-brand-accent/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-400">
              <Percent size={14} />
              Special Promo Code: FIRST20
            </div>
            <h1 className="text-3xl lg:text-5xl font-black tracking-tight leading-tight">
              Browse Local Flavors with <span className="bg-gradient-to-r from-brand-accent to-yellow-400 bg-clip-text text-transparent">Free Delivery</span>
            </h1>
            <p className="text-slate-300 text-sm lg:text-base">
              Get up to 20% off your first three orders. Trusted restaurants, super fast delivery, right to your doorstep.
            </p>
            <button className="bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg hover:shadow-brand-accent/30 flex items-center gap-2 group text-sm lg:text-base">
              Claim Offer Now
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* Categories Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl lg:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Grid size={22} className="text-brand-accent" />
              What are you craving today?
            </h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold whitespace-nowrap text-sm shadow-sm transition-all duration-300 border ${
                  selectedCategory === category.id
                    ? 'bg-brand-accent border-brand-accent text-white shadow-brand-accent/20 scale-[1.03]'
                    : 'bg-white border-slate-100 hover:border-brand-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-lg">{category.emoji}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Active Order Tracker */}
        <section className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Active Order</p>
              <h3 className="text-lg font-bold text-slate-800">Tracking from "The Burger Loft"</h3>
            </div>
            <span className="text-xs font-bold text-brand-accent bg-brand-100 px-3 py-1 rounded-full">
              Estimated: 12 mins left
            </span>
          </div>
          
          {/* Progress Tracker */}
          <div className="relative py-4">
            {/* Background progress bar */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>
            {/* Active progress bar */}
            <div className="absolute top-1/2 left-0 w-2/3 h-1 bg-brand-accent -translate-y-1/2 rounded-full"></div>
            
            {/* Nodes */}
            <div className="relative flex justify-between">
              <div className="flex flex-col items-center gap-2 bg-slate-50">
                <div className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-xs ring-4 ring-orange-100">
                  ✓
                </div>
                <span className="text-xs font-bold text-slate-700">Placed</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-slate-50">
                <div className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-xs ring-4 ring-orange-100">
                  ✓
                </div>
                <span className="text-xs font-bold text-slate-700">Preparing</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-slate-50">
                <div className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-xs ring-4 ring-orange-100 animate-pulse">
                  3
                </div>
                <span className="text-xs font-bold text-slate-800">On The Way</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-slate-50">
                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center font-bold text-xs">
                  4
                </div>
                <span className="text-xs font-medium text-slate-400">Delivered</span>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Restaurants Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl lg:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <TrendingUp size={22} className="text-brand-accent" />
              Popular Near You
            </h2>
            <button className="text-sm font-bold text-brand-accent hover:text-brand-600 flex items-center gap-1 transition-colors">
              See All
              <ChevronRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center gap-3">
              <div className="w-10 h-10 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold text-sm">Finding fresh local kitchens...</p>
            </div>
          ) : error ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-rose-50/50 rounded-[2rem] border border-rose-100 p-8 animate-fadeIn">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 mb-4 shadow-sm">
                <AlertCircle size={28} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Connection Lost</h3>
              <p className="text-slate-500 text-sm max-w-md">
                We couldn't reach the BiteSwift kitchens. The server might be offline or undergoing maintenance.
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-6 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-md flex items-center gap-2 group"
              >
                Try Again
              </button>
            </div>
          ) : filteredRestaurants.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 font-bold bg-white rounded-3xl border border-slate-100 p-8">
              No restaurants matching your selection.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 col-span-full animate-fadeIn">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  isFavorite={favorites.includes(restaurant.id)}
                  onToggleFavorite={toggleFavorite}
                  onViewMenu={(r) => navigate(`/restaurant/${r.id}/menu`)}
                />
              ))}
            </div>
          )}
        </section>

      </main>

      <CartDrawer />
    </div>
  );
}
