import React, { useState, useEffect } from 'react';
import { caseCompanies, dayCaseExercises, CaseCompany, DayCaseExercise } from '../data/caseSimulationData';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileSpreadsheet,
  HelpCircle,
  Info,
  Lock,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
  Check,
  Copy,
  Plus,
  Trash2,
  ExternalLink,
} from 'lucide-react';

interface CaseSimulationLabViewProps {
  onJumpToDay?: (dayNumber: number) => void;
}

export const CaseSimulationLabView: React.FC<CaseSimulationLabViewProps> = ({ onJumpToDay }) => {
  const [activeWeek, setActiveWeek] = useState<1 | 2>(1);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  // Expanded day card state
  const [openDays, setOpenDays] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: true,
    7: false,
    8: false,
    9: false,
    10: false,
  });

  // Expanded template tables state
  const [openTemplates, setOpenTemplates] = useState<Record<string, boolean>>({
    t1: true,
    t2: false,
    t3: false,
    t4: false,
    t5: false,
    t6: true,
    t7: false,
    t8: false,
    t9: false,
    t10: false,
  });

  // Progress state for Week 1 (Days 1-5) and Week 2 (Days 6-10)
  const [week1Checks, setWeek1Checks] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_week1_progress');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [true, true, false, false, false];
  });

  const [week2Checks, setWeek2Checks] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_week2_progress');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [true, false, false, false, false];
  });

  // Mini-project state for Week 1
  const [w1ProjectCompany, setW1ProjectCompany] = useState<string>('verve');
  const [w1ProjectNotes, setW1ProjectNotes] = useState<string>(() => {
    try {
      return localStorage.getItem('hrbp_w1_project_notes') || '';
    } catch {
      return '';
    }
  });

  // Mini-project state for Week 2
  const [w2ProjectCompany, setW2ProjectCompany] = useState<string>('verve');
  const [w2ProjectNotes, setW2ProjectNotes] = useState<string>(() => {
    try {
      return localStorage.getItem('hrbp_w2_project_notes') || '';
    } catch {
      return '';
    }
  });

  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // Sync week checks to localStorage
  const handleToggleDayCheck = (weekNum: 1 | 2, dayIndex: number) => {
    if (weekNum === 1) {
      const updated = [...week1Checks];
      updated[dayIndex] = !updated[dayIndex];
      setWeek1Checks(updated);
      try {
        localStorage.setItem('hrbp_week1_progress', JSON.stringify(updated));
      } catch {}
    } else {
      const updated = [...week2Checks];
      updated[dayIndex] = !updated[dayIndex];
      setWeek2Checks(updated);
      try {
        localStorage.setItem('hrbp_week2_progress', JSON.stringify(updated));
      } catch {}
    }
  };

  const toggleDayOpen = (dayNumber: number) => {
    setOpenDays((prev) => ({ ...prev, [dayNumber]: !prev[dayNumber] }));
  };

  const toggleTemplateOpen = (templateId: string) => {
    setOpenTemplates((prev) => ({ ...prev, [templateId]: !prev[templateId] }));
  };

  const expandAllDays = () => {
    const next: Record<number, boolean> = {};
    const days = activeWeek === 1 ? [1, 2, 3, 4, 5] : [6, 7, 8, 9, 10];
    days.forEach((d) => {
      next[d] = true;
    });
    setOpenDays((prev) => ({ ...prev, ...next }));
  };

  const collapseAllDays = () => {
    const next: Record<number, boolean> = {};
    const days = activeWeek === 1 ? [1, 2, 3, 4, 5] : [6, 7, 8, 9, 10];
    days.forEach((d) => {
      next[d] = false;
    });
    setOpenDays((prev) => ({ ...prev, ...next }));
  };

  // Calculations for current week
  const currentChecks = activeWeek === 1 ? week1Checks : week2Checks;
  const completedCount = currentChecks.filter(Boolean).length;
  const progressPct = Math.round((completedCount / 5) * 100);

  const activeDays = activeWeek === 1 ? [1, 2, 3, 4, 5] : [6, 7, 8, 9, 10];

  const handleCopyProject = (weekNum: 1 | 2) => {
    const text =
      weekNum === 1
        ? `--- WEEK 1 MINI-PROJECT: Business Understanding Brief ---\nCompany: ${
            caseCompanies.find((c) => c.id === w1ProjectCompany)?.name || w1ProjectCompany
          }\n\n${w1ProjectNotes || 'No notes drafted yet.'}`
        : `--- WEEK 2 MINI-PROJECT: Talent Health Fix-It Plan ---\nCompany: ${
            caseCompanies.find((c) => c.id === w2ProjectCompany)?.name || w2ProjectCompany
          }\n\n${w2ProjectNotes || 'No notes drafted yet.'}`;

    navigator.clipboard.writeText(text);
    setCopiedNotification(`Week ${weekNum} project copied to clipboard!`);
    setTimeout(() => setCopiedNotification(null), 3000);
  };

  const handleSaveNotes = (weekNum: 1 | 2, text: string) => {
    if (weekNum === 1) {
      setW1ProjectNotes(text);
      try {
        localStorage.setItem('hrbp_w1_project_notes', text);
      } catch {}
    } else {
      setW2ProjectNotes(text);
      try {
        localStorage.setItem('hrbp_w2_project_notes', text);
      } catch {}
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-900 text-emerald-100 px-4 py-2.5 rounded-xl shadow-xl border border-emerald-700 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{copiedNotification}</span>
        </div>
      )}

      {/* TOP BANNER / HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
              Hands-On Case Simulation
            </span>
            <span className="text-xs text-slate-400">4-Week Practical Executive Program</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <span>🎯</span> HRBP Strategic Course Dashboard
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Move from theory to commercial execution. Follow 3 real case companies through their P&L, workforce planning, sourcing mix, calibration, and 90-day retention architecture.
          </p>
        </div>
      </div>

      {/* PROGRAM NAVIGATION BAR */}
      <div className="bg-slate-900 rounded-xl p-1.5 flex flex-wrap sm:flex-nowrap gap-1.5 shadow-md border border-slate-800">
        <button
          onClick={() => setActiveWeek(1)}
          className={`flex-1 py-3 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
            activeWeek === 1
              ? 'bg-teal-600 text-white shadow-md shadow-teal-900/40'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <span>WEEK 1: Business Acumen</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-teal-900/60 text-teal-200">
            {week1Checks.filter(Boolean).length}/5
          </span>
        </button>

        <button
          onClick={() => setActiveWeek(2)}
          className={`flex-1 py-3 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
            activeWeek === 2
              ? 'bg-teal-600 text-white shadow-md shadow-teal-900/40'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <span>WEEK 2: Talent & Performance</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-teal-900/60 text-teal-200">
            {week2Checks.filter(Boolean).length}/5
          </span>
        </button>

        <div
          title="Unlocks upon completing Weeks 1 & 2"
          className="flex-1 py-3 px-4 rounded-lg text-xs sm:text-sm font-semibold text-slate-500 bg-slate-950/40 border border-slate-800/80 text-center flex items-center justify-center gap-2 cursor-not-allowed select-none"
        >
          <Lock className="w-3.5 h-3.5 text-slate-600" />
          <span>WEEK 3: Data & Culture</span>
          <span className="text-[10px] uppercase font-bold text-slate-500">Locked</span>
        </div>

        <div
          title="Unlocks upon completing Weeks 1, 2 & 3"
          className="flex-1 py-3 px-4 rounded-lg text-xs sm:text-sm font-semibold text-slate-500 bg-slate-950/40 border border-slate-800/80 text-center flex items-center justify-center gap-2 cursor-not-allowed select-none"
        >
          <Lock className="w-3.5 h-3.5 text-slate-600" />
          <span>WEEK 4: Strategic Partnering</span>
          <span className="text-[10px] uppercase font-bold text-slate-500">Locked</span>
        </div>
      </div>

      {/* PROGRESS TRACKER FOR ACTIVE WEEK */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              WEEK {activeWeek} PROGRESS
            </h3>
            <p className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {completedCount} of 5 practical days completed ({progressPct}%)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={expandAllDays}
              className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <button
              onClick={collapseAllDays}
              className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Progress Bar Fill */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-teal-700 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 3 CASE COMPANIES BANNER */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>The 3 Program Case Companies</span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click any company to inspect full P&L and talent metrics
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {caseCompanies.map((company) => {
            const isSelected = selectedCompanyId === company.id;
            return (
              <div
                key={company.id}
                onClick={() => setSelectedCompanyId(isSelected ? null : company.id)}
                className={`bg-white dark:bg-slate-900 rounded-xl p-5 border-l-4 border-l-teal-500 border-t border-r border-b transition-all duration-200 shadow-sm cursor-pointer hover:shadow-md ${
                  isSelected
                    ? 'border-teal-500 ring-2 ring-teal-500/20 bg-teal-50/20 dark:bg-slate-850'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{company.emoji}</span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">
                      {company.name}
                    </h4>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {company.industry.split('/')[0]}
                  </span>
                </div>

                <div className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">Headcount:</span> {company.headcount} employees
                    <span className="mx-1.5">•</span>
                    <span className="font-semibold text-slate-900 dark:text-white">Attrition:</span> {company.attritionRate}%
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">Revenue / HC:</span> {company.revenuePerEmployee}
                    <span className="mx-1.5">•</span>
                    <span className="font-semibold text-slate-900 dark:text-white">Cost %:</span> {company.headcountCostPct}%
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs text-amber-800 dark:text-amber-300/90 font-medium line-clamp-2">
                    <span className="font-bold">Challenge:</span> {company.challenge}
                  </p>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-3 border-t border-teal-200 dark:border-teal-900/60 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    <p className="italic text-slate-600 dark:text-slate-400 leading-relaxed">
                      {company.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg">
                        <span className="text-[10px] text-slate-500 uppercase block">Annual Revenue</span>
                        <span className="font-bold text-slate-900 dark:text-white">{company.annualRevenue}</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg">
                        <span className="text-[10px] text-slate-500 uppercase block">Total People Cost</span>
                        <span className="font-bold text-slate-900 dark:text-white">{company.headcountCost}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* DAY-BY-DAY ACCORDION CARDS */}
      <div className="space-y-4">
        {activeDays.map((dayNum, idx) => {
          const ex = dayCaseExercises[dayNum];
          if (!ex) return null;
          const isOpen = !!openDays[dayNum];
          const isChecked = activeWeek === 1 ? !!week1Checks[idx] : !!week2Checks[idx];
          const isTemplateOpen = !!openTemplates[ex.template.id];

          return (
            <div
              key={dayNum}
              className={`bg-white dark:bg-slate-900 rounded-xl border transition-all duration-200 overflow-hidden shadow-sm ${
                isOpen
                  ? 'border-teal-500/80 dark:border-teal-600 ring-2 ring-teal-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Day Header */}
              <div
                onClick={() => toggleDayOpen(dayNum)}
                className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-850 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => handleToggleDayCheck(activeWeek, idx)}
                    className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-teal-600 focus:ring-teal-500 accent-teal-600 cursor-pointer"
                  />
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{ex.title}</span>
                      {isChecked && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Done
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {ex.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {onJumpToDay && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToDay(dayNum);
                      }}
                      className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 px-2 py-1 rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
                    >
                      <span>Full Lesson</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                  <span className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </div>
              </div>

              {/* Day Body */}
              {isOpen && (
                <div className="px-4 pb-5 sm:px-6 sm:pb-6 space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                  {/* 1. CONCEPT (TEAL BLOCK) */}
                  <div className="bg-teal-50/70 dark:bg-teal-950/30 border-l-4 border-teal-500 rounded-r-lg p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                      <span>📘 Concept:</span>
                      <span>{ex.concept.highlight}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {ex.concept.description}
                    </p>
                  </div>

                  {/* 2. REAL BUSINESS DATA (AMBER BLOCK) */}
                  <div className="bg-amber-50/80 dark:bg-amber-950/30 border-l-4 border-amber-500 rounded-r-lg p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <span>🎯 Real Business Data:</span>
                      <span>{ex.realBusinessData.highlight}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-mono text-[13px]">
                      {ex.realBusinessData.description}
                    </p>
                  </div>

                  {/* 3. YOUR TASK (BLUE BLOCK) */}
                  <div className="bg-blue-50/80 dark:bg-blue-950/30 border-l-4 border-blue-500 rounded-r-lg p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                      🛠️ Your Task
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                      {ex.task.instruction}
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300/90 italic mt-1">
                      Deliverable: {ex.task.deliverable}
                    </p>
                  </div>

                  {/* 4. TEMPLATE (PURPLE BLOCK) */}
                  <div className="bg-purple-50/70 dark:bg-purple-950/30 border-l-4 border-purple-500 rounded-r-lg p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300">
                        📂 Working Template
                      </div>
                      <button
                        onClick={() => toggleTemplateOpen(ex.template.id)}
                        className="inline-flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer w-fit"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>{isTemplateOpen ? 'Hide Template' : ex.template.buttonLabel}</span>
                      </button>
                    </div>

                    {isTemplateOpen && (
                      <div className="bg-white dark:bg-slate-950 border border-purple-200 dark:border-purple-900 rounded-lg p-4 space-y-3 mt-2 shadow-inner">
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                            {ex.template.title}
                          </h4>
                          {ex.template.description && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {ex.template.description}
                            </p>
                          )}
                        </div>

                        {/* Interactive Table Replica */}
                        <div className="overflow-x-auto rounded border border-slate-200 dark:border-slate-800">
                          <table className="w-full text-xs text-left border-collapse">
                            <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
                              <tr>
                                {ex.template.columns.map((col, cIdx) => (
                                  <th key={cIdx} className="p-2.5 whitespace-nowrap">
                                    {col}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                              {ex.template.defaultRows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                                  {ex.template.columns.map((col, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="p-2.5 text-slate-700 dark:text-slate-300 align-top leading-relaxed"
                                    >
                                      {row[col] || '-'}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {ex.template.calcHint && (
                          <div className="bg-purple-100/50 dark:bg-purple-950/50 p-2.5 rounded text-xs text-purple-900 dark:text-purple-200 font-mono flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                            <span>{ex.template.calcHint}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 5. SELF-CHECK (GREEN BLOCK) */}
                  <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border-l-4 border-emerald-500 rounded-r-lg p-4 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      ✅ Self-Check
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                      {ex.selfCheck}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* WEEKLY MINI-PROJECT CAPSTONE BLOCK */}
      {activeWeek === 1 ? (
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🏁</span>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-teal-300">
                  WEEK 1 MINI-PROJECT: Business Understanding Brief
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Synthesize P&L analysis, CEO scorecard, stakeholder power map, and workforce capacity.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={w1ProjectCompany}
                onChange={(e) => setW1ProjectCompany(e.target.value)}
                className="bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-teal-400"
              >
                <option value="verve">💻 Verve Tech Solutions</option>
                <option value="prakash">🏭 Prakash Manufacturing</option>
                <option value="loop">🛍️ Loop Retail Co</option>
              </select>
              <button
                onClick={() => handleCopyProject(1)}
                className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Brief</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-white mb-1">Assignment Prompt:</p>
            Pick ONE case company. Submit a 2-page &quot;Business Understanding Brief&quot; covering:
            <ul className="list-disc pl-5 mt-1.5 space-y-1 text-slate-300">
              <li>1. <b>P&L Diagnosis:</b> Revenue, Headcount Cost %, and whether headcount is driving growth or margin drag.</li>
              <li>2. <b>CEO Scorecard:</b> Revenue/Employee, Cost/Hire, Time to Productivity, and commercial risks.</li>
              <li>3. <b>Stakeholder Map:</b> Key decision-makers, influencers, and sequencing strategy.</li>
              <li>4. <b>Workforce Capacity Gap:</b> Gross hiring requirement accounting for attrition buffer.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Your Interactive Project Draft &amp; Executive Notes:
            </label>
            <textarea
              rows={6}
              value={w1ProjectNotes}
              onChange={(e) => handleSaveNotes(1, e.target.value)}
              placeholder={`Draft your Week 1 Business Understanding Brief for ${
                caseCompanies.find((c) => c.id === w1ProjectCompany)?.name
              } here...\n\nExample:\n1. P&L Diagnosis: At 57.9% HC cost, our EBITDA is under pressure due to ₹85,000 cost-per-hire...\n2. Scorecard: Rev/Employee of ₹28L lags benchmark by 20% due to 45-day onboarding ramp...\n3. Stakeholder Strategy: Align with VP Engineering on hybrid policy before meeting union council...\n4. Workforce Plan: Need 515 gross hires to net 200 after 35% seasonal attrition buffer.`}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-400 placeholder:text-slate-600 leading-relaxed"
            />
            <p className="text-[11px] text-slate-500">
              Auto-saved locally. This brief serves as the baseline for your Week 2 Talent Health Fix-It Plan.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🏁</span>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-teal-300">
                  WEEK 2 MINI-PROJECT: Talent Health Fix-It Plan
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Complete talent overhaul covering sourcing ROI, calibration, compa-ratio, 9-box succession, and 90-day onboarding.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={w2ProjectCompany}
                onChange={(e) => setW2ProjectCompany(e.target.value)}
                className="bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-teal-400"
              >
                <option value="verve">💻 Verve Tech Solutions</option>
                <option value="prakash">🏭 Prakash Manufacturing</option>
                <option value="loop">🛍️ Loop Retail Co</option>
              </select>
              <button
                onClick={() => handleCopyProject(2)}
                className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Plan</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-white mb-1">Assignment Prompt:</p>
            Using the SAME company you chose in Week 1, build a complete &quot;Talent Health Fix-It Plan&quot; covering:
            <ul className="list-disc pl-5 mt-1.5 space-y-1 text-slate-300">
              <li>1. <b>Sourcing Channel Shift:</b> Reallocate budget to cut blended cost-per-hire by ≥ 20%.</li>
              <li>2. <b>Calibration Architecture:</b> Fix rating inflation (e.g., Prakash Mfg&apos;s 85% Exceeds).</li>
              <li>3. <b>Pay Competitiveness:</b> Flag roles with compa-ratio &lt; 0.90 and target retention adjustments.</li>
              <li>4. <b>Succession Bench:</b> Plot core roles on 9-Box and eliminate zero-successor vulnerabilities.</li>
              <li>5. <b>Onboarding Redesign:</b> 90-day manager-led journey to eliminate early 6-month regret exits.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Your Interactive Project Draft &amp; Executive Notes:
            </label>
            <textarea
              rows={6}
              value={w2ProjectNotes}
              onChange={(e) => handleSaveNotes(2, e.target.value)}
              placeholder={`Draft your Week 2 Talent Health Fix-It Plan for ${
                caseCompanies.find((c) => c.id === w2ProjectCompany)?.name
              } here...\n\nExample:\n1. Sourcing Optimization: Shift referrals to 60%, cut agency to 10%, reducing blended cost from ₹55,500 to ₹34,500...\n2. Calibration Overhaul: 45-min panel with objective scrap & safety metrics to recalibrate 85% Exceeds to top 15%...\n3. Compa-Ratio Fix: Bridge 0.85 Software Engineer ratio via ₹1.5L retention bonus...\n4. 9-Box Succession: Fast-track Rahul to Store Manager within 90 days to close single point of failure...\n5. Onboarding: Day 1-30-60-90 manager milestones to eliminate 40% early churn.`}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-400 placeholder:text-slate-600 leading-relaxed"
            />
            <p className="text-[11px] text-slate-500">
              Auto-saved locally. Combined with Week 1, this forms your comprehensive board-ready talent portfolio.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
