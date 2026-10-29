import React, { useState, useEffect } from 'react';
import { TabType, User } from '../types/hrbp';
import { CurrencyToggle } from './CurrencyToggle';
import {
  Home,
  BookOpen,
  Scale,
  DollarSign,
  Brain,
  GraduationCap,
  Award,
  FolderDown,
  HelpCircle,
  User as UserIcon,
  Moon,
  Sun,
  LogOut,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Shield,
  CheckCircle2,
  X,
  Sparkles,
  Briefcase,
  Globe,
  Target,
} from 'lucide-react';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  completedDays: Record<number, boolean>;
  currentUser?: User;
  onLogout?: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  completedDays,
  currentUser,
  onLogout,
  isMobileOpen,
  setIsMobileOpen,
  isCollapsed,
  setIsCollapsed,
}) => {
  // Collapsible accordion group states
  const [curriculumOpen, setCurriculumOpen] = useState(true);
  const [masterclassesOpen, setMasterclassesOpen] = useState(true);
  const [certificationOpen, setCertificationOpen] = useState(true);
  const [resourcesOpen, setResourcesOpen] = useState(true);

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('hrbp_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [finalExamScore, setFinalExamScore] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hrbp_dashboard_final_exam_best_score');
      if (saved) setFinalExamScore(parseInt(saved, 10) || 0);
    } catch {}
  }, []);

  const toggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('hrbp_theme', next ? 'dark' : 'light');
    } catch {}
  };

  // Completion counts
  const totalCompleted = Object.values(completedDays).filter(Boolean).length;
  const overallPct = Math.round((totalCompleted / 30) * 100);

  const getWeekStats = (start: number, end: number) => {
    let done = 0;
    for (let i = start; i <= end; i++) {
      if (completedDays[i]) done++;
    }
    return { done, total: 5, isComplete: done === 5 };
  };

  const w1Stats = getWeekStats(1, 5);
  const w2Stats = getWeekStats(6, 10);
  const w3Stats = getWeekStats(11, 15);
  const w4Stats = getWeekStats(16, 20);
  const w5Stats = getWeekStats(21, 25);
  const w6Stats = getWeekStats(26, 30);

  const handleSelectTab = (tab: TabType) => {
    setActiveTab(tab);
    setIsMobileOpen(false);
  };

  const navItemClass = (tab: TabType) => {
    const isActive = activeTab === tab;
    return `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer group select-none ${
      isActive
        ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-900 dark:text-indigo-200 border-l-4 border-indigo-600 dark:border-indigo-400 font-bold shadow-xs'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
    }`;
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Main Sidebar Element */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800 transition-all duration-300 ease-in-out ${
          isMobileOpen
            ? 'translate-x-0 w-72'
            : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-72'}`}
      >
        {/* ========================================================= */}
        {/* TOP: BRAND LOGO & COLLAPSE TOGGLE */}
        {/* ========================================================= */}
        <div className="h-16 px-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div
            onClick={() => handleSelectTab('overview')}
            className="flex items-center gap-2.5 cursor-pointer min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-indigo-600/20 shrink-0">
              HR
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white tracking-tight block truncate">
                  PRO HR
                </span>
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>From HR to HRBP</span>
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse / Expand Toggle Button */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ========================================================= */}
        {/* OVERALL PROGRESS RING CARD (Only when expanded) */}
        {/* ========================================================= */}
        {!isCollapsed && (
          <div className="p-3.5 mx-3 mt-3 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-sm border border-indigo-900/40 shrink-0">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-slate-300">Total Completion</span>
              <span className="text-amber-400 font-mono">{overallPct}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
              <span>{totalCompleted} of 30 Days</span>
              <span className="font-semibold text-slate-300">
                {totalCompleted >= 25 ? '🏆 Certified' : `${30 - totalCompleted} left`}
              </span>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCROLLABLE NAVIGATION GROUPS */}
        {/* ========================================================= */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 no-scrollbar">
          {/* Group 0: Overview */}
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              className={navItemClass('overview')}
              title="Dashboard Overview"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Home className="w-4 h-4 text-blue-600 shrink-0" />
                {!isCollapsed && <span className="truncate">🏠 Overview</span>}
              </div>
            </button>
          </div>

          {/* Group 1: 📚 CURRICULUM */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <button
                type="button"
                onClick={() => setCurriculumOpen(!curriculumOpen)}
                className="w-full flex items-center justify-between px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                <span>📚 Curriculum (6 Weeks)</span>
                {curriculumOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            ) : (
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
            )}

            {(curriculumOpen || isCollapsed) && (
              <div className="space-y-1 pt-0.5">
                {/* Week 1 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week1')}
                  className={navItemClass('week1')}
                  title="Week 1: Foundations"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" />
                    {!isCollapsed && <span className="truncate">W1: Foundations</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w1Stats.done}/5
                    </span>
                  )}
                </button>

                {/* Week 2 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week2')}
                  className={navItemClass('week2')}
                  title="Week 2: Talent & Performance"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">W2: Talent</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w2Stats.done}/5
                    </span>
                  )}
                </button>

                {/* Week 3 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week3')}
                  className={navItemClass('week3')}
                  title="Week 3: ER & Culture"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-purple-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">W3: ER &amp; Culture</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w3Stats.done}/5
                    </span>
                  )}
                </button>

                {/* Week 4 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week4')}
                  className={navItemClass('week4')}
                  title="Week 4: Analytics & Strategy"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">W4: Analytics</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w4Stats.done}/5
                    </span>
                  )}
                </button>

                {/* Week 5 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week5')}
                  className={navItemClass('week5')}
                  title="Week 5: Global HR & Future of Work"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">W5: Global HR</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w5Stats.done}/5
                    </span>
                  )}
                </button>

                {/* Week 6 */}
                <button
                  type="button"
                  onClick={() => handleSelectTab('week6')}
                  className={navItemClass('week6')}
                  title="Week 6: HR Tech, AI & Mastery"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-cyan-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">W6: HR Tech &amp; AI</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {w6Stats.done}/5
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Group 2: 🛠️ MASTERCLASSES */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <button
                type="button"
                onClick={() => setMasterclassesOpen(!masterclassesOpen)}
                className="w-full flex items-center justify-between px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                <span>🛠️ Masterclasses</span>
                {masterclassesOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            ) : (
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
            )}

            {(masterclassesOpen || isCollapsed) && (
              <div className="space-y-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleSelectTab('labour_codes')}
                  className={navItemClass('labour_codes')}
                  title="India's 4 Labour Codes"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Scale className="w-4 h-4 text-rose-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">⚖️ Labour Codes</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('finance')}
                  className={navItemClass('finance')}
                  title="Finance for HRBPs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">💹 Finance</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('frameworks')}
                  className={navItemClass('frameworks')}
                  title="Strategic Frameworks"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Brain className="w-4 h-4 text-violet-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">🧠 Frameworks</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('business_impact')}
                  className={navItemClass('business_impact')}
                  title="Business Impact Lab"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Briefcase className="w-4 h-4 text-amber-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">💼 Business Impact Lab</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('global_law')}
                  className={navItemClass('global_law')}
                  title="Global Employment Law"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Globe className="w-4 h-4 text-blue-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">🌍 Global Employment Law</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('case_lab')}
                  className={navItemClass('case_lab')}
                  title="Case Simulation Lab (4-Week Practical Program)"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Target className="w-4 h-4 text-teal-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">🎯 Case Simulation Lab</span>}
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Group 3: 🎓 CERTIFICATION */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <button
                type="button"
                onClick={() => setCertificationOpen(!certificationOpen)}
                className="w-full flex items-center justify-between px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                <span>🎓 Certification</span>
                {certificationOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            ) : (
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
            )}

            {(certificationOpen || isCollapsed) && (
              <div className="space-y-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleSelectTab('final_exam')}
                  className={navItemClass('final_exam')}
                  title="100-Question Final Capstone Exam"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <GraduationCap className="w-4 h-4 text-amber-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">Final Exam</span>}
                  </div>
                  {!isCollapsed && finalExamScore > 0 && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      {finalExamScore}%
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('certificates')}
                  className={navItemClass('certificates')}
                  title="Executive Certificate of Completion"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    {!isCollapsed && <span className="truncate">Certificates</span>}
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Group 4: 📂 RESOURCES */}
          <div className="space-y-1">
            {!isCollapsed ? (
              <button
                type="button"
                onClick={() => setResourcesOpen(!resourcesOpen)}
                className="w-full flex items-center justify-between px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                <span>📂 Resources</span>
                {resourcesOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            ) : (
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
            )}

            {(resourcesOpen || isCollapsed) && (
              <div className="space-y-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleSelectTab('resources')}
                  className={navItemClass('resources')}
                  title="Executive Templates & Decks"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderDown className="w-4 h-4 text-indigo-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">Templates &amp; Decks</span>}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectTab('faq')}
                  className={navItemClass('faq')}
                  title="Frequently Asked Questions"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <HelpCircle className="w-4 h-4 text-purple-500 shrink-0" />
                    {!isCollapsed && <span className="truncate">FAQ</span>}
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM: USER PROFILE, CONTROLS & LOGOUT */}
        {/* ========================================================= */}
        <div className="border-t border-slate-100 dark:border-slate-800 p-3 bg-slate-50/70 dark:bg-slate-900/90 shrink-0 space-y-2">
          {/* User Profile Tile */}
          <button
            type="button"
            onClick={() => handleSelectTab('profile')}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-left transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
              {currentUser?.name ? currentUser.name[0].toUpperCase() : 'D'}
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {currentUser?.name || 'Deepak Wagh'}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {currentUser?.email || 'deepakwagh5252@gmail.com'}
                </p>
              </div>
            )}
          </button>

          {/* Quick Controls Row */}
          {!isCollapsed ? (
            <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-800">
              <CurrencyToggle />

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                  title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
                >
                  {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                </button>

                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 pt-1 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800"
                title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
