import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TabType } from '../types/hrbp';
import { CurrencyToggle } from './CurrencyToggle';
import { Download, Calculator, CheckCircle2, RefreshCw, Moon, Sun, Shield, LogOut, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenExport: () => void;
  onOpenCalculator: () => void;
  onResetData: () => void;
  completedDaysCount: number;
  totalDays: number;
  userEmail?: string;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenExport,
  onOpenCalculator,
  onResetData,
  completedDaysCount,
  totalDays,
  userEmail,
  onLogout,
}) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('hrbp_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('hrbp_theme', isDarkMode ? 'dark' : 'light');
    } catch {}
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Zone 1: Brand wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              HRBP Capability Platform
            </span>
            <span className="hidden xl:inline-block text-xs text-slate-400 dark:text-slate-500 font-medium border-l border-slate-200 dark:border-slate-700 pl-3">
              4-Week Strategic Architecture
            </span>
          </div>

          {/* Zone 2: Navigation tabs across 4 Weeks + 4 New Hubs */}
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-2xl xl:max-w-3xl">
            <button
              type="button"
              onClick={() => setActiveTab('week1')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week1'
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W1: Foundations
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('week2')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week2'
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold border border-blue-200/60 dark:border-blue-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W2: Talent
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('week3')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week3'
                  ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold border border-purple-200/60 dark:border-purple-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W3: ER &amp; Culture
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('week4')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week4'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold border border-amber-200/60 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W4: Analytics
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('week5')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week5'
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200/60 dark:border-indigo-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W5: Global HR
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('week6')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'week6'
                  ? 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 font-bold border border-cyan-200/60 dark:border-cyan-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              W6: HR Tech &amp; AI
            </button>

            <span className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1 shrink-0" />

            {/* Tab 1: Resources */}
            <button
              type="button"
              onClick={() => setActiveTab('resources')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'resources'
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200/60 dark:border-indigo-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>📚</span>
              <span>Resources</span>
            </button>

            {/* Feature 1: Labour Codes */}
            <button
              type="button"
              onClick={() => setActiveTab('labour_codes')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'labour_codes'
                  ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-bold border border-rose-200/60 dark:border-rose-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>⚖️</span>
              <span>Labour Codes</span>
            </button>

            {/* Feature 2: Finance */}
            <button
              type="button"
              onClick={() => setActiveTab('finance')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'finance'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200/60 dark:border-emerald-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>💹</span>
              <span>Finance</span>
            </button>

            {/* Feature 3: Frameworks */}
            <button
              type="button"
              onClick={() => setActiveTab('frameworks')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'frameworks'
                  ? 'bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 font-bold border border-violet-200/60 dark:border-violet-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>🧠</span>
              <span>Frameworks</span>
            </button>

            {/* Feature: Business Impact Lab */}
            <button
              type="button"
              onClick={() => setActiveTab('business_impact')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'business_impact'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold border border-amber-200/60 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>💼</span>
              <span>Business Impact</span>
            </button>

            {/* Feature 4: Final Exam */}
            <button
              type="button"
              onClick={() => setActiveTab('final_exam')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'final_exam'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold border border-amber-200/60 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>🎓</span>
              <span>Final Exam</span>
            </button>

            {/* Tab 2: Certificates */}
            <button
              type="button"
              onClick={() => setActiveTab('certificates')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'certificates'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold border border-amber-200/60 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>🏆</span>
              <span>Certificates</span>
            </button>

            {/* Tab 3: Profile */}
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200/60 dark:border-emerald-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>👤</span>
              <span>Profile</span>
            </button>

            {/* Tab 4: FAQ */}
            <button
              type="button"
              onClick={() => setActiveTab('faq')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                activeTab === 'faq'
                  ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold border border-purple-200/60 dark:border-purple-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span>❓</span>
              <span>FAQ</span>
            </button>

            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open instant compa-ratio & salary placement tool"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calc</span>
            </button>
          </nav>

          {/* Zone 3: Currency, Dark Mode, Progress & Action */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Currency Toggle */}
            <CurrencyToggle />

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin Link */}
            <Link
              to="/admin"
              className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 rounded-md transition-colors"
              title="Admin Access Panel"
            >
              <Shield className="w-4 h-4" />
            </Link>

            {/* Reset */}
            <button
              type="button"
              onClick={onResetData}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              title="Reset data back to defaults"
              aria-label="Reset workspace"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>

            {/* Export & Share */}
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 rounded-md transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export &amp; Share</span>
              <span className="sm:hidden">Export</span>
            </button>

            {/* User session display & Logout (only when logged in) */}
            {userEmail && (
              <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200 dark:border-slate-800 text-xs">
                <span className="hidden lg:flex items-center gap-1 text-slate-700 dark:text-slate-300 font-medium">
                  <UserIcon className="w-3.5 h-3.5 text-blue-600" />
                  <span className="truncate max-w-[140px]">{userEmail}</span>
                </span>
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                    title="Sign out of HRBP Platform"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Navigation Tabs */}
        <div className="flex lg:hidden items-center gap-1 py-2 overflow-x-auto border-t border-slate-100 dark:border-slate-800 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab('week1')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week1' ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W1: Foundations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('week2')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week2' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W2: Talent
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('week3')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week3' ? 'bg-purple-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W3: ER &amp; Culture
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('week4')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week4' ? 'bg-amber-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W4: Analytics
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('week5')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week5' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W5: Global HR
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('week6')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 cursor-pointer ${
              activeTab === 'week6' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            W6: HR Tech &amp; AI
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('resources')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'resources' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>📚</span>
            <span>Resources</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('labour_codes')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'labour_codes' ? 'bg-rose-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>⚖️</span>
            <span>Labour Codes</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('finance')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'finance' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>💹</span>
            <span>Finance</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('frameworks')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'frameworks' ? 'bg-violet-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>🧠</span>
            <span>Frameworks</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('business_impact')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'business_impact' ? 'bg-amber-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>💼</span>
            <span>Business Impact</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('final_exam')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'final_exam' ? 'bg-amber-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>🎓</span>
            <span>Final Exam</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('certificates')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'certificates' ? 'bg-amber-500 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>🏆</span>
            <span>Certificates</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'profile' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>👤</span>
            <span>Profile</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('faq')}
            className={`px-2 py-1 text-xs font-semibold rounded shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'faq' ? 'bg-purple-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>❓</span>
            <span>FAQ</span>
          </button>
          <button
            type="button"
            onClick={onOpenCalculator}
            className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400 rounded shrink-0 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            🧮 Calc
          </button>
        </div>
      </div>
    </header>
  );
};
