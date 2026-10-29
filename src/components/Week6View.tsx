import React, { useState, useEffect } from 'react';
import {
  week6Curriculum,
  Week6DayContent,
  aiPromptLibrary,
  AIPromptItem,
  aiReadinessQuestions,
  difficultConversationScenarios,
  initialEsgMetrics,
  ESGMetricItem,
  initialTechNovaCapstone,
  TechNovaCapstoneData,
} from '../data/week6Data';
import { CaseStudyCard } from './CaseStudyCard';
import { useCurrency, formatINR, formatUSD } from '../lib/currency';
import {
  ChevronDown,
  ChevronUp,
  Check,
  BookOpen,
  Target,
  Wrench,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Layers,
  Lock,
  DollarSign,
  Scale,
  Award,
  AlertCircle,
  HelpCircle as QuestionIcon,
  Globe2,
  Building,
  RotateCcw,
  Sliders,
  Calculator,
  ShieldAlert,
  FileCheck2,
  Plus,
  Trash2,
  Copy,
  Download,
  FileText,
  MessageSquare,
  BarChart3,
  Bot,
  BrainCircuit,
  Compass,
  ArrowRight,
  TrendingUp,
  CheckSquare,
} from 'lucide-react';
import jsPDF from 'jspdf';

interface Week6ViewProps {
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
}

interface StoredQuizRecord {
  score: number;
  passed: boolean;
  answers: Record<number, string>;
  submitted: boolean;
}

const getStoredQuizRecord = (day: number, isInitiallyComplete: boolean): StoredQuizRecord => {
  try {
    const raw = localStorage.getItem('hrbp_dashboard_quiz_scores');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed[day]) {
        return parsed[day];
      }
    }
    if (isInitiallyComplete) {
      const defaultRecord: StoredQuizRecord = {
        score: 5,
        passed: true,
        answers: { 1: 'B', 2: 'B', 3: 'B', 4: 'B', 5: 'B' },
        submitted: true,
      };
      const existing = raw ? JSON.parse(raw) : {};
      existing[day] = defaultRecord;
      localStorage.setItem('hrbp_dashboard_quiz_scores', JSON.stringify(existing));
      return defaultRecord;
    }
  } catch {}
  return { score: 0, passed: false, answers: {}, submitted: false };
};

const saveQuizRecord = (day: number, record: StoredQuizRecord) => {
  try {
    const raw = localStorage.getItem('hrbp_dashboard_quiz_scores');
    const existing = raw ? JSON.parse(raw) : {};
    existing[day] = record;
    localStorage.setItem('hrbp_dashboard_quiz_scores', JSON.stringify(existing));
    window.dispatchEvent(new Event('quiz_scores_updated'));
  } catch {}
};

