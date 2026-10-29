import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  TrendingUp,
  DollarSign,
  ShieldAlert,
  Zap,
  Target,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  BookOpen,
  Scale,
  Award,
  Sparkles,
  ArrowRight,
  Calculator,
  Sliders,
  Filter,
  Layers,
  Flame,
  Clock,
  Compass,
  Users,
  Building2,
  ChevronRight,
  Lightbulb,
  UserCheck,
  RotateCcw,
  Plus,
  HelpCircle,
  FileText,
  BarChart2,
  PieChart,
} from 'lucide-react';
import {
  hrEvolutionEras,
  launchpadReasons,
  maturityLevels,
  assessmentQuestions,
  uncomfortableTruths,
  hrbpValueAxiom,
  businessTheories,
  valueChainLinks,
  costSavingStrategies,
  CostSavingStrategy,
} from '../data/businessImpactData';
import { SalesAccelerationSection } from './SalesAccelerationSection';
import { ScienceOfHiringSection } from './ScienceOfHiringSection';
import { BoardDeckBuilderSection } from './BoardDeckBuilderSection';
import { ImpactLedgerSection } from './ImpactLedgerSection';
import { useCurrency } from '../lib/currency';

export const BusinessImpactView: React.FC = () => {
  const { currency, formatCurrency } = useCurrency();

  // Section Expansion State
  const [openSections, setOpenSections] = useState<{
    manifesto: boolean;
    theories: boolean;
    strategies: boolean;
    sales: boolean;
    hiringScience: boolean;
    boardDeck: boolean;
    impactLedger: boolean;
  }>({
    manifesto: true,
    theories: true,
    strategies: true,
    sales: true,
    hiringScience: true,
    boardDeck: true,
    impactLedger: true,
  });

  const toggleSection = (
    sec: 'manifesto' | 'theories' | 'strategies' | 'sales' | 'hiringScience' | 'boardDeck' | 'impactLedger'
  ) => {
    setOpenSections((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const expandAllSections = (expand: boolean) => {
    setOpenSections({
      manifesto: expand,
      theories: expand,
      strategies: expand,
      sales: expand,
      hiringScience: expand,
      boardDeck: expand,
      impactLedger: expand,
    });
  };

  // Section 1: Evolution Era Tab
  const [selectedEraIndex, setSelectedEraIndex] = useState<number>(4); // Default to Era 5

  // Section 1: Self-Assessment State (8 questions, scores 1-4)
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, number>>({
    1: 3,
    2: 3,
    3: 2,
    4: 3,
    5: 2,
    6: 3,
    7: 2,
    8: 3,
  });

  const totalAssessmentScore = useMemo(() => {
    return Object.values(assessmentAnswers).reduce((acc, curr) => acc + curr, 0);
  }, [assessmentAnswers]);

  const assessmentMaturityTier = useMemo(() => {
    if (totalAssessmentScore >= 29) {
      return {
        level: 4,
        title: 'Level 4: Human Capital Value Creator',
        badgeColor: 'bg-emerald-500 text-white',
        border: 'border-emerald-500',
        summary:
          'You operate as an executive peer to the CFO and COO. You speak fluent P&L, structure talent investments as EBITDA drivers, and hold direct board credibility.',
        action:
          'Continue mentoring Level 3 partners. Propose human capital agenda items directly to the Board Compensation & Nomination Committee.',
      };
    } else if (totalAssessmentScore >= 23) {
      return {
        level: 3,
        title: 'Level 3: Strategic Business Partner',
        badgeColor: 'bg-indigo-600 text-white',
        border: 'border-indigo-500',
        summary:
          'You are trusted by business leaders and align talent with quarterly OKRs. However, you still occasionally frame proposals in HR jargon rather than net profit.',
        action:
          'Transform your next 3 business proposals into financial models. Quantify voluntary attrition and bench capacity into ₹/$ cost per hour.',
      };
    } else if (totalAssessmentScore >= 15) {
      return {
        level: 2,
        title: 'Level 2: Operational Service Provider',
        badgeColor: 'bg-amber-500 text-white',
        border: 'border-amber-500',
        summary:
          'You solve manager escalations and employee grievances efficiently. However, business leaders perceive you as internal customer support rather than a commercial co-pilot.',
        action:
          'Stop attending meetings without your BU’s gross margin and revenue pipeline numbers. Decline low-value admin tasks and delegate operational SLAs to shared services.',
      };
    } else {
      return {
        level: 1,
        title: 'Level 1: Compliance Administrator',
        badgeColor: 'bg-rose-500 text-white',
        border: 'border-rose-500',
        summary:
          'You are trapped in policy enforcement, paperwork, and compliance checklists. Business leaders view HR as a bureaucratic speed bump.',
        action:
          'Automate routine paperwork with self-service tools immediately. Shadow 3 customer sales calls and spend 2 full days on the operational floor this month.',
      };
    }
  }, [totalAssessmentScore]);

  // Section 2: VRIO Talent Moat Calculator State
  const [selectedPool, setSelectedPool] = useState<string>('ai_platform');
  const [vrioScores, setVrioScores] = useState<Record<string, { v: number; r: number; i: number; o: number }>>({
    ai_platform: { v: 5, r: 5, i: 4, o: 4 },
    enterprise_sales: { v: 4, r: 4, i: 3, o: 3 },
    supply_ops: { v: 4, r: 2, i: 2, o: 4 },
  });

  const currentPoolScores = vrioScores[selectedPool] || { v: 4, r: 3, i: 3, o: 3 };

  const updateVrioScore = (dim: 'v' | 'r' | 'i' | 'o', val: number) => {
    setVrioScores((prev) => ({
      ...prev,
      [selectedPool]: {
        ...prev[selectedPool],
        [dim]: val,
      },
    }));
  };

  const poolMoatResult = useMemo(() => {
    const { v, r, i, o } = currentPoolScores;
    if (v < 3) {
      return {
        status: 'Competitive Disadvantage',
        badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-300',
        desc: 'This capability is below market parity or value-destroying. Workforce costs outweigh economic contribution.',
        action: 'Restructure, upskill radically, or outsource immediately.',
      };
    }
    if (r < 3) {
      return {
        status: 'Competitive Parity',
        badge: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-300',
        desc: 'Valuable but standard talent widely available in the market. You must match market efficiency without overpaying.',
        action: 'Standardize compensation, leverage automation, and optimize bench cost.',
      };
    }
    if (i < 3) {
      return {
        status: 'Temporary Competitive Advantage',
        badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300',
        desc: 'Valuable and currently rare, but competitors can easily poach or train equivalent talent within 6–12 months.',
        action: 'Protect with non-competes, aggressive retention bonuses, and institutional knowledge capture.',
      };
    }
    if (o < 3) {
      return {
        status: 'Unexploited Advantage',
        badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-300',
        desc: 'You have world-class rare talent, but organizational bottlenecks, red tape, and bad tooling prevent them from delivering value.',
        action: 'Clear bureaucratic blockers, streamline approvals, and empower with modern AI tooling.',
      };
    }
    return {
      status: 'Sustained Competitive Advantage (Talent Moat)',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300',
      desc: 'True organizational Moat. Competitors cannot replicate this talent cluster and operating system. Delivers outsized EBITDA.',
      action: 'Build deep succession slates, tie to long-term equity, and guard like intellectual property.',
    };
  }, [currentPoolScores]);

  // Section 2: Porter Value Chain Link Selector
  const [selectedChainLink, setSelectedChainLink] = useState<number>(0);

  // Section 3: 25 Strategies Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Cost Savings' | 'Speed & Productivity' | 'Governance & Risk' | 'India'>('All');
  const [expandedStrategyId, setExpandedStrategyId] = useState<number | null>(1);
  const [copiedSentenceId, setCopiedSentenceId] = useState<number | null>(null);

  // Copy to clipboard helper
  const handleCopySentence = (id: number, sentence: string) => {
    navigator.clipboard.writeText(sentence);
    setCopiedSentenceId(id);
    setTimeout(() => setCopiedSentenceId(null), 2500);
  };

  // Copy Axiom Helper
  const [copiedAxiom, setCopiedAxiom] = useState(false);
  const handleCopyAxiom = () => {
    const text = `${hrbpValueAxiom.line1}\n${hrbpValueAxiom.line2}\n${hrbpValueAxiom.line3}`;
    navigator.clipboard.writeText(text);
    setCopiedAxiom(true);
    setTimeout(() => setCopiedAxiom(false), 2500);
  };

  // Filtered Strategies
  const filteredStrategies = useMemo(() => {
    return costSavingStrategies.filter((s) => {
      // Category match
      if (categoryFilter === 'Cost Savings' && s.category !== 'Cost Savings') return false;
      if (categoryFilter === 'Speed & Productivity' && s.category !== 'Speed & Productivity') return false;
      if (categoryFilter === 'Governance & Risk' && s.category !== 'Governance & Risk') return false;
      if (categoryFilter === 'India' && s.realExample.flag !== '🇮🇳') return false;

      // Search match
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.businessProblem.toLowerCase().includes(q) ||
        s.realExample.company.toLowerCase().includes(q) ||
        s.boardroomSentence.toLowerCase().includes(q) ||
        s.measurement.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  // Total Portfolio Savings across all 25 strategies (₹152.9 Cr)
  const totalLibrarySavingsINR = 152.9; // in Crores
  const totalLibrarySavingsFormatted =
    currency === 'USD' ? '$18.3M USD' : '₹152.9 Crores';



  return (
    <div className="space-y-8 pb-16">
      {/* ========================================================= */}
      {/* HERO BANNER & MASTERCLASS HEADER */}
      {/* ========================================================= */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 lg:p-10 border border-indigo-900/60 shadow-xl">
        {/* Decorative background glows */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-12 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PhD-Level Masterclass • Human Capital Economics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              💼 Business Impact Lab
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              How Executive HRBPs directly drive enterprise EBITDA, outmaneuver competitors with talent moats, and convert every people decision into Boardroom profit.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                <Flame className="w-4 h-4" /> 25 P&amp;L Levers Codified
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-indigo-300 font-semibold">
                <DollarSign className="w-4 h-4" /> {totalLibrarySavingsFormatted} Identified Annual Impact
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                <Award className="w-4 h-4" /> Ulrich &amp; Huselid Grounded
              </span>
            </div>
          </div>

          {/* Quick Section Nav Buttons */}
          <div className="flex flex-wrap lg:flex-col gap-1.5 shrink-0">
            <a
              href="#manifesto"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all text-center flex items-center gap-1.5"
            >
              <span>📢</span> Manifesto
            </a>
            <a
              href="#theory"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all text-center flex items-center gap-1.5"
            >
              <span>🧠</span> 5 Theories
            </a>
            <a
              href="#strategies"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all text-center flex items-center gap-1.5"
            >
              <span>💰</span> 25 Cost Levers
            </a>
            <a
              href="#sales"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all text-center flex items-center gap-1.5"
            >
              <span>📈</span> 25 Sales Levers
            </a>
            <a
              href="#hiring"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all text-center flex items-center gap-1.5"
            >
              <span>🎯</span> Science of Hiring
            </a>
            <a
              href="#board-deck"
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white border border-indigo-400 transition-all text-center flex items-center gap-1.5 shadow-sm"
            >
              <span>🏛️</span> Board Deck Builder
            </a>
            <a
              href="#ledger"
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-emerald-400 transition-all text-center flex items-center gap-1.5 shadow-sm"
            >
              <span>📈</span> My Impact Ledger
            </a>
          </div>
        </div>
      </div>

      {/* Global Toolbar */}
      <div className="flex items-center justify-between gap-4 bg-white dark:bg-slate-900 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs shadow-xs">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold text-slate-900 dark:text-slate-100">7 Core Executive Sections</span>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-600">|</span>
          <span className="hidden sm:inline">Manifesto, Theories, Cost Savings, Sales Levers, Hiring Science, Board Deck &amp; Impact Ledger</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => expandAllSections(true)}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={() => expandAllSections(false)}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 1: 📢 THE HRBP MANIFESTO */}
      {/* ========================================================= */}
      <section
        id="manifesto"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        {/* Section Header Toggle */}
        <div
          onClick={() => toggleSection('manifesto')}
          className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
              1
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                📢 THE HRBP MANIFESTO — Why HRBPs Will Lead HR
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                The strategic imperative, structural launchpad to CPO, diagnostic maturity rubric, and commercial value axiom
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.manifesto ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.manifesto && (
          <div className="p-6 sm:p-8 space-y-10">
            {/* 1. The Evolution of HR (Interactive Timeline) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>⏳</span> 1. The 5 Eras of HR Evolution (1900s – 2030s)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click each era to examine the historic shift from record-keeping clerks to board-level value architects.
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  Active: {hrEvolutionEras[selectedEraIndex].period}
                </span>
              </div>

              {/* Era Pills Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {hrEvolutionEras.map((era, idx) => {
                  const isSelected = selectedEraIndex === idx;
                  return (
                    <button
                      key={era.era}
                      type="button"
                      onClick={() => setSelectedEraIndex(idx)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-500/30'
                          : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-[10px] uppercase font-bold tracking-wider opacity-80">{era.era}</div>
                      <div className="text-xs font-bold truncate mt-0.5">{era.period}</div>
                      <div className={`text-[11px] truncate mt-1 ${isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {era.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Era Detail Card */}
              {(() => {
                const activeEra = hrEvolutionEras[selectedEraIndex];
                return (
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {activeEra.era} ({activeEra.period})
                        </span>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {activeEra.title}
                        </h4>
                      </div>
                      <div className="text-xs px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                        Paradigm: <span className="font-bold">{activeEra.paradigm}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider mb-1">
                          Operational Focus
                        </div>
                        <div className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                          {activeEra.operationalFocus}
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider mb-1">
                          Metric Observed
                        </div>
                        <div className="text-indigo-700 dark:text-indigo-300 font-mono font-bold">
                          {activeEra.metricObserved}
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50">
                        <div className="font-bold text-rose-700 dark:text-rose-400 uppercase text-[10px] tracking-wider mb-1">
                          Critical Limitation
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {activeEra.keyLimitation}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 2. Why the HRBP Seat is the Launchpad to CPO */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>🚀</span> 2. Why the HRBP Seat Is the Ultimate Launchpad to CPO
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Five structural reasons why operational business partnering outranks COEs (Recruiting, L&amp;D, Comp) as the direct feeder to the boardroom.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {launchpadReasons.map((item) => (
                  <div
                    key={item.number}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs">
                        {item.number}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {item.coreTruth}
                    </p>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
                      <div className="text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Commercial Reality:</span>{' '}
                        {item.executiveReality}
                      </div>
                      <div className="text-indigo-600 dark:text-indigo-400 font-semibold">
                        CPO Edge: {item.cpoAdvantage}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. The 4 Levels of HRBP Maturity & Interactive Diagnostic */}
            <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>📊</span> 3. The 4 Levels of HRBP Maturity: Interactive Diagnostic
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Rate your day-to-day behaviors across 8 commercial dimensions to diagnose whether you are an Administrator, Service Provider, Strategic Partner, or Value Creator.
                </p>
              </div>

              {/* 4 Maturity Level Overview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {maturityLevels.map((m) => (
                  <div
                    key={m.level}
                    className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                      assessmentMaturityTier.level === m.level
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-400/30'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-indigo-700 dark:text-indigo-400">
                        Level {m.level}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                        {m.percentageOfIndustry}
                      </span>
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white">{m.title}</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{m.tagline}</p>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">CFO View:</span> "{m.cfoPerception}"
                    </div>
                  </div>
                ))}
              </div>

              {/* Assessment Tool Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      Self-Assessment Diagnostic: 8 Executive Behaviors
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select the option that most accurately represents your actual operating reality this past quarter.
                    </p>
                  </div>

                  {/* Score & Tier Badge */}
                  <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs shrink-0">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score</div>
                      <div className="text-lg font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                        {totalAssessmentScore} <span className="text-xs text-slate-400">/ 32</span>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${assessmentMaturityTier.badgeColor}`}>
                        L{assessmentMaturityTier.level}: {assessmentMaturityTier.title.split(':')[1]?.trim() || assessmentMaturityTier.title}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Question List */}
                <div className="space-y-5">
                  {assessmentQuestions.map((q) => {
                    const currentVal = assessmentAnswers[q.id] || 1;
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              Dim {q.id}: {q.behavior}
                            </span>
                            <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-1">
                              {q.prompt}
                            </div>
                          </div>
                        </div>

                        {/* 4 Choices */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {q.options.map((opt) => {
                            const isChosen = currentVal === opt.level;
                            return (
                              <button
                                key={opt.level}
                                type="button"
                                onClick={() =>
                                  setAssessmentAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: opt.level,
                                  }))
                                }
                                className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                                  isChosen
                                    ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-200 font-semibold shadow-2xs ring-1 ring-indigo-500/30'
                                    : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
                                    isChosen
                                      ? 'bg-indigo-600 text-white'
                                      : 'border border-slate-300 dark:border-slate-600 text-slate-500'
                                  }`}
                                >
                                  {opt.level}
                                </span>
                                <span className="leading-snug">{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Tailored Diagnostic Result Banner */}
                <div className={`p-4 rounded-xl border ${assessmentMaturityTier.border} bg-white dark:bg-slate-900 space-y-2`}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      Diagnostic Finding: {assessmentMaturityTier.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {assessmentMaturityTier.summary}
                  </p>
                  <div className="pt-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-start gap-1.5">
                    <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Recommended Escalation: {assessmentMaturityTier.action}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. The Uncomfortable Truth: 4 Reasons Most HRBPs Plateau */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>⚠️</span> 4. The Uncomfortable Truth: 4 Reasons Most HRBPs Plateau
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  The four subtle behavioral traps that keep high-potential HRBPs permanently locked out of the C-suite.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {uncomfortableTruths.map((t) => (
                  <div
                    key={t.number}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>Trap #{t.number}: {t.trap}</span>
                    </div>

                    <div className="text-xs space-y-2">
                      <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        <span className="font-semibold text-slate-900 dark:text-white">Surface Habit:</span> "{t.surfaceBehavior}"
                      </div>
                      <div className="p-2.5 rounded bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900/40">
                        <span className="font-semibold text-rose-700 dark:text-rose-300">Commercial Pathology:</span> {t.commercialPathology}
                      </div>
                      <div className="p-2.5 rounded bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900/40 font-medium">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">Executive Shift:</span> {t.executiveShift}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. The 3-Sentence HRBP Value Axiom */}
            <div className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-linear-to-r from-amber-500/10 via-indigo-500/10 to-emerald-500/10 border-2 border-amber-400/60 dark:border-amber-400/40 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  <Flame className="w-4 h-4" /> The 3-Sentence HRBP Value Axiom
                </span>
                <button
                  type="button"
                  onClick={handleCopyAxiom}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs"
                >
                  {copiedAxiom ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied Axiom</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Axiom</span>
                    </>
                  )}
                </button>
              </div>

              <blockquote className="text-base sm:text-lg font-serif italic font-semibold text-slate-900 dark:text-white leading-relaxed">
                "Nobody buys HR. They buy retention, productivity, speed, and cost.<br />
                Your job is to convert every HR activity into one of those four currencies.<br />
                If you can't, you're an administrator with a title."
              </blockquote>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Memorize this axiom before every budget defense, talent review, and executive strategy session. It is the dividing line between functional support and enterprise leadership.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: 🧠 BUSINESS THEORY EVERY HRBP MUST KNOW */}
      {/* ========================================================= */}
      <section
        id="theory"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        {/* Section Header Toggle */}
        <div
          onClick={() => toggleSection('theories')}
          className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
              2
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                🧠 BUSINESS THEORY EVERY HRBP MUST KNOW
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                RBV, VRIO Talent Moat Calculator, Service-Profit Chain Numerical Model, Porter's Value Chain, and High-Performance Work Systems (HPWS)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.theories ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.theories && (
          <div className="p-6 sm:p-8 space-y-12">
            {/* Theory 1 & 2: RBV + VRIO Framework with Interactive Moat Calculator */}
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Theories 1 &amp; 2 • Strategic Resource Economics
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  Resource-Based View (Jay Barney, 1991) &amp; Interactive VRIO Talent Moat Calculator
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                  Competitors can copy your tech stack in 6 months and match your pricing in 2 weeks. The only sustained economic advantage is human capital that is <strong>Valuable</strong>, <strong>Rare</strong>, <strong>Inimitable</strong>, and embedded in an agile <strong>Organization</strong>.
                </p>
              </div>

              {/* Interactive VRIO Talent Moat Calculator */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Interactive Talent Moat Calculator
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select a critical workforce cluster and score its V-R-I-O dimensions (1 = Weak, 5 = World-Class).
                    </p>
                  </div>

                  {/* Pool Selector Tabs */}
                  <div className="flex items-center gap-1.5 p-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setSelectedPool('ai_platform')}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                        selectedPool === 'ai_platform'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      AI Platform Architects
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPool('enterprise_sales')}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                        selectedPool === 'enterprise_sales'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Enterprise Sales
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPool('supply_ops')}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                        selectedPool === 'supply_ops'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Supply Chain Ops
                    </button>
                  </div>
                </div>

                {/* 4 Dimension Sliders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Valuable */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 dark:text-white">V — Valuable</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {currentPoolScores.v} / 5
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Does this pool directly exploit customer opportunities or neutralize business threats?
                    </p>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={currentPoolScores.v}
                      onChange={(e) => updateVrioScore('v', parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Rare */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 dark:text-white">R — Rare</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {currentPoolScores.r} / 5
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Is this talent scarce in the open labor market or easily poachable by rivals?
                    </p>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={currentPoolScores.r}
                      onChange={(e) => updateVrioScore('r', parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Inimitable */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 dark:text-white">I — Inimitable</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {currentPoolScores.i} / 5
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Do competitors face severe cost or time penalties to replicate this capability?
                    </p>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={currentPoolScores.i}
                      onChange={(e) => updateVrioScore('i', parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Organized */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 dark:text-white">O — Organized</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {currentPoolScores.o} / 5
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Does company governance, tooling, and culture allow this pool to capture value?
                    </p>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={currentPoolScores.o}
                      onChange={(e) => updateVrioScore('o', parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Moat Result Box */}
                <div className={`p-4 rounded-xl border ${poolMoatResult.badge} space-y-2`}>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span className="font-bold text-xs sm:text-sm uppercase tracking-wide">
                        Moat Classification: {poolMoatResult.status}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold">
                      V:{currentPoolScores.v} R:{currentPoolScores.r} I:{currentPoolScores.i} O:{currentPoolScores.o}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed font-medium">
                    {poolMoatResult.desc}
                  </p>
                  <div className="pt-2 border-t border-current/20 text-xs font-bold flex items-center gap-1.5">
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>Strategic HRBP Mandate: {poolMoatResult.action}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Theory 3: The Service-Profit Chain & Worked Numerical Example */}
            <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Theory 3 • Harvard Business Review Classic
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  The Service-Profit Chain (Heskett, Sasser &amp; Schlesinger)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                  The mathematically proven causal chain demonstrating how internal service quality directly drives customer retention and shareholder profit.
                </p>
              </div>

              {/* Visual 5-Stage Diagram */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center space-y-1">
                  <div className="font-bold text-indigo-700 dark:text-indigo-300">1. Internal Quality</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Onboarding, tooling, clear KPIs, psychological safety</p>
                </div>
                <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center space-y-1">
                  <div className="font-bold text-blue-700 dark:text-blue-300">2. Employee Retention</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Lower attrition, high tenure, accumulated domain expertise</p>
                </div>
                <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 text-center space-y-1">
                  <div className="font-bold text-cyan-700 dark:text-cyan-300">3. Service Value</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Defect-free delivery, rapid customer SLAs, innovation</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center space-y-1">
                  <div className="font-bold text-amber-700 dark:text-amber-300">4. Customer Loyalty</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">High CSAT/NPS, account expansion, negative churn</p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300">5. Revenue &amp; Profit</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Expanded EBITDA, pricing power, enterprise valuation</p>
                </div>
              </div>

              {/* Complete Numerical Worked Financial Model */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                      Worked Financial Model • 1,000-Person Enterprise
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      Converting a 10% Attrition Reduction into {currency === 'USD' ? '$1.58M USD' : '₹13.2 Crores'} Bottom-Line EBITDA
                    </h4>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-700 text-emerald-300 font-mono font-bold">
                    EBITDA Expansion: +{currency === 'USD' ? '$1.58M' : '₹13.2 Cr'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Step 1: Baseline Leakage</div>
                    <div className="text-sm font-bold text-rose-400">22% Annual Attrition</div>
                    <p className="text-[11px] text-slate-300">
                      220 departures/yr. At ₹18 Lakhs avg cost-to-replace (recruiter + lost productivity), baseline cost = ₹39.6 Cr ($4.7M).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Step 2: HRBP Intervention</div>
                    <div className="text-sm font-bold text-indigo-400">Structured 90-Day Ramp</div>
                    <p className="text-[11px] text-slate-300">
                      Manager onboarding labs and compensation parity reduce voluntary attrition by 10% (from 22% down to 12% = 100 retained employees).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Step 3: Direct Cost Savings</div>
                    <div className="text-sm font-bold text-emerald-400">₹7.2 Cr ($860K) Saved</div>
                    <p className="text-[11px] text-slate-300">
                      100 fewer replacements eliminates ₹3.5 Cr in recruiter fees and saves ₹3.7 Cr in manager interview hours.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Step 4: Customer Retention</div>
                    <div className="text-sm font-bold text-amber-400">₹6.0 Cr ($720K) Uplift</div>
                    <p className="text-[11px] text-slate-300">
                      Zero client project handover delays reduces client churn by 3.2%, protecting ₹6.0 Cr in recurring ARR.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800 text-xs text-indigo-200">
                  <span className="font-bold text-white">Boardroom Summary:</span> "By investing ₹80 Lakhs in manager onboarding and pay equity, HR preserved 100 experienced engineers, prevented ₹7.2 Cr in hiring waste, and protected ₹6.0 Cr in enterprise ARR — yielding an extraordinary <strong>16.5x ROI</strong>."
                </div>
              </div>
            </div>

            {/* Theory 4: Porter's Value Chain & Interactive Explorer */}
            <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Theory 4 • Michael Porter (1985)
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  Porter's Value Chain: HRM as the Cross-Cutting Multiplier
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                  Michael Porter positioned Human Resource Management as a critical horizontal support activity that determines the operating margin of every single primary business function.
                </p>
              </div>

              {/* Interactive Value Chain Links */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {valueChainLinks.map((item, idx) => {
                    const isSelected = selectedChainLink === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedChainLink(idx)}
                        className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-500/30'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-indigo-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}>
                          {item.activityType}
                        </span>
                        <div className="text-xs font-bold truncate mt-1">{item.name}</div>
                        <div className={`text-[10px] font-mono mt-0.5 ${isSelected ? 'text-indigo-200' : 'text-emerald-600 dark:text-emerald-400 font-bold'}`}>
                          {item.financialImpactExampleINR.split('(')[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Link Detail Card */}
                {(() => {
                  const link = valueChainLinks[selectedChainLink];
                  return (
                    <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                            {link.activityType} Activity
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{link.name}</h4>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          EBITDA Impact: {link.financialImpactExampleINR}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                          <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
                            Specific HRBP Operational Lever
                          </div>
                          <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                            {link.hrbpLever}
                          </p>
                        </div>

                        <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-1">
                          <div className="font-bold text-emerald-700 dark:text-emerald-400 uppercase text-[10px]">
                            Quantified Commercial Consequence
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {link.financialImpactExampleINR}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Theory 5: High-Performance Work Systems (HPWS) */}
            <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Theory 5 • Empirical Human Capital Research
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  High-Performance Work Systems (HPWS): Academic Proof That HR Drives Shareholder Return
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                  Never let a CFO claim that HR is "soft." Cite the peer-reviewed empirical research proving that bundle practices directly predict Tobin’s Q and return on capital.
                </p>
              </div>

              {/* Research Citations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-900 dark:text-indigo-200">
                      Mark Huselid (1995) — Academy of Management Journal
                    </span>
                    <span className="font-mono font-bold text-[10px] px-2 py-0.5 rounded bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200">
                      968 Corporations Studied
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    A single standard deviation increase in High-Performance Work Practices yielded:
                  </p>
                  <ul className="space-y-1 font-semibold text-slate-900 dark:text-white">
                    <li className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> <strong>$27,044 more sales</strong> per employee per year
                    </li>
                    <li className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> <strong>$18,641 increase in market value</strong> per employee
                    </li>
                    <li className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> <strong>7.05% reduction in voluntary turnover</strong>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-900 dark:text-purple-200">
                      Combs, Liu, Hall &amp; Ketchen (2006) — Meta-Analysis
                    </span>
                    <span className="font-mono font-bold text-[10px] px-2 py-0.5 rounded bg-purple-200 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                      92 Studies • 19,319 Organizations
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Analyzing decades of global organizational research confirmed that HPWS practices account for up to <strong>20% of the total variance in corporate financial performance</strong>.
                  </p>
                  <div className="pt-2 text-[11px] text-purple-800 dark:text-purple-300 font-medium">
                    Crucial Insight: Practices deployed as an integrated bundle yield <strong>3.2x greater financial returns</strong> than disconnected individual HR initiatives.
                  </div>
                </div>
              </div>

              {/* 5 Core HPWS Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Pillar 1</span>
                  <div className="font-bold text-slate-900 dark:text-white">Selective Hiring</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Rigorous competency &amp; culture screens (&lt;8% accept rate).</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Pillar 2</span>
                  <div className="font-bold text-slate-900 dark:text-white">Extensive Training</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">&gt;40 hours/year structured technical &amp; leadership growth.</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Pillar 3</span>
                  <div className="font-bold text-slate-900 dark:text-white">Self-Managed Teams</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">High operational autonomy and decentralized decision rights.</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Pillar 4</span>
                  <div className="font-bold text-slate-900 dark:text-white">Contingent Pay</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Compensation explicitly linked to team and enterprise EBITDA.</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Pillar 5</span>
                  <div className="font-bold text-slate-900 dark:text-white">Transparent Data</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Full visibility into BU financial performance and customer metrics.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: 💰 25 COST-SAVING STRATEGIES HRBPS CAN DELIVER */}
      {/* ========================================================= */}
      <section
        id="strategies"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        {/* Section Header Toggle */}
        <div
          onClick={() => toggleSection('strategies')}
          className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 font-bold text-sm">
              3
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                💰 25 COST-SAVING STRATEGIES HRBPs CAN DELIVER
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                The exhaustive commercial playbook: 25 battle-tested strategies with concrete formulas, numbered steps, real company cases, boardroom sentences, and KPIs
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.strategies ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.strategies && (
          <div className="p-6 sm:p-8 space-y-8">
            {/* Top Summary Banner */}
            <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-r from-amber-500/10 via-emerald-500/10 to-indigo-500/10 border border-amber-300 dark:border-amber-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  Total Enterprise Value Unlocked Across 25 Strategies
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {totalLibrarySavingsFormatted}{' '}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    (in a typical 2,000-person enterprise)
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Executing just 3 to 4 of these levers completely transforms an HRBP's standing from operational support to strategic co-pilot.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedStrategyId(expandedStrategyId ? null : 1)}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs"
                >
                  {expandedStrategyId ? 'Collapse Current' : 'Expand Top Strategy'}
                </button>
              </div>
            </div>

            {/* Filter Pills & Live Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Cost Savings', 'Speed & Productivity', 'Governance & Risk', 'India'] as const).map((cat) => {
                  const isSelected = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {cat === 'India' ? '🇮🇳 India Cases Only' : cat}
                      {cat === 'All' && ` (${costSavingStrategies.length})`}
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search by topic, company, or KPI..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-indigo-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Strategy Cards List */}
            <div className="space-y-4">
              {filteredStrategies.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No strategies match your filter criteria. Try clearing your search.
                </div>
              ) : (
                filteredStrategies.map((strategy) => {
                  const isExpanded = expandedStrategyId === strategy.id;
                  const isCopied = copiedSentenceId === strategy.id;
                  const formattedSavings =
                    currency === 'USD'
                      ? `$${strategy.annualSavingsUSD}M USD/yr`
                      : `₹${strategy.annualSavingsINR} Crores/yr`;

                  return (
                    <div
                      key={strategy.id}
                      className={`rounded-2xl border transition-all ${
                        isExpanded
                          ? 'bg-white dark:bg-slate-900 border-indigo-400 dark:border-indigo-600 shadow-md ring-1 ring-indigo-500/20'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {/* Card Header Accordion Trigger */}
                      <div
                        onClick={() => setExpandedStrategyId(isExpanded ? null : strategy.id)}
                        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                      >
                        <div className="flex items-start sm:items-center gap-3">
                          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs shrink-0">
                            #{strategy.id}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                                {strategy.title}
                              </h4>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                {strategy.category}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                                <span>{strategy.realExample.flag}</span>
                                <span>{strategy.realExample.company}</span>
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                              {strategy.businessProblem}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block sm:inline mr-1">
                              Identified Savings:
                            </span>
                            <span className="text-xs font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                              {formattedSavings}
                            </span>
                          </div>
                          <div className="text-slate-400">
                            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </div>
                        </div>
                      </div>

                      {/* Card Expandable Body with all 6 Mandatory Fields */}
                      {isExpanded && (
                        <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-6 text-xs">
                          {/* 1. Business Problem */}
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400 uppercase text-[11px] tracking-wider">
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>1. The Business Problem &amp; Commercial Pathology</span>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-5">
                              {strategy.businessProblem}
                            </p>
                          </div>

                          {/* 2. Impact Formula & Worked Example */}
                          <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-400 uppercase text-[11px] tracking-wider">
                                <Calculator className="w-3.5 h-3.5" />
                                <span>2. Impact Formula &amp; Worked Numerical Math</span>
                              </div>
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                                Net Value: {formattedSavings}
                              </span>
                            </div>
                            <div className="p-2.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-indigo-900 dark:text-indigo-200 font-bold">
                              {strategy.impactFormula}
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {currency === 'USD' ? strategy.workedExampleUSD : strategy.workedExampleINR}
                            </p>
                          </div>

                          {/* 3. Execution Steps (Numbered) */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white uppercase text-[11px] tracking-wider">
                              <Target className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                              <span>3. The HRBP's 4–6 Tactical Execution Steps</span>
                            </div>
                            <div className="grid grid-cols-1 gap-2 pl-2">
                              {strategy.executionSteps.map((step, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800"
                                >
                                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] shrink-0 mt-0.5">
                                    {sIdx + 1}
                                  </span>
                                  <span className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                    {step}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 4. Real Company Case Study */}
                          <div className="space-y-2 p-4 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60">
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                              <span className="font-bold text-xs text-indigo-900 dark:text-indigo-200">
                                4. Real Company Case: {strategy.realExample.flag} {strategy.realExample.company} —{' '}
                                <span className="font-semibold">{strategy.realExample.title}</span>
                              </span>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {strategy.realExample.narrative}
                            </p>
                          </div>

                          {/* 5. The Boardroom Sentence */}
                          <div className="relative p-4 rounded-xl bg-linear-to-r from-amber-500/10 via-slate-900 to-indigo-950 text-white border-2 border-amber-400/60 dark:border-amber-400/40 space-y-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>5. The Boardroom Sentence (Say This in Executive Review)</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopySentence(strategy.id, strategy.boardroomSentence)}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-2xs"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3 text-slate-950" />
                                    <span>Copied to Clipboard</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy Sentence</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="font-serif italic font-medium text-amber-100 text-xs sm:text-sm leading-relaxed">
                              {strategy.boardroomSentence}
                            </p>
                          </div>

                          {/* 6. Measurement KPI */}
                          <div className="flex items-start gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                            <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-slate-800 dark:text-slate-200">
                                6. Governance &amp; Measurement KPI:
                              </span>{' '}
                              <span>{strategy.measurement}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: 📈 25 SALES ACCELERATION STRATEGIES */}
      {/* ========================================================= */}
      <SalesAccelerationSection
        isOpen={openSections.sales}
        onToggle={() => toggleSection('sales')}
      />

      {/* ========================================================= */}
      {/* SECTION 5: 🎯 THE SCIENCE OF HIRING */}
      {/* ========================================================= */}
      <ScienceOfHiringSection
        isOpen={openSections.hiringScience}
        onToggle={() => toggleSection('hiringScience')}
      />

      {/* ========================================================= */}
      {/* SECTION 6: 🏛️ THE HRBP BOARD DECK BUILDER */}
      {/* ========================================================= */}
      <BoardDeckBuilderSection
        isOpen={openSections.boardDeck}
        onToggle={() => toggleSection('boardDeck')}
      />

      {/* ========================================================= */}
      {/* SECTION 7: 📈 MY IMPACT LEDGER — CAREER P&L */}
      {/* ========================================================= */}
      <ImpactLedgerSection
        isOpen={openSections.impactLedger}
        onToggle={() => toggleSection('impactLedger')}
      />
    </div>
  );
};
