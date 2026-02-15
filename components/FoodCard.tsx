
import React from 'react';
import { FoodItem } from '../types';
import { Heart, Plus, Clock, Star, TrendingUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  item: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const wishlisted = isInWishlist(item.id);

  return (
    <div className="group bg-white rounded-[2rem] premium-shadow border border-gray-100 overflow-hidden hover:scale-[1.02] transition-all duration-500 flex flex-col h-full premium-shadow-hover">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={item.imageURL} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
           <span className="bg-white/95 backdrop-blur-md text-brand-600 font-extrabold px-3 py-1.5 rounded-xl text-[10px] uppercase tracking-widest shadow-sm">
             {item.category}
           </span>
           <button 
             onClick={() => toggleWishlist(item)}
             className={`p-2.5 rounded-xl transition-all duration-300 shadow-lg ${
               wishlisted 
               ? 'bg-red-500 text-white scale-110' 
               : 'bg-white/95 backdrop-blur-md text-gray-400 hover:text-red-500'
             }`}
           >
             <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
           </button>
        </div>

        {/* Sold Out Overlay */}
        {!item.availability && (
          <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center backdrop-blur-[2px]">
            <span className="bg-white/95 text-gray-900 font-black px-5 py-2 rounded-xl uppercase text-[10px] tracking-[0.2em] shadow-2xl">Currently Sold Out</span>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-extrabold text-gray-900 text-lg leading-tight line-clamp-1 group-hover:text-brand-500 transition-colors">
            {item.name}
          </h3>
        </div>
        
        <p className="text-gray-500 text-xs line-clamp-2 mb-4 font-medium leading-relaxed flex-grow">
          {item.description}
        </p>
        
        {/* Stats Row */}
        <div className="flex items-center space-x-4 mb-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
           <div className="flex items-center space-x-1.5">
             <Star className="h-3.5 w-3.5 text-orange-400 fill-orange-400" />
             <span className="text-gray-700">4.9</span>
           </div>
           <div className="flex items-center space-x-1.5">
             <Clock className="h-3.5 w-3.5 text-brand-500" />
             <span>25 min</span>
           </div>
           {item.price > 200 && (
             <div className="flex items-center space-x-1.5 text-green-600">
               <TrendingUp className="h-3.5 w-3.5" />
               <span>Best Seller</span>
             </div>
           )}
        </div>

        {/* Footer Action */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Price</span>
            <span className="font-extrabold text-2xl text-gray-900 tracking-tighter">₹{item.price}</span>
          </div>
          <button 
            disabled={!item.availability}
            onClick={() => addToCart(item)}
            className={`group/btn relative h-12 px-5 rounded-2xl transition-all duration-300 flex items-center justify-center overflow-hidden ${
              item.availability 
              ? 'bg-gray-900 text-white shadow-xl hover:bg-brand-500 active:scale-95' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="ml-2 font-bold text-xs uppercase tracking-widest">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
