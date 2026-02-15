
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, ShieldCheck, ArrowRight, UtensilsCrossed } from 'lucide-react';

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
    <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="w-full max-w-lg bg-white p-12 md:p-16 rounded-[3.5rem] premium-shadow border border-gray-50 text-center space-y-12 relative overflow-hidden">
        
        {/* Branding */}
        <div className="flex flex-col items-center space-y-6">
          <div className="bg-brand-500 p-4 rounded-3xl shadow-xl shadow-brand-100 animate-float">
            <UtensilsCrossed className="h-8 w-8 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter">Welcome to Maha</h1>
            <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Sign in to start tasting</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <button 
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center space-x-4 bg-white border-2 border-gray-100 py-5 rounded-3xl hover:bg-gray-50 hover:border-brand-200 transition-all active:scale-[0.98] group"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" alt="Google" className="h-6 w-6" />
            <span className="font-extrabold text-gray-700">Continue with Google</span>
          </button>
        </div>

        <div className="pt-8 border-t border-gray-50 flex flex-col items-center space-y-6">
           <Link to="/admin-login" className="inline-flex items-center space-x-3 text-[10px] font-black text-gray-300 uppercase tracking-widest hover:text-brand-500 transition-colors group">
             <ShieldCheck className="h-4 w-4 opacity-50 group-hover:opacity-100" />
             <span>Admin Portal</span>
             <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
           </Link>
           
           <p className="text-[10px] font-bold text-gray-300 leading-relaxed uppercase tracking-widest max-w-[220px]">
             Secure access via Firebase authentication systems
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
