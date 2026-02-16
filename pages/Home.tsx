import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import { FoodItem, FoodCategory } from '../types';
import { Sparkles, ArrowRight, Wand2, Star, UtensilsCrossed, AlertCircle } from 'lucide-react';
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { db } from '../firebase';
import { GoogleGenAI } from "@google/genai";
import toast from 'react-hot-toast';
import { sanitizeFirestoreData, getSafeErrorMessage } from '../utils/firestore';

const CATEGORIES: FoodCategory[] = ['Biryani', 'Meals', 'Starters', 'Drinks', 'Desserts'];

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FoodCategory | 'All'>('All');
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [aiRec, setAiRec] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const q = collection(db, "menu");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const menuData = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...sanitizeFirestoreData(doc.data()) 
      })) as FoodItem[];
      setItems(menuData);
      setLoading(false);
      setError(null);
    }, (err) => {
      // FIX: Use safe logging to avoid circular reference errors in stringification-prone environments
      const safeMsg = getSafeErrorMessage(err);
      console.error("Home Page Firestore Error:", safeMsg);
      setError(err.message);
      setLoading(false);
      if (err.code === 'permission-denied') {
        toast.error("Firestore Permission Denied. Check your security rules!");
      }
    });
    return () => unsubscribe();
  }, []);

  const getAiRecommendation = async () => {
    if (items.length === 0) {
      toast.error("Menu is empty! Add items in Admin first.");
      return;
    }
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const menuStr = items.slice(0, 10).map(i => `${i.name}`).join(', ');
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Recommend a combo from this menu: [${menuStr}]. Keep it mouth-watering and under 25 words.`,
      });
      setAiRec(response.text);
    } catch (err) {
      console.error("AI Generation Error:", err);
      toast.error("AI is busy cooking up ideas, try later!");
    } finally {
      setIsAiLoading(false);
    }
  };

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="animate-fade-in space-y-32 pb-32">
      
      {/* Premium Hero Section */}
      <section className="px-6 md:px-12 pt-6">
        <div className="max-w-[1600px] mx-auto relative rounded-[4rem] overflow-hidden hero-pattern min-h-[700px] lg:min-h-[850px] flex items-center group premium-shadow border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent z-10"></div>
          
          <div className="relative z-20 w-full lg:w-3/5 p-10 md:p-20 lg:p-32 space-y-12">
            <div className="inline-flex items-center space-x-3 px-6 py-2.5 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl text-brand-400 text-[11px] font-black uppercase tracking-[0.3em] animate-slide-up">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Authentic Regional Flavors</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] tracking-tighter animate-slide-up">
              Taste the<br />
              <span className="text-brand-500">Premium</span><br />
              Tradition.
            </h1>
            
            <p className="text-gray-300 text-lg md:text-2xl max-w-xl font-medium leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Experience the finest culinary treasures of Maha Kitchen, delivered with passion and precision to your door.
            </p>
            
            {/* AI Recommendation Widget */}
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[3rem] space-y-6 animate-slide-up max-w-2xl group/ai" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-brand-500 p-3 rounded-2xl shadow-xl shadow-brand-500/30 shrink-0">
                    <Wand2 className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-[12px] font-black uppercase text-brand-400 tracking-[0.3em] hidden sm:block">AI Selection</span>
                </div>
                <button 
                  onClick={getAiRecommendation} 
                  disabled={isAiLoading}
                  className="text-[10px] font-black uppercase text-white hover:text-brand-500 transition-colors bg-white/10 px-6 py-3 rounded-2xl border border-white/10 shrink-0"
                >
                  {isAiLoading ? 'Dreaming...' : 'Get Suggestion'}
                </button>
              </div>
              {aiRec ? (
                <p className="text-gray-200 italic font-medium leading-relaxed border-l-4 border-brand-500 pl-8 animate-fade-in text-xl">"{aiRec}"</p>
              ) : (
                <p className="text-sm text-gray-500 font-bold uppercase tracking-[0.2em] pl-10 opacity-60">Curious what to eat? Ask our AI Chef!</p>
              )}
            </div>

            <div className="flex flex-wrap gap-8 pt-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <button 
                onClick={() => document.getElementById('menu-view')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-brand-500 text-white px-14 py-6 rounded-[2.5rem] font-black text-xl hover:bg-brand-600 hover:shadow-2xl hover:shadow-brand-500/50 transition-all active:scale-95 flex items-center space-x-4 group/btn"
              >
                <span>Browse Menu</span>
                <ArrowRight className="h-7 w-7 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
          
          <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1600&auto=format&fit=crop" 
              alt="Maha Kitchen Gourmet" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[20s] ease-linear opacity-90"
            />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div id="menu-view" className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">
        
        {/* Category Header */}
        <section className="space-y-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 text-brand-500">
                <div className="h-1.5 w-16 bg-brand-500 rounded-full"></div>
                <span className="font-black uppercase tracking-[0.4em] text-[12px]">Signature Selection</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">Explore the Kitchen</h2>
            </div>
          </div>
          
          <div className="flex overflow-x-auto pb-8 gap-6 no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`flex-shrink-0 px-12 py-6 rounded-[3rem] font-black text-sm transition-all duration-500 border-2 ${
                activeCategory === 'All' 
                ? 'bg-gray-900 text-white border-gray-900 shadow-2xl translate-y-[-8px]' 
                : 'bg-white border-gray-100 text-gray-400 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              All Flavors
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-12 py-6 rounded-[3rem] font-black text-sm transition-all duration-500 border-2 ${
                  activeCategory === cat 
                  ? 'bg-brand-500 text-white border-brand-500 shadow-2xl translate-y-[-8px]' 
                  : 'bg-white border-gray-100 text-gray-400 hover:border-brand-300 hover:text-brand-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Food Grid */}
        <section className="animate-slide-up">
          {loading ? (
             <div className="flex flex-col items-center justify-center py-48 space-y-10">
                <div className="w-24 h-24 border-[10px] border-brand-50 border-t-brand-500 rounded-full animate-spin"></div>
                <p className="text-[14px] font-black text-gray-400 uppercase tracking-[0.5em]">Firing up the grills...</p>
             </div>
          ) : error ? (
            <div className="py-40 text-center bg-red-50 rounded-[5rem] border border-red-100 p-20 space-y-8">
               <AlertCircle className="h-20 w-20 text-red-500 mx-auto" />
               <div className="space-y-4">
                 <h3 className="text-3xl font-black text-gray-900 tracking-tighter">Connection Error</h3>
                 <p className="text-red-600 font-bold max-w-md mx-auto">{error}</p>
                 <p className="text-sm text-gray-500 font-medium">Please verify your Firebase project settings and Firestore security rules.</p>
               </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-20">
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <FoodCard key={item.id} item={item} />
                ))
              ) : (
                <div className="col-span-full py-60 text-center bg-white rounded-[5rem] border border-gray-100 shadow-sm">
                  <div className="max-w-md mx-auto space-y-10">
                    <div className="bg-brand-50 h-32 w-32 rounded-[4rem] flex items-center justify-center mx-auto text-brand-500 animate-float shadow-xl shadow-brand-100">
                      <UtensilsCrossed className="h-16 w-16" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-4xl font-black text-gray-900 tracking-tighter">Kitchen is Closed</h3>
                      <p className="text-gray-400 font-bold text-lg leading-relaxed">No items found in this category. Admin: try seeding the database from the dashboard!</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Value Prop Banner */}
        <section className="bg-gray-900 rounded-[5rem] p-16 md:p-24 text-white relative overflow-hidden group border-8 border-white/5 shadow-3xl">
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-12">
                <div className="bg-brand-500/20 backdrop-blur-2xl px-8 py-3 rounded-2xl w-fit text-brand-400 text-[12px] font-black uppercase tracking-[0.4em]">Maha Elite Membership</div>
                <h3 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">Dine like<br />Royalty.</h3>
                <p className="text-gray-400 max-w-md font-medium text-xl leading-relaxed">Join 2000+ Elite members who enjoy free unlimited delivery and 15% discount on every signature dish.</p>
                <button className="bg-white text-gray-900 px-16 py-6 rounded-[2.5rem] font-black text-lg hover:scale-105 transition-all shadow-2xl active:scale-95">Upgrade to Elite</button>
              </div>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: 'Fast Delivery', value: '25m', icon: Star },
                  { label: 'Top Rated', value: '4.9★', icon: Sparkles },
                  { label: 'Fresh Daily', value: '100%', icon: UtensilsCrossed },
                  { label: 'Elite Users', value: '5k+', icon: ArrowRight },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 p-8 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors">
                    <stat.icon className="h-8 w-8 text-brand-500 mb-4" />
                    <p className="text-3xl font-black mb-1">{stat.value}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
           </div>
           <div className="absolute -right-40 -bottom-40 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
             <UtensilsCrossed className="h-[800px] w-[800px] text-white" />
           </div>
        </section>
      </div>
    </div>
  );
};

export default Home;