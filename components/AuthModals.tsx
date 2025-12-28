
import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'signup' | 'forgot';
  setType: (type: 'login' | 'signup' | 'forgot') => void;
  onLoginSuccess: (username: string) => void;
}

const AuthModals: React.FC<ModalProps> = ({ isOpen, onClose, type, setType, onLoginSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'forgot') {
      // Mock forgot password flow
      setType('login');
      return;
    }
    // Perform automatic login
    onLoginSuccess(username || 'LuckyPlayer');
  };

  const renderHeader = () => {
    switch (type) {
      case 'forgot':
        return (
          <>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Lost Password?</h2>
            <p className="text-sm text-gray-400 mt-2 font-medium">Enter your email and we'll send you a reset link</p>
          </>
        );
      case 'signup':
        return (
          <>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Join Javal Casino</h2>
            <p className="text-sm text-gray-400 mt-2 font-medium">Create your PRO account today</p>
          </>
        );
      default:
        return (
          <>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Welcome Back</h2>
            <p className="text-sm text-gray-400 mt-2 font-medium">Log in to your Javal Casino dashboard</p>
          </>
        );
    }
  };

  const renderFooter = () => {
    switch (type) {
      case 'forgot':
        return (
          <p className="text-center text-sm text-gray-400 font-medium">
            Remembered your password?
            <button 
              onClick={() => setType('login')}
              className="ml-2 font-black text-white hover:text-[#3ddc84] transition-colors"
            >
              Log In
            </button>
          </p>
        );
      case 'signup':
        return (
          <p className="text-center text-sm text-gray-400 font-medium">
            Already have an account?
            <button 
              onClick={() => setType('login')}
              className="ml-2 font-black text-white hover:text-[#3ddc84] transition-colors"
            >
              Log In
            </button>
          </p>
        );
      default:
        return (
          <p className="text-center text-sm text-gray-400 font-medium">
            Don't have an account?
            <button 
              onClick={() => setType('signup')}
              className="ml-2 font-black text-white hover:text-[#3ddc84] transition-colors"
            >
              Sign Up
            </button>
          </p>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Body */}
      <div className="relative w-full max-w-md bg-[#1a1d23] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl animate-in zoom-in slide-in-from-bottom-10 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all z-10"
        >
          <X size={20} />
        </button>

        {type === 'forgot' && (
          <button 
            onClick={() => setType('login')}
            className="absolute top-6 left-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all z-10"
          >
            <ArrowLeft size={20} />
          </button>
        )}

        <div className="p-10 pt-12">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-1.5 mb-4">
              <span className="text-3xl font-black italic tracking-tighter text-[#3ddc84]">Javal Casino</span>
              <span className="text-xs font-black text-gray-600 bg-white/5 px-2 py-0.5 rounded-md uppercase tracking-tighter">PRO</span>
            </div>
            {renderHeader()}
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {type === 'signup' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username" 
                  className="w-full bg-[#121418] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#3ddc84]/30 focus:border-[#3ddc84]/50 transition-all text-white placeholder:text-gray-600 font-bold"
                />
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-[#121418] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#3ddc84]/30 focus:border-[#3ddc84]/50 transition-all text-white placeholder:text-gray-600 font-bold"
              />
            </div>

            {type !== 'forgot' && (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Password" 
                  className="w-full bg-[#121418] border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#3ddc84]/30 focus:border-[#3ddc84]/50 transition-all text-white placeholder:text-gray-600 font-bold"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            )}

            {type === 'login' && (
              <div className="text-right">
                <button 
                  type="button"
                  onClick={() => setType('forgot')}
                  className="text-xs font-bold text-[#3ddc84] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-[#3ddc84] text-black font-black py-4 rounded-2xl shadow-xl shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-tighter mt-6"
            >
              {type === 'login' ? 'Login' : type === 'signup' ? 'Get Started' : 'Reset Password'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5">
            {renderFooter()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModals;
