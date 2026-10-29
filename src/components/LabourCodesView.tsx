import React, { useState } from 'react';
import {
  Scale,
  DollarSign,
  Users,
  Shield,
  HeartHandshake,
  HardHat,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Calculator,
  ArrowRight,
  Sparkles,
  Building2,
  FileText,
  Clock,
  RotateCcw,
} from 'lucide-react';

export const LabourCodesView: React.FC = () => {
  // Expanded sections state
  const [expandedSection, setExpandedSection] = useState<number | null>(1);

  // SECTION 1: CTC Calculator State
  const [ctcInput, setCtcInput] = useState<number>(1200000); // ₹12,00,000

  // SECTION 2: Is Your Company Covered? State
  const [headcountInput, setHeadcountInput] = useState<number>(150);
  const [industryType, setIndustryType] = useState<'it' | 'manufacturing' | 'services'>('it');
  const [stateInput, setStateInput] = useState<string>('Karnataka');

  // SECTION 3: Social Security Eligibility Checker State
  const [empType, setEmpType] = useState<'permanent' | 'fixed-term' | 'contract' | 'gig'>('fixed-term');
  const [empTenureMonths, setEmpTenureMonths] = useState<number>(18);
  const [empSalaryMonthly, setEmpSalaryMonthly] = useState<number>(65000);

  // SECTION 4: OSH Compliance Audit Checklist State (10 items)
  const [oshAnswers, setOshAnswers] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: true,
    5: false,
    6: true,
    7: false,
    8: true,
    9: true,
    10: false,
  });

  // Mini-Quiz States for 4 Sections
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});

  const toggleSection = (id: number) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const handleQuizSelect = (sectionId: number, qId: number, optionKey: string) => {
    if (quizSubmitted[sectionId]) return;
    setQuizAnswers((prev) => ({
      ...prev,
      [`s${sectionId}_q${qId}`]: optionKey,
    }));
  };

  const submitMiniQuiz = (sectionId: number) => {
    setQuizSubmitted((prev) => ({ ...prev, [sectionId]: true }));
  };

  const resetMiniQuiz = (sectionId: number) => {
    setQuizSubmitted((prev) => ({ ...prev, [sectionId]: false }));
  };

  // ==========================================
  // Section 1: Calculations (Code on Wages)
  // ==========================================
  // Old Structure (typically Basic was 30-40%, heavy on Special Allowance)
  const oldBasic = Math.round(ctcInput * 0.35);
  const oldHra = Math.round(ctcInput * 0.15);
  const oldPfEmployer = Math.round(Math.min(oldBasic, 180000) * 0.12); // PF on actual or capped
  const oldGratuity = Math.round((oldBasic / 26) * 15 * (1 / 12)); // Annual accrual ~ 4.81% of basic
  const oldSpecialAllowance = ctcInput - (oldBasic + oldHra + oldPfEmployer + oldGratuity);
  const oldEmployeePf = oldPfEmployer;
  const oldAnnualTakeHome = ctcInput - (oldPfEmployer * 2 + oldGratuity);
  const oldMonthlyTakeHome = Math.round(oldAnnualTakeHome / 12);

  // New Code Structure (Basic + DA must be >= 50% of Total Remuneration)
  const newBasic = Math.round(ctcInput * 0.50);
  const newHra = Math.round(ctcInput * 0.20);
  const newPfEmployer = Math.round(newBasic * 0.12); // PF 12% on minimum 50% basic
  const newGratuity = Math.round((newBasic / 26) * 15 * (1 / 12)); // Gratuity provision increases
  const newSpecialAllowance = Math.max(0, ctcInput - (newBasic + newHra + newPfEmployer + newGratuity));
  const newEmployeePf = newPfEmployer;
  const newAnnualTakeHome = ctcInput - (newPfEmployer * 2 + newGratuity);
  const newMonthlyTakeHome = Math.round(newAnnualTakeHome / 12);

  const monthlyTakeHomeDiff = newMonthlyTakeHome - oldMonthlyTakeHome;
  const annualRetirementBoost = (newPfEmployer + newGratuity) * 2 - (oldPfEmployer + oldGratuity) * 2;

  // ==========================================
  // Section 4: OSH Compliance Score
  // ==========================================
  const oshPassedCount = Object.values(oshAnswers).filter(Boolean).length;
  const oshPct = Math.round((oshPassedCount / 10) * 100);

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-blue-500/10 transform skew-x-12 pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-400/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5 text-blue-400" />
            <span>Statutory Labor Reforms Masterclass</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            India's 4 Labour Codes (2020)
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Consolidating 29 central labor laws into 4 unified codes. Master wage restructuring,
            the 50% basic rule, standing order thresholds, gig worker social security, and health &amp; safety compliance.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
            <span className="px-3 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
              1. Code on Wages (2019)
            </span>
            <span className="px-3 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
              2. Industrial Relations Code (2020)
            </span>
            <span className="px-3 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
              3. Social Security Code (2020)
            </span>
            <span className="px-3 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
              4. OSH &amp; Working Conditions Code (2020)
            </span>
          </div>
        </div>
      </div>

      {/* 4 Expandable Masterclass Sections */}
      <div className="space-y-6">
        {/* ========================================================================= */}
        {/* SECTION 1: CODE ON WAGES, 2019 */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(1)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-blue-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                1
              </span>
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                  Code 1 of 4 · Amalgamating 4 Legacy Wage Enactments
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Code on Wages, 2019 &amp; The 50% Basic Pay Architecture
                </h2>
              </div>
            </div>
            {expandedSection === 1 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 1 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              {/* Detailed Lesson Text */}
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  The <strong>Code on Wages, 2019</strong> subsumes four legacy statutes: the{' '}
                  <em>Payment of Wages Act 1936</em>, <em>Minimum Wages Act 1948</em>,{' '}
                  <em>Payment of Bonus Act 1965</em>, and <em>Equal Remuneration Act 1976</em>.
                  Its most disruptive provision is the unified statutory definition of <strong>"Wages" under Section 2(y)</strong>.
                </p>
                <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-500 rounded-r-lg space-y-1">
                  <h4 className="font-bold text-amber-950 dark:text-amber-200 text-sm">
                    ⚠️ The 50% Basic Pay Rule (Section 2(y) Proviso):
                  </h4>
                  <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-300">
                    If excluded allowances (HRA, conveyance, special allowance, medical reimbursements) exceed
                    <strong> 50% of total remuneration</strong>, the excess portion is deemed to be part of "wages"
                    and added back to Basic. Consequently, Basic Pay + Dearness Allowance must constitute at least
                    <strong> 50% of the employee's Cost-to-Company (CTC)</strong>.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      National Floor Wage Concept
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      The Central Government notifies a statutory National Floor Wage based on minimum living standards.
                      State Governments can set higher minimum wages across skills and regions, but{' '}
                      <strong>no state minimum wage can fall below the national floor wage</strong>.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Gender-Neutral Equal Remuneration
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Strict prohibition against wage discrimination on ground of gender for same work or work of a similar nature.
                      Extends beyond hiring to promotions, training, and working conditions across all organized and unorganized entities.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Overtime Multiplier &amp; Register Rationalization
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Overtime is strictly compensable at <strong>not less than twice the normal rate of wages (2×)</strong> for hours worked beyond 8 hours/day or 48 hours/week.
                    Replaces legacy physical ledgers with unified digital wage registers and mandatory electronic salary slips.
                  </p>
                </div>

                {/* 🇮🇳 Real Corporate Case Example */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-50/70 via-white to-blue-50/40 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-amber-200 dark:border-amber-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Corporate Implementation: IT &amp; Engineering Conglomerates (TCS, L&amp;T, Infosys)
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    Prior to the Code, entry-level IT services salary structures in India maintained Basic pay at 30-35% of ₹3.6L CTC,
                    with up to 55% allocated to "Special Allowance" to optimize employer PF and Gratuity liabilities. When modeling the 50% rule,
                    tier-1 IT companies budgeted an incremental <strong>2.8% to 4.2% increase in total retirement provisioning costs</strong>,
                    while employee in-hand monthly take-home dropped by 4-6% due to higher compulsory EPF deductions.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: 50% Rule CTC Simulator */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-blue-200 dark:border-blue-900/60 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Interactive CTC Restructuring Simulator: Old vs New Wage Code
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    Model Section 2(y) 50% Basic Threshold
                  </span>
                </div>

                {/* Input Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">Annual Cost-to-Company (CTC):</span>
                    <span className="text-blue-700 dark:text-blue-400 font-mono text-base font-bold">
                      ₹{ctcInput.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300000}
                    max={5000000}
                    step={50000}
                    value={ctcInput}
                    onChange={(e) => setCtcInput(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>₹3,00,000 (Junior)</span>
                    <span>₹12,00,000 (Mid-Senior)</span>
                    <span>₹50,00,000 (Director)</span>
                  </div>
                </div>

                {/* Side-by-Side Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {/* Old Structure */}
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between border-b pb-2 border-slate-100 dark:border-slate-800">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Legacy Pre-Code Structure
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        Basic ~35%
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Basic Salary (35%):</span>
                        <span className="font-mono font-medium">₹{oldBasic.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">HRA (15%):</span>
                        <span className="font-mono font-medium">₹{oldHra.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Special Allowance (~45%):</span>
                        <span className="font-mono font-medium">₹{oldSpecialAllowance.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-amber-700 dark:text-amber-400">
                        <span>Employer PF (12% of basic):</span>
                        <span className="font-mono font-medium">₹{oldPfEmployer.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-amber-700 dark:text-amber-400">
                        <span>Gratuity Accrual (4.81%):</span>
                        <span className="font-mono font-medium">₹{oldGratuity.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between font-bold text-sm text-slate-900 dark:text-white">
                        <span>Monthly Take-Home:</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          ₹{oldMonthlyTakeHome.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* New Code Structure */}
                  <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 space-y-3">
                    <div className="flex items-center justify-between border-b pb-2 border-blue-200 dark:border-blue-900/60">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                        New Wage Code Structure
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-600 text-white font-bold">
                        Basic = 50%
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between font-semibold text-blue-900 dark:text-blue-200">
                        <span>Basic Salary (50% Mandatory):</span>
                        <span className="font-mono">₹{newBasic.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">HRA (20%):</span>
                        <span className="font-mono font-medium">₹{newHra.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Special Allowance:</span>
                        <span className="font-mono font-medium">₹{newSpecialAllowance.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-blue-700 dark:text-blue-300 font-semibold">
                        <span>Employer PF (12% of 50% basic):</span>
                        <span className="font-mono">₹{newPfEmployer.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-blue-700 dark:text-blue-300 font-semibold">
                        <span>Gratuity Accrual (4.81%):</span>
                        <span className="font-mono">₹{newGratuity.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="pt-2 border-t border-blue-200 dark:border-blue-800 flex justify-between font-bold text-sm text-blue-950 dark:text-white">
                        <span>Monthly Take-Home:</span>
                        <span className="font-mono text-blue-700 dark:text-blue-300">
                          ₹{newMonthlyTakeHome.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Net Impact Callout */}
                <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">
                      <strong>Executive HRBP Takeaway:</strong> In-hand monthly salary shifts by{' '}
                      <span className={monthlyTakeHomeDiff < 0 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                        ₹{Math.abs(monthlyTakeHomeDiff).toLocaleString('en-IN')}/month
                      </span>
                      , while the employee's annual retirement corpus (EPF + Gratuity) increases by{' '}
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                        +₹{annualRetirementBoost.toLocaleString('en-IN')}/year
                      </span>.
                    </span>
                  </div>
                </div>
              </div>

              {/* 3-Question Mini Quiz */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                    Code on Wages Mini-Quiz (3 Questions)
                  </h4>
                  {quizSubmitted[1] && (
                    <button
                      type="button"
                      onClick={() => resetMiniQuiz(1)}
                      className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Retake
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {/* Q1 */}
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      1. Under Section 2(y) of the Code on Wages, what is the maximum permissible percentage of excluded allowances before they are added back to basic wages?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '30%' },
                        { key: 'B', text: '50% (Correct)' },
                        { key: 'C', text: '65%' },
                        { key: 'D', text: '80%' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(1, 1, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s1_q1'] === opt.key
                              ? quizSubmitted[1]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-blue-100 text-blue-900 border-blue-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q2 */}
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      2. What is the statutory overtime compensation rate mandated under the Code on Wages for work done beyond standard hours?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '1.25× ordinary wage' },
                        { key: 'B', text: '1.5× ordinary wage' },
                        { key: 'C', text: '2.0× ordinary wage (Correct)' },
                        { key: 'D', text: 'Compensatory off only' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(1, 2, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s1_q2'] === opt.key
                              ? quizSubmitted[1]
                                ? opt.key === 'C'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-blue-100 text-blue-900 border-blue-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3 */}
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      3. Can any Indian state government fix a minimum wage rate that is lower than the National Floor Wage notified by the Centre?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: 'Yes, if state GDP is below average' },
                        { key: 'B', text: 'No, state minimum wages cannot fall below the National Floor Wage (Correct)' },
                        { key: 'C', text: 'Yes, with Governor approval' },
                        { key: 'D', text: 'Only in Special Economic Zones (SEZs)' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(1, 3, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s1_q3'] === opt.key
                              ? quizSubmitted[1]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-blue-100 text-blue-900 border-blue-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!quizSubmitted[1] && (
                  <button
                    type="button"
                    onClick={() => submitMiniQuiz(1)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Mini-Quiz
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 2: INDUSTRIAL RELATIONS CODE, 2020 */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(2)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-purple-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                2
              </span>
              <div>
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block">
                  Code 2 of 4 · Modernizing Dispute Resolution &amp; Flexibility
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Industrial Relations Code, 2020 &amp; Operational Thresholds
                </h2>
              </div>
            </div>
            {expandedSection === 2 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 2 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  The <strong>Industrial Relations Code, 2020</strong> integrates the legacy{' '}
                  <em>Industrial Disputes Act 1947</em>, <em>Trade Unions Act 1926</em>, and{' '}
                  <em>Industrial Employment (Standing Orders) Act 1946</em>. It provides unprecedented operational flexibility
                  while tightening strike protocols across both manufacturing and service establishments.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300">
                      Standing Orders &amp; Layoff Threshold (Raised to 300)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      The statutory threshold for formulating mandatory certified <strong>Standing Orders</strong> and seeking prior
                      government permission for retrenchment, layoffs, or plant closure has been dramatically raised from
                      <strong> 100 workers to 300 workers</strong>. This unleashes business scaling for mid-tier factories and logistics hubs.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300">
                      Mandatory 60-Day Strike Notice
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      Flash strikes are eliminated. No worker may go on strike without giving a{' '}
                      <strong>mandatory 14 to 60-day advance notice</strong>. Strike is prohibited during conciliation proceedings
                      and for 7 days post-conciliation. Previously, this applied only to "public utility services".
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Fixed-Term Employment Formalization
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Employers can now hire workers on fixed-term contracts for specific projects or cyclical demand across all sectors.
                      Fixed-term employees are entitled to <strong>identical statutory wages, benefits, allowances, and pro-rata gratuity</strong> as permanent workers.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Single Negotiating Union / Council
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      If an establishment has multiple registered unions, a single union with <strong>at least 51% worker support</strong> is recognized
                      as the Sole Negotiating Union. If no union meets 51%, a Negotiating Council is formed comprising unions having 20%+ representation.
                    </p>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-purple-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-purple-200 dark:border-purple-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Automotive &amp; Industrial Case Study: Maruti Suzuki Manesar &amp; Bajaj Auto
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    Following historic union conflicts in auto belts (Gurugram-Manesar and Chakan-Pune), the IR Code’s 60-day notice requirement
                    and the formal statutory recognition of Fixed-Term Employment (FTE) have enabled automakers to directly engage skilled assembly technicians
                    on transparent 1-to-3 year contracts with full ESI and Gratuity benefits, eliminating abusive third-party contractor middleman margins.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: "Is Your Company Covered?" */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-purple-200 dark:border-purple-900/60 space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive Tool: Industrial Relations Compliance Threshold Checker
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Total Headcount (Workers + Staff):
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={5000}
                      value={headcountInput}
                      onChange={(e) => setHeadcountInput(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Industry Sector:
                    </label>
                    <select
                      value={industryType}
                      onChange={(e) => setIndustryType(e.target.value as any)}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                    >
                      <option value="it">Information Technology / SaaS</option>
                      <option value="manufacturing">Manufacturing / Engineering</option>
                      <option value="services">Logistics &amp; Services</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Operating State:
                    </label>
                    <select
                      value={stateInput}
                      onChange={(e) => setStateInput(e.target.value)}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                    >
                      <option value="Karnataka">Karnataka</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Telangana">Telangana</option>
                    </select>
                  </div>
                </div>

                {/* Output Compliance Card */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                    Compliance Obligations for Headcount of {headcountInput} in {stateInput}:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border flex items-start gap-2">
                      <span className={headcountInput >= 300 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-bold'}>
                        {headcountInput >= 300 ? '⚠️ MANDATORY' : '✅ EXEMPT'}
                      </span>
                      <span>
                        <strong>Certified Standing Orders:</strong>{' '}
                        {headcountInput >= 300
                          ? 'Required. Must draft and certify Model Standing Orders under Section 28.'
                          : 'Exempt under IR Code 2020 (Threshold increased to 300).'}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border flex items-start gap-2">
                      <span className={headcountInput >= 300 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                        {headcountInput >= 300 ? '⚠️ PERMISSION REQ.' : '✅ DIRECT NOTICE'}
                      </span>
                      <span>
                        <strong>Retrenchment / Layoff Approval:</strong>{' '}
                        {headcountInput >= 300
                          ? 'Prior government permission mandatory for layoffs or retrenchment.'
                          : 'Prior government approval NOT required; 30-day notice + 15 days/year severance applies.'}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border flex items-start gap-2">
                      <span className={headcountInput >= 100 ? 'text-blue-600 font-bold' : 'text-slate-400 font-medium'}>
                        {headcountInput >= 100 ? 'COMPULSORY' : 'OPTIONAL'}
                      </span>
                      <span>
                        <strong>Works Committee:</strong>{' '}
                        {headcountInput >= 100
                          ? 'Mandatory joint labor-management Works Committee with equal representation.'
                          : 'Not statutorily mandated below 100 workers.'}
                      </span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border flex items-start gap-2">
                      <span className="text-purple-600 font-bold">APPLIES</span>
                      <span>
                        <strong>Fixed-Term Employment:</strong> Permitted across all {industryType.toUpperCase()} roles.
                        Must offer parity of wages and pro-rata gratuity if tenure is ≥1 year.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Question Mini Quiz */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-purple-600" />
                    IR Code Mini-Quiz (3 Questions)
                  </h4>
                  {quizSubmitted[2] && (
                    <button
                      type="button"
                      onClick={() => resetMiniQuiz(2)}
                      className="text-xs font-semibold text-purple-600 hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Retake
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      1. What is the revised employee threshold under the IR Code 2020 for mandatory Standing Orders and government retrenchment permission?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '50 employees' },
                        { key: 'B', text: '100 employees' },
                        { key: 'C', text: '300 employees (Correct)' },
                        { key: 'D', text: '500 employees' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(2, 1, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s2_q1'] === opt.key
                              ? quizSubmitted[2]
                                ? opt.key === 'C'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-purple-100 text-purple-900 border-purple-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      2. Under the IR Code 2020, how many days of advance notice is mandatory before any union or worker can call a strike?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: 'No notice required for tech workers' },
                        { key: 'B', text: '14 to 60 days advance notice (Correct)' },
                        { key: 'C', text: '7 days notice' },
                        { key: 'D', text: '90 days notice' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(2, 2, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s2_q2'] === opt.key
                              ? quizSubmitted[2]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-purple-100 text-purple-900 border-purple-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      3. What membership percentage must a single trade union possess to be designated as the Sole Negotiating Union?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: 'At least 51% of workers (Correct)' },
                        { key: 'B', text: 'At least 33%' },
                        { key: 'C', text: 'At least 75%' },
                        { key: 'D', text: 'Any registered union qualifies' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(2, 3, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s2_q3'] === opt.key
                              ? quizSubmitted[2]
                                ? opt.key === 'A'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-purple-100 text-purple-900 border-purple-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!quizSubmitted[2] && (
                  <button
                    type="button"
                    onClick={() => submitMiniQuiz(2)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Mini-Quiz
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 3: SOCIAL SECURITY CODE, 2020 */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(3)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-emerald-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                3
              </span>
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  Code 3 of 4 · Amalgamating EPF, ESI, Gratuity, Maternity &amp; EC Acts
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Code on Social Security, 2020 &amp; Gig Economy Coverage
                </h2>
              </div>
            </div>
            {expandedSection === 3 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 3 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  The <strong>Code on Social Security, 2020</strong> integrates nine core legislations, including the{' '}
                  <em>Employees’ Provident Funds Act 1952</em>, <em>Employees’ State Insurance Act 1948</em>,{' '}
                  <em>Payment of Gratuity Act 1972</em>, and <em>Maternity Benefit Act 1961</em>.
                  For the first time in Indian statutory history, social protection is extended to platform workers, gig economy partners, and fixed-term employees.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Gig &amp; Platform Worker Social Security Fund
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      Online aggregators (ride-hailing, food delivery, e-commerce, home services) must contribute{' '}
                      <strong>1% to 2% of their annual turnover</strong> (capped at 5% of aggregate payments to platform workers)
                      into a National Social Security Board fund providing accident cover, health insurance, and life pensions.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Pro-Rata Gratuity for Fixed-Term Contracts
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      The traditional <strong>5-year continuous service rule is eliminated</strong> for fixed-term employees.
                      A fixed-term worker completing 1 year (or pro-rata on contract completion) is entitled to statutory gratuity calculated at{' '}
                      <strong>15 days wages per completed year</strong>.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Maternity &amp; Mandatory Crèche Provisions
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Guarantees 26 weeks paid maternity leave for female employees with up to 2 surviving children (12 weeks for 3rd+).
                      Every establishment with <strong>50 or more employees</strong> must provide an on-site or shared crèche facility within 500m,
                      permitting 4 daily visits to nursing mothers.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Universal ESIC &amp; Voluntary PF Inclusion
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      ESIC medical benefits are extended to all 740+ districts in India. The statutory wage ceiling remains ₹21,000/month.
                      Establishments with fewer than the mandatory employee thresholds can voluntarily opt in with worker consent.
                    </p>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-emerald-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian Industry Case: Zomato, Swiggy &amp; Urban Company
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    India’s leading quick-commerce and delivery platforms manage over 1.2 million delivery and service partners.
                    Anticipating statutory code enforcement, Zomato and Swiggy introduced dedicated health shields, accidental death covers (up to ₹10L),
                    and maternal support stipends funded via their customer delivery fee margin models.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: Social Security Eligibility Checker */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-emerald-200 dark:border-emerald-900/60 space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <HeartHandshake className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive Tool: Social Security Benefits &amp; Statutory Accrual Checker
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Employment Classification:
                    </label>
                    <select
                      value={empType}
                      onChange={(e) => setEmpType(e.target.value as any)}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                    >
                      <option value="permanent">Permanent Employee</option>
                      <option value="fixed-term">Fixed-Term Employment (FTE)</option>
                      <option value="contract">Contract Worker (Agency)</option>
                      <option value="gig">Gig / Platform Worker</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Total Tenure:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={120}
                        value={empTenureMonths}
                        onChange={(e) => setEmpTenureMonths(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                      />
                      <span className="text-xs text-slate-500 shrink-0">Months</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Monthly Salary / Fee:
                    </label>
                    <input
                      type="number"
                      min={10000}
                      max={500000}
                      step={5000}
                      value={empSalaryMonthly}
                      onChange={(e) => setEmpSalaryMonthly(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>
                </div>

                {/* Calculation Output */}
                {(() => {
                  const basicPay = empSalaryMonthly * 0.5;
                  const isGratuityEligible =
                    empType === 'permanent'
                      ? empTenureMonths >= 60
                      : empType === 'fixed-term'
                      ? empTenureMonths >= 12
                      : false;

                  const gratuityAmount = isGratuityEligible
                    ? Math.round((basicPay / 26) * 15 * (empTenureMonths / 12))
                    : 0;

                  return (
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        Statutory Entitlements for {empType.toUpperCase()} ({empTenureMonths} months tenure):
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                          <span className="block text-slate-500 font-medium">Gratuity Eligibility:</span>
                          <strong className="text-sm font-bold text-slate-900 dark:text-white block mt-1">
                            {isGratuityEligible ? `✅ Eligible: ₹${gratuityAmount.toLocaleString('en-IN')}` : '❌ Not Eligible'}
                          </strong>
                          <span className="text-[11px] text-slate-500 mt-1 block">
                            {empType === 'fixed-term'
                              ? 'FTE receives pro-rata gratuity after 1 year.'
                              : empType === 'permanent'
                              ? '5 years minimum required for permanent staff.'
                              : 'Contract/Gig workers do not receive direct employer gratuity.'}
                          </span>
                        </div>

                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                          <span className="block text-slate-500 font-medium">EPF &amp; Pension (EPS):</span>
                          <strong className="text-sm font-bold text-slate-900 dark:text-white block mt-1">
                            {empType === 'gig' ? 'Voluntary Opt-In' : 'Mandatory 12% + 12%'}
                          </strong>
                          <span className="text-[11px] text-slate-500 mt-1 block">
                            {empType === 'gig'
                              ? 'Aggregators pay into Social Security Fund.'
                              : 'Applicable on Basic + DA.'}
                          </span>
                        </div>

                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                          <span className="block text-slate-500 font-medium">Maternity Benefit:</span>
                          <strong className="text-sm font-bold text-slate-900 dark:text-white block mt-1">
                            {empType !== 'gig' ? '26 Weeks Full Wages' : 'Social Security Fund Grant'}
                          </strong>
                          <span className="text-[11px] text-slate-500 mt-1 block">
                            Requires 80 days worked in trailing 12 months.
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* 3-Question Mini Quiz */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600" />
                    Social Security Mini-Quiz (3 Questions)
                  </h4>
                  {quizSubmitted[3] && (
                    <button
                      type="button"
                      onClick={() => resetMiniQuiz(3)}
                      className="text-xs font-semibold text-emerald-600 hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Retake
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      1. What is the gratuity eligibility service requirement for Fixed-Term Employees under the Social Security Code 2020?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '5 continuous years' },
                        { key: 'B', text: 'Pro-rata on contract completion / 1 year (Correct)' },
                        { key: 'C', text: '10 years' },
                        { key: 'D', text: 'Fixed term workers never get gratuity' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(3, 1, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s3_q1'] === opt.key
                              ? quizSubmitted[3]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      2. What percentage of annual turnover must digital aggregators contribute toward the Gig Workers Social Security Fund?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '0.1%' },
                        { key: 'B', text: '1% to 2% of annual turnover (Correct)' },
                        { key: 'C', text: '10%' },
                        { key: 'D', text: 'Zero (it is fully government funded)' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(3, 2, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s3_q2'] === opt.key
                              ? quizSubmitted[3]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      3. What is the mandatory employee threshold for an establishment to provide a crèche facility?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '10 employees' },
                        { key: 'B', text: '30 female employees' },
                        { key: 'C', text: '50 or more employees (Correct)' },
                        { key: 'D', text: '500 employees' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(3, 3, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s3_q3'] === opt.key
                              ? quizSubmitted[3]
                                ? opt.key === 'C'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!quizSubmitted[3] && (
                  <button
                    type="button"
                    onClick={() => submitMiniQuiz(3)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Mini-Quiz
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 4: OSH & WORKING CONDITIONS CODE, 2020 */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(4)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-amber-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                4
              </span>
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Code 4 of 4 · Consolidating Factories Act, Contract Labour &amp; Shops Acts
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Occupational Safety, Health &amp; Working Conditions Code, 2020
                </h2>
              </div>
            </div>
            {expandedSection === 4 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 4 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  The <strong>OSH Code, 2020</strong> consolidates 13 statutes including the legacy{' '}
                  <em>Factories Act 1948</em>, <em>Contract Labour (Regulation &amp; Abolition) Act 1970</em>, and{' '}
                  <em>Inter-State Migrant Workmen Act 1979</em>. It establishes a pan-India statutory standard for health,
                  safety, overtime limits, and progressive inclusion of women in all shifts.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Women in Night Shifts (7 PM to 6 AM)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      Women are legally permitted to work night shifts in <strong>all establishments and factories</strong>,
                      subject to obtaining their explicit prior consent and ensuring mandatory safety conditions: GPS-monitored transport,
                      female security escorts, well-lit corridors, and internal POSH complaint mechanisms.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Working Hours &amp; Expanded Overtime (125 hrs/quarter)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      Standard working hours remain at <strong>maximum 8 hours/day and 48 hours/week</strong>.
                      To address seasonal and export surges, the statutory overtime ceiling is increased from
                      50 hours to <strong>125 hours per quarter</strong> with 2× wage payment.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Contract Labour Threshold (Raised from 20 to 50)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Contract labour licensing and statutory registration apply only if an establishment employs{' '}
                      <strong>50 or more contract workers</strong> (up from 20). Core business activities cannot be outsourced to contract labour
                      except in narrow cases of temporary spikes or specialized technical support.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Annual Leave Threshold Reduced to 180 Days
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      The qualifying threshold to earn statutory annual paid leave (1 day for every 20 days worked)
                      is reduced from <strong>240 working days to 180 working days</strong> in a calendar year,
                      substantially benefiting new hires and contract staff.
                    </p>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-amber-200 dark:border-amber-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian Industry Case: Electronics &amp; Global Capability Centers (Foxconn, Wipro, Amazon)
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    High-tech manufacturing clusters (Foxconn Sriperumbudur, Tata Electronics Hosur) and 24/7 IT GCCs
                    leveraged the OSH Code’s night-shift provisions by instituting centralized transport command centers with automated SOS geofencing,
                    doubling female shopfloor participation from 18% to over 45% within two years.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: 10-Question OSH Compliance Audit Checklist */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-amber-200 dark:border-amber-900/60 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <HardHat className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Interactive Tool: 10-Point OSH Code Statutory Compliance Audit
                    </h3>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    oshPct >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    Audit Score: {oshPassedCount} / 10 ({oshPct}%)
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { id: 1, text: 'Formal electronic/written employment letters issued to 100% of employees and contract workers.' },
                    { id: 2, text: 'Mandatory annual health examination provided free of cost to employees above 40 years.' },
                    { id: 3, text: 'Night-shift female employees provided GPS transport, female security escorts, and CCTV monitoring.' },
                    { id: 4, text: 'Overtime hours recorded and compensated at 2.0× rate with maximum 125 hours/quarter cap.' },
                    { id: 5, text: 'Statutory Safety Committee constituted (mandatory for establishments with 250+ workers or hazardous units).' },
                    { id: 6, text: 'Adequate first-aid facilities, clean drinking water, and separate male/female sanitation stations.' },
                    { id: 7, text: 'On-site or partnered crèche facility established within 500m (for establishments with 50+ staff).' },
                    { id: 8, text: 'Core business activities are NOT outsourced to third-party contract labour agencies.' },
                    { id: 9, text: 'Annual leave accrual calculated at 1 day per 20 days worked after completing 180 days service.' },
                    { id: 10, text: 'Inter-state migrant workers provided journey allowance and registered on central portal.' },
                  ].map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setOshAnswers((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className={`p-3 rounded-lg border text-xs sm:text-sm flex items-start gap-3 cursor-pointer transition-colors ${
                        oshAnswers[item.id]
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!oshAnswers[item.id]}
                        onChange={() => {}}
                        className="w-4 h-4 text-emerald-600 rounded mt-0.5 pointer-events-none accent-emerald-600"
                      />
                      <span className="flex-1 font-medium">{item.text}</span>
                      <span className="text-xs font-bold shrink-0">
                        {oshAnswers[item.id] ? '✅ Compliant' : '⚠️ Non-Compliant'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <strong className="block text-slate-900 dark:text-white font-bold">
                      Audit Finding &amp; Legal Exposure:
                    </strong>
                    <span className="text-slate-600 dark:text-slate-400">
                      {oshPct >= 80
                        ? 'Low Statutory Risk: Establishment demonstrates mature compliance readiness for state inspectorate audits.'
                        : 'High Non-Compliance Exposure: Penalties under Chapter XII of the OSH Code range up to ₹2,00,000 to ₹5,00,000 for recurring violations.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3-Question Mini Quiz */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    OSH Code Mini-Quiz (3 Questions)
                  </h4>
                  {quizSubmitted[4] && (
                    <button
                      type="button"
                      onClick={() => resetMiniQuiz(4)}
                      className="text-xs font-semibold text-amber-600 hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Retake
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      1. Under the OSH Code 2020, what is the revised quarterly overtime limit?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '50 hours per quarter' },
                        { key: 'B', text: '125 hours per quarter (Correct)' },
                        { key: 'C', text: '200 hours per quarter' },
                        { key: 'D', text: 'No limit exists' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(4, 1, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s4_q1'] === opt.key
                              ? quizSubmitted[4]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-amber-100 text-amber-900 border-amber-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      2. What is the contract labour licensing threshold under the OSH Code 2020?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '20 or more contract workers' },
                        { key: 'B', text: '50 or more contract workers (Correct)' },
                        { key: 'C', text: '100 contract workers' },
                        { key: 'D', text: 'Contract labour is completely abolished' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(4, 2, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s4_q2'] === opt.key
                              ? quizSubmitted[4]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-amber-100 text-amber-900 border-amber-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      3. What is the reduced qualifying threshold to earn statutory annual leave with wages under the OSH Code?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { key: 'A', text: '240 days worked' },
                        { key: 'B', text: '180 days worked in a calendar year (Correct)' },
                        { key: 'C', text: '90 days worked' },
                        { key: 'D', text: '365 days worked' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizSelect(4, 3, opt.key)}
                          className={`text-left p-2 rounded border text-xs cursor-pointer ${
                            quizAnswers['s4_q3'] === opt.key
                              ? quizSubmitted[4]
                                ? opt.key === 'B'
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-500 font-bold'
                                : 'bg-amber-100 text-amber-900 border-amber-500 font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!quizSubmitted[4] && (
                  <button
                    type="button"
                    onClick={() => submitMiniQuiz(4)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Mini-Quiz
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
