import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  PieChart,
  BarChart3,
  Calculator,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowRight,
  Building2,
  FileSpreadsheet,
  Percent,
  CheckCircle2,
  Info,
} from 'lucide-react';

export const FinanceView: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<number | null>(1);

  // SECTION 1: P&L Simulator State (Sample ₹100 Cr Company)
  const baseRevenue = 1000000000; // ₹100 Crore
  const baseHeadcount = 800; // 800 FTEs
  const [headcountDelta, setHeadcountDelta] = useState<number>(0); // -50 to +50 people
  const avgCostPerFte = 650000; // ₹6.5 Lakhs average annual cost per FTE
  const baseOtherOpex = 280000000; // ₹28 Cr other operating expenses

  // Adjustments based on headcount delta
  const simulatedHeadcount = baseHeadcount + headcountDelta;
  const simulatedEmployeeCost = Math.round(simulatedHeadcount * avgCostPerFte);
  // Revenue per employee is ₹12.5 Lakhs
  const revPerFte = baseRevenue / baseHeadcount;
  const simulatedRevenue = Math.round(baseRevenue + (headcountDelta > 0 ? headcountDelta * revPerFte * 0.75 : 0));
  const simulatedGrossMargin = simulatedRevenue - simulatedEmployeeCost;
  const simulatedEbitda = simulatedGrossMargin - baseOtherOpex;
  const ebitdaMargin = ((simulatedEbitda / simulatedRevenue) * 100).toFixed(1);
  const estimatedTax = Math.max(0, Math.round(simulatedEbitda * 0.25)); // 25% corporate tax
  const simulatedNetProfit = simulatedEbitda - estimatedTax;
  const netMargin = ((simulatedNetProfit / simulatedRevenue) * 100).toFixed(1);

  // SECTION 2: AOP Builder State
  const [aopCurrentHeadcount, setAopCurrentHeadcount] = useState<number>(500);
  const [aopGrowthPct, setAopGrowthPct] = useState<number>(20); // 20% headcount growth
  const [aopAvgCtc, setAopAvgCtc] = useState<number>(1200000); // ₹12 Lakhs average CTC
  const [aopAttritionRate, setAopAttritionRate] = useState<number>(15); // 15% attrition

  // AOP Calculations
  const grossGrowthHires = Math.round((aopCurrentHeadcount * aopGrowthPct) / 100);
  const backfillHires = Math.round((aopCurrentHeadcount * aopAttritionRate) / 100);
  const totalPlannedHires = grossGrowthHires + backfillHires;
  const totalBasePayroll = aopCurrentHeadcount * aopAvgCtc;

  const meritPoolRate = 0.09; // 9% Merit Pool (India standard 8-12%)
  const meritPoolBudget = Math.round(totalBasePayroll * meritPoolRate);

  const promotionBudgetRate = 0.025; // 2.5% Promotion Pool
  const promotionBudget = Math.round(totalBasePayroll * promotionBudgetRate);

  const marketAdjustmentRate = 0.015; // 1.5% Market Correction Pool
  const marketCorrectionBudget = Math.round(totalBasePayroll * marketAdjustmentRate);

  const avgCph = Math.round(aopAvgCtc * 0.08); // Cost per hire ~ 8% of CTC (agency, ads, background)
  const recruitmentBudget = totalPlannedHires * avgCph;

  const ldRate = 0.018; // L&D budget 1.8% of payroll
  const lndBudget = Math.round(totalBasePayroll * ldRate);

  const totalHrBudget =
    meritPoolBudget + promotionBudget + marketCorrectionBudget + recruitmentBudget + lndBudget;

  // SECTION 3: CapEx vs OpEx ROI Calculator State
  const [projectCost, setProjectCost] = useState<number>(2500000); // ₹25 Lakhs
  const [annualSavings, setAnnualSavings] = useState<number>(800000); // ₹8 Lakhs / year
  const [projectLifeYears, setProjectLifeYears] = useState<number>(5); // 5 years
  const [discountRatePct, setDiscountRatePct] = useState<number>(10); // 10% discount rate

  // ROI & NPV Calculations
  const totalBenefit = annualSavings * projectLifeYears;
  const netBenefit = totalBenefit - projectCost;
  const roiPct = Math.round((netBenefit / projectCost) * 100);
  const paybackMonths = Math.round((projectCost / annualSavings) * 12);

  // NPV calculation
  let npv = -projectCost;
  for (let year = 1; year <= projectLifeYears; year++) {
    npv += annualSavings / Math.pow(1 + discountRatePct / 100, year);
  }
  const npvRounded = Math.round(npv);

  const toggleSection = (id: number) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-emerald-500/10 transform skew-x-12 pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span>Commercial Mastery &amp; CFO Alignment</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Financial Acumen for HRBPs
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Translate human capital strategy into enterprise P&amp;L impact. Master income statements,
            headcount financial modeling, EBITDA expansion, AOP budget creation, and CapEx/OpEx business cases.
          </p>
        </div>
      </div>

      {/* 3 Expandable Sections */}
      <div className="space-y-6">
        {/* ========================================================================= */}
        {/* SECTION 1: READING A P&L STATEMENT */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(1)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-emerald-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                1
              </span>
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  Core Financial Literacy · Section 1 of 3
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Reading a Corporate P&amp;L Statement: The HRBP Commercial Lens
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
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  A <strong>Profit &amp; Loss (P&amp;L) Statement</strong> (or Income Statement) is the scorecard of business vitality.
                  Every personnel decision an HRBP facilitates—from hiring velocity and increment cycles to severance and restructuring—flows
                  directly into specific P&amp;L line items.
                </p>

                {/* Line Items Breakdown Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Line 1: Top-Line
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Revenue (Top-Line)</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Total sales generated. In service/SaaS firms, human capacity directly limits revenue capacity.
                      Key HRBP ratio: <strong>Revenue per Employee (RPE)</strong>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Line 2: Direct Cost
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">COGS / Direct Labor</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Cost of Goods Sold includes salaries of billable consultants, factory operators, and engineers delivering client work.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Line 3: Operational Margin
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Gross Margin</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Revenue minus Direct Costs. High talent utilization rates expand gross margin before overhead is subtracted.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Line 4: SG&amp;A
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Employee Cost (OpEx)</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Salaries, PF, medical insurance, gratuity accrual, and ESOP amortization for non-billable leadership, HR, Finance, and R&amp;D.
                      Represents <strong>45% to 65% of total OpEx</strong> in Indian IT/tech.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                      Line 5: Core Metric
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">EBITDA</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Earnings Before Interest, Tax, Depreciation, and Amortization. The ultimate metric of operational cash profitability.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                      Line 6: Bottom-Line
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Net Profit (PAT)</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Profit After Tax. What remains for shareholders, dividends, and reinvestment after all financial and tax liabilities.
                    </p>
                  </div>
                </div>

                {/* 🇮🇳 Real Corporate Case Example */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-emerald-50/70 via-white to-blue-50/40 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian IT Services Case: EBITDA Expansion via Attrition Reduction
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    At a mid-sized Pune IT services firm (5,000 engineers, ₹650 Cr revenue), annual employee attrition hovered at 24% (1,200 departures/year).
                    By introducing structured career pathways and retention bonuses for critical tech leads, the HRBP leadership team reduced attrition to 14% (-500 exits).
                    This saved ₹17.5 Cr annually in recruitment agency fees, non-billable bench training, and project handover disruptions,
                    directly expanding <strong>corporate EBITDA margin by 270 basis points (from 16.2% to 18.9%)</strong>.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: P&L Simulator */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-emerald-200 dark:border-emerald-900/60 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Interactive P&amp;L Simulator (Sample ₹100 Crore Enterprise)
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Real-time P&amp;L Sensitivity
                  </span>
                </div>

                {/* Headcount Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">
                      Adjust Headcount Variance ({headcountDelta > 0 ? `+${headcountDelta}` : headcountDelta} employees):
                    </span>
                    <span className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">
                      {simulatedHeadcount} FTEs (Base: {baseHeadcount})
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-50}
                    max={50}
                    step={5}
                    value={headcountDelta}
                    onChange={(e) => setHeadcountDelta(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>-50 FTEs (Cost Restructuring)</span>
                    <span>0 (Baseline Status Quo)</span>
                    <span>+50 FTEs (Aggressive Scale)</span>
                  </div>
                </div>

                {/* P&L Statement Live Waterfall */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 font-mono text-xs sm:text-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                    <span>Gross Revenue:</span>
                    <span className="font-bold">₹{(simulatedRevenue / 10000000).toFixed(2)} Cr</span>
                  </div>
                  <div className="flex justify-between text-amber-700 dark:text-amber-400">
                    <span>(-) Total Personnel Costs ({simulatedHeadcount} FTEs @ ₹6.5L avg):</span>
                    <span className="font-bold">-₹{(simulatedEmployeeCost / 10000000).toFixed(2)} Cr</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>(-) Non-Personnel OpEx (Facilities, Tech, Travel):</span>
                    <span>-₹{(baseOtherOpex / 10000000).toFixed(2)} Cr</span>
                  </div>
                  <div className="pt-2 pb-2 border-t-2 border-slate-300 dark:border-slate-700 flex justify-between font-bold text-emerald-700 dark:text-emerald-400 text-sm sm:text-base">
                    <span>EBITDA (Operating Profit):</span>
                    <span>
                      ₹{(simulatedEbitda / 10000000).toFixed(2)} Cr ({ebitdaMargin}%)
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-xs">
                    <span>(-) Provision for Corporate Tax (25%):</span>
                    <span>-₹{(estimatedTax / 10000000).toFixed(2)} Cr</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-extrabold text-blue-700 dark:text-blue-400 text-sm sm:text-base">
                    <span>Net Profit After Tax (PAT):</span>
                    <span>
                      ₹{(simulatedNetProfit / 10000000).toFixed(2)} Cr ({netMargin}%)
                    </span>
                  </div>
                </div>

                {/* CFO Pitch Insight */}
                <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
                  <strong>💡 Executive Boardroom Insight:</strong>
                  <p>
                    Every change of 10 FTEs represents{' '}
                    <strong>₹65 Lakhs of direct annual EBITDA impact</strong>. When presenting headcount requests to the CFO,
                    pair every requisition with projected marginal gross profit addition rather than operational workload claims.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 2: HR BUDGETING & AOP (ANNUAL OPERATING PLAN) */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(2)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-blue-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                2
              </span>
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                  Budgeting Architecture · Section 2 of 3
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  HR Budgeting &amp; AOP (Annual Operating Plan) Construction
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
                  The <strong>Annual Operating Plan (AOP)</strong> is the company’s forward-looking 12-month budget and operating blueprint.
                  As an HRBP, you are responsible for constructing the People Budget—the largest component of total SG&amp;A expenses.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                      The Compensation Merit Pool (8-12% in India)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      In high-growth Indian sectors, annual salary increments benchmark between <strong>8% to 12%</strong>.
                      This must be rigorously segregated into:
                      <br />• <strong>Merit Pool (7-9%):</strong> Rewarding baseline performance.
                      <br />• <strong>Promotion Pool (2-3%):</strong> Critical grade elevation step-ups.
                      <br />• <strong>Market Parity Correction (1-2%):</strong> Remedying compa-ratio compressions.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                      Talent Acquisition &amp; Replacement Ratio
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      Headcount addition consists of <strong>New Expansion Roles + Attrition Backfills</strong>.
                      Failing to budget for backfill volume causes chronic mid-year recruiting budget exhaustion.
                      Average Indian CPH benchmarks at <strong>6% to 10% of annual CTC</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-blue-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-blue-200 dark:border-blue-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian SaaS Case: ₹500 Cr Enterprise AOP Construction
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A Bengaluru-headquartered B2B SaaS firm (₹500 Cr revenue, 1,200 employees) modeled FY26 headcount expansion.
                    By forecasting 18% voluntary engineering attrition and planning 25% net business growth, the HRBP team proved that
                    talent acquisition needed to hire <strong>516 individuals (not just 300)</strong>, securing board approval for an
                    ₹8.5 Cr recruiting budget upfront.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: AOP Builder */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-blue-200 dark:border-blue-900/60 space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <FileSpreadsheet className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive AOP People Budget Builder
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Starting Headcount:
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={10000}
                      value={aopCurrentHeadcount}
                      onChange={(e) => setAopCurrentHeadcount(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Planned Growth (%):
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={aopGrowthPct}
                      onChange={(e) => setAopGrowthPct(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Average CTC (₹):
                    </label>
                    <input
                      type="number"
                      min={300000}
                      max={5000000}
                      step={50000}
                      value={aopAvgCtc}
                      onChange={(e) => setAopAvgCtc(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Projected Attrition (%):
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={aopAttritionRate}
                      onChange={(e) => setAopAttritionRate(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>
                </div>

                {/* AOP Budget Breakdown Table */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2 border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Consolidated FY People Budget Summary
                    </h4>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      Base Payroll: ₹{(totalBasePayroll / 10000000).toFixed(2)} Cr
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border">
                      <span className="text-slate-500 block">Total Planned Hiring Volume:</span>
                      <strong className="text-base font-bold text-slate-900 dark:text-white block mt-1">
                        {totalPlannedHires} Requisitions
                      </strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        {grossGrowthHires} New + {backfillHires} Backfills
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border">
                      <span className="text-slate-500 block">Merit Increment Pool (9%):</span>
                      <strong className="text-base font-bold text-emerald-600 dark:text-emerald-400 block mt-1">
                        ₹{(meritPoolBudget / 10000000).toFixed(2)} Cr
                      </strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Performance-linked increments
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border">
                      <span className="text-slate-500 block">Promotions &amp; Market Parity (4%):</span>
                      <strong className="text-base font-bold text-indigo-600 dark:text-indigo-400 block mt-1">
                        ₹{((promotionBudget + marketCorrectionBudget) / 10000000).toFixed(2)} Cr
                      </strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Grade leveling &amp; retention pool
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border">
                      <span className="text-slate-500 block">Recruitment Budget (CPH ~8%):</span>
                      <strong className="text-base font-bold text-amber-600 dark:text-amber-400 block mt-1">
                        ₹{(recruitmentBudget / 10000000).toFixed(2)} Cr
                      </strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Agencies, portals &amp; branding
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-850 border">
                      <span className="text-slate-500 block">L&amp;D Capability Budget (1.8%):</span>
                      <strong className="text-base font-bold text-purple-600 dark:text-purple-400 block mt-1">
                        ₹{(lndBudget / 10000000).toFixed(2)} Cr
                      </strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Leadership &amp; tech certifications
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900">
                      <span className="text-blue-800 dark:text-blue-300 font-bold block">
                        Total Incremental HR Budget:
                      </span>
                      <strong className="text-base font-extrabold text-blue-700 dark:text-blue-400 block mt-1">
                        ₹{(totalHrBudget / 10000000).toFixed(2)} Cr
                      </strong>
                      <span className="text-[11px] text-blue-600 dark:text-blue-300 block mt-0.5">
                        {((totalHrBudget / totalBasePayroll) * 100).toFixed(1)}% of base payroll
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 3: CAPEX VS OPEX & ROI FOR HR PROJECTS */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(3)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-amber-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                3
              </span>
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Capital Allocation · Section 3 of 3
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  CapEx vs OpEx Accounting &amp; ROI / NPV for HR Tech Investments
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
                  To secure board funding for major HR modernization (HRIS implementation, AI talent platforms, LMS),
                  the HRBP must master the distinction between <strong>CapEx (Capital Expenditure)</strong> and{' '}
                  <strong>OpEx (Operating Expenditure)</strong> and build an airtight financial business case.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      CapEx (Capital Expenditure)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Funds spent to acquire long-term organizational assets. Recorded on the Balance Sheet and depreciated over 3-7 years.
                      Examples: On-premise servers, enterprise Workday perpetual software licenses, campus training facility buildouts.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      OpEx (Operating Expenditure)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Day-to-day operational expenses deducted immediately from current-year revenue on the P&amp;L.
                      Examples: Monthly SaaS subscriptions (Darwinbox, Keka), recruiter commissions, annual background screening contracts.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-xs">
                  <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                    <strong className="text-emerald-900 dark:text-emerald-200 block mb-1">ROI Formula:</strong>
                    <code>ROI (%) = [(Total Net Benefit) ÷ (Total Investment Cost)] × 100</code>
                  </div>
                  <div className="p-3.5 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                    <strong className="text-blue-900 dark:text-blue-200 block mb-1">Payback Period:</strong>
                    <code>Payback (Months) = (Total Initial Cost ÷ Monthly Net Savings)</code>
                  </div>
                  <div className="p-3.5 rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900">
                    <strong className="text-purple-900 dark:text-purple-200 block mb-1">Net Present Value (NPV):</strong>
                    <code>NPV = Σ [Cash Flow ÷ (1 + r)^t] - Initial Cost</code>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-amber-200 dark:border-amber-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian Manufacturing Case: Workday / Darwinbox Implementation
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A multi-plant industrial manufacturer in Vadodara spent ₹45 Lakhs implementing a modern unified HRIS.
                    By eliminating 6 manual payroll coordination clerks, automating overtime reconciliation, and curtailing time theft,
                    the company recorded ₹18 Lakhs in annual cost savings. The HRBP proved an NPV of <strong>₹23.2 Lakhs (at 10% discount rate)</strong>{' '}
                    and full capital payback in just <strong>30 months</strong>.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: ROI & NPV Calculator */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-amber-200 dark:border-amber-900/60 space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <Calculator className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive HR Project ROI &amp; Net Present Value (NPV) Calculator
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Total Project Investment (₹):
                    </label>
                    <input
                      type="number"
                      min={500000}
                      max={20000000}
                      step={100000}
                      value={projectCost}
                      onChange={(e) => setProjectCost(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Annual Net Savings (₹):
                    </label>
                    <input
                      type="number"
                      min={100000}
                      max={10000000}
                      step={50000}
                      value={annualSavings}
                      onChange={(e) => setAnnualSavings(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Project Horizon (Years):
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={projectLifeYears}
                      onChange={(e) => setProjectLifeYears(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Discount Rate / Cost of Capital (%):
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={20}
                      value={discountRatePct}
                      onChange={(e) => setDiscountRatePct(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-mono"
                    />
                  </div>
                </div>

                {/* Financial KPI Output Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="text-xs text-slate-500 font-medium">Net Return on Investment (ROI):</span>
                    <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                      {roiPct}%
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Net Gain: ₹{(netBenefit / 100000).toFixed(1)} Lakhs over {projectLifeYears} yrs
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="text-xs text-slate-500 font-medium">Net Present Value (NPV @ {discountRatePct}%):</span>
                    <div className={`text-2xl font-black font-mono ${npvRounded >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-rose-600'}`}>
                      ₹{(npvRounded / 100000).toFixed(1)} Lakhs
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {npvRounded >= 0 ? '✅ Financially Accretive to Enterprise' : '⚠️ Value-Destroying'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="text-xs text-slate-500 font-medium">Payback Period:</span>
                    <div className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
                      {paybackMonths} Months
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Break-even achieved in {(paybackMonths / 12).toFixed(1)} years
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
