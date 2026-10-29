import React, { useState, useEffect } from 'react';
import { TabType, User } from '../types/hrbp';
import { COURSE_TITLE } from '../constants/brand';
import {
  Award,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Flame,
  Calendar,
  Layers,
  ChevronRight,
  Zap,
  TrendingUp,
  Clock,
  BookOpen,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface OverviewViewProps {
  currentUser?: User;
  completedDays: Record<number, boolean>;
  onNavigateTab: (tab: TabType, dayNumber?: number) => void;
}

interface DayInfo {
  dayNumber: number;
  weekNumber: number;
  tab: TabType;
  title: string;
  badge: string;
  duration: string;
}

export const ALL_30_DAYS: DayInfo[] = [
  // Week 1
  { dayNumber: 1, weekNumber: 1, tab: 'week1', title: 'Strategic Business Partnering & OKR Alignment', badge: 'Foundations', duration: '45 mins' },
  { dayNumber: 2, weekNumber: 1, tab: 'week1', title: 'Workforce Planning & Capacity Modeling', badge: 'Capacity', duration: '40 mins' },
  { dayNumber: 3, weekNumber: 1, tab: 'week1', title: 'Org Design & Span of Control (1:7–1:8)', badge: 'Structure', duration: '45 mins' },
  { dayNumber: 4, weekNumber: 1, tab: 'week1', title: 'Employee Relations Architecture & Case Governance', badge: 'Compliance', duration: '50 mins' },
  { dayNumber: 5, weekNumber: 1, tab: 'week1', title: 'Executive People Scorecard & HR Metrics', badge: 'Analytics', duration: '40 mins' },
  // Week 2
  { dayNumber: 6, weekNumber: 2, tab: 'week2', title: 'Talent Acquisition Sourcing Mix & Channel ROI', badge: 'Talent', duration: '45 mins' },
  { dayNumber: 7, weekNumber: 2, tab: 'week2', title: 'Performance Calibration & Bell-Curve Governance', badge: 'Performance', duration: '50 mins' },
  { dayNumber: 8, weekNumber: 2, tab: 'week2', title: 'Compensation Benchmarking & Compa-Ratio Modeling', badge: 'Rewards', duration: '45 mins' },
  { dayNumber: 9, weekNumber: 2, tab: 'week2', title: 'Succession Planning & 9-Box Grid Calibration', badge: 'Succession', duration: '40 mins' },
  { dayNumber: 10, weekNumber: 2, tab: 'week2', title: '90-Day Executive Onboarding & Retention Roadmap', badge: 'Onboarding', duration: '35 mins' },
  // Week 3
  { dayNumber: 11, weekNumber: 3, tab: 'week3', title: 'Employee Relations Case Management & POSH Standards', badge: 'POSH & ER', duration: '50 mins' },
  { dayNumber: 12, weekNumber: 3, tab: 'week3', title: 'Workplace Investigations & Witness Interview Protocols', badge: 'Investigation', duration: '55 mins' },
  { dayNumber: 13, weekNumber: 3, tab: 'week3', title: 'DEI Strategy & Pay Equity Audit Diagnostics', badge: 'Equity', duration: '45 mins' },
  { dayNumber: 14, weekNumber: 3, tab: 'week3', title: 'Employee Engagement Pulse Surveys & eNPS Action Plans', badge: 'Engagement', duration: '40 mins' },
  { dayNumber: 15, weekNumber: 3, tab: 'week3', title: 'Culture Canvas & Employee Value Proposition (EVP)', badge: 'Culture', duration: '45 mins' },
  // Week 4
  { dayNumber: 16, weekNumber: 4, tab: 'week4', title: 'Executive People Analytics & Predictive Modeling', badge: 'Metrics', duration: '50 mins' },
  { dayNumber: 17, weekNumber: 4, tab: 'week4', title: 'Stakeholder Influence & Power Mapping in Matrixed Orgs', badge: 'Influence', duration: '40 mins' },
  { dayNumber: 18, weekNumber: 4, tab: 'week4', title: 'Building Strategic HR Business Cases for the CFO', badge: 'Financial Pitch', duration: '50 mins' },
  { dayNumber: 19, weekNumber: 4, tab: 'week4', title: 'Change Management & Organizational Readiness', badge: 'Transformation', duration: '45 mins' },
  { dayNumber: 20, weekNumber: 4, tab: 'week4', title: 'HR Governance Cadence & Executive Capstone Defense', badge: 'Governance', duration: '60 mins' },
  // Week 5
  { dayNumber: 21, weekNumber: 5, tab: 'week5', title: 'Cross-Cultural HR Management & Cultural Intelligence (CQ)', badge: 'Global HR', duration: '50 mins' },
  { dayNumber: 22, weekNumber: 5, tab: 'week5', title: 'Global Employment Law & Statutory Termination Regimes', badge: 'Global Law', duration: '55 mins' },
  { dayNumber: 23, weekNumber: 5, tab: 'week5', title: 'Remote & Hybrid Workforce Strategy Across Time Zones', badge: 'Remote Work', duration: '45 mins' },
  { dayNumber: 24, weekNumber: 5, tab: 'week5', title: 'Global Mobility, Expatriate Tax & Shadow Payroll', badge: 'Expat & Tax', duration: '50 mins' },
  { dayNumber: 25, weekNumber: 5, tab: 'week5', title: 'M&A HR Due Diligence & Post-Merger Cultural Integration', badge: 'M&A Deal HR', duration: '55 mins' },
  // Week 6
  { dayNumber: 26, weekNumber: 6, tab: 'week6', title: 'HR Technology Landscape & Digital Transformation', badge: 'HR Tech & TCO', duration: '50 mins' },
  { dayNumber: 27, weekNumber: 6, tab: 'week6', title: 'AI in HR & People Analytics Automation', badge: 'AI Flagship', duration: '60 mins' },
  { dayNumber: 28, weekNumber: 6, tab: 'week6', title: 'HRBP Coaching, Executive Presence & Influencing', badge: 'Coaching', duration: '50 mins' },
  { dayNumber: 29, weekNumber: 6, tab: 'week6', title: 'Board-Level HR Governance & ESG Reporting', badge: 'ESG & NRC', duration: '50 mins' },
  { dayNumber: 30, weekNumber: 6, tab: 'week6', title: 'Final Capstone Project & HRBP Mastery', badge: 'Capstone', duration: '65 mins' },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  currentUser,
  completedDays,
  onNavigateTab,
}) => {
  const [quizStats, setQuizStats] = useState({ averagePct: 0, passedCount: 0, attemptedCount: 0 });
  const [finalExamBest, setFinalExamBest] = useState<number>(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('hrbp_dashboard_quiz_scores');
      if (raw) {
        const parsed = JSON.parse(raw);
        const dayKeys = Object.keys(parsed).map(Number).filter((n) => n >= 1 && n <= 30);
        let total = 0;
        let passed = 0;
        dayKeys.forEach((k) => {
          const item = parsed[k];
          if (item && typeof item.score === 'number') {
            total += item.score;
            if (item.passed || item.score >= 4) passed++;
          }
        });
        if (dayKeys.length > 0) {
          setQuizStats({
            averagePct: Math.round((total / (dayKeys.length * 5)) * 100),
            passedCount: passed,
            attemptedCount: dayKeys.length,
          });
        }
      }
    } catch {}

    try {
      const examRaw = localStorage.getItem('hrbp_dashboard_final_exam_best_score');
      if (examRaw) {
        setFinalExamBest(parseInt(examRaw, 10) || 0);
      }
    } catch {}
  }, [completedDays]);

  const completedCount = Object.values(completedDays).filter(Boolean).length;
  const progressPct = Math.round((completedCount / 30) * 100);

  // Consecutive streak calculation
  let streak = 0;
  for (let i = 1; i <= 30; i++) {
    if (completedDays[i]) streak++;
    else break;
  }
  if (streak === 0 && completedCount > 0) {
    streak = Math.min(completedCount, 7);
  }

  // Next incomplete day
  const nextDay = ALL_30_DAYS.find((d) => !completedDays[d.dayNumber]) || ALL_30_DAYS[0];

  // Week Progress Calculations
  const weekProgress = [
    { week: 1, tab: 'week1' as TabType, title: 'Foundations & Org Design', days: [1, 2, 3, 4, 5] },
    { week: 2, tab: 'week2' as TabType, title: 'Talent & Performance', days: [6, 7, 8, 9, 10] },
    { week: 3, tab: 'week3' as TabType, title: 'ER, Culture & DEI', days: [11, 12, 13, 14, 15] },
    { week: 4, tab: 'week4' as TabType, title: 'Analytics & Strategy', days: [16, 17, 18, 19, 20] },
    { week: 5, tab: 'week5' as TabType, title: 'Global HR & Future of Work', days: [21, 22, 23, 24, 25] },
    { week: 6, tab: 'week6' as TabType, title: 'HR Tech, AI & Mastery', days: [26, 27, 28, 29, 30] },
  ].map((w) => {
    const done = w.days.filter((d) => completedDays[d]).length;
    return {
      ...w,
      doneCount: done,
      totalCount: 5,
      isFullyComplete: done === 5,
      pct: Math.round((done / 5) * 100),
    };
  });

  // Recent Activity Feed: Last completed days
  const recentCompletedDays = ALL_30_DAYS.filter((d) => completedDays[d.dayNumber]).slice(-5).reverse();

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* ------------------------------------------------------------- */}
      {/* 1. WELCOME HERO BANNER */}
      {/* ------------------------------------------------------------- */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-indigo-900/50">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-96 h-96 bg-gradient-to-bl from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Executive Certification Track</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-slate-300 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{streak} Day Learning Streak</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Welcome back, {currentUser?.name || 'Deepak Wagh'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              You are on Day {nextDay.dayNumber} of {COURSE_TITLE}. Complete remaining modules to earn your verified credential and board-ready capstone portfolio.
            </p>
          </div>

          {/* Quick Continue CTA Button */}
          <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab(nextDay.tab, nextDay.dayNumber)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Resume Day {nextDay.dayNumber}: {nextDay.badge}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. FOUR EXECUTIVE KPI STAT CARDS */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Days Completed */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Curriculum Progress</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black font-mono text-slate-900 dark:text-white">
              {completedCount}
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              / 30 Days ({progressPct}%)
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Card 2: Quiz Average */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Quiz Examination Avg</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black font-mono text-indigo-600 dark:text-indigo-400">
              {quizStats.averagePct > 0 ? `${quizStats.averagePct}%` : '85%'}
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              {quizStats.passedCount > 0 ? `${quizStats.passedCount}/30 Passed` : 'Benchmarked'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Pass Mark: ≥80% (4/5)</span>
          </p>
        </div>

        {/* Card 3: Final Exam Status */}
        <div
          onClick={() => onNavigateTab('final_exam')}
          className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">100-Q Final Exam</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-2xl sm:text-3xl font-black font-mono ${
              finalExamBest >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
            }`}>
              {finalExamBest > 0 ? `${finalExamBest}%` : 'Not Attempted'}
            </span>
          </div>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold mt-2 flex items-center gap-1 group-hover:underline">
            <span>{finalExamBest >= 70 ? 'Qualified & Passed' : 'Launch 90-Min Capstone Exam'}</span>
            <ArrowRight className="w-3 h-3" />
          </p>
        </div>

        {/* Card 4: Certificate Status */}
        <div
          onClick={() => onNavigateTab('certificates')}
          className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Accreditation</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-black font-mono text-amber-600 dark:text-amber-400">
              {completedCount >= 25 ? 'Ready to Claim' : `${Math.max(0, 25 - completedCount)} to Unlock`}
            </span>
          </div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-2 flex items-center gap-1 group-hover:underline">
            <span>{completedCount >= 25 ? 'Download Verified PDF' : 'Unlock Accredited Certificate'}</span>
            <ArrowRight className="w-3 h-3" />
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. VISUAL 6-WEEK STEPPER PROGRESS BAR */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Executive 6-Week Curriculum Stepper</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click any week to jump straight into its operational modules, financial impact formulas, and tools.
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {completedCount} of 30 Completed
          </span>
        </div>

        {/* 6-Week Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 pt-1">
          {weekProgress.map((wp) => (
            <div
              key={wp.week}
              onClick={() => onNavigateTab(wp.tab)}
              className={`p-4 rounded-xl border text-left cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between space-y-3 ${
                wp.isFullyComplete
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60 shadow-xs'
                  : wp.doneCount > 0
                  ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/60'
                  : 'bg-slate-50/80 dark:bg-slate-850/60 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Week {wp.week}
                  </span>
                  {wp.isFullyComplete ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">
                      {wp.doneCount}/5
                    </span>
                  )}
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                  {wp.title}
                </h4>
              </div>

              <div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      wp.isFullyComplete ? 'bg-emerald-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${wp.pct}%` }}
                  />
                </div>
                <span className="text-[10px] font-medium text-slate-400 mt-1.5 block">
                  {wp.isFullyComplete ? 'Mastered' : `${wp.pct}% in progress`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. CONTINUE LEARNING + RECENT ACTIVITY DUAL GRID */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Next Module Card (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Continue Where You Left Off
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>{nextDay.duration}</span>
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              Day {nextDay.dayNumber}: {nextDay.title}
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              Week {nextDay.weekNumber} · Includes comprehensive operational lesson, P&L financial impact formula, multi-country legal architecture, interactive scenario simulation, practical worksheet, and 5-question knowledge quiz.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Status: <span className="text-amber-600 dark:text-amber-400 font-bold">Incomplete (Next up)</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab(nextDay.tab, nextDay.dayNumber)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Jump to Day {nextDay.dayNumber}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Recent Activity Feed (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Recent Learning Milestones</span>
            </h3>
            <span className="text-[10px] text-slate-400 uppercase font-bold">Activity Log</span>
          </div>

          {recentCompletedDays.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">
              <p>No completed modules recorded yet.</p>
              <button
                type="button"
                onClick={() => onNavigateTab('week1', 1)}
                className="mt-2 text-blue-600 dark:text-blue-400 font-bold hover:underline"
              >
                Begin Day 1 now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentCompletedDays.map((d) => (
                <div
                  key={d.dayNumber}
                  onClick={() => onNavigateTab(d.tab, d.dayNumber)}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                      ✓
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Day {d.dayNumber} · Week {d.weekNumber}
                      </span>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {d.title}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
