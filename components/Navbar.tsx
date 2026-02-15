import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Menu, X, UtensilsCrossed, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, wishlist } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 md:py-6 ${scrolled ? 'py-3' : ''}`}>
      <div className={`max-w-7xl mx-auto h-16 md:h-20 px-6 md:px-10 flex items-center justify-between rounded-3xl transition-all duration-500 ${scrolled ? 'glass-nav shadow-xl' : 'bg-white border border-gray-100 shadow-sm'}`}>
        
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="bg-brand-500 p-2.5 rounded-2xl shadow-lg shadow-brand-200 group-hover:rotate-12 transition-transform">
            <UtensilsCrossed className="h-5 w-5 md:h-6 md:w-6 text-white" />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tighter text-gray-900">Maha Kitchen</span>
        </Link>

        <div className="hidden md:flex items-center space-x-2">
          <Link to="/wishlist" className="p-3 text-gray-500 hover:text-brand-500 hover:bg-brand-50 rounded-2xl transition-all relative">
            <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-current text-red-500' : ''}`} />
            {wishlist.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>}
          </Link>
          
          <Link to="/cart" className="p-3 text-gray-500 hover:text-brand-500 hover:bg-brand-50 rounded-2xl transition-all relative">
            <ShoppingCart className="h-5 w-5" />
            {cart.length > 0 && (
              <span className="absolute top-2 right-2 bg-gray-900 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                {cart.length}
              </span>
            )}
          </Link>

          <div className="h-6 w-px bg-gray-100 mx-3"></div>
          
          {user ? (
            <div className="flex items-center space-x-3">
              <Link to="/profile" className="flex items-center space-x-3 px-4 py-2 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all group">
                <div className="h-8 w-8 bg-brand-500 text-white rounded-xl flex items-center justify-center font-black text-xs shadow-md">
                  {user.displayName.charAt(0)}
                </div>
                <span className="text-sm font-bold text-gray-700">{user.displayName.split(' ')[0]}</span>
              </Link>
              <button onClick={handleLogout} className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-brand-500 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:bg-brand-600 transition-all shadow-xl shadow-brand-100 active:scale-95">
              Sign In
            </Link>
          )}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-3 bg-gray-50 rounded-2xl text-gray-900">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-4 right-4 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 flex flex-col space-y-6 animate-slide-up">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Home</Link>
          <Link to="/wishlist" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Wishlist</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">My Cart ({cart.length})</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Contact Us</Link>
          <div className="pt-6 border-t border-gray-100">
            {user ? (
              <div className="space-y-4">
                <Link to="/profile" onClick={() => setIsOpen(false)} className="flex items-center space-x-4">
                   <div className="h-12 w-12 bg-brand-500 text-white rounded-2xl flex items-center justify-center font-black text-lg shadow-xl">{user.displayName.charAt(0)}</div>
                   <div>
                     <p className="font-black text-gray-900">{user.displayName}</p>
                     <p className="text-xs font-bold text-brand-600 uppercase tracking-widest">View Profile</p>
                   </div>
                </Link>
                <button onClick={handleLogout} className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-black flex items-center justify-center space-x-3">
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)} className="block w-full text-center py-4 bg-brand-500 text-white rounded-2xl font-black shadow-xl shadow-brand-100">Sign In</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
