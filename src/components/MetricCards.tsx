import React from 'react';
import { Target, Users, DollarSign, Award, ArrowUpRight } from 'lucide-react';
import { useCurrency } from '../lib/currency';

interface MetricCardsProps {
  completedDays: number;
  totalDays: number;
  avgCostPerHire: number;
  avgCompaRatio: number;
  readyNowRolesPct: number;
  avg90DayRetention: number;
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  completedDays,
  totalDays,
  avgCostPerHire,
  avgCompaRatio,
  readyNowRolesPct,
  avg90DayRetention,
}) => {
  const { formatFromUSD } = useCurrency();
  const completionPct = Math.round((completedDays / totalDays) * 100);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {/* Metric 1: Capability Progress */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span className="font-semibold uppercase tracking-wider text-[11px]">Program Progress</span>
          <Target className="w-4 h-4 text-blue-500" />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {completionPct}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedDays}/{totalDays}d
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mt-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* Metric 2: Sourcing Cost Per Hire */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span className="font-semibold uppercase tracking-wider text-[11px]">Avg Cost Per Hire</span>
          <DollarSign className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {formatFromUSD(avgCostPerHire)}
          </span>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center">
            <ArrowUpRight className="w-3 h-3" />
            ROI Optimized
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
          Blended across active sourcing channels
        </p>
      </div>

      {/* Metric 3: Compa-Ratio Health */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span className="font-semibold uppercase tracking-wider text-[11px]">Avg Compa-Ratio</span>
          <Award className="w-4 h-4 text-amber-500" />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {avgCompaRatio.toFixed(2)}
          </span>
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
            avgCompaRatio >= 0.95 && avgCompaRatio <= 1.05
              ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
          }`}>
            {avgCompaRatio >= 0.95 && avgCompaRatio <= 1.05 ? 'On Target' : 'Review Gap'}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
          Target parity band: 0.90 – 1.10
        </p>
      </div>

      {/* Metric 4: Onboarding & Retention */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span className="font-semibold uppercase tracking-wider text-[11px]">90-Day Retention</span>
          <Users className="w-4 h-4 text-purple-500" />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {avg90DayRetention.toFixed(1)}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            {readyNowRolesPct}% Ready
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
          Across new cohorts in Days 6–10
        </p>
      </div>
    </div>
  );
};
