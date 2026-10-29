import React, { useState } from 'react';
import {
  Building2,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Brain,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
  CheckSquare,
  ArrowRight,
} from 'lucide-react';
export interface CaseStudyPropsItem {
  flag?: string;
  company: string;
  badge: string;
  title: string;
  description: string;
  impactMetric?: string;
  background?: string;
  problem?: string;
  actions?: string[];
  result?: string;
  hrbpLens?: {
    whatThisTeaches: string;
    whyRoleWasCritical: string;
    checklist: string[];
  };
}

interface CaseStudyCardProps {
  example: CaseStudyPropsItem | any;
  index?: number;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ example, index = 1 }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // If this is a legacy card without extended deep-dive fields, render standard view
  if (!example.background || !example.problem || !example.actions || !example.result) {
    return (
      <div className="bg-gradient-to-br from-amber-50/60 via-white to-blue-50/40 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 p-4 sm:p-5 rounded-2xl border border-amber-200/80 dark:border-amber-900/40 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-slate-900 dark:text-white text-sm">
              <span>{(example as any).flag || '🇮🇳'}</span>
              {example.company}
            </span>
            <span className="text-[10px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/40 px-2 py-0.5 rounded-full border border-amber-300/60 dark:border-amber-800/60">
              {example.badge}
            </span>
          </div>
          <h6 className="text-xs font-bold text-blue-900 dark:text-blue-300 mb-1.5">
            {example.title}
          </h6>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {example.description}
          </p>
        </div>
        {example.impactMetric && (
          <div className="mt-3 pt-2.5 border-t border-amber-200/60 dark:border-slate-700/60 flex items-start gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
            <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>Impact: {example.impactMetric}</span>
          </div>
        )}
      </div>
    );
  }

  // Render Full 5-Section Deep-Dive Case Study
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-50 via-amber-50/30 to-blue-50/30 dark:from-slate-850 dark:via-slate-800/80 dark:to-slate-850 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{(example as any).flag || '🇮🇳'}</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
              {example.company}
            </span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            {example.badge}
          </span>
        </div>

        <h4 className="text-sm sm:text-base font-bold text-indigo-950 dark:text-indigo-200 leading-snug">
          {example.title}
        </h4>
      </div>

      {/* Main Case Body (5 Sections) */}
      <div className="p-4 sm:p-6 space-y-5 text-xs">
        {/* Section 1: 📋 Company Background */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold uppercase text-[11px] tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>1. 📋 Company Background &amp; Context</span>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed pl-5 font-normal">
            {example.background}
          </p>
        </div>

        {/* Section 2: 🔴 The Problem */}
        <div className="space-y-1.5 p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
          <div className="flex items-center gap-1.5 text-rose-900 dark:text-rose-300 font-bold uppercase text-[11px] tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span>2. 🔴 The Problem (Specific Friction &amp; Pressure)</span>
          </div>
          <p className="text-slate-800 dark:text-slate-200 leading-relaxed pl-5">
            {example.problem}
          </p>
        </div>

        {/* Section 3: 🎯 The HRBP's Action */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold uppercase text-[11px] tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>3. 🎯 The HRBP's Strategic Actions (Step-by-Step)</span>
          </div>
          <div className="space-y-1.5 pl-2">
            {example.actions.map((act: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                  {idx + 1}
                </span>
                <span className="flex-1">{act}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: 📈 The Result */}
        <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-900 dark:text-emerald-300 font-bold uppercase text-[11px] tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>4. 📈 Measurable Business Outcome &amp; Impact</span>
          </div>
          <p className="text-slate-800 dark:text-slate-200 font-medium pl-5 leading-relaxed">
            {example.result}
          </p>
        </div>

        {/* Section 5: 🧠 THE HRBP LENS (Gold Accent Box) */}
        {example.hrbpLens && (
          <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border-2 border-amber-400/40 dark:border-amber-500/40 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-black text-xs uppercase tracking-wider pb-2 border-b border-amber-300/40 dark:border-amber-700/40">
              <Brain className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>5. 🧠 THE HRBP LENS: Executive Executive Principle</span>
            </div>

            {/* Sub-item A: What This Teaches You */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                • What This Teaches You (Transferable Core Law):
              </span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed pl-3 font-medium">
                {example.hrbpLens.whatThisTeaches}
              </p>
            </div>

            {/* Sub-item B: Why Your Role Was Critical Here */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                • Why Your Role Was Critical Here (Without HRBP What Would Have Happened):
              </span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed pl-3 italic">
                {example.hrbpLens.whyRoleWasCritical}
              </p>
            </div>

            {/* Sub-item C: If You're In This Seat Tomorrow */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                • If You're In This Seat Tomorrow (Direct Action Checklist):
              </span>
              <ul className="space-y-1 pl-3">
                {example.hrbpLens.checklist.map((item: string, cIdx: number) => (
                  <li key={cIdx} className="flex items-start gap-2 text-slate-800 dark:text-slate-200 font-semibold">
                    <CheckSquare className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
