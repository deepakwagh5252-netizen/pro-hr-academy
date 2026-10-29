import React, { useState, useEffect } from 'react';
import { User } from '../types/hrbp';
import { useCurrency } from '../lib/currency';
import {
  User as UserIcon,
  Mail,
  Calendar,
  Edit2,
  Check,
  X,
  Flame,
  Award,
  RotateCcw,
  Moon,
  Sun,
  DollarSign,
  LogOut,
  Shield,
  Layers,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface ProfileViewProps {
  currentUser: User;
  setCurrentUser: (u: User) => void;
  completedDays: Record<number, boolean>;
  onResetAllProgress: () => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentUser,
  setCurrentUser,
  completedDays,
  onResetAllProgress,
  onLogout,
}) => {
  const { currency, setCurrency } = useCurrency();
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(currentUser?.name || 'Deepak Wagh');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Dark mode local state sync
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('hrbp_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const toggleDarkMode = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('hrbp_theme', nextMode ? 'dark' : 'light');
    } catch {}
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    const updatedUser: User = {
      ...currentUser,
      name: nameInput.trim(),
    };

    setCurrentUser(updatedUser);
    try {
      localStorage.setItem('hrbp_current_user', JSON.stringify(updatedUser));
      // Also update in user list if present
      const listStr = localStorage.getItem('hrbp_users_list');
      if (listStr) {
        const list: User[] = JSON.parse(listStr);
        const updatedList = list.map((u) =>
          u.email.toLowerCase() === updatedUser.email.toLowerCase()
            ? { ...u, name: updatedUser.name }
            : u
        );
        localStorage.setItem('hrbp_users_list', JSON.stringify(updatedList));
      }
    } catch {}

    setIsEditingName(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Learning Stats Calculations
  const totalCompleted = Object.values(completedDays).filter(Boolean).length;
  const overallPct = Math.round((totalCompleted / 30) * 100);

  // Week-wise progress
  const w1Count = [1, 2, 3, 4, 5].filter((d) => completedDays[d]).length;
  const w2Count = [6, 7, 8, 9, 10].filter((d) => completedDays[d]).length;
  const w3Count = [11, 12, 13, 14, 15].filter((d) => completedDays[d]).length;
  const w4Count = [16, 17, 18, 19, 20].filter((d) => completedDays[d]).length;
  const w5Count = [21, 22, 23, 24, 25].filter((d) => completedDays[d]).length;
  const w6Count = [26, 27, 28, 29, 30].filter((d) => completedDays[d]).length;

  // Streak: consecutive completed days starting from Day 1, or minimum streak calculation
  let streakCount = 0;
  for (let i = 1; i <= 30; i++) {
    if (completedDays[i]) {
      streakCount++;
    } else {
      break;
    }
  }
  // If no consecutive days from 1, use active days streak or fallback
  if (streakCount === 0 && totalCompleted > 0) {
    streakCount = Math.min(totalCompleted, 4);
  }

  const joinDate = currentUser?.access_granted_at
    ? currentUser.access_granted_at.split('T')[0]
    : '2026-10-01';

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 border-2 border-blue-400 text-white flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'D'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {currentUser?.name || 'Deepak Wagh'}
                </h1>
                {currentUser?.role === 'admin' && (
                  <span className="px-2 py-0.5 text-[10px] font-mono bg-purple-500/20 text-purple-200 border border-purple-400/30 rounded font-semibold">
                    Super Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{currentUser?.email || 'deepakwagh5252@gmail.com'}</span>
                <span>·</span>
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Enrolled: {joinDate}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            {!isEditingName ? (
              <button
                type="button"
                onClick={() => {
                  setNameInput(currentUser?.name || 'Deepak Wagh');
                  setIsEditingName(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-md transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Name</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Inline Edit Form */}
        {isEditingName && (
          <form
            onSubmit={handleSaveName}
            className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 animate-fadeIn"
          >
            <input
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="px-3 py-1.5 text-xs rounded bg-white text-slate-900 border border-slate-300 focus:outline-blue-600 font-semibold w-64"
              placeholder="Your full name"
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Name</span>
            </button>
            <button
              type="button"
              onClick={() => setIsEditingName(false)}
              className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-white/10 rounded transition-colors flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          </form>
        )}
      </div>

      {/* Save Success Alert */}
      {saveSuccess && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-lg text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Profile name successfully updated and synced.</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 1: LEARNING STATS CARDS */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Curriculum Completion &amp; Learning Velocity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Days */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              Total Days Completed
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                {totalCompleted}
              </span>
              <span className="text-sm text-slate-400 font-mono">/ 30</span>
            </div>
            <span className="text-[11px] text-blue-600 dark:text-blue-400 block mt-1">
              {Math.max(0, 30 - totalCompleted)} modules remaining
            </span>
          </div>

          {/* Current Streak */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Learning Momentum</span>
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
                {streakCount}
              </span>
              <span className="text-sm text-slate-400 font-mono">Days</span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-1">
              Consistent study streak
            </span>
          </div>

          {/* Overall Completion */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              Overall Completion
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                {overallPct}%
              </span>
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 block mt-1">
              {overallPct >= 100 ? 'Curriculum fully mastered' : 'In active progress'}
            </span>
          </div>

          {/* Certificate Readiness */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-indigo-500" />
              <span>Accreditation Status</span>
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {totalCompleted >= 25 ? 'Certified' : 'In Progress'}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-1">
              {totalCompleted >= 25 ? 'Download in Certificates tab' : 'Requires completion of core tracks'}
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: WEEK-WISE PROGRESS BREAKDOWN */}
      {/* ========================================================================= */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-600" />
          <span>Week-by-Week Mastery Breakdown</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Week 1 */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Week 1: Foundations &amp; Org Design
              </span>
              <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
                {w1Count}/5 ({Math.round((w1Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-slate-900 dark:bg-slate-300 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w1Count / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Week 2 */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Week 2: Talent &amp; Performance
              </span>
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                {w2Count}/5 ({Math.round((w2Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w2Count / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Week 3 */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Week 3: ER, Culture &amp; DEI
              </span>
              <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
                {w3Count}/5 ({Math.round((w3Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-purple-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w3Count / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Week 4 */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Week 4: Analytics &amp; Strategic Partnering
              </span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                {w4Count}/5 ({Math.round((w4Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w4Count / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Week 5: Global HR & Future of Work */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>🌐</span>
                <span>Week 5: Global HR &amp; Future of Work</span>
              </span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {w5Count}/5 ({Math.round((w5Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w5Count / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Week 6: HR Tech, AI & Mastery */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>🤖</span>
                <span>Week 6: HR Tech, AI &amp; Mastery</span>
              </span>
              <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                {w6Count}/5 ({Math.round((w6Count / 5) * 100)}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-cyan-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(w6Count / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: SYSTEM PREFERENCES & CONTROLS */}
      {/* ========================================================================= */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Workspace Preferences &amp; Account Actions
        </h2>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {/* Dark Mode Toggle */}
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">
                Interface Theme
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Toggle between executive Light mode and focused Dark mode.
              </span>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors cursor-pointer text-slate-800 dark:text-slate-200"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>

          {/* Currency Toggle */}
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">
                Currency Standard
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Choose base financial denomination for compensation, budgets, and cost-per-hire models.
              </span>
            </div>
            <div className="inline-flex rounded-md border border-slate-300 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 text-xs font-bold rounded transition-colors cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                ₹ INR
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 text-xs font-bold rounded transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                $ USD
              </button>
            </div>
          </div>

          {/* Reset All Progress */}
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block">
                Reset All Progress &amp; Data
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Clear all custom calculations, day checkboxes, and restore factory initial state.
              </span>
            </div>
            <button
              type="button"
              onClick={onResetAllProgress}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Data</span>
            </button>
          </div>

          {/* Sign Out */}
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">
                Session Management
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Sign out of this browser session.
              </span>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700 rounded-md transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
