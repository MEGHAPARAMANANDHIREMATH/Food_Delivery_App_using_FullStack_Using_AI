import React from 'react';
import { Star, Clock, Heart, ArrowRight } from 'lucide-react';

export default function RestaurantCard({ 
  restaurant, 
  isFavorite, 
  onToggleFavorite, 
  onViewMenu 
}) {
  const { name, category, rating, reviews, time, price, image, is_promo: isPromo, discount } = restaurant;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-brand-200/50 transition-all duration-300 flex flex-col h-full">
      {/* Thumbnail Image & Badges */}
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden shrink-0">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Floating Promotion/Discount Tag */}
        {isPromo && (
          <span className="absolute top-4 left-4 bg-brand-accent text-white text-xs font-black px-3.5 py-1.5 rounded-xl shadow-lg shadow-brand-accent/20">
            {discount}
          </span>
        )}

        {/* Favorite Heart Button */}
        <button 
          onClick={() => onToggleFavorite(restaurant.id)}
          className="absolute top-4 right-4 p-2.5 bg-white/90 hover:bg-white text-slate-600 rounded-full shadow-md backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent"
          aria-label="Add to favorites"
        >
          <Heart 
            size={18} 
            className={`transition-all duration-200 ${isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'text-slate-600'}`} 
          />
        </button>
      </div>

      {/* Card Content body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        {/* Title, Cuisine, and Price details */}
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
              {category}
            </span>
            <span className="text-xs font-black text-brand-accent bg-brand-50 px-2 py-0.5 rounded-md">
              {price}
            </span>
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-brand-accent transition-colors leading-tight">
            {name}
          </h3>
        </div>

        {/* Performance metrics */}
        <div className="flex items-center gap-4 text-xs font-bold text-slate-600 border-t border-slate-50 pt-3">
          <div className="flex items-center gap-1 text-amber-500" title="Rating">
            <Star size={14} className="fill-amber-500 text-amber-500" />
            <span>{rating}</span>
            <span className="text-slate-400 font-medium">({reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500" title="Delivery Time">
            <Clock size={14} />
            <span>{time}</span>
          </div>
        </div>

        {/* View Menu Call to Action Button */}
        <button 
          onClick={() => onViewMenu && onViewMenu(restaurant)}
          className="w-full mt-2 bg-slate-50 hover:bg-brand-accent hover:text-white text-slate-700 font-bold text-sm py-3 px-4 rounded-2xl transition-all duration-200 border border-slate-100 hover:border-transparent flex items-center justify-center gap-2 group/btn"
        >
          <span>View Menu</span>
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
}