// =========================================================================
// PRACTICE TOOL 26: HR Tech TCO & Architecture Diagnostic
// =========================================================================
const Day26PracticeTool: React.FC = () => {
  const { currency } = useCurrency();
  const [headcount, setHeadcount] = useState<number>(2500);
  const [coreHrisPerFteMonth, setCoreHrisPerFteMonth] = useState<number>(85); // INR
  const [atsAnnualLicense, setAtsAnnualLicense] = useState<number>(1200000); // 12L INR
  const [implFactor, setImplFactor] = useState<number>(1.2); // 1.2x first year license
  const [annualRecruiterHoursSaved, setAnnualRecruiterHoursSaved] = useState<number>(2400);
  const [hourlyWage, setHourlyWage] = useState<number>(1200); // INR
  const [agencySpendSaved, setAgencySpendSaved] = useState<number>(3500000); // 35L INR

  // Maturity Assessment checklist
  const [maturityChecks, setMaturityChecks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: true,
    5: false,
    6: false,
    7: true,
    8: false,
    9: false,
    10: false,
  });

  const toggleCheck = (id: number) => {
    setMaturityChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const maturityScore = Object.values(maturityChecks).filter(Boolean).length * 10;

  // Financial calculations
  const annualCoreHris = headcount * coreHrisPerFteMonth * 12;
  const annualSoftwareLicense = annualCoreHris + atsAnnualLicense;
  const oneTimeImplementation = annualSoftwareLicense * implFactor;
  const threeYearTco = annualSoftwareLicense * 3 + oneTimeImplementation;

  const annualHoursSavedValue = annualRecruiterHoursSaved * hourlyWage;
  const annualGrossSavings = annualHoursSavedValue + agencySpendSaved;
  const threeYearGrossSavings = annualGrossSavings * 3;
  const threeYearNetValue = threeYearGrossSavings - threeYearTco;
  const threeYearRoiPct = Math.round((threeYearNetValue / threeYearTco) * 100);
  const paybackMonths = Math.max(1, Math.round(((annualSoftwareLicense + oneTimeImplementation) / annualGrossSavings) * 12));

  const formatMoney = (inrVal: number) => {
    return currency === 'INR' ? formatINR(inrVal) : formatUSD(Math.round(inrVal / 85));
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-blue-600" />
            <span>Interactive HR Tech 3-Year TCO & ROI Simulator</span>
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Model total cost of ownership including implementation against quantified recruiter hours and agency cost avoidance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
            Current Currency: {currency}
          </span>
        </div>
      </div>

      {/* Simulator Inputs & Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Cost & Capacity Parameters
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">Company Headcount</label>
              <input
                type="number"
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">Core HRIS / Emp / Month (₹)</label>
              <input
                type="number"
                value={coreHrisPerFteMonth}
                onChange={(e) => setCoreHrisPerFteMonth(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">ATS Annual License (₹)</label>
              <input
                type="number"
                value={atsAnnualLicense}
                onChange={(e) => setAtsAnnualLicense(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">Implementation Services Factor</label>
              <input
                type="number"
                step="0.1"
                value={implFactor}
                onChange={(e) => setImplFactor(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">Annual Recruiter Hours Saved</label>
              <input
                type="number"
                value={annualRecruiterHoursSaved}
                onChange={(e) => setAnnualRecruiterHoursSaved(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
            <div>
              <label className="text-slate-600 dark:text-slate-400 block mb-1">Annual Agency Spend Cut (₹)</label>
              <input
                type="number"
                value={agencySpendSaved}
                onChange={(e) => setAgencySpendSaved(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Financial Results Cards */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 uppercase tracking-wider">3-Year Projected TCO</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-amber-400 my-1">
              {formatMoney(threeYearTco)}
            </div>
            <span className="text-[10px] text-slate-400">Includes {implFactor}× setup & integration</span>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex flex-col justify-between">
            <span className="text-[11px] text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">3-Year Gross Value</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 my-1">
              {formatMoney(threeYearGrossSavings)}
            </div>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400">Hours + Agency Avoidance</span>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex flex-col justify-between">
            <span className="text-[11px] text-blue-800 dark:text-blue-300 uppercase tracking-wider">Net 3-Year ROI</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-blue-600 dark:text-blue-400 my-1">
              +{threeYearRoiPct}%
            </div>
            <span className="text-[10px] text-blue-700 dark:text-blue-400">Net: {formatMoney(threeYearNetValue)}</span>
          </div>

          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex flex-col justify-between">
            <span className="text-[11px] text-purple-800 dark:text-purple-300 uppercase tracking-wider">Payback Period</span>
            <div className="text-xl sm:text-2xl font-black font-mono text-purple-600 dark:text-purple-400 my-1">
              {paybackMonths} Months
            </div>
            <span className="text-[10px] text-purple-700 dark:text-purple-400">Full capital recovery</span>
          </div>
        </div>
      </div>

      {/* 10-Point HR Tech Maturity Assessment */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h5 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-indigo-600" />
              <span>10-Point Enterprise HR Architecture Maturity Diagnostic</span>
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Audit your current technology landscape across integration, governance, and self-service capabilities.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Maturity Score:</span>
            <span className={`text-base font-mono font-extrabold px-2.5 py-0.5 rounded ${
              maturityScore >= 70
                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                : maturityScore >= 40
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
            }`}>
              {maturityScore} / 100
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
          {[
            { id: 1, label: 'Single master system of record for all employee and contractor data' },
            { id: 2, label: 'Automated bi-directional sync between Biometric Clock-in and Monthly Payroll' },
            { id: 3, label: 'REST API integration between ATS and Core HRIS (zero manual re-keying)' },
            { id: 4, label: 'Manager Self-Service (MSS) enabled for leave, approvals, and promotions' },
            { id: 5, label: 'Automated 50% Basic Pay restructuring compliance engine under Code on Wages' },
            { id: 6, label: 'Employee Mobile App active monthly usage exceeds 85%' },
            { id: 7, label: 'SOC-2 Type II or ISO 27001 verified compliance for all third-party SaaS' },
            { id: 8, label: 'Continuous pulse survey sentiment analysis integrated into manager dashboards' },
            { id: 9, label: 'Automated flight-risk analytics telemetry alerting HRBPs prior to resignation' },
            { id: 10, label: 'Legally compliant DPDP / GDPR employee data purge and anonymization protocol' },
          ].map((item) => (
            <label
              key={item.id}
              className={`flex items-start gap-3 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                maturityChecks[item.id]
                  ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-slate-900 dark:text-slate-100 font-medium'
                  : 'bg-slate-50 dark:bg-slate-850/50 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <input
                type="checkbox"
                checked={!!maturityChecks[item.id]}
                onChange={() => toggleCheck(item.id)}
                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 27: Dual AI Tools (Prompt Library + AI Readiness)
// =========================================================================
const Day27PracticeTool: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'prompts' | 'readiness'>('prompts');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // AI Readiness Diagnostic state (1 to 5 scale for each of 10 questions)
  const [readinessScores, setReadinessScores] = useState<Record<number, number>>({
    1: 3, 2: 2, 3: 4, 4: 3, 5: 2, 6: 2, 7: 3, 8: 3, 9: 2, 10: 2,
  });

  const handleCopyPrompt = (prompt: AIPromptItem) => {
    navigator.clipboard.writeText(prompt.promptText);
    setCopiedPromptId(prompt.id);
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  const handleScoreChange = (qId: number, score: number) => {
    setReadinessScores((prev) => ({ ...prev, [qId]: score }));
  };

  // Readiness Calculations
  const totalScoreRaw = Object.values(readinessScores).reduce((a, b) => a + b, 0); // out of 50
  const overallReadinessPct = Math.round((totalScoreRaw / 50) * 100);

  // Pillar scores
  const getPillarAverage = (pillar: string) => {
    const questions = aiReadinessQuestions.filter((q) => q.pillar === pillar);
    const sum = questions.reduce((acc, q) => acc + (readinessScores[q.id] || 0), 0);
    return Math.round((sum / (questions.length * 5)) * 100);
  };

  const filteredPrompts =
    selectedCategory === 'All'
      ? aiPromptLibrary
      : aiPromptLibrary.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Sub-tab navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveSubTab('prompts')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'prompts'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Tool 1: AI Prompt Library (15 Templates)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('readiness')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'readiness'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
          }`}
        >
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>Tool 2: AI Workforce Readiness Diagnostic</span>
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SUB-TOOL 1: PROMPT LIBRARY */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'prompts' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <h5 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Executive HR Prompt Engineering Repository</span>
              </h5>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                15 battle-tested, structured prompts utilizing the PTCC & Few-Shot patterns. Click any prompt to copy to clipboard.
              </p>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'Sourcing & Outreach', 'JD Optimization', 'Performance & Goals', 'Policy & ER', 'Analytics & Board'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Prompts Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrompts.map((prompt) => (
              <div
                key={prompt.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {prompt.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      ~{prompt.estimatedTokens} Tokens
                    </span>
                  </div>

                  <h6 className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                    {prompt.title}
                  </h6>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">
                    {prompt.description}
                  </p>

                  {/* Prompt Text Box */}
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 max-h-36 overflow-y-auto text-[11px] font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed select-all">
                    {prompt.promptText}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    Model: <strong className="text-slate-700 dark:text-slate-300">{prompt.recommendedModel}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(prompt)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded transition-colors cursor-pointer ${
                      copiedPromptId === prompt.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800'
                    }`}
                  >
                    {copiedPromptId === prompt.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* SUB-TOOL 2: AI READINESS DIAGNOSTIC */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'readiness' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h5 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-indigo-600" />
                  <span>5-Pillar Organizational AI Maturity Assessment</span>
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Evaluate your enterprise readiness to deploy automated talent intelligence across 5 foundational vectors.
                </p>
              </div>

              {/* Overall Score Badge */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Overall AI Readiness</span>
                  <span className={`text-2xl font-extrabold font-mono ${
                    overallReadinessPct >= 75
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : overallReadinessPct >= 50
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}>
                    {overallReadinessPct}%
                  </span>
                </div>
                <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                  overallReadinessPct >= 75
                    ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 text-emerald-800 dark:text-emerald-300'
                    : overallReadinessPct >= 50
                    ? 'bg-amber-50 dark:bg-amber-950 border-amber-200 text-amber-800 dark:text-amber-300'
                    : 'bg-rose-50 dark:bg-rose-950 border-rose-200 text-rose-800 dark:text-rose-300'
                }`}>
                  {overallReadinessPct >= 75 ? 'AI Transformational' : overallReadinessPct >= 50 ? 'Emerging Explorer' : 'Early Nascent'}
                </span>
              </div>
            </div>

            {/* 5-Pillar Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4">
              {['Data Foundation', 'Culture & Trust', 'Legal & Governance', 'Tooling & Infra', 'HR Competency'].map((pillar) => {
                const score = getPillarAverage(pillar);
                return (
                  <div key={pillar} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold block truncate">
                      {pillar}
                    </span>
                    <span className="text-lg font-mono font-black text-slate-900 dark:text-white mt-1 block">
                      {score}%
                    </span>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          score >= 70 ? 'bg-emerald-500' : score >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 10 Assessment Questions */}
          <div className="space-y-3">
            {aiReadinessQuestions.map((q) => (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {q.pillar}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Q{q.id}: {q.question}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {q.description}
                  </p>
                </div>

                {/* 1 to 5 Likert Buttons */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleScoreChange(q.id, lvl)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${
                        readinessScores[q.id] === lvl
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                      title={`Level ${lvl} / 5`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 28: Difficult Conversation Simulator
// =========================================================================
const Day28PracticeTool: React.FC = () => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState<number>(0);
  const [userChoices, setUserChoices] = useState<Record<string, 'A' | 'B' | 'C'>>({});
  const [showModelScript, setShowModelScript] = useState<boolean>(false);

  const scenario = difficultConversationScenarios[selectedScenarioIndex];
  const userChoiceKey = userChoices[scenario.id];
  const selectedOption = scenario.options.find((o) => o.key === userChoiceKey);

  const handleSelectOption = (key: 'A' | 'B' | 'C') => {
    setUserChoices((prev) => ({ ...prev, [scenario.id]: key }));
  };

  return (
    <div className="space-y-6">
      {/* Dilemma Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {difficultConversationScenarios.map((sc, idx) => {
          const isDone = !!userChoices[sc.id];
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setSelectedScenarioIndex(idx);
                setShowModelScript(false);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
                selectedScenarioIndex === idx
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <span>Dilemma {idx + 1}</span>
              {isDone && <Check className="w-3 h-3 text-emerald-300" />}
            </button>
          );
        })}
      </div>

      {/* Scenario Detail Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              Stakeholder: {scenario.stakeholder}
            </span>
          </div>
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            {scenario.title}
          </h5>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-200 dark:border-slate-800 leading-relaxed">
            {scenario.context}
          </p>
        </div>

        {/* 3 Interactive Choices */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Select Your Executive HRBP Response:
          </span>
          {scenario.options.map((opt) => {
            const isSelected = userChoiceKey === opt.key;
            return (
              <div
                key={opt.key}
                onClick={() => handleSelectOption(opt.key)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  isSelected
                    ? opt.isBestPractice
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 shadow-2xs'
                      : 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 shadow-2xs'
                    : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5 ${
                      isSelected
                        ? opt.isBestPractice
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      {opt.key}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {opt.text}
                    </span>
                  </div>
                  {isSelected && (
                    <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                      opt.eqScore > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      EQ Score: {opt.eqScore > 0 ? `+${opt.eqScore}` : opt.eqScore}
                    </span>
                  )}
                </div>

                {isSelected && (
                  <div className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 pl-7 text-[11px] leading-relaxed">
                    <strong className="block text-slate-900 dark:text-white mb-0.5">
                      {opt.isBestPractice ? '✅ Strategic Best Practice:' : '⚠️ Consequence Risk:'}
                    </strong>
                    {opt.consequence}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Model Script Reveal Drawer */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setShowModelScript(!showModelScript)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{showModelScript ? 'Hide Executive Model Script' : 'Reveal Verbatim Executive Model Script'}</span>
          </button>

          {showModelScript && (
            <div className="mt-3 p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-purple-700 dark:text-purple-300 block">
                Verbatim Script for Executive Meeting:
              </span>
              <p className="italic text-slate-800 dark:text-slate-200 font-serif leading-relaxed">
                {scenario.modelScript}
              </p>
              <div className="pt-2 border-t border-purple-200 dark:border-purple-800/60 text-[11px] text-purple-900 dark:text-purple-300">
                <strong>De-escalation Key:</strong> {scenario.deescalationKey}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 29: Board-Level ESG HR Metrics Dashboard
// =========================================================================
const Day29PracticeTool: React.FC = () => {
  const [metrics, setMetrics] = useState<ESGMetricItem[]>(initialEsgMetrics);
  const [selectedFramework, setSelectedFramework] = useState<string>('All');

  const handleUpdateActual = (id: string, newActual: number) => {
    setMetrics((prev) =>
      prev.map((m) => (m.id === id ? { ...m, actual: newActual } : m))
    );
  };

  const filteredMetrics =
    selectedFramework === 'All'
      ? metrics
      : metrics.filter((m) => m.framework === selectedFramework);

  // Compute RAG Status & Readiness Score
  const getRagStatus = (item: ESGMetricItem): 'Green' | 'Amber' | 'Red' => {
    if (item.lowerIsBetter) {
      if (item.actual <= item.target) return 'Green';
      if (item.actual <= item.target * 1.25) return 'Amber';
      return 'Red';
    } else {
      if (item.actual >= item.target) return 'Green';
      if (item.actual >= item.target * 0.8) return 'Amber';
      return 'Red';
    }
  };

  const greenCount = metrics.filter((m) => getRagStatus(m) === 'Green').length;
  const amberCount = metrics.filter((m) => getRagStatus(m) === 'Amber').length;
  const redCount = metrics.filter((m) => getRagStatus(m) === 'Red').length;
  const boardAuditReadinessScore = Math.round(((greenCount * 1.0 + amberCount * 0.5) / metrics.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header & Framework Filter */}
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span>Board-Level ESG Human Capital Reporting Matrix</span>
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            15 core metrics spanning SEBI BRSR, EU CSRD, and GRI standards. Edit actuals to test live board audit readiness.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['All', 'SEBI BRSR', 'EU CSRD', 'GRI Standards'].map((fw) => (
            <button
              key={fw}
              type="button"
              onClick={() => setSelectedFramework(fw)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedFramework === fw
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {fw}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Readiness Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">
            Board Audit Readiness
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {boardAuditReadinessScore}%
          </span>
          <span className="text-[10px] text-slate-400">Weighted compliance index</span>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
          <span className="text-[10px] text-emerald-800 dark:text-emerald-300 uppercase font-bold tracking-wider block">
            On Target (Green)
          </span>
          <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
            {greenCount} / {metrics.length}
          </span>
          <span className="text-[10px] text-emerald-700">Satisfies statutory target</span>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <span className="text-[10px] text-amber-800 dark:text-amber-300 uppercase font-bold tracking-wider block">
            Monitoring (Amber)
          </span>
          <span className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400 mt-1 block">
            {amberCount} / {metrics.length}
          </span>
          <span className="text-[10px] text-amber-700">Within 20% tolerance</span>
        </div>

        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
          <span className="text-[10px] text-rose-800 dark:text-rose-300 uppercase font-bold tracking-wider block">
            Action Plan Needed (Red)
          </span>
          <span className="text-2xl font-black font-mono text-rose-600 dark:text-rose-400 mt-1 block">
            {redCount} / {metrics.length}
          </span>
          <span className="text-[10px] text-rose-700">Requires Board disclosure</span>
        </div>
      </div>

      {/* Metrics Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-850 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-2.5 px-4 font-bold">Framework Code</th>
                <th className="py-2.5 px-4 font-bold">Metric Name & Disclosure Pillar</th>
                <th className="py-2.5 px-3 font-bold">Unit</th>
                <th className="py-2.5 px-3 font-bold">Target</th>
                <th className="py-2.5 px-3 font-bold">Actual (Editable)</th>
                <th className="py-2.5 px-4 font-bold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredMetrics.map((item) => {
                const status = getRagStatus(item);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-4 font-mono font-bold text-slate-600 dark:text-slate-300">
                      {item.code}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{item.metricName}</div>
                      <div className="text-[10px] text-slate-400">{item.disclosurePillar}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-500">{item.unit}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                      {item.target}
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        step="0.1"
                        value={item.actual}
                        onChange={(e) => handleUpdateActual(item.id, parseFloat(e.target.value) || 0)}
                        className="w-20 px-2 py-1 text-xs border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        status === 'Green'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : status === 'Amber'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                      }`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 30: TechNova Capstone Project Builder + Multi-Page jsPDF
// =========================================================================
const Day30PracticeTool: React.FC = () => {
  const [capstone, setCapstone] = useState<TechNovaCapstoneData>(() => {
    try {
      const saved = localStorage.getItem('hrbp_technova_capstone_data');
      return saved ? JSON.parse(saved) : initialTechNovaCapstone;
    } catch {
      return initialTechNovaCapstone;
    }
  });

  const [activeSection, setActiveSection] = useState<keyof TechNovaCapstoneData>('diagnosticAssessment');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('hrbp_technova_capstone_data', JSON.stringify(capstone));
    } catch {}
  }, [capstone]);

  const handleFieldChange = (key: keyof TechNovaCapstoneData, val: string) => {
    setCapstone((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetDefaults = () => {
    if (confirm('Reset Capstone Playbook back to default TechNova Solutions case study data?')) {
      setCapstone(initialTechNovaCapstone);
    }
  };

  // Multi-Page Executive PDF Generator using jsPDF
  const handleExportCapstonePdf = () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 40;
      const contentWidth = pageWidth - margin * 2;
      let y = margin;

      const addHeaderFooter = (pageNum: number, totalPages: number) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        doc.text('TECHNOVA SOLUTIONS PVT. LTD. · 100-DAY EXECUTIVE HR TRANSFORMATION PLAYBOOK', margin, 25);
        doc.setDrawColor(226, 232, 240);
        doc.line(margin, 28, pageWidth - margin, 28);

        doc.line(margin, pageHeight - 25, pageWidth - margin, pageHeight - 25);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.text(`Page ${pageNum} of ${totalPages} · Confidential & Board Privileged`, pageWidth / 2, pageHeight - 14, { align: 'center' });
      };

      // Page 1: Title Banner & Executive Summary
      doc.setFillColor(15, 23, 42); // slate-900
      doc.rect(margin, y, contentWidth, 100, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(255, 255, 255);
      doc.text('EXECUTIVE CAPSTONE TRANSFORMATION PLAYBOOK', margin + 20, y + 38);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(217, 119, 6); // amber gold
      doc.text('TechNova Solutions (₹800 Cr Revenue · 2,500 FTEs) · 100-Day Operating Model Reset', margin + 20, y + 60);

      doc.setFontSize(9);
      doc.setTextColor(203, 213, 225);
      doc.text(`Date of Submission: ${new Date().toLocaleDateString()} | Lead Executive HRBP: Certified Practitioner`, margin + 20, y + 80);

      y += 120;

      const sections: { key: keyof TechNovaCapstoneData; title: string }[] = [
        { key: 'diagnosticAssessment', title: '1. Diagnostic Assessment & Pathologies' },
        { key: 'strategicPriorities', title: '2. Strategic HR Priorities (Aligned to ₹800 Cr Target)' },
        { key: 'workforcePlanning', title: '3. Workforce Planning & Span-of-Control Rightsizing' },
        { key: 'compRestructuring', title: '4. Compensation Restructuring: 50% Basic Pay Compliance' },
        { key: 'talentAcquisition', title: '5. Talent Acquisition Overhaul & Retention Architecture' },
        { key: 'erCultureReset', title: '6. Employee Relations, POSH Standards & Cultural Reset' },
        { key: 'hrTechRoadmap', title: '7. Digital HR Tech & AI Roadmap (Darwinbox / ATS)' },
        { key: 'boardBusinessCase', title: '8. Board-Ready Business Case & Financial P&L Pitch' },
      ];

      sections.forEach((sec, idx) => {
        // Section Header
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(30, 58, 138); // blue-900
        doc.text(sec.title, margin, y);
        y += 6;
        doc.setDrawColor(30, 58, 138);
        doc.setLineWidth(1);
        doc.line(margin, y, margin + contentWidth, y);
        y += 14;

        // Section Content
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(51, 65, 85);
        const textLines = doc.splitTextToSize(capstone[sec.key], contentWidth);

        textLines.forEach((line: string) => {
          if (y > pageHeight - 50) {
            doc.addPage();
            y = margin + 15;
          }
          doc.text(line, margin, y);
          y += 13;
        });

        y += 20;

        if (idx < sections.length - 1 && y > pageHeight - 120) {
          doc.addPage();
          y = margin + 15;
        }
      });

      // Add Headers & Footers to all pages
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        addHeaderFooter(p, totalPages);
      }

      doc.save('TechNova_Solutions_HRBP_Capstone_Playbook.pdf');
    } catch (err) {
      console.error('PDF Export Error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const sectionMeta: { key: keyof TechNovaCapstoneData; label: string; icon: string }[] = [
    { key: 'diagnosticAssessment', label: '1. Diagnostic Assessment', icon: '🔍' },
    { key: 'strategicPriorities', label: '2. Strategic Priorities', icon: '🎯' },
    { key: 'workforcePlanning', label: '3. Workforce & Spans', icon: '👥' },
    { key: 'compRestructuring', label: '4. Comp & Labour Code', icon: '💰' },
    { key: 'talentAcquisition', label: '5. Talent & Retention', icon: '🚀' },
    { key: 'erCultureReset', label: '6. ER, POSH & Culture', icon: '⚖️' },
    { key: 'hrTechRoadmap', label: '7. HR Tech & AI', icon: '💻' },
    { key: 'boardBusinessCase', label: '8. Board Pitch & P&L', icon: '📊' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-amber-400 font-bold uppercase text-[10px] tracking-widest block">
            Executive Capstone Studio
          </span>
          <h4 className="text-base font-bold mt-1 flex items-center gap-2">
            <Building className="w-4 h-4 text-blue-400" />
            <span>TechNova Solutions (₹800 Cr Turnaround Playbook)</span>
          </h4>
          <p className="text-xs text-slate-300 mt-1">
            Edit your 8-part strategic transformation playbook below. All edits save automatically to browser storage.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="px-3 py-1.5 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Data</span>
          </button>
          <button
            type="button"
            onClick={handleExportCapstonePdf}
            disabled={isExporting}
            className="px-4 py-1.5 text-xs font-bold rounded bg-amber-500 hover:bg-amber-600 text-slate-950 flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating PDF...' : 'Generate Capstone Playbook'}</span>
          </button>
        </div>
      </div>

      {/* 8-Section Navigation Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        {sectionMeta.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setActiveSection(s.key)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 cursor-pointer ${
              activeSection === s.key
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* Active Section Textarea Editor */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
          <h5 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <span>{sectionMeta.find((s) => s.key === activeSection)?.label}</span>
          </h5>
          <span className="text-[11px] font-mono text-slate-400">
            {capstone[activeSection].length} Characters · Auto-saved
          </span>
        </div>

        <textarea
          rows={14}
          value={capstone[activeSection]}
          onChange={(e) => handleFieldChange(activeSection, e.target.value)}
          className="w-full p-4 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs leading-relaxed focus:outline-blue-600"
          placeholder="Enter detailed strategic section content..."
        />

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>Pro-Tip: Use structured headers and bullet points for clean PDF export formatting.</span>
          <button
            type="button"
            onClick={handleExportCapstonePdf}
            className="text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Download Multi-Page PDF</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// MAIN WEEK 6 VIEW COMPONENT (DAYS 26-30 EXPANDABLE CARDS)
// =========================================================================
export const Week6View: React.FC<Week6ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
}) => {
  const { currency } = useCurrency();

  // Local state for interactive scenarios (Days 26-30)
  const [selectedScenarioOptions, setSelectedScenarioOptions] = useState<Record<number, 'A' | 'B' | 'C'>>({});

  // Local state for quizzes (Days 26-30)
  const [quizStates, setQuizStates] = useState<Record<number, StoredQuizRecord>>(() => {
    const initial: Record<number, StoredQuizRecord> = {};
    for (let d = 26; d <= 30; d++) {
      initial[d] = getStoredQuizRecord(d, !!completedDays[d]);
    }
    return initial;
  });

  const handleScenarioSelect = (day: number, optKey: 'A' | 'B' | 'C') => {
    setSelectedScenarioOptions((prev) => ({ ...prev, [day]: optKey }));
  };

  const handleQuizAnswer = (day: number, qId: number, optKey: 'A' | 'B' | 'C' | 'D') => {
    setQuizStates((prev) => {
      const current = prev[day] || { score: 0, passed: false, answers: {}, submitted: false };
      return {
        ...prev,
        [day]: {
          ...current,
          answers: { ...current.answers, [qId]: optKey },
        },
      };
    });
  };

  const handleSubmitQuiz = (day: number, content: Week6DayContent) => {
    const current = quizStates[day] || { score: 0, passed: false, answers: {}, submitted: false };
    let score = 0;
    content.quizQuestions.forEach((q) => {
      if (current.answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const passed = score >= 4;
    const updatedRecord: StoredQuizRecord = {
      score,
      passed,
      answers: current.answers,
      submitted: true,
    };

    setQuizStates((prev) => ({ ...prev, [day]: updatedRecord }));
    saveQuizRecord(day, updatedRecord);

    if (passed && !completedDays[day]) {
      toggleDayComplete(day);
    }
  };

  const handleRetakeQuiz = (day: number) => {
    const blank: StoredQuizRecord = { score: 0, passed: false, answers: {}, submitted: false };
    setQuizStates((prev) => ({ ...prev, [day]: blank }));
    saveQuizRecord(day, blank);
  };

  return (
    <div className="space-y-6">
      {/* Week 6 Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-900/40 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              Week 6 · Capstone Mastery
            </span>
            <span className="text-xs text-slate-400">Days 26–30</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            HR Technology, Artificial Intelligence & Executive Mastery
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The culminating track of the 30-Day Academy. Master the 7-layer enterprise HR tech stack, harness applied generative & predictive AI, navigate C-suite coaching dilemmas, audit board-level ESG human capital governance, and build your comprehensive TechNova Solutions transformation playbook.
          </p>
        </div>
      </div>

      {/* 5 Expandable DayCards (Days 26 to 30) */}
      <div className="space-y-5">
        {week6Curriculum.map((day) => {
          const isOpen = openCards[day.dayNumber] ?? true;
          const isCompleted = !!completedDays[day.dayNumber];
          const quizRecord = quizStates[day.dayNumber] || { score: 0, passed: false, answers: {}, submitted: false };
          const selectedScenario = selectedScenarioOptions[day.dayNumber];

          return (
            <div
              key={day.dayNumber}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden shadow-xs ${
                isOpen
                  ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-800 ring-1 ring-slate-900/5'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              {/* Day Header Bar */}
              <div
                onClick={() => toggleCardOpen(day.dayNumber)}
                className="p-5 flex items-center justify-between gap-4 cursor-pointer select-none bg-slate-50/50 dark:bg-slate-850/50 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    {isCompleted ? <Check className="w-4 h-4" /> : day.dayNumber}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Day {day.dayNumber} · {day.badgeText}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                          <Check className="w-3 h-3" />
                          <span>Passed (Quiz {quizRecord.score}/5)</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate mt-0.5">
                      {day.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    {isOpen ? 'Collapse' : 'Expand'}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Day Content Body (9 Sections in Exact Sequence) */}
              {isOpen && (
                <div className="p-6 sm:p-8 space-y-8 border-t border-slate-100 dark:border-slate-800">
                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 1: 📖 LESSON */}
                  {/* ----------------------------------------------------------- */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <h4>Section 1: 📖 Comprehensive Strategic Lesson</h4>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
                      {day.lesson.overview}
                    </p>

                    {/* Core Concepts */}
                    <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                        Core Strategic Frameworks & Architecture:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {day.lesson.coreConcepts.map((cc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                            <span>{cc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deep-Dive Paragraphs */}
                    <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {day.lesson.deepDiveParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {/* Case Studies */}
                    <div className="space-y-2.5 pt-2">
                      <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                        Real-World Enterprise Case Studies:
                      </span>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {day.lesson.caseStudies.map((cs, i) => (
                          <CaseStudyCard key={i} example={cs} index={i + 1} />
                        ))}
                      </div>
                    </div>

                    {/* Step-by-Step Playbook */}
                    <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">
                        {day.lesson.stepByStepProcess.title}
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {day.lesson.stepByStepProcess.intro}
                      </p>
                      <div className="space-y-2">
                        {day.lesson.stepByStepProcess.steps.map((st) => (
                          <div key={st.stepNumber} className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                            <span className="font-bold text-blue-600 dark:text-blue-400">
                              Step {st.stepNumber}: {st.title}
                            </span>
                            <p className="text-slate-600 dark:text-slate-300">{st.action}</p>
                            {st.proTip && (
                              <div className="text-[11px] text-amber-700 dark:text-amber-400 italic pt-0.5">
                                💡 Pro-Tip: {st.proTip}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Common Mistakes */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                        Critical Strategic Traps to Avoid:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {day.lesson.commonMistakes.map((cm, i) => (
                          <div key={i} className="p-3 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 text-xs space-y-1">
                            <span className="font-bold text-rose-700 dark:text-rose-400 block">{cm.mistake}</span>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400">{cm.whyItFails}</p>
                            <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium pt-1">
                              Fix: {cm.strategicFix}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 2: 🎯 KEY TAKEAWAYS */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200 font-bold text-xs uppercase tracking-wider">
                      <Target className="w-4 h-4 text-indigo-600" />
                      <h4>Section 2: 🎯 Key Executive Takeaways</h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                      {day.keyTakeaways.map((kt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <span>{kt}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 3: 💰 FINANCIAL IMPACT BOX */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-bold text-xs uppercase tracking-wider">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        <h4>Section 3: 💰 Financial Impact Box ({currency})</h4>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded">
                        P&L Quantified
                      </span>
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-emerald-200/80 dark:border-emerald-800 text-xs space-y-2">
                      <span className="font-bold text-slate-900 dark:text-white block">
                        {day.financialImpact.title}
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-mono text-[11px]">
                        {currency === 'INR'
                          ? day.financialImpact.metricExampleINR
                          : day.financialImpact.metricExampleUSD}
                      </p>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                        <strong className="text-slate-900 dark:text-white font-mono">Formula: </strong>
                        <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                          {day.financialImpact.formula}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-emerald-900 dark:text-emerald-300 italic flex items-start gap-2 bg-emerald-100/60 dark:bg-emerald-950/60 p-2.5 rounded-lg">
                      <Lightbulb className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Talk to Your CFO Tip:</strong> "{day.financialImpact.cfoTip}"
                      </span>
                    </div>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 4: ⚖️ LEGAL & COMPLIANCE BOX */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200 font-bold text-xs uppercase tracking-wider">
                        <Scale className="w-4 h-4 text-rose-600" />
                        <h4>Section 4: ⚖️ Multi-Country Legal & Compliance Architecture</h4>
                      </div>
                      <span className="text-[10px] font-mono text-rose-700 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded">
                        Multi-Statute
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {day.legalCompliance.overview}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {day.legalCompliance.countries.map((c, i) => (
                        <div key={i} className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-rose-200 dark:border-rose-800 text-xs space-y-1">
                          <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{c.flag}</span>
                            <span>{c.jurisdiction}: {c.statute}</span>
                          </span>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                            {c.keyRule}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="p-2.5 rounded-lg bg-rose-100/70 dark:bg-rose-950/60 text-xs text-rose-900 dark:text-rose-300 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Audit Risk Warning:</strong> {day.legalCompliance.auditRiskAlert}
                      </div>
                    </div>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 5: 🎭 SCENARIO SIMULATION */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-purple-900 dark:text-purple-200 font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <h4>Section 5: 🎭 Executive Scenario Simulation</h4>
                    </div>

                    <p className="text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-purple-200 dark:border-purple-800 leading-relaxed">
                      {day.scenario.dilemma}
                    </p>

                    <div className="space-y-2 pt-1">
                      {day.scenario.options.map((opt) => {
                        const isChosen = selectedScenario === opt.key;
                        return (
                          <div
                            key={opt.key}
                            onClick={() => handleScenarioSelect(day.dayNumber, opt.key)}
                            className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                              isChosen
                                ? opt.isCorrect
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-700'
                                  : 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 dark:border-rose-700'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-start gap-2 font-medium text-slate-900 dark:text-white">
                              <span className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                {opt.key}
                              </span>
                              <span>{opt.text}</span>
                            </div>

                            {isChosen && (
                              <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] pl-6 text-slate-700 dark:text-slate-300">
                                <strong className={opt.isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                                  {opt.isCorrect ? '✅ Correct Decision: ' : '❌ Strategic Flaw: '}
                                </strong>
                                {opt.feedback}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 6: 🛠️ PRACTICE TOOL */}
                  {/* ----------------------------------------------------------- */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
                      <Wrench className="w-4 h-4 text-blue-600" />
                      <h4>Section 6: 🛠️ Interactive Practice Tool</h4>
                    </div>

                    {day.dayNumber === 26 && <Day26PracticeTool />}
                    {day.dayNumber === 27 && <Day27PracticeTool />}
                    {day.dayNumber === 28 && <Day28PracticeTool />}
                    {day.dayNumber === 29 && <Day29PracticeTool />}
                    {day.dayNumber === 30 && <Day30PracticeTool />}
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 7: ✅ QUICK CHECK */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <h4>Section 7: ✅ Quick Check & Reflection</h4>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                      {day.quickCheck.map((qc, i) => (
                        <li key={i} className="flex items-start gap-2 bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800">
                          <span className="font-bold text-blue-600">Q{i + 1}:</span>
                          <span>{qc}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 8: 📚 FURTHER READING */}
                  {/* ----------------------------------------------------------- */}
                  <section className="space-y-2.5">
                    <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      <h4>Section 8: 📚 Authoritative Further Reading & Citations</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {day.furtherReading.map((fr, i) => (
                        <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs space-y-1">
                          <span className="font-bold text-slate-900 dark:text-white block">{fr.title}</span>
                          <span className="text-[11px] text-indigo-600 dark:text-indigo-400 block">{fr.source}</span>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">{fr.chapterOrNote}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ----------------------------------------------------------- */}
                  {/* SECTION 9: 📝 KNOWLEDGE CHECK QUIZ (5 MCQs, 4/5 TO PASS) */}
                  {/* ----------------------------------------------------------- */}
                  <section className="bg-slate-900 text-white rounded-xl p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-amber-400" />
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Section 9: 📝 Knowledge Check Quiz
                          </h4>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          5 scenario MCQs · 80% (4/5) required to unlock completion credit for Day {day.dayNumber}.
                        </p>
                      </div>

                      {quizRecord.submitted && (
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold font-mono ${
                            quizRecord.passed
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          }`}>
                            Score: {quizRecord.score} / 5 ({quizRecord.passed ? 'PASSED ✅' : 'RETRY NEEDED ❌'})
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRetakeQuiz(day.dayNumber)}
                            className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                          >
                            Retake
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Quiz Questions */}
                    <div className="space-y-4">
                      {day.quizQuestions.map((q) => {
                        const selectedAnswer = quizRecord.answers[q.id];
                        return (
                          <div
                            key={q.id}
                            className="bg-slate-850 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs"
                          >
                            <span className="font-bold text-slate-100 block">
                              Question {q.id}: {q.question}
                            </span>

                            <div className="space-y-1.5">
                              {q.options.map((opt) => {
                                const isChecked = selectedAnswer === opt.key;
                                return (
                                  <label
                                    key={opt.key}
                                    className={`flex items-start gap-2.5 p-2 rounded-lg cursor-pointer transition-colors ${
                                      isChecked
                                        ? 'bg-indigo-950/80 border border-indigo-500 text-white font-medium'
                                        : 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:bg-slate-800/60'
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`quiz-${day.dayNumber}-q${q.id}`}
                                      checked={isChecked}
                                      onChange={() => handleQuizAnswer(day.dayNumber, q.id, opt.key)}
                                      disabled={quizRecord.submitted && quizRecord.passed}
                                      className="mt-0.5 text-indigo-500"
                                    />
                                    <span>
                                      <strong>{opt.key}.</strong> {opt.text}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>

                            {/* Show Feedback if Submitted */}
                            {quizRecord.submitted && (
                              <div className={`mt-2 p-2.5 rounded text-[11px] ${
                                selectedAnswer === q.correctAnswer
                                  ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                                  : 'bg-rose-950/60 text-rose-300 border border-rose-800'
                              }`}>
                                <strong>{selectedAnswer === q.correctAnswer ? 'Correct! ' : `Incorrect (Correct: ${q.correctAnswer}): `}</strong>
                                {q.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Submit Button */}
                    {!quizRecord.submitted && (
                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => handleSubmitQuiz(day.dayNumber, day)}
                          className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-colors cursor-pointer"
                        >
                          Submit Day {day.dayNumber} Knowledge Check
                        </button>
                      </div>
                    )}
                  </section>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
