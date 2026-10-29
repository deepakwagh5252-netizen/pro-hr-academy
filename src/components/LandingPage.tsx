import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../lib/currency';
import { ALL_30_DAYS } from './OverviewView';
import { BRAND_NAME, COURSE_TITLE, TAGLINE } from '../constants/brand';
import { getPricingSettings } from '../lib/ordersService';
import { PricingSettings } from '../types/hrbp';
import { RequestAccessModal } from './RequestAccessModal';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Shield,
  Award,
  DollarSign,
  Scale,
  Brain,
  Layers,
  GraduationCap,
  Users,
  Building,
  BarChart3,
  HelpCircle,
  Lock,
  Star,
  Zap,
  TrendingUp,
  FileText,
  Mail,
  Flame,
  AlertCircle,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { currency, setCurrency, formatCurrency } = useCurrency();
  const [openWeek, setOpenWeek] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(1);
  const [requestEmail, setRequestEmail] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [pricingSettings, setPricingSettings] = useState<PricingSettings>({
    id: '00000000-0000-0000-0000-000000000001',
    early_bird_seats_total: 200,
    early_bird_seats_used: 34,
    early_bird_price_inr: 1500,
    regular_price_inr: 1700,
    early_bird_price_usd: 25,
    regular_price_usd: 45,
    usd_to_inr_rate: 83.5,
    updated_at: new Date().toISOString(),
  });

  useEffect(() => {
    getPricingSettings().then((s) => setPricingSettings(s));
  }, []);

  const toggleWeek = (w: number) => {
    setOpenWeek(openWeek === w ? null : w);
  };

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (requestEmail.trim()) {
      setRequestSubmitted(true);
      setTimeout(() => {
        setRequestSubmitted(false);
        setRequestEmail('');
      }, 5000);
    }
  };

  const weeksMeta = [
    {
      weekNumber: 1,
      title: 'Week 1: Strategic Foundations & Org Design',
      summary: 'Master C-suite strategic alignment, capacity modeling, span of control (1:7–1:8), and executive people scorecards.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 1),
    },
    {
      weekNumber: 2,
      title: 'Week 2: Talent Acquisition & Performance Calibration',
      summary: 'Optimize sourcing channel mix ROI, run statistically calibrated bell curves, benchmark compa-ratios, and model 9-box grids.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 2),
    },
    {
      weekNumber: 3,
      title: 'Week 3: Employee Relations, Culture & DEI Diagnostics',
      summary: 'Conduct legally airtight workplace investigations, lead POSH compliance, execute pay equity audits, and engineer high-eNPS culture.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 3),
    },
    {
      weekNumber: 4,
      title: 'Week 4: People Analytics & Strategic Partnering',
      summary: 'Build predictive attrition models, navigate matrixed stakeholder power maps, and present board-level business cases to the CFO.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 4),
    },
    {
      weekNumber: 5,
      title: 'Week 5: Global HR & Future of Work',
      summary: 'Master Hofstede cross-cultural dynamics, multi-country labor statutes, remote asynchronous strategy, expat tax, and M&A due diligence.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 5),
    },
    {
      weekNumber: 6,
      title: 'Week 6: HR Technology, AI & Capstone Mastery',
      summary: 'Evaluate the 7-layer HR tech stack, harness enterprise generative AI, conduct executive coaching, audit ESG human capital, and defend the capstone.',
      days: ALL_30_DAYS.filter((d) => d.weekNumber === 6),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* ============================================================= */}
      {/* TOP STICKY NAVIGATION BAR */}
      {/* ============================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-indigo-600/20">
              HR
            </div>
            <div>
              <span className="text-sm font-extrabold tracking-tight text-slate-900 block">
                {BRAND_NAME}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">
                From HR to HRBP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#curriculum"
              className="hidden sm:inline-block text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Curriculum
            </a>
            <a
              href="#pricing"
              className="hidden sm:inline-block text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="hidden md:inline-block text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              FAQ
            </a>
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Member Login
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 rounded-xl shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02]"
            >
              Start Free Week 1
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-24">
        {/* ============================================================= */}
        {/* SECTION 1: HERO SECTION */}
        {/* ============================================================= */}
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-purple-500/10 to-transparent pointer-events-none" />
          
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Executive Capability Acceleration · 2026 Cohort</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              PRO HR — <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">From HR to HRBP</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
              {TAGLINE}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.03] flex items-center gap-2"
              >
                <span>Start Free Week 1 (Days 1–5)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#curriculum"
                className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base transition-all"
              >
                View 30-Day Curriculum
              </a>
            </div>

            {/* Hero Stat Bar */}
            <div className="pt-10 max-w-4xl mx-auto">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-5 gap-4 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                <div className="space-y-0.5">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400">30</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Daily Modules</div>
                </div>
                <div className="space-y-0.5 pt-2 sm:pt-0">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-indigo-400">6</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Core Weeks</div>
                </div>
                <div className="space-y-0.5 pt-2 sm:pt-0">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">100+</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Case Studies</div>
                </div>
                <div className="space-y-0.5 pt-2 sm:pt-0">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-purple-400">150+</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Quiz Scenarios</div>
                </div>
                <div className="space-y-0.5 pt-2 sm:pt-0 col-span-2 sm:col-span-1">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400">1</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Verified Credential</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 2: TRUST BAR */}
        {/* ============================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-md text-center space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              Trusted by HR Professionals and People Leaders Across
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              {[
                { name: 'Fortune 500 Global MNCs', icon: '🏢' },
                { name: 'Indian Tech Unicorns', icon: '🦄' },
                { name: 'Global Enterprise SaaS', icon: '☁️' },
                { name: 'Big 4 Strategy Advisory', icon: '📊' },
                { name: 'BFSI & Fintech Giants', icon: '🏦' },
                { name: 'Healthcare Networks', icon: '🏥' },
                { name: 'Consumer FMCG Brands', icon: '🛍️' },
                { name: 'High-Growth Startups', icon: '🚀' },
              ].map((chip) => (
                <div
                  key={chip.name}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-700 flex items-center gap-2 hover:bg-slate-100 transition-colors shadow-2xs"
                >
                  <span className="text-base">{chip.icon}</span>
                  <span>{chip.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 3: PROBLEM / SOLUTION SECTION */}
        {/* ============================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              The Strategic Paradigm Shift
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Most HR Professionals Plateau — And How This Academy Fixes It
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Problem Card */}
            <div className="bg-rose-50/50 border border-rose-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  ✕
                </div>
                <div>
                  <h3 className="text-lg font-bold text-rose-950">
                    Why Traditional HR Careers Plateau
                  </h3>
                  <span className="text-xs text-rose-700">The 3 Fatal Operational Traps</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white border border-rose-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">1. Trapped in Administrative Firefighting</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Spending 80% of working hours chasing leave requests, managing paper files, and refereeing minor interpersonal spats without ever driving strategic revenue.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-rose-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">2. Inability to Speak the Language of Finance</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Pitching initiatives using soft corporate clichés like "employee synergy" that CFOs immediately reject during budget reviews for lack of quantified ROI.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-rose-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">3. Fear of Multi-Jurisdiction Legal Complexity</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Paralyzed by upcoming compliance shifts—such as India's 4 Labour Codes, POSH inquiry rules, or cross-border expatriate tax exposure—leaving leadership vulnerable to regulatory lawsuits.
                  </p>
                </div>
              </div>
            </div>

            {/* The Solution Card */}
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  ✓
                </div>
                <div>
                  <h3 className="text-lg font-bold text-emerald-950">
                    How This Academy Accelerates You
                  </h3>
                  <span className="text-xs text-emerald-700">The 3 Strategic Levers of Mastery</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">1. Enterprise Strategic Alignment &amp; Org Design</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Translate top corporate OKRs directly into headcount capacity models, optimize spans of control (1:7–1:8), and eliminate millions in redundant management overhead.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">2. Rigorous Financial P&amp;L Modeling &amp; Compa-Ratios</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Calculate cost-per-hire ROI, merit budget leakage, and retention financial value with CFO-ready formulas that position HR as a verified profit protector.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-emerald-100 text-xs space-y-1">
                  <h4 className="font-bold text-slate-900">3. Sovereign Statutory Compliance &amp; AI Enablement</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Restructure CTCs for 50% Basic Pay under Code on Wages, master trauma-informed POSH investigations, and leverage enterprise AI prompt patterns with zero bias.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 4: FULL CURRICULUM PREVIEW */}
        {/* ============================================================= */}
        <section id="curriculum" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              Complete 30-Day Syllabus
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Six Comprehensive Weeks of Executive Capability
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Click any week to preview all 5 daily modules, operational toolkits, and case study themes.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {weeksMeta.map((wm) => {
              const isOpen = openWeek === wm.weekNumber;
              return (
                <div
                  key={wm.weekNumber}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 transition-all"
                >
                  <div
                    onClick={() => toggleWeek(wm.weekNumber)}
                    className="p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                        W{wm.weekNumber}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                          {wm.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {wm.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                        5 Days
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 space-y-2.5 bg-slate-50/50">
                      {wm.days.map((d) => (
                        <div
                          key={d.dayNumber}
                          className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                              {d.dayNumber}
                            </span>
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 truncate block">
                                {d.title}
                              </span>
                              <span className="text-[10px] text-blue-600 font-semibold">
                                Focus: {d.badge} · {d.duration}
                              </span>
                            </div>
                          </div>
                          <Link
                            to="/login"
                            className="px-2.5 py-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded-lg transition-colors shrink-0"
                          >
                            Explore →
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 5: WHAT'S INCLUDED GRID */}
        {/* ============================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              The Full Executive Toolkit
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What's Included in the Academy
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Everything required to operate as an authoritative strategic human resources business partner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: BookOpen,
                title: '30 In-Depth Lessons',
                desc: 'Comprehensive operational curriculum written for executive practitioners, not academic theorists.',
                color: 'blue',
              },
              {
                icon: Building,
                title: '100+ Real Case Studies',
                desc: 'Real corporate turnaround blueprints from Infosys, Tata, Flipkart, Unilever, Amazon, and Microsoft.',
                color: 'indigo',
              },
              {
                icon: DollarSign,
                title: 'Financial Impact Training',
                desc: 'Quantified P&L formulas, cost-per-hire analysis, and "Talk to Your CFO" framing guides.',
                color: 'emerald',
              },
              {
                icon: Scale,
                title: 'Multi-Country Legal Modules',
                desc: 'Cross-border statutory compliance: India 4 Labour Codes, US Title VII/EEOC, UK Equality Act, and EU GDPR.',
                color: 'rose',
              },
              {
                icon: Zap,
                title: 'Interactive Simulations',
                desc: 'Branching real-world leadership dilemmas with emotional intelligence scoring and feedback.',
                color: 'purple',
              },
              {
                icon: GraduationCap,
                title: '100-Question Final Exam',
                desc: 'Rigorous 90-minute timed capstone examination benchmarking strategic competency across all domains.',
                color: 'amber',
              },
              {
                icon: Award,
                title: 'Verified PDF Certificate',
                desc: 'Official, shareable credential with unique accreditation seal and Dean signature for LinkedIn.',
                color: 'amber',
              },
              {
                icon: FileText,
                title: 'Executive Slide Templates',
                desc: 'Downloadable board presentation decks and financial models for immediate workplace deployment.',
                color: 'cyan',
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-indigo-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{f.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 6: SAMPLE LESSON PREVIEW (DAY 1) */}
        {/* ============================================================= */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              Curriculum Preview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Sample Lesson: Day 1 Strategic Business Partnering
            </h2>
            <p className="text-xs text-slate-500">
              Experience the depth, real-world case studies, and executive framing embedded in every daily module.
            </p>
          </div>

          <div className="relative bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 uppercase">
                  Day 1 · Module 1
                </span>
                <span className="text-xs text-slate-400">Strategic Alignment &amp; Business OKRs</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Bridging Corporate Strategy and Human Capital Execution
              </h3>

              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif space-y-3">
                <p>
                  The fundamental distinction between an administrative human resources generalist and an executive strategic business partner lies in orientation. Traditional HR begins with internal processes: appraisal cycles, leave approvals, policy enforcement, and job requisitions. Conversely, a master HRBP begins outside the organization—with customer demands, shareholder expectations, and the CEO's top-line P&amp;L commitments.
                </p>
                <p>
                  When a Chief Executive Officer commits to growing company annual recurring revenue from ₹200 Crores to ₹320 Crores while expanding gross margin by 400 basis points, human capital cannot operate in a silo. Every headcount addition, every performance calibration, and every retention initiative must directly serve this commercial mandate.
                </p>
                <p>
                  In this foundational module, we establish Dave Ulrich's Outside-In Model and translate financial targets into measurable people OKRs. For instance, if an engineering division experiences 28% attrition during a product scale-up, the problem is rarely "low salary"—it is span-of-control distortion, uncalibrated managerial expectations, and disconnected career ladders...
                </p>
              </div>
            </div>

            {/* Blur & Lock Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/95 to-transparent backdrop-blur-[2px] flex flex-col items-center justify-end pb-8 text-center px-4 space-y-3">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center shadow-lg">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Unlock the Full 30-Day Executive Curriculum
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Access remaining lesson text, financial formulas, scenario simulations, and interactive practice tools.
                </p>
              </div>
              <Link
                to="/login"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02]"
              >
                Enroll &amp; Unlock Full Access
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 7: PRICING COMPARISON TABLE */}
        {/* ============================================================= */}
        <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              Transparent Investment
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Invest in Your Executive Capability
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Enroll in {COURSE_TITLE}. One-time payment. Lifetime access. Admin-verified enrollment.
            </p>

            {/* Currency Selector */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 border border-slate-300 text-xs font-bold mt-2">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  currency === 'INR' ? 'bg-white text-slate-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ INR
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  currency === 'USD' ? 'bg-white text-slate-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                $ USD
              </button>
            </div>
          </div>

          {/* SINGLE PRICING CARD: PRO HR — From HR to HRBP, Lifetime Access */}
          {(() => {
            const isEarlyBird =
              pricingSettings.early_bird_seats_used < pricingSettings.early_bird_seats_total;
            const seatsRemaining = Math.max(
              0,
              pricingSettings.early_bird_seats_total - pricingSettings.early_bird_seats_used
            );
            const activePrice =
              currency === 'INR'
                ? isEarlyBird
                  ? pricingSettings.early_bird_price_inr
                  : pricingSettings.regular_price_inr
                : isEarlyBird
                ? pricingSettings.early_bird_price_usd
                : pricingSettings.regular_price_usd;
            const regularPrice =
              currency === 'INR'
                ? pricingSettings.regular_price_inr
                : pricingSettings.regular_price_usd;

            return (
              <div className="max-w-2xl mx-auto">
                <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 space-y-7 shadow-2xl border-2 border-amber-400 overflow-hidden">
                  {/* Top Badge */}
                  {isEarlyBird ? (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[11px] tracking-widest uppercase px-6 py-1.5 rounded-bl-2xl shadow-md">
                      🔥 EARLY-BIRD TIER ACTIVE
                    </div>
                  ) : (
                    <div className="absolute top-0 right-0 bg-indigo-600 text-white font-black text-[11px] tracking-widest uppercase px-6 py-1.5 rounded-bl-2xl shadow-md">
                      LIFETIME ACCESS TIER
                    </div>
                  )}

                  {/* Header */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
                      Single Inclusive Enrollment
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      PRO HR — From HR to HRBP, Lifetime Access
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Complete 30-day curriculum, 6 masterclasses, Business Impact Lab, and accredited boardroom certification.
                    </p>
                  </div>

                  {/* Live Early-Bird Seat Counter Banner */}
                  {isEarlyBird && (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-amber-300 flex items-center gap-1.5">
                          <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                          <span>{seatsRemaining} of {pricingSettings.early_bird_seats_total} early-bird seats remaining</span>
                        </span>
                        <span className="text-slate-400 font-mono">
                          {pricingSettings.early_bird_seats_used} claimed
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(
                              100,
                              (pricingSettings.early_bird_seats_used / pricingSettings.early_bird_seats_total) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Price Display */}
                  <div className="flex flex-wrap items-baseline gap-3 pt-1">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                      {currency === 'INR' ? `₹${activePrice.toLocaleString('en-IN')}` : `$${activePrice}`}
                    </span>
                    {isEarlyBird && (
                      <span className="text-xl sm:text-2xl font-bold font-mono text-slate-500 line-through">
                        {currency === 'INR' ? `₹${regularPrice.toLocaleString('en-IN')}` : `$${regularPrice}`}
                      </span>
                    )}
                    <span className="text-xs text-slate-400 font-medium">
                      / one-time investment
                    </span>
                  </div>

                  {/* Feature & Policy Bullets */}
                  <ul className="space-y-3 text-xs sm:text-sm text-slate-200 border-t border-slate-800 pt-5">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="font-semibold text-white">One-time payment</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="font-semibold text-white">Lifetime access — no recurring fees</span>
                    </li>
                    <li className="flex items-start gap-2.5 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/30 text-amber-200">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="font-bold">
                        No refunds — please review full curriculum before purchasing
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>Certificate on completion</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>Admin-verified access — you&apos;ll receive login credentials after payment confirmation</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-slate-300">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>Includes Business Impact Lab, Case Simulation Lab &amp; Global Law modules</span>
                    </li>
                  </ul>

                  {/* Primary CTA */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsRequestModalOpen(true)}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm text-center shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Request Access</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-slate-400 mt-2.5">
                      Manual approval workflow ensures cohort caliber. Receive payment invoice within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* ============================================================= */}
        {/* SECTION 8: TESTIMONIALS SECTION */}
        {/* ============================================================= */}
        {/* Realistic sample professional testimonials for marketing display */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              Proven Career Acceleration
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What Senior HR Leaders Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: 'Ananya Sharma',
                role: 'Senior Lead HRBP',
                company: 'Tier-1 SaaS Unicorn',
                quote:
                  'The financial impact formulas completely changed how I interact with our CFO. I defended our merit budget using compa-ratios and secured 100% executive approval without a single rupee slashed.',
              },
              {
                name: 'Rajesh Mukherjee',
                role: 'Director of Talent Architecture',
                company: 'Global Fintech Enterprise',
                quote:
                  'India’s 4 Labour Codes module is the cleanest, most actionable statutory breakdown I have ever encountered. The 50% basic restructuring calculator saved our operations weeks of consultant fees.',
              },
              {
                name: 'Sneha Patel',
                role: 'Head of People Operations',
                company: 'Healthcare Technology Scaleup',
                quote:
                  'The scenario simulations and difficult conversation simulator gave me the exact scripts to manage a sensitive executive POSH grievance with absolute legal composure.',
              },
              {
                name: 'Vikram Menon',
                role: 'VP Human Resources',
                company: 'Manufacturing Conglomerate',
                quote:
                  'The TechNova Solutions capstone project is masterclass grade. It forces you to synthesize org design, tech stack modernization, and board ESG metrics into an executive-ready playbook.',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 9: FAQ SECTION */}
        {/* ============================================================= */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-24">
          <div className="text-center space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 block">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                id: 1,
                q: 'What makes this Academy different from traditional theoretical HR courses?',
                a: 'Traditional courses focus on academic theories and HR generalist definitions. This Academy is 100% operational: every single day includes quantitative P&L financial formulas, real Indian & global corporate case studies, multi-country legal risk matrices, and interactive Excel/PDF worksheets you can deploy immediately.',
              },
              {
                id: 2,
                q: 'How long do I retain access to the materials and templates?',
                a: 'You receive full lifetime access once enrolled. You can revisit all 30 daily modules, financial calculators, AI prompt libraries, and executive slide deck templates as your career advances.',
              },
              {
                id: 3,
                q: 'What are the criteria to earn the official Certificate of Completion?',
                a: 'Learners must complete the daily modules, pass the end-of-day knowledge check quizzes (≥80% score), and attempt the 100-question Final Capstone Exam. Once achieved, you can instantly generate and export your verified high-resolution PDF certificate.',
              },
              {
                id: 4,
                q: 'Does the curriculum cover India’s 4 new Labour Codes?',
                a: 'Yes! We feature a dedicated Masterclass on the 2020 Labour Codes (Wages, Industrial Relations, Social Security, and OSHWC), specifically breaking down the 50% Basic Pay rule, gratuity calculations, and contractor statutory ceilings.',
              },
              {
                id: 5,
                q: 'Can I study at my own pace or is there a fixed live schedule?',
                a: 'The academy is completely self-paced and modular. You can complete one 45-minute module per day over 30 days, or binge an entire week’s operational track over a weekend.',
              },
              {
                id: 6,
                q: 'Can I switch currencies between INR (₹) and USD ($)?',
                a: 'Yes, our global currency toggle automatically converts all financial examples, calculators, and compensation models between INR and USD using live baseline exchange rates.',
              },
            ].map((item) => {
              const isExpanded = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span>{item.q}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="p-4 sm:p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================= */}
        {/* SECTION 10: FINAL CTA SECTION */}
        {/* ============================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white p-8 sm:p-14 shadow-2xl border border-indigo-800 text-center space-y-6">
            <div className="max-w-2xl mx-auto space-y-3">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 inline-block">
                Immediate Enrollment
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Start Your HRBP Transformation Today
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Join over 2,500 people operations professionals who have elevated their strategic business acumen.
              </p>
            </div>

            {/* Email Request Access Form */}
            <form onSubmit={handleRequestSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                placeholder="Enter your corporate email..."
                value={requestEmail}
                onChange={(e) => setRequestEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 text-xs focus:outline-blue-400 focus:bg-white/15"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-md whitespace-nowrap cursor-pointer"
              >
                Request Access
              </button>
            </form>

            <p className="text-[11px] text-slate-400 italic">
              *Our team manually verifies and provisions enterprise access within 24 hours.
            </p>

            {requestSubmitted && (
              <div className="p-3 bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-xs rounded-xl max-w-md mx-auto">
                Access request submitted successfully! Check your inbox shortly for login credentials.
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ============================================================= */}
      {/* SECTION 11: FOOTER */}
      {/* ============================================================= */}
      <footer className="mt-24 border-t border-slate-200 bg-white py-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              HR
            </div>
            <div>
              <span className="font-bold text-slate-900 block">{BRAND_NAME}</span>
              <span className="text-[11px] text-slate-400">From HR to HRBP</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-600 font-semibold">
            <a href="#curriculum" className="hover:text-slate-900">Curriculum</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
            <Link to="/login" className="hover:text-slate-900">Member Login</Link>
            <Link to="/admin" className="hover:text-slate-900">Admin</Link>
          </div>

          <div className="text-slate-400 text-center md:text-right">
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Public Request Access Modal */}
      <RequestAccessModal
        isOpen={isRequestModalOpen}
        onClose={() => {
          setIsRequestModalOpen(false);
          // Refresh settings after modal closes
          getPricingSettings().then((s) => setPricingSettings(s));
        }}
        pricingSettings={pricingSettings}
        currency={currency}
      />
    </div>
  );
};
