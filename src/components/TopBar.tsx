import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TabType } from '../types/hrbp';
import { ALL_30_DAYS } from './OverviewView';
import {
  Menu,
  Search,
  Calculator,
  Download,
  RefreshCw,
  Shield,
  ArrowRight,
  ChevronRight,
  Zap,
  CheckCircle2,
  X,
  Compass,
} from 'lucide-react';

interface TopBarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType, dayNumber?: number) => void;
  completedDays: Record<number, boolean>;
  onOpenCalculator: () => void;
  onOpenExport: () => void;
  onResetData: () => void;
  onToggleMobileSidebar: () => void;
  totalCompletedDays: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  setActiveTab,
  completedDays,
  onOpenCalculator,
  onOpenExport,
  onResetData,
  onToggleMobileSidebar,
  totalCompletedDays,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute Breadcrumb
  const getBreadcrumb = () => {
    switch (activeTab) {
      case 'overview':
        return { group: 'Executive Hub', item: '🏠 Overview & Command Center' };
      case 'week1':
        return { group: 'Curriculum', item: 'Week 1: Foundations & Org Design' };
      case 'week2':
        return { group: 'Curriculum', item: 'Week 2: Talent & Performance Calibration' };
      case 'week3':
        return { group: 'Curriculum', item: 'Week 3: ER, Culture & DEI Diagnostics' };
      case 'week4':
        return { group: 'Curriculum', item: 'Week 4: Analytics & Strategic Partnering' };
      case 'week5':
        return { group: 'Curriculum', item: 'Week 5: Global HR & Future of Work' };
      case 'week6':
        return { group: 'Curriculum', item: 'Week 6: HR Tech, AI & Mastery' };
      case 'labour_codes':
        return { group: 'Masterclass', item: "⚖️ India's 4 Labour Codes (2020)" };
      case 'finance':
        return { group: 'Masterclass', item: '💹 Financial Modeling & P&L Acumen' };
      case 'frameworks':
        return { group: 'Masterclass', item: '🧠 Strategic Business Partnering Frameworks' };
      case 'business_impact':
        return { group: 'Masterclass', item: '💼 Business Impact Lab: P&L Value Creation' };
      case 'global_law':
        return { group: 'Masterclass', item: '🌍 Global Employment Law: US, UK & EU' };
      case 'case_lab':
        return { group: 'Masterclass', item: '🎯 Case Simulation Lab: 3 Case Companies' };
      case 'final_exam':
        return { group: 'Certification', item: '🎓 100-Question Capstone Exam' };
      case 'certificates':
        return { group: 'Certification', item: '🏆 Accredited Executive Certificates' };
      case 'resources':
        return { group: 'Resources', item: '📂 Executive Templates, Tools & Decks' };
      case 'profile':
        return { group: 'User Settings', item: '👤 Executive Profile & Learning History' };
      case 'faq':
        return { group: 'Support', item: '❓ Frequently Asked Questions' };
      default:
        return { group: 'PRO HR', item: 'Dashboard' };
    }
  };

  const breadcrumb = getBreadcrumb();

  // Find next incomplete day for "Continue Where You Left Off"
  const nextIncompleteDay =
    ALL_30_DAYS.find((d) => !completedDays[d.dayNumber]) || ALL_30_DAYS[0];

  // Search Results Filtering
  const q = searchQuery.toLowerCase().trim();
  const searchResults = q
    ? ALL_30_DAYS.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.badge.toLowerCase().includes(q) ||
          `day ${d.dayNumber}`.includes(q) ||
          `week ${d.weekNumber}`.includes(q)
      )
    : [];

  const handleSelectSearchResult = (day: (typeof ALL_30_DAYS)[0]) => {
    setActiveTab(day.tab, day.dayNumber);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Left: Mobile Drawer Trigger + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Sidebar Hamburger Toggle */}
            <button
              type="button"
              onClick={onToggleMobileSidebar}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Trail */}
            <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0" aria-label="Breadcrumb">
              <span className="font-semibold text-slate-400 hidden sm:inline">
                {breadcrumb.group}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 hidden sm:inline shrink-0" />
              <span className="font-bold text-slate-900 dark:text-white truncate">
                {breadcrumb.item}
              </span>
            </nav>
          </div>

          {/* Center / Right: Global Search & Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search Box with Instant Jump Dropdown */}
            <div ref={searchRef} className="relative hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search all 30 days & frameworks..."
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  className="w-56 lg:w-72 pl-8 pr-7 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all shadow-2xs"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Search Results Flyout */}
              {isSearchOpen && searchQuery && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50 max-h-80 overflow-y-auto">
                  <div className="p-2 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                    Search Results ({searchResults.length})
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No matching days found for "{searchQuery}"
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {searchResults.map((res) => (
                        <div
                          key={res.dayNumber}
                          onClick={() => handleSelectSearchResult(res)}
                          className="p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer transition-colors flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                              Day {res.dayNumber} · Week {res.weekNumber} ({res.badge})
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-white truncate block">
                              {res.title}
                            </span>
                          </div>
                          {completedDays[res.dayNumber] && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* "Continue Where You Left Off" Quick-Jump Button */}
            <button
              type="button"
              onClick={() => setActiveTab(nextIncompleteDay.tab, nextIncompleteDay.dayNumber)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-800 hover:bg-amber-100/80 rounded-xl transition-all shadow-2xs whitespace-nowrap cursor-pointer"
              title={`Jump to Day ${nextIncompleteDay.dayNumber}: ${nextIncompleteDay.title}`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Resume Day {nextIncompleteDay.dayNumber}</span>
            </button>

            {/* Compa-Ratio Calculator Quick Trigger */}
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors cursor-pointer"
              title="Instant Compa-Ratio Calculator"
            >
              <Calculator className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden lg:inline">Calc</span>
            </button>

            {/* Export & Share Modal Trigger */}
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 rounded-xl shadow-xs transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export &amp; Share</span>
              <span className="sm:hidden">Export</span>
            </button>

            {/* Admin Panel Link */}
            <Link
              to="/admin"
              className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 rounded-xl transition-colors"
              title="Admin Panel"
            >
              <Shield className="w-4 h-4" />
            </Link>

            {/* Reset Workspace Defaults */}
            <button
              type="button"
              onClick={onResetData}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Reset data back to defaults"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
