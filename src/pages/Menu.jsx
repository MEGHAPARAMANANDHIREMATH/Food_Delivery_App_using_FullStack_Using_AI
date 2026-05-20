import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  ShoppingBag, 
  Plus, 
  Minus,
  Check,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartDrawer from '../components/CartDrawer';
import { apiFetch } from '../utils/api';

export default function Menu() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    toggleCartDrawer,
    cartTotalItems,
    cartTotalCost
  } = useCart();

  const [showAddedToast, setShowAddedToast] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState('');

  // Fetch restaurant details and menu items
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        // Fetch restaurant details
        const resResponse = await apiFetch(`/api/restaurants/${id}`);
        if (!resResponse.ok) {
          throw new Error('Restaurant not found');
        }
        const resData = await resResponse.json();
        setRestaurant(resData);

        // Fetch menu items
        const menuResponse = await apiFetch(`/api/restaurants/${id}/menu`);
        if (!menuResponse.ok) {
          throw new Error('Failed to load menu items');
        }
        const menuData = await menuResponse.json();
        setMenuItems(menuData);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [id]);

  // Local wrapper for toast notifications
  const handleAddToCart = (item) => {
    addToCart(item, restaurant);
    setLastAddedItem(item.name);
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-bold animate-pulse text-sm">Preparing fresh menu details...</p>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="p-4 bg-red-50 text-red-500 rounded-full">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-900">Oops! Failed to load Menu</h2>
        <p className="text-slate-500 text-sm max-w-md">{error || 'This restaurant might not exist or the server could be offline.'}</p>
        <button 
          onClick={() => navigate('/customer-dashboard')}
          className="mt-2 bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-md"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans pb-12 animate-fadeIn">
      
      {/* Sticky Cart Navbar Banner */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100/80 px-4 lg:px-8 py-4 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button 
            onClick={() => navigate('/customer-dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-brand-accent font-bold text-sm bg-slate-100 hover:bg-slate-200/50 py-2.5 px-4 rounded-xl transition-all"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/customer-dashboard')}>
            <span className="bg-gradient-to-r from-brand-accent to-brand-600 text-white font-black text-xl p-2 rounded-xl shadow-md">
              BS
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 hidden xs:inline">
              Bite<span className="text-brand-accent">Swift</span>
            </span>
          </div>

          {/* Checkout Bag Status */}
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleCartDrawer}
              className="relative bg-slate-900 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md hover:bg-slate-800 transition-colors flex items-center gap-2 focus:outline-none"
            >
              <ShoppingBag size={16} className={cartTotalItems > 0 ? 'animate-bounce' : ''} />
              <span>Basket</span>
              {cartTotalItems > 0 && (
                <span className="bg-brand-accent text-white text-xs font-black px-2 py-0.5 rounded-full ring-2 ring-slate-900">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-8 space-y-8">
        
        {/* Restaurant Hero Card */}
        <section className="relative h-64 md:h-80 rounded-[2.5rem] overflow-hidden shadow-xl border border-white">
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          {/* Black overlay mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

          {/* Details Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white space-y-3">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="bg-brand-accent text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                {restaurant.category}
              </span>
              {restaurant.is_promo && (
                <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  🎉 {restaurant.discount}
                </span>
              )}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
              {restaurant.name}
            </h1>

            <div className="flex items-center gap-4 text-xs md:text-sm font-bold text-slate-200">
              <div className="flex items-center gap-1 text-amber-400">
                <Star size={16} className="fill-amber-400" />
                <span>{restaurant.rating}</span>
                <span className="text-slate-300 font-medium">({restaurant.reviews} reviews)</span>
              </div>
              <span className="text-slate-400">•</span>
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{restaurant.time} avg delivery</span>
              </div>
              <span className="text-slate-400">•</span>
              <span className="text-brand-accent bg-brand-accent/15 border border-brand-accent/20 px-2 py-0.5 rounded-md font-extrabold">
                Price level: {restaurant.price}
              </span>
            </div>
          </div>
        </section>

        {/* Menu Listings Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left / Middle: Menu Grid */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">Popular Dishes</h2>

            {menuItems.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-3 shadow-sm">
                <p className="text-slate-500 font-bold">This restaurant doesn't have any items listed yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {menuItems.map((item) => {
                  const cartItem = cart.find(i => i.id === item.id);
                  const qtyInCart = cartItem ? cartItem.quantity : 0;
                  return (
                    <div 
                      key={item.id} 
                      className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group"
                    >
                      {/* Thumbnail Image */}
                      <div className="relative h-44 w-full bg-slate-100 overflow-hidden shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        {qtyInCart > 0 && (
                          <div className="absolute top-3 right-3 bg-brand-accent text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-md ring-2 ring-white">
                            {qtyInCart}
                          </div>
                        )}
                      </div>

                      {/* Detail Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-extrabold text-slate-950 text-base leading-tight">
                              {item.name}
                            </h3>
                            <span className="font-extrabold text-brand-accent text-base">
                              ${item.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs font-semibold leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        {/* Cart triggers */}
                        {qtyInCart > 0 ? (
                          <div className="flex items-center justify-between bg-brand-accent/5 rounded-2xl p-1 border border-brand-accent/10">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-2.5 hover:bg-white text-brand-accent rounded-xl transition-colors hover:shadow-sm"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-bold text-slate-800 text-sm">
                              {qtyInCart}
                            </span>
                            <button 
                              onClick={() => handleAddToCart(item)}
                              className="p-2.5 hover:bg-white text-brand-accent rounded-xl transition-colors hover:shadow-sm"
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleAddToCart(item)}
                            className="w-full bg-slate-50 hover:bg-brand-accent hover:text-white text-slate-700 font-bold text-xs py-3 px-4 rounded-2xl transition-all duration-200 border border-slate-100 hover:border-transparent flex items-center justify-center gap-1.5 focus:outline-none"
                          >
                            <Plus size={14} /> Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Checkout Sidebar summary */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-50 pb-4">
              Your Basket Order
            </h3>

            {cartTotalItems === 0 ? (
              <div className="py-8 text-center text-slate-400 space-y-2">
                <ShoppingBag size={32} className="mx-auto text-slate-200" />
                <p className="text-xs font-bold uppercase tracking-wider">Basket is empty</p>
                <p className="text-[11px] text-slate-400">Add delicious plates from the menu left to proceed.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Scrollable list of items */}
                <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3.5 flex items-center justify-between gap-4 text-xs font-bold">
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-800 truncate">{item.name}</p>
                        <p className="text-slate-400 font-medium">${item.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 border border-slate-100 rounded-xl p-0.5 bg-slate-50">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 hover:bg-white text-slate-500 rounded-lg"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-slate-800 font-bold px-0.5">{item.quantity}</span>
                          <button 
                            onClick={() => handleAddToCart(item)}
                            className="p-1.5 hover:bg-white text-slate-500 rounded-lg"
                            aria-label="Increase quantity"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <span className="text-slate-900 text-right w-14">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bill details */}
                <div className="border-t border-slate-100 pt-4 space-y-2 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-slate-800 font-bold">${cartTotalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery fee</span>
                    <span className="text-emerald-500 font-extrabold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-100 pt-3">
                    <span>Total Bill</span>
                    <span className="text-brand-accent">${cartTotalCost.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button 
                  onClick={() => {
                    alert(`Order confirmed! Thank you for ordering from ${restaurant.name}!\n\nSimulating checkout transaction of $${cartTotalCost.toFixed(2)}...`);
                    clearCart();
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-4 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Confirm & Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating added notification toast */}
      {showAddedToast && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-950/95 backdrop-blur-md text-white px-5 py-4 rounded-2xl shadow-xl flex items-center gap-2.5 border border-slate-800 animate-fadeIn text-sm font-bold">
          <div className="p-1 bg-brand-accent rounded-full">
            <Check size={14} className="text-white" />
          </div>
          <span>Added "{lastAddedItem}" to your basket!</span>
        </div>
      )}

      <CartDrawer />
    </div>
  );
}
