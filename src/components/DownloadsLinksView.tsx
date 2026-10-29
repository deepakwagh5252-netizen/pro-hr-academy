import React, { useState } from 'react';
import { ResourcesView } from './ResourcesView';
import { HRBPSuccessKitView, SuccessKitSubSection } from './HRBPSuccessKitView';
import {
  Download,
  Lock,
  ArrowRight,
  FileSpreadsheet,
  Presentation,
  BookOpen,
  Search,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Layers,
  Award,
  Calendar,
  FileText,
  Linkedin,
  AlertTriangle,
  Bookmark,
} from 'lucide-react';

interface DownloadsLinksViewProps {
  isApproved: boolean;
  onGoToFees: () => void;
}

const SUCCESS_KIT_PREVIEW = [
  {
    id: 'playbook',
    title: 'The 30-Day Success Playbook',
    format: 'Framework + Fillable Log + PDF',
    desc: 'The 5-Step Protocol (Listen & Diagnose, Quantify, Map Stakeholders, 2-3 Options, Own Execution) + Daily Rhythm + fillable Daily Learning Log with PDF export.',
    badge: 'Core Playbook',
    icon: Sparkles,
  },
  {
    id: 'career_plan',
    title: 'Your First-Year HRBP Career Plan',
    format: 'Q1–Q4 Strategic Roadmap + PDF',
    desc: '4-Quarter Operational Plan: Foundation & Credibility (Q1), First Quantified Wins (Q2), Strategic Projects (Q3), and Boardroom Promotion Dossier (Q4).',
    badge: 'Career Plan',
    icon: Calendar,
  },
  {
    id: 'resume_toolkit',
    title: 'Professional Resume Toolkit',
    format: 'Formulas + 3 Resumes + PDF',
    desc: 'Writing guide, headline formulas, achievement bullet syntax ([Action] + [What] + [Delta] + [Impact]), and 3 complete sample resumes (Fresher, Mid, Senior) with 1-page PDF exports.',
    badge: 'Resume Vault',
    icon: FileText,
  },
  {
    id: 'linkedin_builder',
    title: 'LinkedIn Profile Builder for HRBPs',
    format: 'Headlines + About + Posts + PDF',
    desc: 'Stage-by-stage headline formulas, fill-in-the-blank narrative About section, 5 high-impact featured items, and 3 organic post blueprints with PDF checklist.',
    badge: 'Brand Builder',
    icon: Linkedin,
  },
  {
    id: 'incident_files',
    title: 'Real HRBP Incident Files (12 Cases)',
    format: '12 Field Scenarios',
    desc: '12 authentic on-the-ground war stories: counter-offer bidding wars, immediate termination demands, nepotism, crashing eNPS, and whistleblower handling.',
    badge: 'Incident Log',
    icon: AlertTriangle,
  },
  {
    id: 'reading_list',
    title: 'The HRBP Reading List (10 Book Briefs)',
    format: '10 Executive Briefs + PDF Compendium',
    desc: 'Original 1–2 page executive briefs on seminal works (Ulrich, Charan, Collins, Kahneman, Drucker, Doerr) with actionable HRBP blueprints.',
    badge: 'Literature',
    icon: Bookmark,
  },
];

const PREVIEW_RESOURCES = [
  {
    category: 'Workforce & Org Design',
    items: [
      { name: 'Strategic Workforce Planning Sheet', format: 'CSV / Excel', desc: 'Headcount forecasting model comparing current staff vs. targets, vacancy gaps, and hiring schedules.' },
      { name: 'Span of Control & Org Design Calculator', format: 'CSV / Excel', desc: 'Managerial span of control analyzer tracking direct report ratios, managerial levels, and de-layering.' },
      { name: 'Strategic Alignment & OKR Cascade Model', format: 'CSV / Excel', desc: 'Cascading corporate EBITDA goals into departmental talent initiatives and headcount targets.' },
    ],
  },
  {
    category: 'Talent Acquisition & Compensation',
    items: [
      { name: 'Channel Sourcing ROI & Cost-Per-Hire Calculator', format: 'CSV / Excel', desc: 'Calculates channel yield, agency spend vs referral bonus economics, and time-to-fill variances.' },
      { name: 'Market Compa-Ratio & Salary Band Benchmarking', format: 'CSV / Excel', desc: 'Internal equity and market salary band model comparing median comp against 75th percentile.' },
      { name: '9-Box Talent Calibration & Succession Slate', format: 'CSV / Excel', desc: 'Readiness mapping for mission-critical roles with Flight Risk and Retention Action plans.' },
    ],
  },
  {
    category: 'Employee Relations & Compliance',
    items: [
      { name: 'Formal Workplace Investigation Case Log', format: 'CSV / Excel', desc: 'Chain-of-custody witness interviews, evidence cataloging, and legal risk assessment.' },
      { name: 'Indian Labour Codes Compliance Checklist', format: 'CSV / Excel', desc: '50% wage ceiling breakdown, standing orders threshold, and contract labour compliance audit.' },
      { name: 'Pay Equity & DEI Audit Scorecard', format: 'CSV / Excel', desc: 'Statistical gender and diversity pay gap regression analysis with remediation budgets.' },
    ],
  },
  {
    category: 'Executive Presentations & Board Decks',
    items: [
      { name: 'HRBP Board Deck: Achieved / Saved / Will Improve', format: 'PPTX / PDF', desc: 'The 3-slide executive boardroom presentation template for presenting HR as a financial function.' },
      { name: 'CFO Business Case for Headcount Investment', format: 'PPTX / PDF', desc: 'DCF, NPV, and payback period model justifying talent software or executive hires.' },
      { name: 'Executive Succession Slate & Key Risk Review', format: 'PPTX / PDF', desc: 'Board Nomination & Remuneration Committee (NRC) presentation deck.' },
    ],
  },
];

