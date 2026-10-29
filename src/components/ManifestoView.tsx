import React, { useState } from 'react';
import {
  hrEvolutionEras,
  launchpadReasons,
  maturityLevels,
  uncomfortableTruths,
  assessmentQuestions,
} from '../data/businessImpactData';
import { TAGLINE, COURSE_TITLE } from '../constants/brand';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  Shield,
  Layers,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Compass,
  DollarSign,
  Briefcase,
} from 'lucide-react';

interface ManifestoViewProps {
  onNavigateTab?: (tab: 'fees' | 'knowledge') => void;
}

export const ManifestoView: React.FC<ManifestoViewProps> = ({ onNavigateTab }) => {
  // Self assessment state
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, number>>({});
  const [showAssessmentScore, setShowAssessmentScore] = useState(false);

  const handleSelectOption = (qId: number, level: number) => {
    setAssessmentAnswers((prev) => ({ ...prev, [qId]: level }));
  };

  const calculateAssessmentResult = () => {
    const values = Object.values(assessmentAnswers);
    if (values.length === 0) return null;
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    if (avg >= 3.5) return maturityLevels[3]; // Level 4
    if (avg >= 2.5) return maturityLevels[2]; // Level 3
    if (avg >= 1.5) return maturityLevels[1]; // Level 2
    return maturityLevels[0]; // Level 1
  };

  const assessedLevel = calculateAssessmentResult();

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-16">
      {/* ============================================================= */}
      {/* 1. HERO MANIFESTO BANNER */}
      {/* ============================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-400 text-slate-950">
            <span>📢</span>
            <span>The HRBP Manifesto</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Why HRBPs Will Lead the C-Suite of Human Capital
          </h1>

          {/* EXACT HERO TAGLINE */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-transparent border-l-4 border-l-amber-400 border-t border-r border-b border-slate-800">
            <p className="text-lg sm:text-xl font-extrabold text-amber-300 italic tracking-wide">
              &ldquo;{TAGLINE}&rdquo;
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            For three decades, HR was told to sit at the table. But sitting at the table means nothing if you speak in feelings while the CEO and CFO speak in money. The modern HR Business Partner is not a welfare coordinator; you are an internal human capital investment banker. You allocate payroll, diagnose operational drag, eliminate misclassification risk, and turn capability into enterprise value.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onNavigateTab && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateTab('fees')}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>View Fees &amp; Seat Availability</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('knowledge')}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Knowledge Bank</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 2. THE 5 ERAS OF HR EVOLUTION TIMELINE */}
      {/* ============================================================= */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            The Historical Arc
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            The 5 Eras of Human Resources (1900 – 2030)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Where HR came from, and why the current era belongs to commercially-fluent HRBPs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {hrEvolutionEras.map((era, i) => (
            <div
              key={i}
              className={`rounded-2xl p-5 border flex flex-col justify-between transition-all duration-200 ${
                i === 4
                  ? 'bg-gradient-to-b from-indigo-900 via-slate-900 to-slate-950 text-white border-amber-400 ring-2 ring-amber-400/20 shadow-xl'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-xs'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                      i === 4
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {era.era}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {era.period}
                  </span>
                </div>

                <h3 className="font-extrabold text-sm leading-snug">
                  {era.title}
                </h3>

                <p className="text-xs text-indigo-600 dark:text-indigo-300 font-semibold italic">
                  &ldquo;{era.paradigm}&rdquo;
                </p>

                <p className={`text-xs leading-relaxed ${i === 4 ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>
                  {era.operationalFocus}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-1 text-[11px]">
                <div className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                  Observed Metric:
                </div>
                <div className={i === 4 ? 'text-teal-300 font-mono' : 'text-slate-700 dark:text-slate-300 font-mono'}>
                  {era.metricObserved}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================= */}
      {/* 3. WHY THE HRBP SEAT IS THE LAUNCHPAD TO CPO */}
      {/* ============================================================= */}
      <section className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Structural Advantage
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            5 Structural Reasons the HRBP Seat Is the Launchpad to CPO
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Why generalist recruiters and benefits administrators hit a ceiling, while HRBPs ascend to the boardroom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {launchpadReasons.map((reason) => (
            <div
              key={reason.number}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-black text-sm flex items-center justify-center">
                #{reason.number}
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {reason.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {reason.coreTruth}
              </p>

              <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl text-[11px] text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-0.5">Executive Advantage:</span>
                {reason.cpoAdvantage}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================= */}
      {/* 4. THE 4 LEVELS OF HRBP MATURITY RUBRIC */}
      {/* ============================================================= */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Diagnostic Rubric
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            The 4 Levels of HRBP Maturity
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Diagnose where your daily behavior sits on the spectrum from Administrator to Value Creator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {maturityLevels.map((lvl) => (
            <div
              key={lvl.level}
              className={`rounded-2xl p-5 border flex flex-col justify-between ${
                lvl.level === 4
                  ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-400 dark:border-indigo-600 ring-2 ring-indigo-500/10'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">
                    Level {lvl.level}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {lvl.percentageOfIndustry}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  {lvl.title}
                </h3>

                <p className="text-xs italic text-slate-500 dark:text-slate-400">
                  &ldquo;{lvl.tagline}&rdquo;
                </p>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lvl.mindset}
                </p>

                <div className="pt-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Typical Output:
                  </span>
                  <ul className="space-y-1">
                    {lvl.typicalDeliverables.map((d, dIdx) => (
                      <li key={dIdx} className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                        <span className="text-indigo-500">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                <span className="font-bold text-slate-500 uppercase text-[10px] block">CFO Perception:</span>
                <span className="text-slate-700 dark:text-slate-300 italic">
                  {lvl.cfoPerception}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================= */}
      {/* 5. THE 6 UNCOMFORTABLE TRUTHS */}
      {/* ============================================================= */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6 border border-slate-800">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            The Reality Check
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            6 Uncomfortable Truths Modern HR Must Face
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            The hard boundaries separating feel-good personnel activities from audited enterprise value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {uncomfortableTruths.map((t) => (
            <div
              key={t.number}
              className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">
                  {t.number}
                </span>
                <h3 className="font-bold text-sm text-amber-300">{t.trap}</h3>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <p>
                  <span className="font-semibold text-rose-400">Surface Illusion:</span> {t.surfaceBehavior}
                </p>
                <p>
                  <span className="font-semibold text-amber-400">Commercial Pathology:</span> {t.commercialPathology}
                </p>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-300 font-medium">
                  <span className="font-bold block text-white mb-0.5">The Executive Shift:</span>
                  {t.executiveShift}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================= */}
      {/* 6. THE VALUE AXIOM & FINAL CTA */}
      {/* ============================================================= */}
      <section className="text-center bg-gradient-to-tr from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 border border-indigo-700/50 shadow-2xl space-y-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            The Sovereign Formula
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            The Value Axiom of the Modern HRBP
          </h2>
          <p className="text-base sm:text-lg text-indigo-200 font-mono bg-indigo-950/70 p-4 rounded-2xl border border-indigo-800">
            Commercial Credibility = (Audited ₹ Impact + Risk Mitigated) ÷ Time to Execution
          </p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Move from answering tickets to designing commercial balance sheets. Enroll in {COURSE_TITLE} and earn the industry&apos;s most rigorous business-partnering certification.
          </p>

          {onNavigateTab && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigateTab('fees')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
              >
                Enroll Now · Check Fees Structure →
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
