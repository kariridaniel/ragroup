import React, { useState } from 'react';
import { ShieldCheck, Lock, User, AlertCircle, X, Eye, EyeOff, KeyRound, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { loginAdmin, setActiveView } = useShop();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const success = loginAdmin(username.trim(), password);
      setIsLoading(false);
      if (success) {
        setUsername('');
        setPassword('');
        setError(null);
        onClose();
        if (onSuccess) onSuccess();
        setActiveView('admin');
      } else {
        setError('Invalid administrative credentials. Access denied.');
      }
    }, 400);
  };

  const handleFillDemo = () => {
    setUsername('dan');
    setPassword('12345678');
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Outer Card with modern glowing border */}
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#0c1e38] to-[#07162D] rounded-3xl p-7 shadow-2xl border border-blue-500/30 text-white overflow-hidden">
        {/* Decorative background glow elements */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-[#FACC15]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Security Badge */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-blue-400 text-white shadow-lg shadow-blue-500/30 mb-2 border border-blue-300/30">
            <ShieldCheck className="w-8 h-8 text-[#FACC15]" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-[11px] font-semibold text-blue-200 tracking-wider uppercase">
            <Lock className="w-3 h-3 text-[#FACC15]" />
            Restricted Admin Portal
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            RA GROUP Operations
          </h2>
          <p className="text-xs text-slate-300">
            Authorized administrative staff only. Enter credentials to manage inventory, M-Pesa orders, and catalog.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Admin Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                autoFocus
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Secure Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-10 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick autofill helper for the owner */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <span className="flex items-center gap-1 text-slate-400">
              <KeyRound className="w-3.5 h-3.5 text-[#FACC15]" />
              Authorized: <span className="text-slate-200 font-mono">dan</span>
            </span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[#FACC15] hover:text-amber-300 font-medium underline underline-offset-2 transition-colors cursor-pointer"
            >
              Autofill credentials
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 bg-gradient-to-r from-blue-600 via-[#2563EB] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-600/30 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying Access...
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FACC15]" />
                Authenticate & Enter Portal
              </>
            )}
          </button>
        </form>

        {/* Tip / Shortcut Note */}
        <div className="mt-5 pt-4 border-t border-slate-800 text-center text-[11px] text-slate-400">
          Pro-tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700 font-mono text-[10px]">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700 font-mono text-[10px]">Shift</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700 font-mono text-[10px]">A</kbd> anywhere to open this login.
        </div>
      </div>
    </div>
  );
};
