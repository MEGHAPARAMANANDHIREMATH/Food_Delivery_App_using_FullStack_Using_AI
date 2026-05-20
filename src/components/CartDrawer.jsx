import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, Utensils } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    isCartOpen,
    activeRestaurant,
    addToCart,
    removeFromCart,
    removeItemFully,
    setCartOpen,
    cartTotalItems,
    cartTotalCost
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">
      {/* Backdrop overlay */}
      <div 
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 cursor-pointer"
      ></div>

      {/* Sidebar Sliding Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen sm:max-w-md bg-white shadow-2xl flex flex-col h-full animate-slideIn">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="text-brand-accent" size={20} />
              <h2 className="text-lg font-black text-slate-900">Your Basket</h2>
              {cartTotalItems > 0 && (
                <span className="bg-brand-50 text-brand-accent text-xs font-black px-2 py-0.5 rounded-full">
                  {cartTotalItems}
                </span>
              )}
            </div>
            <button 
              onClick={() => setCartOpen(false)}
              className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-xl transition-colors"
              aria-label="Close cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Active Restaurant Header */}
          {cart.length > 0 && (
            <div className="bg-brand-accent/5 px-6 py-3 border-b border-brand-accent/10 flex items-center gap-2 text-xs font-bold text-slate-700">
              <Utensils size={14} className="text-brand-accent" />
              <span>Ordering from: <span className="text-brand-accent font-extrabold">{activeRestaurant?.name}</span></span>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-slate-100 scrollbar-thin">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12 text-slate-400">
                <ShoppingBag size={48} className="text-slate-200" />
                <p className="font-extrabold uppercase tracking-wider text-sm">Basket is empty</p>
                <p className="text-xs text-slate-400 max-w-xs">Browse local menus and select your favorite plates to fill your basket.</p>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="mt-2 text-xs font-black text-brand-accent bg-brand-50 hover:bg-brand-100 px-4 py-2.5 rounded-xl transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  {/* Thumbnail */}
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-14 h-14 rounded-xl object-cover border border-slate-100 shrink-0"
                  />
                  
                  {/* Name and Price */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm truncate leading-snug">{item.name}</h4>
                    <p className="text-brand-accent font-extrabold text-xs mt-0.5">${item.price.toFixed(2)} each</p>
                  </div>

                  {/* Quantity and Delete Controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 border border-slate-100 rounded-xl p-0.5 bg-slate-50">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 hover:bg-white text-slate-500 hover:text-slate-800 rounded-lg transition-all"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-slate-800 font-extrabold text-xs px-1 select-none min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => addToCart(item, { id: item.restaurantId, name: item.restaurantName })}
                        className="p-1 hover:bg-white text-slate-500 hover:text-slate-800 rounded-lg transition-all"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    
                    {/* Delete Completely Button */}
                    <button 
                      onClick={() => removeItemFully(item.id)}
                      className="p-1.5 text-slate-300 hover:text-red-500 rounded-lg hover:bg-red-50/50 transition-colors"
                      title="Remove completely"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer - Checkout & Billing */}
          {cart.length > 0 && (
            <div className="px-6 py-6 border-t border-slate-100 bg-slate-50 space-y-4 shrink-0">
              <div className="space-y-2 text-xs font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-800 font-bold">${cartTotalCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery fee</span>
                  <span className="text-emerald-500 font-extrabold">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200/60 pt-3">
                  <span>Total Bill</span>
                  <span className="text-brand-accent text-base">${cartTotalCost.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-4 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
              >
                Confirm & Place Order
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
