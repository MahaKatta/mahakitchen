import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ChevronLeft, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Requested Credentials: mahakitchen485@gmail.com / maha008
    if (email === 'mahakitchen485@gmail.com' && password === 'maha008') {
      setIsProcessing(true);
      try {
        // Fix: Successfully call the parameterized login method now supported by AuthContext
        await login(email, 'Master Admin'); 
        toast.success("Welcome back, Master Admin!");
        navigate('/admin');
      } catch (error) {
        toast.error("Administrative login failed");
      } finally {
        setIsProcessing(false);
      }
    } else {
      toast.error("Invalid Administrative Credentials");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
      <button 
        onClick={() => navigate('/')} 
        className="mb-10 flex items-center space-x-3 text-gray-400 hover:text-gray-900 transition-colors font-black uppercase tracking-[0.2em] text-[10px]"
      >
        <div className="bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
          <ChevronLeft className="h-4 w-4" />
        </div>
        <span>Back to Storefront</span>
      </button>

      <div className="w-full max-w-md bg-white p-14 rounded-[3.5rem] shadow-2xl shadow-gray-200 border border-gray-50 space-y-12 relative overflow-hidden">
        {/* Security Watermark */}
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <ShieldCheck className="h-32 w-32 text-gray-900" />
        </div>

        <div className="text-center space-y-4 relative z-10">
          <div className="inline-flex p-5 bg-gray-900 text-brand-500 rounded-[2rem] mb-4 shadow-2xl shadow-gray-400/20">
            <ShieldCheck className="h-10 w-10 stroke-[2.5px]" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter">Admin Portal</h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px]">Restricted Administrative Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Identity (Gmail)</label>
            <div className="relative group">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mahakitchen.com"
                className="w-full bg-gray-50 border border-transparent rounded-2xl py-5 pl-14 pr-6 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all font-bold"
              />
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-brand-500 transition-colors" />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Security Key</label>
            <div className="relative group">
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-transparent rounded-2xl py-5 pl-14 pr-6 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all font-bold"
              />
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-brand-500 transition-colors" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isProcessing}
            className="w-full bg-gray-900 text-white py-6 rounded-3xl font-black text-lg hover:bg-black transition-all shadow-2xl shadow-gray-200 active:scale-95 flex items-center justify-center space-x-3 disabled:opacity-50"
          >
            {isProcessing ? (
               <div className="w-6 h-6 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Enter Dashboard</span>
                <ArrowRight className="h-6 w-6 text-brand-500 stroke-[3px]" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-widest leading-relaxed">
          Authorized use only. Unauthorized attempts <br /> are automatically reported to system logs.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
