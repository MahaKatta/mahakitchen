
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-4 text-center animate-fade-in">
        <div className="bg-brand-50 w-24 h-24 rounded-full flex items-center justify-center text-brand-500 mx-auto mb-8 shadow-xl shadow-brand-100">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-4">Your cart is feeling lonely</h2>
        <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium">Explore our menu and fill it with some delicious Maha Kitchen treats!</p>
        <Link to="/" className="inline-flex items-center space-x-3 bg-gray-900 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-brand-600 transition-all shadow-xl active:scale-95">
          <span>Start Ordering</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      <div className="flex items-end justify-between border-b border-gray-100 pb-8">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter">My Cart</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{cart.length} items selected for feast</p>
        </div>
        <Link to="/" className="text-brand-600 font-bold text-sm hover:underline">Add more items</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-5 rounded-[2.5rem] flex items-center space-x-6 premium-shadow border border-gray-50 group hover:border-brand-200 transition-all duration-300">
              <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-3xl">
                <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="flex-grow min-w-0">
                <h3 className="font-extrabold text-gray-900 text-lg truncate">{item.name}</h3>
                <p className="text-brand-600 font-black text-xl mt-1">₹{item.price}</p>
              </div>
              
              <div className="flex items-center space-x-4 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-brand-500 transition-colors"><Minus className="h-4 w-4" /></button>
                <span className="font-black text-sm w-6 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-brand-500 transition-colors"><Plus className="h-4 w-4" /></button>
              </div>
              
              <button onClick={() => removeFromCart(item.id)} className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[3rem] premium-shadow border border-gray-50 space-y-6">
            <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Summary</h3>
            
            <div className="space-y-4 border-b border-gray-100 pb-6">
              <div className="flex justify-between text-gray-500 font-bold text-sm">
                <span>Subtotal</span>
                <span className="text-gray-900 font-black">₹{totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-bold text-sm">
                <span>GST (5%)</span>
                <span className="text-gray-900 font-black">₹{Math.round(totalAmount * 0.05)}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-bold text-sm">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-black uppercase tracking-widest text-[10px]">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-2">
              <span className="text-gray-400 font-black uppercase tracking-widest text-xs">Total</span>
              <span className="text-3xl font-black text-gray-900 tracking-tighter">₹{Math.round(totalAmount * 1.05)}</span>
            </div>
            
            <Link 
              to="/checkout" 
              className="w-full flex items-center justify-center space-x-3 bg-gray-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-brand-500 hover:shadow-2xl transition-all active:scale-95"
            >
              <span>Checkout Now</span>
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>

          <div className="bg-brand-500 p-8 rounded-[3rem] text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
               <div className="flex items-center space-x-2">
                 <Sparkles className="h-5 w-5 animate-bounce-subtle" />
                 <span className="font-black text-sm uppercase tracking-widest">Offers</span>
               </div>
               <h4 className="text-xl font-extrabold leading-tight">Apply Promo Codes in the next step!</h4>
               <p className="text-brand-50 text-xs font-medium">Save up to ₹200 on your first three orders.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
