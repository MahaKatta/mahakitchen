import React, { useState } from 'react';
import { FoodItem } from '../types';
import { Heart, Plus, Clock, Star, ImageOff } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  item: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [imageError, setImageError] = useState(false);
  const wishlisted = isInWishlist(item.id);

  // High-quality fallback if the user provided URL fails
  const fallbackImage = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop`;

  return (
    <div className="group bg-white rounded-[2.5rem] premium-shadow border border-gray-50 overflow-hidden hover:translate-y-[-10px] transition-all duration-500 flex flex-col h-full premium-shadow-hover relative">
      
      {!item.availability && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center">
           <span className="bg-gray-900 text-white font-black px-6 py-2 rounded-full uppercase text-[10px] tracking-widest shadow-2xl">Currently Out</span>
        </div>
      )}

      <div className="relative aspect-[4/3] overflow-hidden m-4 rounded-[1.8rem] bg-gray-50 flex items-center justify-center">
        {!imageError ? (
          <img 
            src={item.imageURL || fallbackImage} 
            alt={item.name} 
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-300 space-y-2">
            <ImageOff className="h-10 w-10" />
            <span className="text-[10px] font-black uppercase tracking-widest">Image Unavailable</span>
          </div>
        )}
        
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
           <span className="bg-white/95 backdrop-blur-md text-brand-600 font-black px-4 py-2 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl border border-white/20">
             {item.category}
           </span>
           <button 
             onClick={(e) => { e.preventDefault(); toggleWishlist(item); }}
             className={`p-2.5 rounded-2xl transition-all duration-300 shadow-xl border border-white/20 ${wishlisted ? 'bg-red-500 text-white' : 'bg-white/95 backdrop-blur-md text-gray-400 hover:text-red-500'}`}
           >
             <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
           </button>
        </div>
      </div>
      
      <div className="px-8 pb-8 pt-2 flex flex-col flex-grow">
        <h3 className="font-black text-gray-900 text-xl md:text-2xl leading-tight mb-2 group-hover:text-brand-500 transition-colors">
          {item.name}
        </h3>
        <p className="text-gray-500 text-xs line-clamp-2 mb-6 font-medium leading-relaxed flex-grow">
          {item.description}
        </p>
        
        <div className="flex items-center space-x-6 mb-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">
           <div className="flex items-center space-x-2 bg-brand-50 px-3 py-1 rounded-xl text-brand-600">
             <Star className="h-3.5 w-3.5 fill-current" />
             <span>4.9</span>
           </div>
           <div className="flex items-center space-x-2">
             <Clock className="h-4 w-4 text-brand-500" />
             <span>25 MINS</span>
           </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Price</span>
            <span className="font-black text-3xl text-gray-900 tracking-tighter">₹{item.price}</span>
          </div>
          
          <button 
            disabled={!item.availability}
            onClick={() => addToCart(item)}
            className={`group/btn relative h-14 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center active:scale-95 ${
              item.availability 
              ? 'bg-gray-900 text-white shadow-2xl hover:bg-brand-500 hover:shadow-brand-300' 
              : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }`}
          >
            <Plus className="h-5 w-5 transition-transform group-hover/btn:rotate-90" />
            <span className="ml-3 font-black text-xs uppercase tracking-[0.2em]">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;