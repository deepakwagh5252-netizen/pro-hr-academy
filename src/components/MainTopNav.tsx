import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_NAME, COURSE_TITLE, SUBTITLE, ADMIN_EMAIL } from '../constants/brand';
import { CurrencyToggle } from './CurrencyToggle';
import { User } from '../types/hrbp';
import {
  Menu,
  X,
  Shield,
  LogOut,
  User as UserIcon,
  LogIn,
  Sparkles,
  BookOpen,
  DollarSign,
  Award,
  Download,
  MessageSquare,
  FileText,
} from 'lucide-react';

export type VisitorTab =
  | 'manifesto'
  | 'fees'
  | 'knowledge'
  | 'certification'
  | 'downloads'
  | 'feedback';

interface MainTopNavProps {
  activeTab: VisitorTab;
  onSelectTab: (tab: VisitorTab) => void;
  currentUser: User | null;
  onLogout: () => void;
  onOpenLogin?: () => void;
}

interface NavItem {
  id: VisitorTab;
  label: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'manifesto', label: 'Manifesto', icon: FileText },
  { id: 'fees', label: 'Fees Structure', icon: DollarSign },
  { id: 'knowledge', label: 'Knowledge Bank', icon: BookOpen },
  { id: 'certification', label: 'Certification & Exam', icon: Award },
  { id: 'downloads', label: 'Downloads & Links', icon: Download },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
];

export const MainTopNav: React.FC<MainTopNavProps> = ({
  activeTab,
  onSelectTab,
  currentUser,
  onLogout,
  onOpenLogin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isAdmin =
    Boolean(currentUser?.email && currentUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[70px] sm:h-20 gap-3 py-2 sm:py-0">
          {/* Brand Logo / Home */}
          <div className="flex items-center shrink-0 pr-3 sm:pr-6 border-r-0 md:border-r border-slate-200/80 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => onSelectTab('manifesto')}
              className="flex items-center gap-3 text-left group focus:outline-hidden py-1"
              title="Return to Manifesto"
            >
              {/* Executive Geometric Mark */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 dark:from-indigo-900 dark:via-indigo-950 dark:to-slate-900 border border-indigo-400/30 flex items-center justify-center shadow-md group-hover:scale-105 transition-all shrink-0">
                <span className="font-black text-sm sm:text-base tracking-tight text-amber-400">
                  PH
                </span>
              </div>
              {/* Prominent Wordmark and Subtitle */}
              <div className="flex flex-col justify-center leading-none">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                    {BRAND_NAME}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 uppercase">
                    ACADEMY
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 tracking-normal">
                  {SUBTITLE}
                </p>
              </div>
            </button>
          </div>

          {/* Desktop 6 Tabs Navigation (Centered / Prominent) */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap focus:outline-hidden ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/50 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Medium Desktop Compact View (lg:flex, xl:hidden) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Currency Toggle */}
            <CurrencyToggle />

            {/* Admin Badge/Link (Only visible if admin logged in) */}
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg bg-red-600/10 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-900/50 hover:bg-red-600/20 transition-colors"
                title="Admin Command Center"
              >
                <Shield className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}

            {/* User Account or Login CTA */}
            {currentUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-hidden"
                  aria-expanded={userDropdownOpen}
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-800 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="hidden md:block text-left text-xs leading-tight pr-1">
                    <p className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[100px]">
                      {currentUser.name || 'Learner'}
                    </p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                      {currentUser.is_active ? 'Active Member' : 'Enrolled'}
                    </p>
                  </div>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 text-xs">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white truncate">
                        {currentUser.name || 'PRO HR Learner'}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 truncate">
                        {currentUser.email}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <span
                          className={`inline-block w-2 h-2 rounded-full ${
                            currentUser.is_active ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          {currentUser.is_active ? 'Full Access Granted' : 'Pending Approval'}
                        </span>
                      </div>
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Shield className="w-4 h-4 text-red-500" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs transition-all hover:scale-[1.02]"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (6 Tabs in exact order) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-5 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Currency: <CurrencyToggle />
            </div>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold text-red-600 dark:text-red-400 flex items-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
