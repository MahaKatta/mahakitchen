import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, UtensilsCrossed, Sparkles } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      await login();
      navigate('/');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-[85vh] animate-fade-in relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-brand-50/40 rounded-full blur-[120px] opacity-40 z-[-1]"></div>

      <div className="w-full max-w-xl bg-white p-14 md:p-24 rounded-[4.5rem] shadow-2xl shadow-gray-200/50 border border-gray-50 text-center space-y-16 relative group">
        
        {/* Decorative corner element */}
        <div className="absolute -top-12 -right-12 opacity-[0.04] group-hover:rotate-12 transition-transform duration-1000">
          <UtensilsCrossed className="h-72 w-72 text-gray-900" />
        </div>

        {/* Branding Area */}
        <div className="flex flex-col items-center space-y-10 relative z-10">
          <div className="bg-brand-500 p-8 rounded-[2.5rem] shadow-2xl shadow-brand-100 animate-float">
            <UtensilsCrossed className="h-12 w-12 text-white stroke-[3px]" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3 text-brand-500 bg-brand-50 w-fit mx-auto px-6 py-2 rounded-full">
              <Sparkles className="h-4 w-4" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em]">Join the kitchen</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">Your Flavor<br />Journey Awaits.</h1>
            <p className="text-gray-400 font-bold text-sm uppercase tracking-[0.25em]">Authentic tastes in one click</p>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="space-y-8 relative z-10">
          <button 
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center space-x-6 bg-white border-2 border-gray-100 py-7 rounded-[2rem] hover:bg-gray-50 hover:border-brand-200 transition-all active:scale-[0.98] group shadow-sm hover:shadow-xl"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" alt="Google" className="h-8 w-8" />
            <span className="font-black text-gray-800 text-xl tracking-tight">Login with Google</span>
          </button>
          
          <p className="text-xs text-gray-400 font-medium leading-relaxed">By continuing, you become a part of our culinary community and agree to our <a href="#" className="underline hover:text-brand-500">Service Policy</a>.</p>
        </div>

        {/* Admin Access & Badges */}
        <div className="pt-12 border-t border-gray-100 flex flex-col items-center space-y-10 relative z-10">
           <Link to="/admin-login" className="inline-flex items-center space-x-4 text-[12px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-brand-500 transition-all group/admin">
             <ShieldCheck className="h-5 w-5 opacity-40 group-hover/admin:opacity-100" />
             <span>Administrative Entrance</span>
             <ArrowRight className="h-4 w-4 opacity-0 group-hover/admin:opacity-100 group-hover/admin:translate-x-2 transition-all" />
           </Link>
           
           <div className="flex items-center space-x-3 px-8 py-3 bg-gray-50/50 rounded-2xl border border-gray-100 shadow-inner">
             <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
             <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Enterprise grade authentication</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;