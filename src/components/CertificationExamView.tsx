import React, { useState } from 'react';
import { FinalExamView } from './FinalExamView';
import { CertificatesView } from './CertificatesView';
import { CERTIFICATE_TITLE, BADGE_LABEL, BRAND_NAME } from '../constants/brand';
import { User } from '../types/hrbp';
import {
  Award,
  GraduationCap,
  Lock,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileCheck,
  FileText,
  Sparkles,
} from 'lucide-react';

interface CertificationExamViewProps {
  isApproved: boolean;
  onGoToFees: () => void;
  completedDays: Record<number, boolean>;
  learnerName?: string;
  currentUser?: User | null;
}

export const CertificationExamView: React.FC<CertificationExamViewProps> = ({
  isApproved,
  onGoToFees,
  completedDays,
  learnerName,
  currentUser,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'exam' | 'certificate'>('exam');

  if (!isApproved) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Hero Gating Banner */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white border border-indigo-500/30 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Lock className="w-3.5 h-3.5" />
                <span>Executive Certification Preview</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {CERTIFICATE_TITLE}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Earn the gold-standard credential validating your ability to calculate workforce ROI, restructure P&amp;Ls, negotiate with union leadership, and lead strategic change.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToFees}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg hover:shadow-amber-500/20 transition-all shrink-0 hover:scale-[1.02]"
            >
              <span>Unlock Exam &amp; Certificate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: 100-Question Final Exam */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  120 Minutes
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  100-Question Rigorous Final Exam
                </h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                  50% Passing Mark (50% to pass) · 5 Core Disciplines · Real Business Scenarios
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Comprehensive evaluation covering Talent Economics, Labour Code Calculations, EBITDA Impact, Workplace Investigations, and Change Management.
              </p>
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Domain 1: Strategic Workforce Planning &amp; Org Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Domain 2: Compa-Ratios, Sourcing ROI &amp; Finance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Domain 3: Indian Labour Codes &amp; Global Employment Law</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Domain 4: People Analytics &amp; Executive Boardroom Decks</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onGoToFees}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Unlock Final Exam — See Fees Structure</span>
            </button>
          </div>

          {/* Card 2: Accredited Certificate */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                  {BADGE_LABEL}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Boardroom-Ready Credential
                </h3>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
                  Tamper-Evident ID · PDF Export · LinkedIn Integration
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Issued with a cryptographically unique verification hash, signed by lead faculty, verifiable by prospective employers and board committees.
              </p>
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>Unique serial number with public verification lookup</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>High-resolution vector PDF suitable for printing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>Permanent credential with zero annual maintenance fees</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onGoToFees}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Unlock Certificate — See Fees Structure</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If user IS approved, show full interactive exam & certificate views
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Sub-Tabs Switcher */}
      <div className="flex items-center justify-center">
        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveSubTab('exam')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'exam'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>100-Question Final Exam</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('certificate')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'certificate'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Accredited Certificate</span>
          </button>
        </div>
      </div>

      {/* Render Selected View */}
      {activeSubTab === 'exam' && (
        <FinalExamView onNavigateTab={() => setActiveSubTab('certificate')} />
      )}
      {activeSubTab === 'certificate' && (
        <CertificatesView
          completedDays={completedDays}
          learnerName={learnerName}
          currentUser={currentUser}
          onGoToExam={() => setActiveSubTab('exam')}
        />
      )}
    </div>
  );
};
