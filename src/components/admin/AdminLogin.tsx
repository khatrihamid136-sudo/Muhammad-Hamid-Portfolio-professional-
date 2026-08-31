import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck, ArrowLeft, KeyRound } from 'lucide-react';

interface AdminLoginProps {
  onLogin: (password: string) => boolean;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBackToSite }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const success = onLogin(password);
      if (!success) {
        setError('Incorrect administrator password. (Default is admin123)');
        setLoading(false);
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Back link */}
        <div>
          <button
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6F6B63] hover:text-[#171717] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </button>
        </div>

        {/* Card */}
        <div className="p-8 rounded-3xl bg-white border border-[#E5E0D7] shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] flex items-center justify-center text-[#B59A6A] mx-auto shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <h2 className="font-display text-2xl font-bold text-[#171717] tracking-tight">
              Portfolio Admin Portal
            </h2>

            <p className="text-xs text-[#6F6B63]">
              Manage Muhammad Hamid's projects, categories, services, and live content.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-semibold text-[#171717] uppercase tracking-wider block"
              >
                Admin Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6F6B63]">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter administrator password..."
                  required
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] placeholder-[#6F6B63]/60 text-sm focus:outline-none focus:border-[#B59A6A] focus:ring-1 focus:ring-[#B59A6A]/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#6F6B63] hover:text-[#171717]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 text-xs font-medium">
                {error}
              </div>
            )}

            <button
              id="admin-login-submit"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-sm hover:bg-[#262626] transition-all shadow-md active:scale-[0.98] cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In to Admin Dashboard'}
            </button>
          </form>

          {/* Helper info */}
          <div className="pt-4 border-t border-[#E5E0D7] text-center space-y-1">
            <p className="text-[11px] text-[#6F6B63]">
              Default password: <span className="font-mono text-[#171717] font-bold">admin123</span>
            </p>
            <p className="text-[10px] text-[#6F6B63]/80">
              All modifications are persisted securely in your browser's local storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
