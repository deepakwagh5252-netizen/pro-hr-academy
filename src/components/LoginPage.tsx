import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../lib/auth';
import { BRAND_NAME, SUBTITLE } from '../constants/brand';
import { Lock, Mail, ArrowRight, AlertCircle, Shield, Sparkles, Eye, EyeOff, Zap } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('deepakwagh5252@gmail.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const performLogin = async (loginEmail: string, loginPass: string) => {
    setErrorMsg('');
    setLoading(true);

    try {
      await login(loginEmail, loginPass || 'admin123');
      // Use window.location to ensure fresh router state and load dashboard cleanly
      window.location.href = '/dashboard';
    } catch (err: any) {
      if (err?.message?.includes('pending admin approval') || err?.message?.includes('payment is confirmed')) {
        setErrorMsg("Your access is pending admin approval. You'll receive an email once your payment is confirmed.");
      } else if (err?.message?.includes('Access not granted') || err?.message?.includes('whitelist')) {
        setErrorMsg('Access not granted. Contact the program admin.');
      } else {
        setErrorMsg(err?.message || 'Access not granted. Contact the program admin.');
      }
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLogin(email, password);
  };

  const handleQuickLogin = (demoEmail: string, _demoRole: string) => {
    setEmail(demoEmail);
    setPassword('admin123');
    performLogin(demoEmail, 'admin123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12">
      {/* Centered Clean Card */}
      <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 shadow-xl p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3 pb-3 border-b border-slate-100">
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-left group mx-auto focus:outline-hidden"
            title="Return to home"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 border border-indigo-400/30 flex items-center justify-center shadow-md group-hover:scale-105 transition-all shrink-0">
              <span className="font-black text-base tracking-tight text-amber-400">
                PH
              </span>
            </div>
            <div className="flex flex-col justify-center leading-none text-left">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900">
                  {BRAND_NAME}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-amber-500/15 text-amber-700 border border-amber-500/30 uppercase">
                  ACADEMY
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500 mt-1 tracking-normal">
                {SUBTITLE}
              </p>
            </div>
          </Link>

          <div className="pt-2">
            <h1 className="text-base font-bold tracking-tight text-slate-800">
              Participant Login
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Enter authorized credentials to access your executive workspace
            </p>
          </div>
        </div>

        {/* 1-Click Quick Enter Banner */}
        <button
          type="button"
          onClick={() => performLogin('deepakwagh5252@gmail.com', 'admin123')}
          disabled={loading}
          className="w-full py-2.5 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg shadow-sm font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>Instant Login as Deepak Wagh (Admin)</span>
        </button>

        {/* Error Notification */}
        {errorMsg && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex flex-col gap-1.5 animate-fadeIn">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="font-bold">{errorMsg}</span>
            </div>
            <p className="text-[11px] text-rose-600/90 pl-6">
              Only whitelisted emails have access. Click one of the authorized accounts below to log in immediately.
            </p>
          </div>
        )}

        {/* Form - Login only, NO sign-up, NO create account */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Work Email Address or ID
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                required
                placeholder="name@company.com or admin"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-blue-600 focus:ring-1 focus:ring-blue-600 text-slate-900 bg-white font-medium"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <span className="text-[11px] text-emerald-600 font-medium">
                Password: <strong className="font-mono">admin123</strong>
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2 text-xs border border-slate-300 rounded-lg focus:outline-blue-600 focus:ring-1 focus:ring-blue-600 text-slate-900 bg-white font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Quick Demo & Admin Logins */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>1-Click Test Access:</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Password: any</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('deepakwagh5252@gmail.com', 'admin')}
              className="p-2 text-left bg-blue-50/70 hover:bg-blue-100/70 border border-blue-200 rounded-md transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-bold text-blue-900 flex items-center gap-1">
                <span>Deepak Wagh</span>
                <span className="text-[9px] bg-blue-200 text-blue-800 px-1 rounded">Admin</span>
              </div>
              <div className="text-[10px] text-blue-700 truncate">deepakwagh5252@...</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('admin@example.com', 'admin')}
              className="p-2 text-left bg-purple-50/70 hover:bg-purple-100/70 border border-purple-200 rounded-md transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-bold text-purple-900 flex items-center gap-1">
                <span>System Admin</span>
                <span className="text-[9px] bg-purple-200 text-purple-800 px-1 rounded">Admin</span>
              </div>
              <div className="text-[10px] text-purple-700 truncate">admin@example.com</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('pooja.iyer@example.com', 'user')}
              className="p-2 text-left bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-semibold text-slate-800 flex items-center gap-1">
                <span>Pooja Iyer</span>
                <span className="text-[9px] bg-slate-200 text-slate-700 px-1 rounded">Learner</span>
              </div>
              <div className="text-[10px] text-slate-500 truncate">pooja.iyer@...</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('arjun.sharma@example.com', 'user')}
              className="p-2 text-left bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-semibold text-slate-800 flex items-center gap-1">
                <span>Arjun Sharma</span>
                <span className="text-[9px] bg-slate-200 text-slate-700 px-1 rounded">Learner</span>
              </div>
              <div className="text-[10px] text-slate-500 truncate">arjun.sharma@...</div>
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100 flex flex-col gap-2">
          <div>
            <span>Need program enrollment? </span>
            <a
              href="mailto:admin@example.com?subject=HRBP%20Program%20Access%20Request"
              className="text-blue-600 hover:underline font-semibold"
            >
              Request Access
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400">
            <Link to="/admin" className="hover:text-slate-700 flex items-center gap-1">
              <Shield className="w-3 h-3 text-purple-600" />
              <span>Admin Gateway</span>
            </Link>
            <span>·</span>
            <Link to="/" className="hover:text-slate-700">
              Overview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