export const DownloadsLinksView: React.FC<DownloadsLinksViewProps> = ({
  isApproved,
  onGoToFees,
}) => {
  const [lockedModalItem, setLockedModalItem] = useState<string | null>(null);
  const [approvedViewTab, setApprovedViewTab] = useState<'success_kit' | 'templates'>('success_kit');
  const [testDriveSubSection, setTestDriveSubSection] = useState<SuccessKitSubSection | null>(null);
  const [isDemoUnlocked, setIsDemoUnlocked] = useState<boolean>(false);

  // Unlocked or Test-Drive view (for approved users or visitors testing the toolkits)
  if (isApproved || isDemoUnlocked || testDriveSubSection !== null) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Segmented Navigation Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-2 sm:p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setApprovedViewTab('success_kit')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                approvedViewTab === 'success_kit'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>🎁 HRBP Success Kit</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-extrabold hidden sm:inline">
                6 Modules
              </span>
            </button>

            <button
              type="button"
              onClick={() => setApprovedViewTab('templates')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                approvedViewTab === 'templates'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>📁 Operational Templates &amp; Decks</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-extrabold hidden sm:inline">
                20 CSV + 10 Decks
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {!isApproved && (
              <button
                type="button"
                onClick={() => {
                  setTestDriveSubSection(null);
                  setIsDemoUnlocked(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                ← Back to Vault Overview
              </button>
            )}
            <div className="flex items-center gap-2 px-3 text-xs text-slate-500 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>{isApproved ? 'Full Member Unlocked Vault' : 'Interactive Test-Drive'}</span>
            </div>
          </div>
        </div>

        {/* Render Active View */}
        {approvedViewTab === 'success_kit' ? (
          <HRBPSuccessKitView
            onGoToTab={() => onGoToFees()}
            initialSubSection={testDriveSubSection || undefined}
            isTestDrive={!isApproved}
            onExitTestDrive={() => {
              setTestDriveSubSection(null);
              setIsDemoUnlocked(false);
            }}
          />
        ) : (
          <ResourcesView />
        )}
      </div>
    );
  }

  // Gated View for non-approved users
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Gating Banner */}
      <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Lock className="w-3.5 h-3.5" />
              <span>Executive Template &amp; Toolkit Vault</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Downloads &amp; Strategic Links
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Gain instant access to the <strong className="text-amber-300">🎁 HRBP Success Kit (6 Toolkits)</strong> including <strong>Brand Builder</strong> (LinkedIn profile generator), <strong>Incident Log</strong> (12 authentic field cases), and <strong>Literature</strong> (10 executive book briefs) with 1-click PDF exports.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDemoUnlocked(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-indigo-400/30 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>⚡ Test-Drive All Toolkits</span>
            </button>
            <button
              type="button"
              onClick={onGoToFees}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg hover:shadow-amber-500/20 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Enroll &mdash; See Fees</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PROMINENT SECTION: 🎁 HRBP SUCCESS KIT PREVIEW */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Executive Bonus Suite</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>🎁 HRBP Success Kit</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                6 Sub-Sections
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Click any card below to launch the live interactive tool (generators, war-room incident files, reading briefs, and 1-click PDFs).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDemoUnlocked(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Test-Drive Mode</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUCCESS_KIT_PREVIEW.map((kit) => {
            const Icon = kit.icon;
            return (
              <div
                key={kit.id}
                onClick={() => setTestDriveSubSection(kit.id as SuccessKitSubSection)}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {kit.badge}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {kit.format}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {kit.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {kit.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Launch {kit.badge}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">1-Click PDF</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Directory Categorized Preview for 20 Templates */}
      <div className="space-y-6 pt-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>20 Production CSV Templates &amp; Slide Decks</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pre-populated with realistic formulas, data schemas, and executive annotations across 4 curriculum weeks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PREVIEW_RESOURCES.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4"
            >
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                <span>{cat.category}</span>
              </h3>

              <div className="space-y-3">
                {cat.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 transition-colors flex items-start justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-xs text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          {item.format}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {item.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLockedModalItem(item.name)}
                      className="p-2 rounded-lg text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 shrink-0 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors cursor-pointer"
                      title="Download Template (Locked)"
                    >
                      <Lock className="w-4 h-4 text-amber-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Locked Modal Prompt */}
      {lockedModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {lockedModalItem}
              </h3>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Full Member Resource Vault
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Enrolled members receive direct 1-click access to the full 6-part HRBP Success Kit, interactive learning logs, CSV spreadsheets, and executive slide decks.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const matchedKit = SUCCESS_KIT_PREVIEW.find((k) => k.title === lockedModalItem);
                  setLockedModalItem(null);
                  if (matchedKit) {
                    setTestDriveSubSection(matchedKit.id as SuccessKitSubSection);
                  } else {
                    setIsDemoUnlocked(true);
                  }
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>⚡ Test-Drive Interactive Toolkits Now</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLockedModalItem(null);
                  onGoToFees();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Fees Structure</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLockedModalItem(null)}
                className="w-full py-2 px-4 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
