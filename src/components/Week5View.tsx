import React, { useState, useEffect } from 'react';
import {
  week5Curriculum,
  Week5DayContent,
} from '../data/week5Data';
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
} from 'lucide-react';

interface Week5ViewProps {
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
// PRACTICE TOOL 21: Cultural Dimensions Assessment
// =========================================================================
interface HofstedeScores {
  pdi: number; // Power Distance
  idv: number; // Individualism
  mas: number; // Masculinity
  uai: number; // Uncertainty Avoidance
  lto: number; // Long-Term Orientation
  ivr: number; // Indulgence
}

const COUNTRY_BENCHMARKS: Record<string, HofstedeScores & { flag: string }> = {
  India: { flag: '🇮🇳', pdi: 77, idv: 48, mas: 56, uai: 40, lto: 51, ivr: 26 },
  'United States': { flag: '🇺🇸', pdi: 40, idv: 91, mas: 62, uai: 46, lto: 26, ivr: 68 },
  Germany: { flag: '🇩🇪', pdi: 35, idv: 67, mas: 66, uai: 65, lto: 83, ivr: 40 },
  Japan: { flag: '🇯🇵', pdi: 54, idv: 46, mas: 95, uai: 92, lto: 88, ivr: 42 },
  'United Arab Emirates': { flag: '🇦🇪', pdi: 90, idv: 25, mas: 50, uai: 80, lto: 35, ivr: 34 },
};

const Day21PracticeTool: React.FC = () => {
  const [userScores, setUserScores] = useState<HofstedeScores>({
    pdi: 65,
    idv: 55,
    mas: 58,
    uai: 50,
    lto: 60,
    ivr: 45,
  });
  const [selectedBenchmark, setSelectedBenchmark] = useState<string>('United States');

  const benchmark = COUNTRY_BENCHMARKS[selectedBenchmark];

  const dimensions = [
    { key: 'pdi' as keyof HofstedeScores, name: 'Power Distance (PDI)', low: 'Flat / Egalitarian', high: 'Hierarchical / Deferential' },
    { key: 'idv' as keyof HofstedeScores, name: 'Individualism (IDV)', low: 'Collectivist / Group Harmony', high: 'Individualist / Autonomy' },
    { key: 'mas' as keyof HofstedeScores, name: 'Masculinity (MAS)', low: 'Nurturing / Work-Life', high: 'Competitive / Performance' },
    { key: 'uai' as keyof HofstedeScores, name: 'Uncertainty Avoidance (UAI)', low: 'Comfortable with Ambiguity', high: 'Strict Rules / Structure' },
    { key: 'lto' as keyof HofstedeScores, name: 'Long-Term Orientation (LTO)', low: 'Short-Term / Immediate Gains', high: 'Strategic / Future-Oriented' },
    { key: 'ivr' as keyof HofstedeScores, name: 'Indulgence (IVR)', low: 'Restrained / Duty-Bound', high: 'Expressive / Leisure-Focused' },
  ];

  // Compute cultural distance index (sum of absolute deltas / 6)
  const culturalDistance = Math.round(
    dimensions.reduce((acc, dim) => acc + Math.abs(userScores[dim.key] - benchmark[dim.key]), 0) / 6
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600" />
            Hofstede 6 Cultural Dimensions Diagnostic
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Rate your organization’s operational culture (0–100) and compare live against international country benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Compare with:</label>
          <select
            value={selectedBenchmark}
            onChange={(e) => setSelectedBenchmark(e.target.value)}
            className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg shadow-2xs text-slate-800 dark:text-slate-200"
          >
            {Object.keys(COUNTRY_BENCHMARKS).map((c) => (
              <option key={c} value={c}>
                {COUNTRY_BENCHMARKS[c].flag} {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cultural Distance Alert Box */}
      <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            {culturalDistance}
          </div>
          <div>
            <div className="text-xs font-bold text-blue-900 dark:text-blue-200">
              Cultural Gap Index vs {benchmark.flag} {selectedBenchmark}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              {culturalDistance > 30
                ? '⚠️ High cultural divergence. Mandate explicit working agreements for feedback and decision-making.'
                : culturalDistance > 15
                ? 'ℹ️ Moderate cultural gap. Standardize cross-border overlap hours and documentation.'
                : '✅ Strong cultural alignment. Low cross-border friction expected.'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            setUserScores({
              pdi: 77,
              idv: 48,
              mas: 56,
              uai: 40,
              lto: 51,
              ivr: 26,
            })
          }
          className="px-2.5 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded border border-blue-200 dark:border-blue-800 self-start sm:self-auto cursor-pointer"
        >
          Reset to India Baseline (🇮🇳)
        </button>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dimensions.map((dim) => {
          const userVal = userScores[dim.key];
          const benchVal = benchmark[dim.key];
          const delta = userVal - benchVal;

          return (
            <div
              key={dim.key}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {dim.name}
                </span>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                  Org: {userVal} | {benchmark.flag}: {benchVal}
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="0"
                max="100"
                value={userVal}
                onChange={(e) =>
                  setUserScores((prev) => ({
                    ...prev,
                    [dim.key]: parseInt(e.target.value, 10),
                  }))
                }
                className="w-full accent-blue-600 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{dim.low}</span>
                <span>{dim.high}</span>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                <span className="text-slate-500">Benchmark Variance:</span>
                <span
                  className={`font-semibold font-mono ${
                    Math.abs(delta) > 25
                      ? 'text-rose-600 dark:text-rose-400'
                      : Math.abs(delta) > 10
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {delta > 0 ? `+${delta}` : delta} pts
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 22: Global Employment Law Comparison Matrix
// =========================================================================
interface LawRow {
  id: string;
  country: string;
  flag: string;
  terminationAtWill: string;
  noticePeriod: string;
  statutorySeverance: string;
  weeklyHours: string;
  annualLeave: string;
  probationLimit: string;
  nonCompeteStatus: string;
  riskRating: 'Low' | 'Medium' | 'High';
}

const INITIAL_LAW_MATRIX: LawRow[] = [
  {
    id: '1',
    country: 'United States',
    flag: '🇺🇸',
    terminationAtWill: 'At-will (no statutory cause required)',
    noticePeriod: 'None (unless contractual / WARN Act 60-day)',
    statutorySeverance: 'Zero statutory minimum',
    weeklyHours: '40 hrs (1.5x overtime for non-exempt)',
    annualLeave: '0 days federal statutory minimum (10-15 typical)',
    probationLimit: 'None (at-will anytime)',
    nonCompeteStatus: 'Void in CA/MN; FTC rule pending; state limits',
    riskRating: 'Low',
  },
  {
    id: '2',
    country: 'United Kingdom',
    flag: '🇬🇧',
    terminationAtWill: 'Cause required after 2 yrs (Unfair Dismissal)',
    noticePeriod: '1 wk/yr up to 12 wks statutory',
    statutorySeverance: '0.5 to 1.5 wks/yr (age-tiered redundancy)',
    weeklyHours: '48 hrs max (opt-out available)',
    annualLeave: '28 days mandatory (includes 8 bank holidays)',
    probationLimit: 'Usually 3 to 6 months',
    nonCompeteStatus: 'Enforceable if narrow (typically max 6 mos)',
    riskRating: 'Medium',
  },
  {
    id: '3',
    country: 'India',
    flag: '🇮🇳',
    terminationAtWill: 'Cause/retrenchment required under ID Act/Codes',
    noticePeriod: '30 to 90 days statutory or pay in lieu',
    statutorySeverance: '15 days avg pay per year of service + Gratuity',
    weeklyHours: '48 hrs standard (2x overtime beyond 9h/day)',
    annualLeave: '15-18 days (1 day per 20 days worked) + casual',
    probationLimit: 'Usually 3 to 6 months',
    nonCompeteStatus: 'Strictly Void post-exit (Section 27 Contract Act)',
    riskRating: 'High',
  },
  {
    id: '4',
    country: 'Germany',
    flag: '🇩🇪',
    terminationAtWill: 'Strict social justification (KSchG after 6 mos)',
    noticePeriod: '4 wks up to 7 months based on tenure',
    statutorySeverance: 'No statutory right, but 0.5 mo/yr standard in court',
    weeklyHours: '40 hrs avg (max 48 hrs, strict Sunday ban)',
    annualLeave: '20-24 days statutory minimum (28-30 common)',
    probationLimit: 'Max 6 months statutory ceiling',
    nonCompeteStatus: 'Enforceable ONLY with 50% pay compensation',
    riskRating: 'High',
  },
  {
    id: '5',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    terminationAtWill: 'Fixed-term contract; valid cause + notice',
    noticePeriod: '30 to 90 days mandatory',
    statutorySeverance: 'End-of-Service Gratuity: 21d/yr (1-5y), 30d/yr after',
    weeklyHours: '48 hrs standard (reduced 2h during Ramadan)',
    annualLeave: '30 calendar days mandatory after 1 year',
    probationLimit: 'Max 6 months strictly enforced',
    nonCompeteStatus: 'Enforceable if reasonable (max 2 yrs under Decree 33)',
    riskRating: 'Medium',
  },
  {
    id: '6',
    country: 'Singapore',
    flag: '🇸🇬',
    terminationAtWill: 'Contractual notice or salary in lieu',
    noticePeriod: 'Per contract (or statutory 1 day to 4 weeks)',
    statutorySeverance: 'No statutory minimum (2-4 wks/yr recommended)',
    weeklyHours: '44 hrs standard for Part IV staff',
    annualLeave: '7 to 14 days statutory minimum (14-21 standard)',
    probationLimit: 'Usually 3 to 6 months',
    nonCompeteStatus: 'Enforceable if protecting legitimate proprietary interest',
    riskRating: 'Low',
  },
];

const Day22PracticeTool: React.FC = () => {
  const [matrix, setMatrix] = useState<LawRow[]>(INITIAL_LAW_MATRIX);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = matrix.filter((row) =>
    row.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-600" />
            Global Employment Law Comparison Matrix
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Cross-jurisdictional benchmark across 6 major global operating markets.
          </p>
        </div>
        <input
          type="text"
          placeholder="Filter country..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 w-48 placeholder:text-slate-400"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-xs text-left border-collapse">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 font-semibold">
            <tr>
              <th className="p-2.5 min-w-[140px]">Country</th>
              <th className="p-2.5 min-w-[170px]">Termination Model</th>
              <th className="p-2.5 min-w-[150px]">Statutory Notice</th>
              <th className="p-2.5 min-w-[180px]">Severance / Gratuity</th>
              <th className="p-2.5 min-w-[130px]">Standard Hours</th>
              <th className="p-2.5 min-w-[140px]">Annual Leave</th>
              <th className="p-2.5 min-w-[170px]">Non-Compete Enforceability</th>
              <th className="p-2.5 min-w-[100px]">Risk Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="p-2.5 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="text-base">{row.flag}</span>
                  <span>{row.country}</span>
                </td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300">{row.terminationAtWill}</td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300">{row.noticePeriod}</td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300 font-medium">{row.statutorySeverance}</td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300 font-mono text-[11px]">{row.weeklyHours}</td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300 font-mono text-[11px]">{row.annualLeave}</td>
                <td className="p-2.5 text-slate-600 dark:text-slate-300">{row.nonCompeteStatus}</td>
                <td className="p-2.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      row.riskRating === 'High'
                        ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
                        : row.riskRating === 'Medium'
                        ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                    }`}
                  >
                    {row.riskRating}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 23: Remote & Hybrid Workforce Strategy ROI Calculator
// =========================================================================
const Day23PracticeTool: React.FC = () => {
  const { currency, formatCurrency, formatFromUSD } = useCurrency();
  const [headcount, setHeadcount] = useState<number>(500);
  const [remotePct, setRemotePct] = useState<number>(40); // 40% remote
  const [costPerSeatMonthly, setCostPerSeatMonthly] = useState<number>(12000); // ₹12,000 / seat / month
  const [techStipendOneTime, setTechStipendOneTime] = useState<number>(35000); // ₹35,000 / person
  const [cloudTechMonthly, setCloudTechMonthly] = useState<number>(1500); // ₹1,500 / person / month
  const [crossBorderDays, setCrossBorderDays] = useState<number>(20); // days allowed abroad

  const remoteHeadcount = Math.round((headcount * remotePct) / 100);
  const seatsEliminated = Math.round(remoteHeadcount * 0.8); // 80% of remote workers share desks

  // Real estate savings: seatsEliminated * monthlyCost * 12
  const grossAnnualRealEstateSavings = seatsEliminated * costPerSeatMonthly * 12;

  // Investment: One-time setup + annual cloud tech
  const setupInvestment = remoteHeadcount * techStipendOneTime;
  const annualTechExpense = remoteHeadcount * cloudTechMonthly * 12;
  const totalAnnualTechInvestment = setupInvestment + annualTechExpense;

  const netAnnualBenefit = grossAnnualRealEstateSavings - totalAnnualTechInvestment;

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Calculator className="w-4 h-4 text-emerald-600" />
          Remote &amp; Hybrid Workforce Financial ROI &amp; PE Risk Calculator
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Model commercial real estate lease rightsizing against remote enablement costs and tax nexus risks.
        </p>
      </div>

      {/* Input Sliders & Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Total Employee Headcount: {headcount}
          </label>
          <input
            type="range"
            min="50"
            max="5000"
            step="25"
            value={headcount}
            onChange={(e) => setHeadcount(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Distributed across all corporate locations</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Remote / Hybrid Adoption: {remotePct}% ({remoteHeadcount} workers)
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={remotePct}
            onChange={(e) => setRemotePct(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Eliminates {seatsEliminated} physical office desks</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Office Cost per Seat / Month: {formatCurrency(costPerSeatMonthly)}
          </label>
          <input
            type="range"
            min="4000"
            max="30000"
            step="1000"
            value={costPerSeatMonthly}
            onChange={(e) => setCostPerSeatMonthly(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Rent, utilities, cafeteria, cleaning &amp; CAM</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Ergonomic Setup Stipend: {formatCurrency(techStipendOneTime)}
          </label>
          <input
            type="range"
            min="10000"
            max="100000"
            step="5000"
            value={techStipendOneTime}
            onChange={(e) => setTechStipendOneTime(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">One-time chair, monitor &amp; desk reimbursement</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Cloud / ZTNA Tech / Month: {formatCurrency(cloudTechMonthly)}
          </label>
          <input
            type="range"
            min="500"
            max="5000"
            step="250"
            value={cloudTechMonthly}
            onChange={(e) => setCloudTechMonthly(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Security software, VPN &amp; collaboration tools</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Allowed Cross-Border Remote Days: {crossBorderDays} days/yr
          </label>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={crossBorderDays}
            onChange={(e) => setCrossBorderDays(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">
            {crossBorderDays > 30 ? (
              <span className="text-rose-600 font-bold">⚠️ High PE &amp; tax residency risk (&gt;30d)</span>
            ) : (
              <span className="text-emerald-600 font-bold">✅ Safe international threshold (&le;30d)</span>
            )}
          </div>
        </div>
      </div>

      {/* Output Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 space-y-1">
          <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
            Gross Real Estate Savings
          </span>
          <div className="text-2xl font-black text-emerald-950 dark:text-emerald-100 font-mono">
            {formatCurrency(grossAnnualRealEstateSavings)}
          </div>
          <p className="text-xs text-emerald-700 dark:text-emerald-400">
            From eliminating {seatsEliminated} physical office desks
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Remote Tech &amp; Stipend Expense
          </span>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 font-mono">
            {formatCurrency(totalAnnualTechInvestment)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Setup stipends + annual ZTNA software
          </p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-1">
          <span className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider">
            Net Annual EBITDA Benefit
          </span>
          <div className="text-2xl font-black text-blue-950 dark:text-blue-100 font-mono">
            {formatCurrency(netAnnualBenefit)}
          </div>
          <p className="text-xs text-blue-700 dark:text-blue-400">
            Net cash returned to operating margins
          </p>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 24: Expat Assignment Cost & Tax Equalization Calculator
// =========================================================================
interface HostCityPackage {
  currencyCode: string;
  monthlyHousingUSD: number;
  schoolingPerChildUSD: number;
  hostTaxRatePct: number;
  colaMultiplier: number;
}

const HOST_CITIES: Record<string, HostCityPackage> = {
  'New York, USA': { currencyCode: 'USD', monthlyHousingUSD: 5500, schoolingPerChildUSD: 38000, hostTaxRatePct: 42, colaMultiplier: 1.35 },
  'London, UK': { currencyCode: 'GBP', monthlyHousingUSD: 4500, schoolingPerChildUSD: 30000, hostTaxRatePct: 45, colaMultiplier: 1.25 },
  'Dubai, UAE': { currencyCode: 'AED', monthlyHousingUSD: 4000, schoolingPerChildUSD: 24000, hostTaxRatePct: 0, colaMultiplier: 1.15 },
  'Singapore': { currencyCode: 'SGD', monthlyHousingUSD: 5000, schoolingPerChildUSD: 32000, hostTaxRatePct: 22, colaMultiplier: 1.30 },
  'Munich, Germany': { currencyCode: 'EUR', monthlyHousingUSD: 3800, schoolingPerChildUSD: 22000, hostTaxRatePct: 46, colaMultiplier: 1.20 },
};

const Day24PracticeTool: React.FC = () => {
  const { currency, formatCurrency, formatFromUSD } = useCurrency();
  const [baseSalaryINR, setBaseSalaryINR] = useState<number>(4500000); // ₹45 Lakhs base
  const [selectedHost, setSelectedHost] = useState<string>('New York, USA');
  const [numChildren, setNumChildren] = useState<number>(2);
  const [durationYears, setDurationYears] = useState<number>(2);

  const hostConfig = HOST_CITIES[selectedHost];

  // Base salary in USD
  const baseSalaryUSD = baseSalaryINR / 83.5;

  // COLA differential: base * (colaMultiplier - 1)
  const annualColaUSD = baseSalaryUSD * (hostConfig.colaMultiplier - 1);

  // Housing: monthly * 12
  const annualHousingUSD = hostConfig.monthlyHousingUSD * 12;

  // Schooling
  const annualSchoolingUSD = numChildren * hostConfig.schoolingPerChildUSD;

  // Relocation & flights
  const annualRelocationUSD = 25000;

  // Tax Equalization calculation:
  // Hypothetical Indian tax = ~30%
  const hypoHomeTaxUSD = baseSalaryUSD * 0.30;
  // Actual host tax on base + allowances
  const taxablePackageUSD = baseSalaryUSD + annualColaUSD + annualHousingUSD;
  const actualHostTaxUSD = taxablePackageUSD * (hostConfig.hostTaxRatePct / 100);
  const taxEqualizationReserveUSD = Math.max(0, actualHostTaxUSD - hypoHomeTaxUSD);

  // Total 1-year cost in USD & INR
  const totalOneYearUSD =
    baseSalaryUSD +
    annualColaUSD +
    annualHousingUSD +
    annualSchoolingUSD +
    annualRelocationUSD +
    taxEqualizationReserveUSD;

  const totalOneYearINR = totalOneYearUSD * 83.5;
  const totalAssignmentINR = totalOneYearINR * durationYears;
  const baseMultiplier = (totalOneYearUSD / baseSalaryUSD).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-purple-600" />
          Expatriate Assignment Cost &amp; Tax Equalization Modeler
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Model full Balance Sheet expatriate assignment packages with housing, schooling, and tax gross-up reserves.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Home Base Salary: {formatCurrency(baseSalaryINR)}
          </label>
          <input
            type="range"
            min="2000000"
            max="15000000"
            step="500000"
            value={baseSalaryINR}
            onChange={(e) => setBaseSalaryINR(parseInt(e.target.value, 10))}
            className="w-full accent-purple-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Current annual compensation in India</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Destination Host City:
          </label>
          <select
            value={selectedHost}
            onChange={(e) => setSelectedHost(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 font-semibold"
          >
            {Object.keys(HOST_CITIES).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="text-[11px] text-slate-500">Host tax rate: {hostConfig.hostTaxRatePct}%</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Accompanying Children: {numChildren}
          </label>
          <input
            type="range"
            min="0"
            max="4"
            step="1"
            value={numChildren}
            onChange={(e) => setNumChildren(parseInt(e.target.value, 10))}
            className="w-full accent-purple-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">International school tuition assistance</div>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            Assignment Duration: {durationYears} Years
          </label>
          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={durationYears}
            onChange={(e) => setDurationYears(parseInt(e.target.value, 10))}
            className="w-full accent-purple-600 cursor-pointer"
          />
          <div className="text-[11px] text-slate-500">Long-term expat assignment duration</div>
        </div>
      </div>

      {/* Package Breakdown Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 block">Annual Housing</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
            {formatCurrency(annualHousingUSD * 83.5)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 block">Annual Schooling</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
            {formatCurrency(annualSchoolingUSD * 83.5)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 block">COLA Allowance</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
            {formatCurrency(annualColaUSD * 83.5)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 block">Tax Equalization Reserve</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
            {formatCurrency(taxEqualizationReserveUSD * 83.5)}
          </span>
        </div>
      </div>

      {/* Total Cost Outputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60 space-y-1">
          <span className="text-xs font-bold text-purple-800 dark:text-purple-300 uppercase tracking-wider">
            Base Salary Multiplier
          </span>
          <div className="text-2xl font-black text-purple-950 dark:text-purple-100 font-mono">
            {baseMultiplier}× Base
          </div>
          <p className="text-xs text-purple-700 dark:text-purple-400">
            Standard global industry benchmark is 2.5× to 3.0×
          </p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-1">
          <span className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider">
            Total Annual Cost (1-Year)
          </span>
          <div className="text-2xl font-black text-blue-950 dark:text-blue-100 font-mono">
            {formatCurrency(totalOneYearINR)}
          </div>
          <p className="text-xs text-blue-700 dark:text-blue-400">
            All-in annual budget including gross-up
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 space-y-1">
          <span className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
            Total Assignment Budget ({durationYears}-Year)
          </span>
          <div className="text-2xl font-black text-amber-950 dark:text-amber-100 font-mono">
            {formatCurrency(totalAssignmentINR)}
          </div>
          <p className="text-xs text-amber-700 dark:text-amber-400">
            Total multi-year enterprise capital commitment
          </p>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PRACTICE TOOL 25: M&A HR Due Diligence Checklist
// =========================================================================
interface DueDiligenceItem {
  id: number;
  category: string;
  item: string;
  riskStatus: 'Clean' | 'Amber' | 'Red';
  exposureLakhsINR: number;
  notes: string;
}

const INITIAL_DD_ITEMS: DueDiligenceItem[] = [
  // Category 1: Contracts & Change in Control
  { id: 1, category: 'Contracts & Executive Parachutes', item: 'Single-trigger golden parachutes for C-suite (accelerated cash payouts on acquisition)', riskStatus: 'Red', exposureLakhsINR: 1500, notes: 'CEO & 4 VPs have unconditional ₹15 Cr exit payouts.' },
  { id: 2, category: 'Contracts & Executive Parachutes', item: 'Executive non-compete agreements validity review', riskStatus: 'Amber', exposureLakhsINR: 150, notes: 'Non-competes written under California/Indian law are void.' },
  { id: 3, category: 'Contracts & Executive Parachutes', item: 'Contractor misclassification audit (independent 1099/vendor contracts vs FTE)', riskStatus: 'Amber', exposureLakhsINR: 420, notes: '40 engineers on 1099 contracts working 40h/wk on core IP.' },
  { id: 4, category: 'Contracts & Executive Parachutes', item: 'Offer letter standard severance clauses across employee census', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Standard 30-day notice period across all mid-level roles.' },
  // Category 2: Statutory Compliance & Labor Codes
  { id: 5, category: 'Statutory Compliance & Labor', item: 'Unfunded statutory Gratuity trust liability (Payment of Gratuity Act 1972)', riskStatus: 'Red', exposureLakhsINR: 650, notes: 'Gratuity trust unaccrued for 4 years on balance sheet.' },
  { id: 6, category: 'Statutory Compliance & Labor', item: 'Provident Fund (PF) and ESIC statutory payment reconciliation', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'All challans reconciled through last operating quarter.' },
  { id: 7, category: 'Statutory Compliance & Labor', item: 'Accrued uncashed leave encashment balance sheet liability', riskStatus: 'Amber', exposureLakhsINR: 280, notes: 'Employees allowed to bank up to 90 days of paid leave.' },
  { id: 8, category: 'Statutory Compliance & Labor', item: 'Factories Act / OSH working hour overtime compliance records', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Software development center exempt from factory shift logs.' },
  // Category 3: Litigation, Culture & POSH
  { id: 9, category: 'Culture, Litigation & POSH', item: 'Unresolved Internal Complaints Committee (POSH Act) sexual harassment claims', riskStatus: 'Red', exposureLakhsINR: 350, notes: '14 buried POSH cases requiring independent reconstitution.' },
  { id: 10, category: 'Culture, Litigation & POSH', item: 'Pending labor court industrial dispute claims / unfair labor practices', riskStatus: 'Amber', exposureLakhsINR: 180, notes: '2 pending wrongful termination claims in Bangalore labor court.' },
  { id: 11, category: 'Culture, Litigation & POSH', item: 'Glassdoor & employee sentiment toxic leadership audit', riskStatus: 'Amber', exposureLakhsINR: 50, notes: 'Rating 2.4/5.0 citing high micro-management by founder.' },
  { id: 12, category: 'Culture, Litigation & POSH', item: 'Workplace whistle-blower disclosures within trailing 24 months', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Zero pending regulatory whistleblower filings.' },
  // Category 4: Key Talent & IP Protection
  { id: 13, category: 'Key Talent & IP Retention', item: 'Proprietary Information & Invention Assignment Agreements (PIIA)', riskStatus: 'Clean', exposureLakhsINR: 0, notes: '100% signed PIIA agreements for engineering workforce.' },
  { id: 14, category: 'Key Talent & IP Retention', item: 'Flight-risk among top 15% mission-critical software architects', riskStatus: 'Red', exposureLakhsINR: 800, notes: 'High defection risk without retention equity pools.' },
  { id: 15, category: 'Key Talent & IP Retention', item: 'Outstanding ESOP pool vesting acceleration rules on change-in-control', riskStatus: 'Amber', exposureLakhsINR: 450, notes: '50% accelerated vesting on acquisition close.' },
  { id: 16, category: 'Key Talent & IP Retention', item: 'Founder post-acquisition transition lock-in and earn-out structure', riskStatus: 'Red', exposureLakhsINR: 1200, notes: 'Founders requesting exit immediately upon transaction close.' },
  // Category 5: Day 1 Readiness & Benefits
  { id: 17, category: 'Day 1 Integration & Benefits', item: 'Group medical & term life insurance continuity transition', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Broker confirmed seamless policy transition on Day 1.' },
  { id: 18, category: 'Day 1 Integration & Benefits', item: 'HRIS & payroll vendor migration compatibility', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Both companies utilize modern cloud HRMS platforms.' },
  { id: 19, category: 'Day 1 Integration & Benefits', item: 'Statutory WARN Act / Industrial Relations Code retrenchment notice prep', riskStatus: 'Amber', exposureLakhsINR: 300, notes: 'Synergies anticipate 40 redundant back-office roles.' },
  { id: 20, category: 'Day 1 Integration & Benefits', item: 'Cultural integration communication plan and town hall schedule', riskStatus: 'Clean', exposureLakhsINR: 0, notes: 'Executive joint video briefing ready for Day 1 release.' },
];

const Day25PracticeTool: React.FC = () => {
  const { currency, formatCurrency } = useCurrency();
  const [items, setItems] = useState<DueDiligenceItem[]>(INITIAL_DD_ITEMS);

  const toggleStatus = (id: number) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id === id) {
          const nextStatus = it.riskStatus === 'Clean' ? 'Amber' : it.riskStatus === 'Amber' ? 'Red' : 'Clean';
          return { ...it, riskStatus: nextStatus };
        }
        return it;
      })
    );
  };

  const cleanCount = items.filter((i) => i.riskStatus === 'Clean').length;
  const amberCount = items.filter((i) => i.riskStatus === 'Amber').length;
  const redCount = items.filter((i) => i.riskStatus === 'Red').length;

  const totalExposureLakhs = items.reduce((acc, curr) => acc + (curr.riskStatus === 'Clean' ? 0 : curr.exposureLakhsINR), 0);
  const totalExposureINR = totalExposureLakhs * 100000;

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Building className="w-4 h-4 text-rose-600" />
          Interactive M&amp;A HR Due Diligence &amp; Purchase Price Escrow Audit
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Audit 20 critical human capital risk items. Quantify balance sheet liabilities to demand deal price deductions.
        </p>
      </div>

      {/* Summary Scoreboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
          <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 block">Clean / Compliant</span>
          <span className="text-xl font-extrabold text-emerald-950 dark:text-emerald-100">{cleanCount} / 20</span>
        </div>
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center">
          <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">Moderate / Amber</span>
          <span className="text-xl font-extrabold text-amber-950 dark:text-amber-100">{amberCount} / 20</span>
        </div>
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center">
          <span className="text-xs font-bold text-rose-800 dark:text-rose-300 block">Critical Red Flags</span>
          <span className="text-xl font-extrabold text-rose-950 dark:text-rose-100">{redCount} / 20</span>
        </div>
        <div className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-center">
          <span className="text-xs font-bold text-purple-800 dark:text-purple-300 block">Quantified Deal Escrow</span>
          <span className="text-lg font-black text-purple-950 dark:text-purple-100 font-mono">
            {formatCurrency(totalExposureINR)}
          </span>
        </div>
      </div>

      {/* Checklist Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-xs text-left border-collapse">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 font-semibold">
            <tr>
              <th className="p-2.5 w-10">#</th>
              <th className="p-2.5 min-w-[160px]">Category</th>
              <th className="p-2.5 min-w-[240px]">Audit Due Diligence Item</th>
              <th className="p-2.5 min-w-[110px]">Risk Status</th>
              <th className="p-2.5 min-w-[120px]">Exposure (₹)</th>
              <th className="p-2.5 min-w-[220px]">Auditor Finding / Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="p-2.5 font-mono text-slate-400">{it.id}</td>
                <td className="p-2.5 text-[11px] font-semibold text-slate-500">{it.category}</td>
                <td className="p-2.5 font-medium text-slate-900 dark:text-white">{it.item}</td>
                <td className="p-2.5">
                  <button
                    type="button"
                    onClick={() => toggleStatus(it.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                      it.riskStatus === 'Red'
                        ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800'
                        : it.riskStatus === 'Amber'
                        ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800'
                    }`}
                  >
                    {it.riskStatus === 'Red' ? '⛔ Red Flag' : it.riskStatus === 'Amber' ? '⚠️ Amber Risk' : '✅ Clean'}
                  </button>
                </td>
                <td className="p-2.5 font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                  {it.riskStatus === 'Clean' ? '₹0' : `₹${it.exposureLakhsINR} Lakhs`}
                </td>
                <td className="p-2.5 text-xs text-slate-600 dark:text-slate-400">{it.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// =========================================================================
// WEEK 5 EXPANDABLE DAY CARD COMPONENT (9 SECTIONS IN EXACT ORDER)
// =========================================================================
interface Week5DayCardProps {
  dayContent: Week5DayContent;
  isComplete: boolean;
  isOpen: boolean;
  onToggleComplete: () => void;
  onToggleOpen: () => void;
}

const Week5DayCard: React.FC<Week5DayCardProps> = ({
  dayContent,
  isComplete,
  isOpen,
  onToggleComplete,
  onToggleOpen,
}) => {
  const { dayNumber, title, badgeText, lesson, keyTakeaways, financialImpact, legalCompliance, scenario, quickCheck, furtherReading, quizQuestions } = dayContent;

  const [selectedScenarioOption, setSelectedScenarioOption] = useState<'A' | 'B' | 'C' | null>(null);

  // Quiz state
  const [quizRecord, setQuizRecord] = useState<StoredQuizRecord>(() =>
    getStoredQuizRecord(dayNumber, isComplete)
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(
    () => quizRecord.answers || {}
  );
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(quizRecord.submitted);
  const [quizScore, setQuizScore] = useState<number>(quizRecord.score);
  const [quizPassed, setQuizPassed] = useState<boolean>(quizRecord.passed);

  useEffect(() => {
    const current = getStoredQuizRecord(dayNumber, isComplete);
    setQuizRecord(current);
    setSelectedAnswers(current.answers || {});
    setQuizSubmitted(current.submitted);
    setQuizScore(current.score);
    setQuizPassed(current.passed);
  }, [dayNumber, isComplete]);

  const handleSelectQuizAnswer = (qId: number, key: string) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: key }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const passed = score >= 4; // Passing threshold: 4/5 (80%)
    const newRecord: StoredQuizRecord = {
      score,
      passed,
      answers: selectedAnswers,
      submitted: true,
    };

    setQuizScore(score);
    setQuizPassed(passed);
    setQuizSubmitted(true);
    setQuizRecord(newRecord);
    saveQuizRecord(dayNumber, newRecord);
  };

  const handleRetakeQuiz = () => {
    setQuizSubmitted(false);
  };

  return (
    <article
      className={`bg-white dark:bg-slate-900 rounded-xl border transition-all duration-200 overflow-hidden ${
        isOpen
          ? 'border-indigo-300 dark:border-indigo-700 shadow-lg ring-1 ring-indigo-500/10'
          : 'border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700'
      } ${isComplete ? 'bg-slate-50/30 dark:bg-slate-900/40' : ''}`}
    >
      {/* Card Header Banner */}
      <header className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 sm:py-4 bg-gradient-to-r from-slate-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3.5">
          <span className="text-xs font-bold tracking-wider uppercase text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 rounded-md shrink-0 w-fit">
            Day {dayNumber}
          </span>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {title}
            </h3>
            <span className="text-xs font-medium text-indigo-800 dark:text-indigo-300 bg-indigo-100/70 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700 px-2.5 py-0.5 rounded-full whitespace-nowrap">
              {badgeText}
            </span>
          </div>
        </div>

        {/* Completion Controls with Quiz Gating */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 flex-wrap">
          {quizPassed ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-2.5 py-1 rounded-full shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Quiz Passed ({quizScore}/5)</span>
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 px-2.5 py-1 rounded-full shadow-2xs"
              title="Pass the Knowledge Check Quiz (min 4/5) to mark this day complete"
            >
              <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              <span>Quiz Required (&ge;4/5)</span>
            </span>
          )}

          <label
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium select-none ${
              quizPassed
                ? 'cursor-pointer text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                : 'cursor-not-allowed text-slate-400 dark:text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={isComplete}
              disabled={!quizPassed}
              onChange={() => {
                if (quizPassed) onToggleComplete();
              }}
              className={`w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 accent-indigo-600 ${
                !quizPassed ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
              }`}
            />
            <span className={isComplete ? 'font-semibold text-emerald-700 dark:text-emerald-400' : ''}>
              {isComplete ? 'Day Completed' : 'Mark Complete'}
            </span>
          </label>

          <button
            type="button"
            onClick={onToggleOpen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <span>{isOpen ? 'Close Lesson' : 'Open Lesson'}</span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* EXPANDED CONTENT: ALL 9 SECTIONS IN EXACT ORDER */}
      {isOpen && (
        <div className="p-4 sm:p-6 lg:p-8 bg-slate-50/60 dark:bg-slate-950/40 space-y-8 divide-y divide-slate-200 dark:divide-slate-800">
          {/* =========================================================================
              SECTION 1: 📖 LESSON (Main Content - 500 words with global + Indian examples)
              ========================================================================= */}
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-3 border-b border-indigo-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-lg">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Section 1
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    📖 Lesson: Global Human Resources &amp; Future of Work
                  </h4>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 rounded-full">
                Global Masterclass (500+ Words)
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
              <p className="text-base sm:text-[17px] text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                {lesson.overview}
              </p>

              <div className="space-y-3 pt-2">
                <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Key Strategic Foundations &amp; Definitions
                </h5>
                <ul className="space-y-2.5">
                  {lesson.coreConcepts.map((concept, idx) => (
                    <li
                      key={idx}
                      className="text-base text-slate-700 dark:text-slate-300 leading-relaxed pl-4 border-l-2 border-indigo-500 dark:border-indigo-400"
                    >
                      {concept}
                    </li>
                  ))}
                </ul>
              </div>

              {lesson.deepDiveParagraphs.map((para, idx) => (
                <p key={idx} className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {para}
                </p>
              ))}

              {/* GLOBAL & INDIAN CORPORATE CASE STUDIES */}
              <div className="pt-4 space-y-3.5">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-indigo-600" />
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Real Global &amp; Indian Corporate Case Studies
                  </h5>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {lesson.caseStudies.map((cs, idx) => (
                    <CaseStudyCard key={idx} example={cs} index={idx + 1} />
                  ))}
                </div>
              </div>

              {/* Step-by-Step Process */}
              <div className="pt-4 space-y-3.5">
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    {lesson.stepByStepProcess.title}
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {lesson.stepByStepProcess.intro}
                  </p>
                </div>

                <div className="space-y-3">
                  {lesson.stepByStepProcess.steps.map((st) => (
                    <div
                      key={st.stepNumber}
                      className="flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700/60"
                    >
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-xs shrink-0 shadow-xs">
                        {st.stepNumber}
                      </span>
                      <div className="space-y-1">
                        <h6 className="text-sm font-bold text-slate-900 dark:text-white">
                          {st.title}
                        </h6>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {st.action}
                        </p>
                        {st.proTip && (
                          <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 rounded border border-indigo-200/70 dark:border-indigo-900/60 mt-1 inline-block">
                            💡 Pro-Tip: {st.proTip}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="pt-4 space-y-3">
                <h5 className="text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  Common Global HRBP Pitfalls (And Strategic Fixes)
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {lesson.commonMistakes.map((mis, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-2"
                    >
                      <h6 className="text-xs font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                        {mis.mistake}
                      </h6>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong className="text-slate-800 dark:text-slate-200">Why it fails:</strong>{' '}
                        {mis.whyItFails}
                      </p>
                      <div className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/40 p-2 rounded border border-emerald-200/80 dark:border-emerald-900/40 leading-relaxed font-medium">
                        <strong>Strategic Fix:</strong> {mis.strategicFix}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 2: 🎯 KEY TAKEAWAYS (3-5 Bullets)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-lg">
                <Target className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Section 2
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  🎯 Key Takeaways: Strategic Action Principles
                </h4>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-50/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 p-4 sm:p-6 rounded-xl border border-emerald-200 dark:border-emerald-900/40 shadow-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {keyTakeaways.map((takeaway, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200 font-medium"
                  >
                    <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 3: 💰 FINANCIAL IMPACT BOX (₹ figures + formula + CFO tip)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-lg">
                  <DollarSign className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Section 3
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>💰 Financial Impact &amp; P&amp;L Alignment</span>
                  </h4>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 bg-amber-100/80 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 rounded-full">
                P&amp;L Executive Lens
              </span>
            </div>

            <div className="bg-gradient-to-br from-amber-50/90 via-amber-100/30 to-yellow-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-yellow-950/20 border-2 border-amber-300/80 dark:border-amber-800/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
              <div>
                <h5 className="text-sm font-bold text-amber-950 dark:text-amber-200 tracking-tight">
                  {financialImpact.title}
                </h5>
                <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                  {financialImpact.metricExampleINR}
                </p>
              </div>

              {/* Practical Formula Block */}
              <div className="p-3.5 bg-slate-900 text-amber-300 dark:bg-black dark:text-amber-300 rounded-lg font-mono text-xs sm:text-sm font-semibold flex flex-col sm:flex-row sm:items-center gap-2 shadow-inner border border-amber-500/20">
                <span className="text-slate-400 font-sans text-xs uppercase tracking-wider shrink-0">
                  📐 Formula:
                </span>
                <span className="break-words">{financialImpact.formula}</span>
              </div>

              {/* Talk to Your CFO Tip */}
              <div className="p-4 bg-white/90 dark:bg-slate-850 rounded-lg border border-amber-200/90 dark:border-amber-900/60 text-xs sm:text-sm text-slate-800 dark:text-slate-200 shadow-2xs">
                <strong className="text-amber-900 dark:text-amber-300 block font-bold mb-1 text-xs uppercase tracking-wider">
                  💼 How to Frame This to Your CFO:
                </strong>
                <p className="italic leading-relaxed">"{financialImpact.cfoTip}"</p>
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 4: ⚖️ LEGAL & COMPLIANCE BOX (MULTI-COUNTRY LAWS)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg">
                  <Scale className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    Section 4
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>⚖️ Multi-Country Legal &amp; Statutory Compliance</span>
                  </h4>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800">
                <span>🌐</span>
                <span>Multi-Jurisdictional Law</span>
              </span>
            </div>

            <div className="bg-gradient-to-br from-blue-50/90 via-indigo-50/30 to-slate-50 dark:from-blue-950/30 dark:via-slate-900 dark:to-indigo-950/20 border-2 border-blue-300/80 dark:border-blue-800/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-5">
              <div className="border-b border-blue-200/70 dark:border-slate-800 pb-3">
                <h5 className="text-sm font-bold text-blue-950 dark:text-blue-200">
                  {legalCompliance.title}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {legalCompliance.overview}
                </p>
              </div>

              {/* Multi-Country Statutory Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {legalCompliance.countries.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-white/90 dark:bg-slate-850 border border-blue-200/80 dark:border-slate-700 shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs text-blue-900 dark:text-blue-300">
                      <span className="text-base">{c.flag}</span>
                      <span>{c.jurisdiction}</span>
                    </div>
                    <div className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
                      {c.statute}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                      {c.keyRule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Cross-border data privacy */}
              <div className="p-3.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 text-xs text-indigo-950 dark:text-indigo-200 space-y-1">
                <strong className="block font-bold uppercase tracking-wider text-[11px] text-indigo-900 dark:text-indigo-300">
                  🔒 Cross-Border Employee Data Privacy (GDPR, DPDPA, CCPA):
                </strong>
                <p className="leading-relaxed">{legalCompliance.crossBorderPrivacy}</p>
              </div>

              {/* Audit risk alert */}
              <div className="p-3.5 bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-lg text-xs sm:text-sm text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="block font-bold text-rose-950 dark:text-rose-200">
                    Penal Regulatory Enforcement Alert:
                  </strong>
                  <p className="leading-relaxed">{legalCompliance.auditRiskAlert}</p>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 5: 🎭 SCENARIO SIMULATION (3 options A/B/C with feedback)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg">
                  <QuestionIcon className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                    Section 5
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    🎭 Workplace Dilemma: What Would You Do?
                  </h4>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-purple-100/80 dark:bg-purple-950/70 text-purple-900 dark:text-purple-300 border border-purple-300 dark:border-purple-800 rounded-full">
                Interactive Decision Simulation
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800/60 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="p-4 rounded-lg bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-900/50 text-sm text-purple-950 dark:text-purple-200 leading-relaxed font-medium">
                <strong className="block text-xs uppercase tracking-wider text-purple-800 dark:text-purple-300 mb-1 font-bold">
                  The Global Business Context &amp; Dilemma:
                </strong>
                {scenario.dilemma}
              </div>

              {/* 3 Options */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Select your recommended strategic action:
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {scenario.options.map((opt) => {
                    const isSelected = selectedScenarioOption === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setSelectedScenarioOption(opt.key)}
                        className={`w-full text-left p-3.5 rounded-lg border text-sm transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? 'border-purple-600 dark:border-purple-400 bg-purple-50/80 dark:bg-purple-950/50 shadow-xs'
                            : 'border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 bg-white dark:bg-slate-800/50'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-purple-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span className="text-slate-900 dark:text-slate-100 leading-snug">
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback box */}
              {selectedScenarioOption && (() => {
                const chosen = scenario.options.find((o) => o.key === selectedScenarioOption);
                if (!chosen) return null;

                return (
                  <div
                    className={`p-4 rounded-xl border animate-fadeIn space-y-2 ${
                      chosen.isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {chosen.isCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-md">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>🌟 Strategic Recommendation (Best Approach)</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/60 px-2.5 py-1 rounded-md">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                          <span>⚠️ Suboptimal / Compliance Risk</span>
                        </span>
                      )}
                      <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto font-medium">
                        Option {chosen.key} Rationale
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed">{chosen.feedback}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1">
                      💡 Tip: Click other options above to inspect contrasting approaches and trade-offs.
                    </p>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* =========================================================================
              SECTION 6: 🛠️ PRACTICE TOOL (Interactive table/worksheet with global data)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg">
                <Wrench className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Section 6
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  🛠️ Practice Tool: Interactive Global HR Worksheet
                </h4>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-blue-950 dark:text-blue-200 text-sm font-medium flex items-center gap-2.5 shadow-2xs">
              <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>
                Apply what you learned. Utilize this interactive tool pre-populated with realistic global enterprise benchmarks.
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
              {dayNumber === 21 && <Day21PracticeTool />}
              {dayNumber === 22 && <Day22PracticeTool />}
              {dayNumber === 23 && <Day23PracticeTool />}
              {dayNumber === 24 && <Day24PracticeTool />}
              {dayNumber === 25 && <Day25PracticeTool />}
            </div>
          </section>

          {/* =========================================================================
              SECTION 7: ✅ QUICK CHECK (2-3 Reflection Questions)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg">
                <HelpCircle className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                  Section 7
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  ✅ Quick Check: Workplace Executive Reflection
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {quickCheck.map((q, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-600 text-white text-[11px] font-bold shrink-0 mt-0.5">
                      Q{idx + 1}
                    </span>
                    <p className="text-sm font-semibold text-purple-950 dark:text-purple-200 leading-snug">
                      {q}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-purple-200/60 dark:border-purple-900/40 text-xs text-purple-800 dark:text-purple-300 italic">
                    💡 Assess your business unit’s cross-border readiness against this benchmark.
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* =========================================================================
              SECTION 8: 📚 FURTHER READING
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Section 8
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  📚 Further Reading &amp; Global Strategic References
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {furtherReading.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-sm font-bold text-indigo-900 dark:text-indigo-300">
                      {item.title}
                    </h5>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                  </div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Author / Publisher: {item.source}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500 italic">
                    {item.chapterOrNote}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* =========================================================================
              SECTION 9: 📝 KNOWLEDGE CHECK QUIZ (5 MCQs, 4/5 to pass, gated)
              ========================================================================= */}
          <section className="pt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-lg">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Section 9
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    📝 Knowledge Check Quiz (5 MCQs)
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-full">
                  Passing Threshold: 4/5 (80%)
                </span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800/60 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
              <div className="p-3.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/50 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
                <p>
                  Answer all 5 questions testing your executive comprehension of Day {dayNumber}. A minimum
                  score of <strong>4/5 (80%)</strong> is required to unlock the completion checkmark and qualify
                  for your accredited graduation certificate.
                </p>
              </div>

              {/* 5 Questions */}
              <div className="space-y-6">
                {quizQuestions.map((q, qIndex) => {
                  const userSelected = selectedAnswers[q.id];
                  const isQuestionCorrect = userSelected === q.correctAnswer;

                  return (
                    <div
                      key={q.id}
                      className={`p-4 sm:p-5 rounded-xl border transition-all ${
                        quizSubmitted
                          ? isQuestionCorrect
                            ? 'border-emerald-300 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/20'
                            : 'border-rose-300 bg-rose-50/30 dark:border-rose-800 dark:bg-rose-950/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                            {qIndex + 1}
                          </span>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                            {q.question}
                          </h5>
                        </div>

                        {quizSubmitted && (
                          <span
                            className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                              isQuestionCorrect
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border border-rose-300'
                            }`}
                          >
                            {isQuestionCorrect ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Correct</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                                <span>Incorrect</span>
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      {/* Options */}
                      <div className="space-y-2 pt-1 pl-8">
                        {q.options.map((opt) => {
                          const isSelected = userSelected === opt.key;
                          const isCorrectAnswer = opt.key === q.correctAnswer;

                          let optionStyles =
                            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-300 dark:hover:border-indigo-700';

                          if (quizSubmitted) {
                            if (isCorrectAnswer) {
                              optionStyles =
                                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-medium ring-1 ring-emerald-500/30';
                            } else if (isSelected && !isCorrectAnswer) {
                              optionStyles =
                                'border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 font-medium line-through';
                            } else {
                              optionStyles =
                                'border-slate-200 dark:border-slate-800 opacity-60 bg-white dark:bg-slate-800';
                            }
                          } else if (isSelected) {
                            optionStyles =
                              'border-indigo-600 dark:border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-950 dark:text-indigo-100 font-semibold ring-1 ring-indigo-500/20';
                          }

                          return (
                            <label
                              key={opt.key}
                              className={`flex items-start gap-3 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer transition-all ${optionStyles}`}
                            >
                              <input
                                type="radio"
                                name={`quiz-w5-d${dayNumber}-q-${q.id}`}
                                value={opt.key}
                                checked={isSelected}
                                disabled={quizSubmitted}
                                onChange={() => handleSelectQuizAnswer(q.id, opt.key)}
                                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 mt-0.5 accent-indigo-600 cursor-pointer"
                              />
                              <span className="font-bold text-slate-500 dark:text-slate-400 shrink-0">
                                {opt.key}.
                              </span>
                              <span className="flex-1 leading-snug">{opt.text}</span>
                              {quizSubmitted && isCorrectAnswer && (
                                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.5 rounded ml-auto shrink-0">
                                  Correct Answer
                                </span>
                              )}
                            </label>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      {quizSubmitted && (
                        <div className="mt-3.5 pt-3 border-t border-slate-200 dark:border-slate-800 pl-8 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                          <strong className="text-slate-900 dark:text-white block font-semibold">
                            💡 Strategic Explanation:
                          </strong>
                          <p className="leading-relaxed">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiz Submit / Retake Controls */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                {quizSubmitted ? (
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-sm font-bold px-3 py-1.5 rounded-lg border flex items-center gap-2 ${
                        quizPassed
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300'
                      }`}
                    >
                      {quizPassed ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
                      <span>
                        Final Score: {quizScore} / 5 ({Math.round((quizScore / 5) * 100)}%) —{' '}
                        {quizPassed ? 'PASSED ✅' : 'DID NOT PASS ❌ (Requires ≥4/5)'}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={handleRetakeQuiz}
                      className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      Retake Quiz
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Answered: {Object.keys(selectedAnswers).length} of 5 questions
                    </span>
                    <button
                      type="button"
                      disabled={Object.keys(selectedAnswers).length < 5}
                      onClick={handleSubmitQuiz}
                      className={`px-5 py-2 text-xs font-bold rounded-lg shadow-sm transition-all cursor-pointer ${
                        Object.keys(selectedAnswers).length === 5
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-md'
                          : 'bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed'
                      }`}
                    >
                      Submit Quiz for Grading
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </article>
  );
};

// =========================================================================
// MAIN WEEK 5 VIEW COMPONENT
// =========================================================================
export const Week5View: React.FC<Week5ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
}) => {
  return (
    <div className="space-y-6">
      {/* Week Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-950 to-slate-900 p-5 sm:p-6 rounded-xl border border-indigo-800/80 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                Advanced Executive Track
              </span>
              <span className="text-xs text-indigo-300 font-mono">Days 21 through 25</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Week 5: Global HR &amp; Future of Work
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Master cross-cultural team calibration, multi-jurisdiction labor compliance, remote work tax nexus, expatriate mobility cost modeling, and M&amp;A due diligence.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
            <Globe2 className="w-4 h-4 text-indigo-300" />
            <span className="font-semibold">Global Capabilities</span>
          </div>
        </div>
      </div>

      {/* Days 21 to 25 */}
      <div className="space-y-4">
        {[21, 22, 23, 24, 25].map((dayNum) => {
          const content = week5Curriculum[dayNum];
          if (!content) return null;

          return (
            <Week5DayCard
              key={dayNum}
              dayContent={content}
              isComplete={!!completedDays[dayNum]}
              isOpen={!!openCards[dayNum]}
              onToggleComplete={() => toggleDayComplete(dayNum)}
              onToggleOpen={() => toggleCardOpen(dayNum)}
            />
          );
        })}
      </div>
    </div>
  );
};
