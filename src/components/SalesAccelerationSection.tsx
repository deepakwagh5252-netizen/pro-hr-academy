import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Search,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Target,
  ShieldAlert,
  Calculator,
  Sparkles,
  Building2,
  Filter,
} from 'lucide-react';
import {
  salesAccelerationIntro,
  salesAccelerationStrategies,
  SalesStrategy,
} from '../data/salesAccelerationData';
import { useCurrency } from '../lib/currency';

interface SalesAccelerationSectionProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const SalesAccelerationSection: React.FC<SalesAccelerationSectionProps> = ({
  isOpen,
  onToggle,
}) => {
  const { currency } = useCurrency();

  const [categoryFilter, setCategoryFilter] = useState<
    'All' | 'Hiring & Ramp' | 'Enablement & Pipeline' | 'Comp & Performance' | 'Structure & Retention'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStrategyId, setExpandedStrategyId] = useState<number | null>(2); // Default to Strategy 2 (Ramp-Time Compression)
  const [copiedSentenceId, setCopiedSentenceId] = useState<number | null>(null);

  const handleCopySentence = (id: number, sentence: string) => {
    navigator.clipboard.writeText(sentence);
    setCopiedSentenceId(id);
    setTimeout(() => setCopiedSentenceId(null), 2500);
  };

  const filteredStrategies = useMemo(() => {
    return salesAccelerationStrategies.filter((s) => {
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.revenueProblem.toLowerCase().includes(q) ||
        s.realExample.company.toLowerCase().includes(q) ||
        s.boardroomSentence.toLowerCase().includes(q) ||
        s.measurement.leading.toLowerCase().includes(q) ||
        s.measurement.lagging.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const totalSalesRevenueImpactFormatted =
    currency === 'USD' ? '$29.8M USD' : '₹249.0 Crores';

  return (
    <section
      id="sales"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
    >
      {/* Section Header Toggle */}
      <div
        onClick={onToggle}
        className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 font-bold text-sm">
            4
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              📈 25 SALES ACCELERATION STRATEGIES — How HR Directly Grows Revenue
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Hiring quality bars, ramp compression, capacity modeling, comp alignment, and sales enablement academies
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-6 sm:p-8 space-y-8">
          {/* Section 200-Word Intro Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 shrink-0" />
              <span>The Commercial Reality of Human Capital &amp; Top-Line Growth</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              {salesAccelerationIntro}
            </p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-4 border-t border-slate-200 dark:border-slate-700/60 font-semibold">
              <span className="text-amber-600 dark:text-amber-400">Variable 1: WHO is hired</span>
              <span>•</span>
              <span className="text-indigo-600 dark:text-indigo-400">Variable 2: HOW FAST they reach productivity</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400">Variable 3: HOW LONG they stay</span>
              <span>•</span>
              <span className="text-cyan-600 dark:text-cyan-400">Variable 4: HOW WELL they are enabled</span>
            </div>
          </div>

          {/* Top Summary Banner: Running Revenue Counter */}
          <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-r from-amber-500/10 via-indigo-500/10 to-emerald-500/10 border border-amber-300 dark:border-amber-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                Total Revenue Acceleration Unlocked Across 25 Sales Strategies
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                {totalSalesRevenueImpactFormatted}{' '}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  (in a 2,000-employee / 200-rep sales organization)
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Modeled against a 200-account-executive sales engine carrying ₹1.2 Cr ($1.4M) average annual quota.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExpandedStrategyId(expandedStrategyId ? null : 2)}
                className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs"
              >
                {expandedStrategyId ? 'Collapse Current' : 'Expand Strategy #2 (Ramp)'}
              </button>
            </div>
          </div>

          {/* Filter Pills & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  'All',
                  'Hiring & Ramp',
                  'Enablement & Pipeline',
                  'Comp & Performance',
                  'Structure & Retention',
                ] as const
              ).map((cat) => {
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
                    {cat}
                    {cat === 'All' && ` (${salesAccelerationStrategies.length})`}
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search sales strategies, KPIs, or companies..."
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

          {/* 25 Strategy Cards List */}
          <div className="space-y-4">
            {filteredStrategies.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                No sales strategies match your filter criteria. Try clearing your search.
              </div>
            ) : (
              filteredStrategies.map((strategy) => {
                const isExpanded = expandedStrategyId === strategy.id;
                const isCopied = copiedSentenceId === strategy.id;
                const formattedRevenueImpact =
                  currency === 'USD'
                    ? `$${strategy.annualRevenueImpactUSD}M USD/yr`
                    : `₹${strategy.annualRevenueImpactINR} Crores/yr`;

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
                        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs shrink-0">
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
                            {strategy.revenueProblem}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block sm:inline mr-1">
                            Revenue Acceleration:
                          </span>
                          <span className="text-xs font-mono font-extrabold text-amber-600 dark:text-amber-400">
                            +{formattedRevenueImpact}
                          </span>
                        </div>
                        <div className="text-slate-400">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </div>
                    </div>

                    {/* Card Body with all 6 Mandatory Fields */}
                    {isExpanded && (
                      <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-6 text-xs">
                        {/* 1. The Revenue Problem */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400 uppercase text-[11px] tracking-wider">
                            <ShieldAlert className="w-3.5 h-3.5" />
                            <span>1. 🎯 THE REVENUE PROBLEM</span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-5">
                            {strategy.revenueProblem}
                          </p>
                        </div>

                        {/* 2. The Financial Impact */}
                        <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-400 uppercase text-[11px] tracking-wider">
                              <Calculator className="w-3.5 h-3.5" />
                              <span>2. 💰 THE FINANCIAL IMPACT (FORMULA &amp; WORKED EXAMPLE)</span>
                            </div>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                              Net Top-Line Lift: +{formattedRevenueImpact}
                            </span>
                          </div>
                          <div className="p-2.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-indigo-900 dark:text-indigo-200 font-bold">
                            {strategy.impactFormula}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {currency === 'USD' ? strategy.workedExampleUSD : strategy.workedExampleINR}
                          </p>
                        </div>

                        {/* 3. How the HRBP Executes It */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white uppercase text-[11px] tracking-wider">
                            <Target className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span>3. 🔧 HOW THE HRBP EXECUTES IT (OPERATIONAL STEPS)</span>
                          </div>
                          <div className="grid grid-cols-1 gap-2 pl-2">
                            {strategy.executionSteps.map((step, sIdx) => (
                              <div
                                key={sIdx}
                                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800"
                              >
                                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-[10px] shrink-0 mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <span className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                  {step}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 4. Real Example */}
                        <div className="space-y-2 p-4 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            <span className="font-bold text-xs text-indigo-900 dark:text-indigo-200">
                              4. 🏢 REAL EXAMPLE: {strategy.realExample.flag} {strategy.realExample.company} (
                              {strategy.realExample.badge})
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
                              <span>5. 🎤 THE BOARDROOM SENTENCE (SPOKEN TO CRO / CFO)</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopySentence(strategy.id, strategy.boardroomSentence)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-2xs"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-slate-950" />
                                  <span>Copied Sentence</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy Boardroom Sentence</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="font-serif italic font-medium text-amber-100 text-xs sm:text-sm leading-relaxed">
                            {strategy.boardroomSentence}
                          </p>
                        </div>

                        {/* 6. The Measurement */}
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 space-y-1.5">
                          <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 uppercase text-[11px]">
                            <Target className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>6. 📊 THE MEASUREMENT (LEADING &amp; LAGGING METRICS)</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-5">
                            <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                              <span className="font-bold text-indigo-700 dark:text-indigo-400">Leading Indicators:</span>{' '}
                              <span>{strategy.measurement.leading}</span>
                            </div>
                            <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                              <span className="font-bold text-emerald-700 dark:text-emerald-400">Lagging Metrics:</span>{' '}
                              <span>{strategy.measurement.lagging}</span>
                            </div>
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
  );
};
