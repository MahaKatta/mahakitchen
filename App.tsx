import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Profile from './pages/Profile';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './pages/Contact';
import WishlistPage from './pages/WishlistPage';
import Footer from './components/Footer';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import { isFirebaseConfigured } from './firebase';
import { Key } from 'lucide-react';

const ConfigGuard = () => (
  <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6 text-white animate-fade-in">
    <div className="max-w-xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3.5rem] p-12 space-y-8 shadow-2xl">
      <div className="bg-brand-500 w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl">
        <Key className="h-10 w-10 text-white" />
      </div>
      <h1 className="text-4xl font-black tracking-tight">Firebase Setup Required</h1>
      <p className="text-gray-400 text-lg leading-relaxed">
        The app is ready, but it needs your specific project configuration. Please ensure <code className="bg-white/10 px-2 py-1 rounded text-brand-400">firebase.ts</code> matches the keys in your Firebase Console screenshots.
      </p>
      <div className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-2">
        <p className="text-xs font-black uppercase text-gray-500">Target Project</p>
        <p className="text-sm font-mono text-brand-400">mahakitchen-c97b9</p>
      </div>
    </div>
  </div>
);

// Fix: Use React.PropsWithChildren to ensure 'children' prop is correctly identified by the compiler
const ProtectedRoute = ({ children, adminOnly = false }: React.PropsWithChildren<{ adminOnly?: boolean }>) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!user) return <Navigate to={adminOnly ? "/admin-login" : "/login"} />;
  if (adminOnly && user.email !== 'mahakitchen485@gmail.com') return <Navigate to="/" />;
  return <>{children}</>;
};

const App: React.FC = () => {
  // Guard is now based on whether the project ID matches the one in your screenshot
  if (!isFirebaseConfigured) return <ConfigGuard />;

  return (
    <AuthProvider>
      <CartProvider>
        <HashRouter>
          <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
            <Navbar />
            <main className="flex-grow pt-24 md:pt-32">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/cart" element={<CartPage />} />
                {/* Fix: Pass children explicitly as a prop to resolve TS errors in environments where JSX children are not correctly inferred */}
                <Route path="/profile" element={<ProtectedRoute children={<Profile />} />} />
                <Route path="/checkout" element={<ProtectedRoute children={<Checkout />} />} />
                <Route path="/orders" element={<ProtectedRoute children={<OrderTracking />} />} />
                <Route path="/admin/*" element={<ProtectedRoute adminOnly children={<AdminDashboard />} />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster position="bottom-center" toastOptions={{ style: { borderRadius: '1rem', background: '#111827', color: '#fff', fontSize: '14px', fontWeight: 'bold' } }} />
        </HashRouter>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;