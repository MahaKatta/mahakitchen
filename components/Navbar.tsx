
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Menu, X, UtensilsCrossed, LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, wishlist } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className={`flex justify-between items-center h-16 px-6 rounded-3xl transition-all duration-500 ${scrolled ? 'glass-nav premium-shadow' : 'bg-transparent'}`}>
            
            {/* Brand Logo */}
            <Link to="/" className="flex items-center space-x-3 group active:scale-95 transition-transform">
              <div className="bg-brand-500 p-2 rounded-xl shadow-lg shadow-brand-200 group-hover:rotate-12 transition-all duration-300">
                <UtensilsCrossed className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter text-gray-900">Maha Kitchen</span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-sm mx-10">
              <div className="relative w-full group">
                <input 
                  type="text" 
                  placeholder="Find your favorite dish..." 
                  className="w-full bg-white/80 border border-gray-100 rounded-2xl py-2.5 pl-11 pr-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-sm font-medium"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              </div>
            </div>

            {/* Desktop Nav Actions */}
            <nav className="hidden md:flex items-center space-x-2">
              <Link to="/wishlist" className={`p-2.5 rounded-xl transition-all relative ${isActive('/wishlist') ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-current' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white animate-bounce-subtle">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              
              <Link to="/cart" className={`p-2.5 rounded-xl transition-all relative ${isActive('/cart') ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </Link>

              <div className="h-6 w-px bg-gray-200 mx-3"></div>
              
              {user ? (
                <div className="flex items-center space-x-2">
                  <Link to="/profile" className="flex items-center space-x-2 px-3 py-1.5 rounded-xl hover:bg-gray-50 transition-all group">
                    <div className="h-8 w-8 bg-brand-500 text-white rounded-lg flex items-center justify-center font-bold text-xs shadow-md">
                      {user.displayName.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-bold text-gray-700 hidden lg:block">{user.displayName.split(' ')[0]}</span>
                  </Link>
                  {user.email === 'mahakitchen485@gmail.com' && (
                    <Link to="/admin" className="p-2 text-gray-400 hover:text-brand-500 transition" title="Admin Portal">
                      <ShieldCheck className="h-5 w-5" />
                    </Link>
                  )}
                  <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition" title="Logout">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="bg-brand-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-600 transition-all shadow-lg shadow-brand-100 active:scale-95">
                  Sign In
                </Link>
              )}
            </nav>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center space-x-2">
              <Link to="/cart" className="relative p-2.5 text-gray-700 bg-white shadow-sm border border-gray-100 rounded-xl">
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2.5 text-gray-900 bg-white shadow-sm border border-gray-100 rounded-xl active:scale-90 transition-transform"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-[70] transition-all duration-500 ${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`absolute top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-10">
              <span className="text-xl font-black tracking-tighter">Maha Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-gray-50 rounded-lg"><X className="h-5 w-5" /></button>
            </div>

            <div className="flex-1 space-y-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                <UtensilsCrossed className="h-5 w-5 text-brand-500" />
                <span className="font-bold text-gray-700">Explore Menu</span>
              </Link>
              <Link to="/wishlist" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                <Heart className="h-5 w-5 text-red-500" />
                <span className="font-bold text-gray-700">Wishlist</span>
              </Link>
              <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                <ShoppingCart className="h-5 w-5 text-blue-500" />
                <span className="font-bold text-gray-700">My Cart</span>
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                <Search className="h-5 w-5 text-gray-500" />
                <span className="font-bold text-gray-700">Support</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-gray-100">
              {user ? (
                <div className="space-y-3">
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-3 rounded-2xl bg-brand-50">
                    <div className="h-10 w-10 bg-brand-500 text-white rounded-xl flex items-center justify-center font-bold">
                      {user.displayName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{user.displayName}</p>
                      <p className="text-xs text-brand-600 font-medium">My Account</p>
                    </div>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-center py-3.5 rounded-2xl bg-red-50 text-red-500 font-bold">
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-brand-500 text-white py-4 rounded-2xl font-bold shadow-xl shadow-brand-100">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-24"></div>
    </>
  );
};

export default Navbar;
