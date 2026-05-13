import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const Auth: React.FC = () => {
  const { user, loginWithGoogle, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" />;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center py-20 px-6 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-20 w-32 h-32 border border-gold/10 rounded-full blur-[60px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-12">
          <h1 className="text-gold-gradient text-4xl font-serif font-bold uppercase tracking-widest mb-4">Vision Luxe</h1>
          <p className="text-gray-500 uppercase tracking-widest text-xs">Join our exclusive circle</p>
        </div>

        <div className="glass p-8 md:p-10">
          <div className="flex items-center gap-8 mb-10 border-b border-white/5 pb-2">
            <button 
              onClick={() => setIsLogin(true)}
              className={cn(
                "pb-4 text-xs uppercase tracking-widest font-bold transition-all relative",
                isLogin ? "text-gold" : "text-gray-500 hover:text-white"
              )}
            >
              Signin
              {isLogin && <motion.div layoutId="auth-tab" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-gold" />}
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={cn(
                "pb-4 text-xs uppercase tracking-widest font-bold transition-all relative",
                !isLogin ? "text-gold" : "text-gray-500 hover:text-white"
              )}
            >
              Join
              {!isLogin && <motion.div layoutId="auth-tab" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-gold" />}
            </button>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-6 mb-8">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="input-luxury w-full pl-12 pr-4 py-4 text-sm"
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                placeholder="Email Address"
                className="input-luxury w-full pl-12 pr-4 py-4 text-sm"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" 
                placeholder="Password"
                className="input-luxury w-full pl-12 pr-4 py-4 text-sm"
              />
            </div>

            <button className="w-full btn-gold py-4 uppercase tracking-[0.2em] text-xs font-bold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              {isLogin ? 'Authenticating' : 'Join Membership'}
            </button>
          </form>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
              <span className="bg-premium-black px-4 text-gray-500">Or continue with</span>
            </div>
          </div>

          <button 
            onClick={loginWithGoogle}
            className="w-full bg-white/5 border border-white/10 py-4 flex items-center justify-center gap-4 text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/bx_loader.gif" alt="Google" className="hidden" />
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.94 0 3.51.64 4.89 1.58L20.12 3C17.46 1.13 14.82 0 12 0 7.31 0 3.25 2.66 1.14 6.55l4.31 3.35C6.44 6.83 8.98 5.04 12 5.04z" />
              <path fill="#4285F4" d="M23.64 12.2c0-.52-.04-1.02-.13-1.5H12v2.84h6.52a5.57 5.57 0 0 1-2.42 3.65l3.78 2.93c2.21-2.03 3.49-5.02 3.49-7.92z" />
              <path fill="#FBBC05" d="M5.44 14.83a7.1 7.1 0 0 1-.38-2.33c0-.8.14-1.57.38-2.33L1.14 6.55A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.16-3.57z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.78-2.93c-1.1.73-2.5 1.17-4.15 1.17-3.18 0-5.88-2.15-6.83-5.04l-4.3 3.33C3.25 21.34 7.31 24 12 24z" />
            </svg>
            Google Identity
          </button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6 text-gray-500">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest">
            <ShieldCheck size={14} className="text-gold" />
            Encrypted Login
          </div>
          <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
          <button className="text-[10px] uppercase tracking-widest hover:text-gold transition-colors">Forgot Password?</button>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
