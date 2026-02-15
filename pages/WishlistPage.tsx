
import React from 'react';
import { useCart } from '../context/CartContext';
import FoodCard from '../components/FoodCard';
import { Heart, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage: React.FC = () => {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="bg-red-50 p-6 rounded-full text-red-400 mb-6">
          <Heart className="h-16 w-16" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Save your favorite dishes to order them later!</p>
        <Link to="/" className="bg-orange-500 text-white px-10 py-3 rounded-xl font-bold hover:bg-orange-600 transition shadow-lg">
          Browse Delicious Food
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center space-x-3">
        <Heart className="h-8 w-8 text-red-500 fill-current" />
        <h1 className="text-3xl font-black text-gray-800">My Wishlist</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map(item => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
