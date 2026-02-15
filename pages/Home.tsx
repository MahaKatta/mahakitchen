
import React, { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { FoodItem, FoodCategory } from '../types';
import { Sparkles, ArrowRight, Flame, Trophy, Star } from 'lucide-react';

const MOCK_DATA: FoodItem[] = [
  { id: '1', name: 'Royal Chicken Biryani', category: 'Biryani', price: 280, imageURL: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=800&auto=format&fit=crop', description: 'Experience royalty in every bite with our authentic long-grain basmati biryani.', availability: true },
  { id: '2', name: 'Executive Veg Thali', category: 'Meals', price: 150, imageURL: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop', description: 'A curated selection of seasonal curries, fresh rotis, and fragrant rice.', availability: true },
  { id: '3', name: 'Crunchy Gobi Starters', category: 'Starters', price: 120, imageURL: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800&auto=format&fit=crop', description: 'Perfectly tossed cauliflower in our signature spice blend.', availability: true },
  { id: '4', name: 'Royal Mango Lassi', category: 'Drinks', price: 80, imageURL: 'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=800&auto=format&fit=crop', description: 'Chilled, creamy yogurt blended with the finest Alphanso mangoes.', availability: true },
  { id: '5', name: 'Golden Gulab Jamun', category: 'Desserts', price: 60, imageURL: 'https://images.unsplash.com/photo-1589119634735-121b6173082a?q=80&w=800&auto=format&fit=crop', description: 'Soft, melt-in-mouth dumplings soaked in saffron-infused syrup.', availability: true },
  { id: '6', name: 'Buttery Paneer Masala', category: 'Meals', price: 220, imageURL: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop', description: 'Rich tomato gravy with velvety paneer cubes and a dollop of butter.', availability: true },
];

const CATEGORIES: FoodCategory[] = ['Biryani', 'Meals', 'Starters', 'Drinks', 'Desserts'];

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FoodCategory | 'All'>('All');
  const [items] = useState<FoodItem[]>(MOCK_DATA);

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="animate-fade-in">
      {/* Immersive Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-24">
        <div className="relative rounded-[3rem] overflow-hidden bg-gray-900 min-h-[600px] flex items-center premium-shadow group">
          <div className="relative z-20 w-full lg:w-3/5 p-10 md:p-20 space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-500/10 backdrop-blur-xl border border-brand-400/20 rounded-2xl text-brand-400 text-[10px] font-black uppercase tracking-widest animate-slide-up">
              <Flame className="h-4 w-4" />
              <span>Fastest Delivery in City</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter animate-slide-up">
              Authentic Taste,<br />
              <span className="text-brand-500">Delivered Home.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg font-medium leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Experience the finest culinary treasures of Maha Kitchen. Every dish is crafted with passion and fresh local ingredients.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <button className="bg-brand-500 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-brand-600 hover:shadow-2xl hover:shadow-brand-500/30 transition-all active:scale-95 flex items-center space-x-3 group/btn">
                <span>Start Ordering</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 border border-white/10 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/15 transition-all">
                Learn More
              </button>
            </div>
            
            <div className="pt-10 flex items-center space-x-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
               <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">4.9/5</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Customer Rating</span>
               </div>
               <div className="h-10 w-px bg-white/10"></div>
               <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">25k+</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Happy Tummies</span>
               </div>
            </div>
          </div>
          
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1600&auto=format&fit=crop" 
              alt="Hero background" 
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[10s]"
            />
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-24 pb-24">
        
        {/* Categories Section */}
        <section className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-brand-500">
                <Sparkles className="h-5 w-5 animate-float" />
                <span className="font-black uppercase tracking-[0.2em] text-[10px]">What's on your mind?</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter">Explore Categories</h2>
            </div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 bg-white px-5 py-2.5 rounded-2xl premium-shadow border border-gray-50">
               <Trophy className="h-4 w-4 text-yellow-500" />
               <span>Over 100+ Premium Dishes Available</span>
            </div>
          </div>
          
          <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`flex-shrink-0 px-8 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 ${
                activeCategory === 'All' 
                ? 'bg-gray-900 text-white shadow-xl shadow-gray-200' 
                : 'bg-white border border-gray-100 text-gray-500 hover:border-brand-200 hover:text-brand-600'
              }`}
            >
              Show All
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-8 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 ${
                  activeCategory === cat 
                  ? 'bg-brand-500 text-white shadow-xl shadow-brand-200' 
                  : 'bg-white border border-gray-100 text-gray-500 hover:border-brand-200 hover:text-brand-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Food Grid */}
        <section className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <FoodCard key={item.id} item={item} />
              ))
            ) : (
              <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border border-gray-100 premium-shadow">
                <div className="max-w-xs mx-auto space-y-4">
                  <div className="bg-gray-50 h-20 w-20 rounded-3xl flex items-center justify-center mx-auto text-gray-200">
                    <Sparkles className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Oops! No dishes found</h3>
                  <p className="text-gray-400 font-medium">We're cooking up something new for this category. Stay tuned!</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Highlight Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-brand-500 rounded-[3rem] p-12 text-white relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Special Event</span>
                <h3 className="text-4xl font-extrabold tracking-tight">Order for Parties & Events</h3>
                <p className="text-brand-50 max-w-sm font-medium">Looking for bulk orders? Get 20% flat discount on orders above ₹5000 for your special celebrations.</p>
                <button className="bg-gray-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:scale-105 transition-all">Contact Catering</button>
              </div>
              <Flame className="absolute -right-10 -bottom-10 h-72 w-72 text-white/10 group-hover:scale-110 transition-transform duration-1000" />
           </div>
           
           <div className="bg-gray-900 rounded-[3rem] p-12 text-white flex flex-col justify-center relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <div className="h-12 w-12 bg-brand-500 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:rotate-12 transition-transform">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-3xl font-extrabold">Join Prime</h3>
                <p className="text-gray-400 text-sm font-medium">Free delivery and priority support for just ₹99/month.</p>
                <button className="w-full bg-white text-gray-900 py-3.5 rounded-2xl font-black text-sm hover:bg-brand-50 transition-all">Get Started</button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
