import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { BRAND_NAME, SUBTITLE } from '../constants/brand';
import { Mail, ArrowRight, AlertCircle, CheckCircle2, Shield, Sparkles, RefreshCw } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });

      if (error) {
        throw error;
      }

      setSentEmail(cleanEmail);
    } catch (err: any) {
      console.error('Magic link sign-in error:', err);
      setErrorMsg(
        err?.message ||
          'Unable to send login link. Please ensure your email is correct or try again in a few moments.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center px-4 py-12 transition-colors">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-left group mx-auto focus:outline-hidden"
            title="Return to home"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 dark:from-indigo-900 dark:via-indigo-950 dark:to-slate-900 border border-indigo-400/30 flex items-center justify-center shadow-md group-hover:scale-105 transition-all shrink-0">
              <span className="font-black text-base tracking-tight text-amber-400">
                PH
              </span>
            </div>
            <div className="flex flex-col justify-center leading-none text-left">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  {BRAND_NAME}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 uppercase">
                  ACADEMY
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 tracking-normal">
                {SUBTITLE}
              </p>
            </div>
          </Link>

          <div className="pt-2">
            <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Participant Sign In
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Secure, passwordless authentication for enrolled cohort members
            </p>
          </div>
        </div>

        {/* State A: Magic Link Successfully Sent */}
        {sentEmail ? (
          <div className="space-y-5 animate-fadeIn">
            <div className="p-5 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-xl text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Check your inbox
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  We've sent a secure login link to{' '}
                  <strong className="text-indigo-600 dark:text-indigo-400 font-bold break-all">
                    {sentEmail}
                  </strong>
                  . It expires in 1 hour.
                </p>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                Click the button or link inside your email to instantly enter your executive dashboard.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSentEmail(null);
                  setEmail('');
                  setErrorMsg('');
                }}
                className="w-full py-2.5 px-4 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Use a different email address</span>
              </button>
            </div>
          </div>
        ) : (
          /* State B: Request Magic Link Form */
          <div className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-lg text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Work Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-indigo-600 focus:ring-1 focus:ring-indigo-600 text-slate-900 dark:text-white bg-white dark:bg-slate-800 font-medium placeholder-slate-400"
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                  Enter your registered email. We will send a secure one-time link. No password required.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="w-full py-2.5 px-4 text-xs font-bold text-white bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending login link...</span>
                  </>
                ) : (
                  <>
                    <span>Send me a login link</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Footer Links */}
        <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
          <div>
            <span>Need program enrollment? </span>
            <Link
              to="/?tab=fees"
              className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
            >
              View Fees &amp; Enroll
            </Link>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400">
            <Link to="/" className="hover:text-slate-700 dark:hover:text-slate-300">
              Academy Overview
            </Link>
            <span>·</span>
            <Link to="/verify" className="hover:text-slate-700 dark:hover:text-slate-300">
              Verify Certificate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
