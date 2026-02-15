import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles, Clock, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-4 text-center animate-fade-in">
        <div className="bg-brand-50 w-28 h-28 rounded-[2.5rem] flex items-center justify-center text-brand-500 mx-auto mb-10 shadow-2xl shadow-brand-100 animate-float">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h2 className="text-5xl font-black text-gray-900 tracking-tighter mb-6">Your cart is empty.</h2>
        <p className="text-gray-500 mb-12 max-w-sm mx-auto font-medium text-lg leading-relaxed">It seems you haven't added any delicacies yet. Explore our menu to fill it up!</p>
        <Link to="/" className="inline-flex items-center space-x-4 bg-gray-900 text-white px-12 py-5 rounded-[2rem] font-black text-lg hover:bg-brand-500 transition-all shadow-2xl shadow-gray-200 active:scale-95 group">
          <span>Start Ordering</span>
          <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-brand-500 bg-brand-50 w-fit px-4 py-1.5 rounded-full">
            <ShoppingBag className="h-4 w-4" />
            <span className="font-black uppercase tracking-widest text-[10px]">Your Feast</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter">Shopping Cart</h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">{cart.length} items ready to be cooked</p>
        </div>
        <Link to="/" className="text-brand-600 font-black text-sm uppercase tracking-widest hover:bg-brand-50 px-6 py-3 rounded-2xl transition-all">Add more items</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 md:p-8 rounded-[3rem] flex flex-col md:flex-row items-center md:space-x-10 premium-shadow border border-gray-50 group hover:border-brand-200 transition-all duration-500">
              <div className="relative w-full md:w-32 h-40 md:h-32 flex-shrink-0 overflow-hidden rounded-[2rem] mb-6 md:mb-0 shadow-xl border border-white">
                <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              
              <div className="flex-grow text-center md:text-left space-y-2 mb-6 md:mb-0">
                <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-2">
                   <h3 className="font-black text-gray-900 text-2xl tracking-tight">{item.name}</h3>
                   <span className="text-[10px] font-black text-brand-500 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-xl w-fit mx-auto md:mx-0">{item.category}</span>
                </div>
                <p className="text-gray-400 font-bold text-sm">Perfect for your current selection.</p>
                <p className="text-gray-900 font-black text-2xl mt-4">₹{item.price}</p>
              </div>
              
              <div className="flex items-center space-x-10 md:space-x-6">
                <div className="flex items-center space-x-5 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-brand-500 transition-all active:scale-90"><Minus className="h-5 w-5 stroke-[2.5px]" /></button>
                  <span className="font-black text-lg w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-brand-500 transition-all active:scale-90"><Plus className="h-5 w-5 stroke-[2.5px]" /></button>
                </div>
                
                <button onClick={() => removeFromCart(item.id)} className="p-4 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-[1.5rem] transition-all shadow-sm active:scale-90">
                  <Trash2 className="h-6 w-6" />
                </button>
              </div>
            </div>
          ))}

          {/* Logistics Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
             <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 premium-shadow flex items-start space-x-6">
                <div className="bg-orange-50 p-4 rounded-2xl text-brand-500">
                  <Clock className="h-7 w-7" />
                </div>
                <div>
                   <h4 className="font-black text-gray-900 mb-1">Estimated Time</h4>
                   <p className="text-gray-400 text-sm font-medium">Delivery within 25-35 minutes.</p>
                </div>
             </div>
             <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 premium-shadow flex items-start space-x-6">
                <div className="bg-blue-50 p-4 rounded-2xl text-blue-500">
                  <MapPin className="h-7 w-7" />
                </div>
                <div>
                   <h4 className="font-black text-gray-900 mb-1">Real-time Tracking</h4>
                   <p className="text-gray-400 text-sm font-medium">Track your chef and rider live.</p>
                </div>
             </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="space-y-8 sticky top-32">
          <div className="bg-gray-900 p-10 rounded-[4rem] shadow-2xl shadow-gray-200 text-white space-y-10 relative overflow-hidden border-4 border-white/5">
            <h3 className="text-3xl font-black tracking-tighter relative z-10">Order Summary</h3>
            
            <div className="space-y-6 border-b border-white/10 pb-10 relative z-10">
              <div className="flex justify-between items-center text-gray-400 font-bold">
                <span className="text-sm uppercase tracking-widest">Subtotal</span>
                <span className="text-white text-xl font-black">₹{totalAmount}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 font-bold">
                <span className="text-sm uppercase tracking-widest">Taxes (GST)</span>
                <span className="text-white text-xl font-black">₹{Math.round(totalAmount * 0.05)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 font-bold">
                <span className="text-sm uppercase tracking-widest">Delivery</span>
                <span className="text-green-400 font-black uppercase tracking-widest text-xs bg-green-400/10 px-3 py-1 rounded-lg">FREE</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center relative z-10">
              <span className="text-gray-400 font-black uppercase tracking-[0.3em] text-xs">Final Total</span>
              <span className="text-5xl font-black text-brand-500 tracking-tighter">₹{Math.round(totalAmount * 1.05)}</span>
            </div>
            
            <Link 
              to="/checkout" 
              className="w-full flex items-center justify-center space-x-4 bg-white text-gray-900 py-6 rounded-[2rem] font-black text-lg hover:bg-brand-500 hover:text-white transition-all active:scale-95 shadow-2xl relative z-10 group"
            >
              <span>Complete Order</span>
              <ArrowRight className="h-7 w-7 group-hover:translate-x-2 transition-transform" />
            </Link>

            {/* Background Decor */}
            <Sparkles className="absolute -bottom-10 -left-10 h-40 w-40 text-white/5 opacity-50" />
          </div>

          <div className="bg-brand-50 p-8 rounded-[3rem] border border-brand-100 flex items-center space-x-6">
             <div className="bg-brand-500 h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-200">
               <Sparkles className="h-6 w-6 text-white" />
             </div>
             <div>
                <h4 className="font-black text-gray-900 leading-tight">Apply Promo Codes</h4>
                <p className="text-brand-600 text-[10px] font-black uppercase tracking-widest mt-1">Available in next step</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;