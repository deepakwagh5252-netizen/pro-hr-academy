import React, { useState, useMemo } from 'react';
import {
  Target,
  ChevronDown,
  ChevronUp,
  Scale,
  Award,
  Sparkles,
  ArrowRight,
  Calculator,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Plus,
  Users,
  Building2,
  HelpCircle,
  FileText,
  PieChart,
  BarChart2,
  Check,
  Flame,
  ShieldAlert,
} from 'lucide-react';
import {
  schmidtHunterResearch,
  qualityOfHirePresets,
  fitDiagnosticPresets,
  RoleCompetencyPreset,
  FitDiagnosticScenario,
} from '../data/salesAccelerationData';
import { useCurrency } from '../lib/currency';

interface ScienceOfHiringSectionProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const ScienceOfHiringSection: React.FC<ScienceOfHiringSectionProps> = ({
  isOpen,
  onToggle,
}) => {
  const { currency, formatCurrency } = useCurrency();

  // =========================================================================
  // INTERACTIVE TOOL 1 STATE: Quality of Hire Scorecard Builder
  // =========================================================================
  const [selectedPresetId, setSelectedPresetId] = useState<string>(() => {
    try {
      return localStorage.getItem('hrbp_qoh_preset_id') || 'rsm';
    } catch {
      return 'rsm';
    }
  });

  const activePreset = useMemo(() => {
    return qualityOfHirePresets.find((p) => p.id === selectedPresetId) || qualityOfHirePresets[0];
  }, [selectedPresetId]);

  const [candidateName, setCandidateName] = useState<string>(() => {
    try {
      return localStorage.getItem('hrbp_qoh_candidate_name') || qualityOfHirePresets[0].illustrativeCandidate.candidateName;
    } catch {
      return qualityOfHirePresets[0].illustrativeCandidate.candidateName;
    }
  });

  const [roleTitle, setRoleTitle] = useState<string>(() => {
    try {
      return localStorage.getItem('hrbp_qoh_role_title') || qualityOfHirePresets[0].roleTitle;
    } catch {
      return qualityOfHirePresets[0].roleTitle;
    }
  });

  const [ratings, setRatings] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('hrbp_qoh_ratings');
      if (saved) return JSON.parse(saved);
      return qualityOfHirePresets[0].illustrativeCandidate.ratings;
    } catch {
      return qualityOfHirePresets[0].illustrativeCandidate.ratings;
    }
  });

  // Outcome Logging
  const [actualScore, setActualScore] = useState<number>(4.8);
  const [actualStatus, setActualStatus] = useState<string>('Retained - High Performer');
  const [actualNotes, setActualNotes] = useState<string>(
    'Delivered 142% of H1 quota; rebuilt regional pipeline to ₹28 Cr; zero regretted rep departures.'
  );
  const [savedFeedback, setSavedFeedback] = useState(false);

  const [calibrationRecords, setCalibrationRecords] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_qoh_calibration_records');
      if (saved) return JSON.parse(saved);
      return [
        {
          id: 'log-1',
          date: '2026-03-15',
          candidateName: 'Vikram Malhotra',
          roleTitle: 'Regional Sales Manager (RSM) — Enterprise Tech',
          predictedScore: 4.4,
          predictedBand: 'Strong Hire',
          actualScore: 4.8,
          retentionStatus: 'Retained - High Performer',
          notes: 'Validated calibration. High consultative discovery manifested in 142% quota attainment.',
        },
      ];
    } catch {
      return [];
    }
  });

  const handleSelectPreset = (presetId: string) => {
    const p = qualityOfHirePresets.find((x) => x.id === presetId) || qualityOfHirePresets[0];
    setSelectedPresetId(p.id);
    setCandidateName(p.illustrativeCandidate.candidateName);
    setRoleTitle(p.roleTitle);
    setRatings(p.illustrativeCandidate.ratings);
    setActualScore(p.illustrativeCandidate.sixMonthActualOutcome.performanceScore);
    setActualStatus(p.illustrativeCandidate.sixMonthActualOutcome.retentionStatus);
    setActualNotes(p.illustrativeCandidate.sixMonthActualOutcome.actualBusinessImpact);
    try {
      localStorage.setItem('hrbp_qoh_preset_id', p.id);
      localStorage.setItem('hrbp_qoh_candidate_name', p.illustrativeCandidate.candidateName);
      localStorage.setItem('hrbp_qoh_role_title', p.roleTitle);
      localStorage.setItem('hrbp_qoh_ratings', JSON.stringify(p.illustrativeCandidate.ratings));
    } catch {}
  };

  const updateRating = (dimIdx: number, val: number) => {
    const updated = { ...ratings, [dimIdx]: val };
    setRatings(updated);
    try {
      localStorage.setItem('hrbp_qoh_ratings', JSON.stringify(updated));
    } catch {}
  };

  const weightedScore = useMemo(() => {
    let sum = 0;
    activePreset.dimensions.forEach((dim, idx) => {
      const r = ratings[idx] ?? 3;
      sum += r * (dim.weight / 100);
    });
    return Math.round(sum * 10) / 10;
  }, [activePreset, ratings]);

  const recommendationBand = useMemo(() => {
    if (weightedScore >= 4.2) {
      return {
        label: 'Strong Hire (Top 10% Decile)',
        badge: 'bg-emerald-500 text-white',
        border: 'border-emerald-500',
        summary: 'Exceptional competency alignment. 88% statistical probability of exceeding quota or output within 6 months.',
      };
    } else if (weightedScore >= 3.5) {
      return {
        label: 'Hire (Solid Benchmark Performer)',
        badge: 'bg-indigo-600 text-white',
        border: 'border-indigo-500',
        summary: 'Solid foundational capabilities meeting market parity. Low risk with standard 90-day ramp onboarding.',
      };
    } else {
      return {
        label: 'Weak / Do Not Hire',
        badge: 'bg-rose-500 text-white',
        border: 'border-rose-500',
        summary: 'Severe competency deficiencies in core work samples or discovery. High probability of early failure.',
      };
    }
  }, [weightedScore]);

  const handleSaveCalibration = () => {
    const record = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      candidateName,
      roleTitle,
      predictedScore: weightedScore,
      predictedBand: recommendationBand.label,
      actualScore,
      retentionStatus: actualStatus,
      notes: actualNotes,
    };
    const updated = [record, ...calibrationRecords];
    setCalibrationRecords(updated);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
    try {
      localStorage.setItem('hrbp_qoh_calibration_records', JSON.stringify(updated));
    } catch {}
  };

  // =========================================================================
  // INTERACTIVE TOOL 2 STATE: Cost of a Mis-Hire Calculator
  // =========================================================================
  const [misHireCTC, setMisHireCTC] = useState<number>(() => {
    try {
      return parseFloat(localStorage.getItem('hrbp_mishire_ctc') || '15');
    } catch {
      return 15;
    }
  });

  const [complexity, setComplexity] = useState<'Low' | 'Medium' | 'High'>(() => {
    try {
      return (localStorage.getItem('hrbp_mishire_complexity') as any) || 'Medium';
    } catch {
      return 'Medium';
    }
  });

  const [monthsToDetect, setMonthsToDetect] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('hrbp_mishire_months') || '6', 10);
    } catch {
      return 6;
    }
  });

  const [recruitingPct, setRecruitingPct] = useState<number>(20);
  const [rampLossPct, setRampLossPct] = useState<number>(50);

  const applyMisHirePreset = (ctcLakhs: number, comp: 'Low' | 'Medium' | 'High', months: number) => {
    setMisHireCTC(ctcLakhs);
    setComplexity(comp);
    setMonthsToDetect(months);
    try {
      localStorage.setItem('hrbp_mishire_ctc', String(ctcLakhs));
      localStorage.setItem('hrbp_mishire_complexity', comp);
      localStorage.setItem('hrbp_mishire_months', String(months));
    } catch {}
  };

  const misHireCalculation = useMemo(() => {
    const ctc = misHireCTC * 100000;
    const mult = complexity === 'High' ? 4.0 : complexity === 'Medium' ? 2.5 : 1.5;

    const recruitmentCost = ctc * (recruitingPct / 100);
    const salaryPaid = ctc * (monthsToDetect / 12);
    const rampProductivityLoss = salaryPaid * (rampLossPct / 100);
    const opportunityCost = ctc * (mult - 1) * (monthsToDetect / 12);
    const managementOverhead = salaryPaid * 0.35;
    const severanceCost = ctc * (2 / 12); // 2 months notice / severance

    const total =
      recruitmentCost + salaryPaid + rampProductivityLoss + opportunityCost + managementOverhead + severanceCost;

    const multiple = Math.round((total / ctc) * 10) / 10;

    return {
      recruitmentCost,
      salaryPaid,
      rampProductivityLoss,
      opportunityCost,
      managementOverhead,
      severanceCost,
      total,
      multiple,
    };
  }, [misHireCTC, complexity, monthsToDetect, recruitingPct, rampLossPct]);

  // =========================================================================
  // INTERACTIVE TOOL 3 STATE: Right Person Right Place Fit Diagnostic
  // =========================================================================
  const [selectedFitScenarioId, setSelectedFitScenarioId] = useState<string>('case1');
  const [fitName, setFitName] = useState<string>('Rahul Verma');
  const [fitRole, setFitRole] = useState<string>('Staff Systems Engineer → Promoted to Engineering Manager');
  const [fitContext, setFitContext] = useState<string>(fitDiagnosticPresets[0].context);
  const [fitCapability, setFitCapability] = useState<number>(4);
  const [fitCapacity, setFitCapacity] = useState<number>(2);
  const [fitValues, setFitValues] = useState<number>(5);
  const [fitAspiration, setFitAspiration] = useState<number>(2);

  const handleSelectScenario = (id: string) => {
    const sc = fitDiagnosticPresets.find((s) => s.id === id) || fitDiagnosticPresets[0];
    setSelectedFitScenarioId(sc.id);
    setFitName(sc.employeeName);
    setFitRole(sc.role);
    setFitContext(sc.context);
    setFitCapability(sc.scores.capability);
    setFitCapacity(sc.scores.capacity);
    setFitValues(sc.scores.values);
    setFitAspiration(sc.scores.aspiration);
  };

  const fitAnalysis = useMemo(() => {
    const execReadiness = (fitCapability + fitCapacity) / 2;
    const alignScore = (fitValues + fitAspiration) / 2;

    const isHighExec = execReadiness >= 3.5;
    const isHighAlign = alignScore >= 3.5;

    if (isHighExec && isHighAlign) {
      return {
        quadrant: 'Quadrant 1: Star in the Right Place',
        badge: 'bg-emerald-500 text-white',
        border: 'border-emerald-500',
        recommendation: 'Grow in Role & Fast-Track Succession',
        analysis:
          'High execution capability combined with deep cultural alignment and personal career aspiration. This employee is operating within their sweet spot.',
        actionChecklist: [
          'Enroll into executive sponsorship and high-potential LTI equity pool.',
          'Expand scope by assigning cross-functional or international strategic initiatives.',
          'Position as a culture anchor and bar-raiser for incoming talent.',
        ],
      };
    } else if (!isHighExec && isHighAlign) {
      return {
        quadrant: 'Quadrant 2: Willing But Struggling',
        badge: 'bg-indigo-600 text-white',
        border: 'border-indigo-500',
        recommendation: 'Coach, Support & Technical Upskilling',
        analysis:
          'Deep cultural alignment and passionate aspiration, but constrained by technical mastery or workload capacity. Do NOT fire; invest in targeted enablement.',
        actionChecklist: [
          'De-load non-essential administrative responsibilities to restore workload capacity.',
          'Pair with a principal mentor for structured 1-on-1 technical pairing.',
          'Set explicit 90-day competency learning milestones with objective feedback gates.',
        ],
      };
    } else if (isHighExec && !isHighAlign) {
      return {
        quadrant: 'Quadrant 3: The Misplaced A-Player',
        badge: 'bg-amber-500 text-white',
        border: 'border-amber-500',
        recommendation: 'Redeploy or Re-align Career Ladder',
        analysis:
          'High capability and output, but misplaced in current role scope (e.g. star IC promoted to manager, or cultural non-alignment). At severe risk of voluntary attrition or team damage.',
        actionChecklist: [
          'Execute a dignified transition back to an individual contributor track without pay penalty.',
          'Address values friction immediately: make clear that high billing does not excuse toxic behavior.',
          'Re-anchor role responsibilities to genuine intrinsic professional aspirations.',
        ],
      };
    } else {
      return {
        quadrant: 'Quadrant 4: Structural Mismatch',
        badge: 'bg-rose-500 text-white',
        border: 'border-rose-500',
        recommendation: 'Managed Redeployment or Dignified Separation',
        analysis:
          'Low execution readiness combined with low cultural alignment and aspiration. The employee is checked out, demoralizing the team, and draining manager coaching time.',
        actionChecklist: [
          'Explore internal lateral transfer to a completely different function matching core skills.',
          'If no suitable internal role exists, initiate a transparent, respectful 30-day exit conversation.',
          'Provide outplacement support and mutual separation agreement with full legal release.',
        ],
      };
    }
  }, [fitCapability, fitCapacity, fitValues, fitAspiration]);

  return (
    <section
      id="hiring"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
    >
      {/* Section Header Toggle */}
      <div
        onClick={onToggle}
        className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
            5
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              🎯 THE SCIENCE OF HIRING — Quality of Hire Drives Revenue
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              The economics of selection, predictive validity research, QoH scorecard builder, mis-hire calculator, and 4-fit diagnostic
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-6 sm:p-8 space-y-12">
          {/* ========================================================================= */}
          {/* SUB-CHAPTER 1: THE ECONOMICS OF A HIRE */}
          {/* ========================================================================= */}
          <div className="space-y-5">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Sub-Chapter 1 • Human Capital Unit Economics
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                The Economics of a Hire: Why "Cost per Hire" Is a Dangerous Vanity Metric
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                Traditional recruiting dashboards boast about bringing "Cost per Hire" down from ₹60,000 to ₹40,000 by cutting agency spend. This metric is financially illiterate. An enterprise that saves ₹20,000 in agency fees to hire an underperforming sales rep or toxic engineer loses <strong>₹50 Lakhs to ₹1 Crore</strong> in downstream business destruction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>The Full Loaded Cost Equation</span>
                </div>
                <div className="p-2.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                  Loaded Cost = Recruiting + Ramp Latency + Sunk Salary + Management Drag + Opportunity Cost + Severance
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Direct recruiting expense represents less than <strong>8% of the total economic liability</strong>. The true financial hemorrhage occurs during the 6 months of lost territory quota, peer refactoring hours, and customer dissatisfaction.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 space-y-2.5">
                <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>The 5 Output Multipliers: Low vs. High-Complexity Roles</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  Landmark research by Hunter, Schmidt &amp; Judiesch proves that talent output divergence expands exponentially with intellectual complexity:
                </p>
                <div className="grid grid-cols-3 gap-2 text-center pt-1 font-mono">
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800">
                    <div className="text-[10px] text-slate-500">Manual / Low</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">1.2×</div>
                  </div>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800">
                    <div className="text-[10px] text-slate-500">Sales / Mid</div>
                    <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">2.5×</div>
                  </div>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800">
                    <div className="text-[10px] text-slate-500">Software / High</div>
                    <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">8.0×+</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Worked Example: ₹15L CTC Sales Role */}
            <div className="p-5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <span className="text-xs font-mono font-bold text-amber-400">
                  Worked Financial Reality • ₹15L ($18,000) CTC Commercial Sales Role
                </span>
                <span className="text-xs font-mono font-bold text-rose-400">
                  Mis-Hire Drag: ₹52.5 Lakhs (3.5× CTC)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1 text-slate-300">
                  <div className="font-bold text-rose-400">Scenario A: The Cost of a Mis-Hire</div>
                  <ul className="space-y-1 list-disc pl-4 text-[11px]">
                    <li>Recruitment fee &amp; background check: ₹3.0 Lakhs</li>
                    <li>Salary &amp; benefits paid during 6-month failure: ₹7.5 Lakhs</li>
                    <li>Ramp productivity loss (50% output): ₹3.75 Lakhs</li>
                    <li>Lost territory quota (opportunity cost): ₹30.0 Lakhs</li>
                    <li>Manager coaching &amp; deal repair overhead: ₹5.75 Lakhs</li>
                    <li>Severance &amp; notice period: ₹2.5 Lakhs</li>
                    <li className="font-bold text-white pt-1">Total Loaded Economic Loss = ₹52.5 Lakhs (3.5× CTC)</li>
                  </ul>
                </div>
                <div className="space-y-1 text-slate-300">
                  <div className="font-bold text-emerald-400">Scenario B: The Return on a Successful Hire</div>
                  <ul className="space-y-1 list-disc pl-4 text-[11px]">
                    <li>Recruitment fee &amp; assessment investment: ₹3.5 Lakhs</li>
                    <li>Salary &amp; commissions paid for 12 months: ₹22.0 Lakhs</li>
                    <li>Delivered quota attainment (125% of plan): ₹1.50 Crores ARR</li>
                    <li>Enterprise gross margin contribution (70%): ₹1.05 Crores</li>
                    <li>New client referrals &amp; team energy: Invaluable</li>
                    <li className="font-bold text-white pt-1">Net Enterprise Value Created = +₹79.5 Lakhs (12-Mo ROI: 312%)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SUB-CHAPTER 2: PREDICTING PERFORMANCE — THE EVIDENCE */}
          {/* ========================================================================= */}
          <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Sub-Chapter 2 • 85 Years of Selection Science
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                Predicting Performance: The Schmidt &amp; Hunter (1998) Selection Research
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                Frank Schmidt and John Hunter analyzed 85 years of empirical hiring data across hundreds of occupations. Their findings demolish corporate hiring folklore: casual "culture fit" chats and resume pedigree have virtually zero statistical correlation with job success.
              </p>
            </div>

            {/* Validity Research Table */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-2.5">
                {schmidtHunterResearch.map((item) => (
                  <div
                    key={item.method}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">{item.method}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            item.badge === 'Highest Validity'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : item.badge === 'High Validity'
                              ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                              : item.badge === 'Moderate'
                              ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-snug">{item.practicalInsight}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            item.validityCoefficient >= 0.5
                              ? 'bg-emerald-500'
                              : item.validityCoefficient >= 0.35
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${item.validityCoefficient * 100}%` }}
                        />
                      </div>
                      <span className="font-mono font-extrabold text-sm text-slate-900 dark:text-white w-12 text-right">
                        r = {item.validityCoefficient}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* The HRBP Mandate Callout */}
              <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-800 text-xs space-y-1.5 text-slate-800 dark:text-slate-200">
                <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 uppercase text-[11px]">
                  <AlertTriangle className="w-4 h-4" /> The Boardroom Takeaway for HRBPs
                </span>
                <p className="leading-relaxed">
                  Why do structured interviews outperform unstructured conversations? Because structured interviews hold <strong>all candidate conditions constant</strong>: identical questions mapped to job competencies, identical anchored rubrics (1-5), and independent panel scoring without cross-talk. If you let managers interview based on gut intuition, you are essentially making multi-million rupee hiring bets by flipping a coin.
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SUB-CHAPTER 3: DESIGNING A QUALITY-OF-HIRE SYSTEM */}
          {/* ========================================================================= */}
          <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Sub-Chapter 3 • Institutional Architecture
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                Designing a Quality-of-Hire System: The 3 Non-Negotiable Components
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                A scalable Quality-of-Hire architecture does not rely on genius recruiters. It relies on a closed-loop system with three pillars: (1) A role competency scorecard, (2) Structured work sample assessment stages, and (3) A 6/12-month outcome calibration loop.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                  A
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white">Role Competency Scorecard</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Translates business outcomes into 5-6 core competencies with explicit behavioral anchors for ratings 1, 3, and 5. Discards fluff like "dynamic team player."
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                  B
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white">Structured Assessment Loop</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Requires candidates to perform a 20-30 minute live work sample (pitch, coding challenge, strategy teardown) evaluated independently by an outside bar-raiser.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                  C
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white">6/12-Month Calibration Loop</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Correlates candidate interview scorecard ratings with actual quota attainment and appraisal outcomes to identify and recalibrate inaccurate interviewers.
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* INTERACTIVE TOOL 1: QUALITY OF HIRE SCORECARD BUILDER */}
          {/* ========================================================================= */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Interactive Master Tool 1
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Quality of Hire Scorecard Builder &amp; Calibration Loop
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select a role preset or customize candidate ratings to compute predictive QoH score and record 6-month calibration.
                </p>
              </div>

              {/* Role Preset Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                {qualityOfHirePresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                      selectedPresetId === preset.id
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {preset.id === 'rsm' ? 'Regional Sales Mgr' : preset.id === 'lead_eng' ? 'Principal Eng' : 'HRBP Lead'}
                  </button>
                ))}
              </div>
            </div>

            {/* Candidate Metadata Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Target Role</span>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="w-full font-bold text-slate-900 dark:text-white bg-transparent border-0 p-0 focus:outline-hidden"
                />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Candidate Name</span>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="w-full font-bold text-slate-900 dark:text-white bg-transparent border-0 p-0 focus:outline-hidden"
                />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Weighted QoH Score</span>
                  <div className="text-lg font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                    {weightedScore} <span className="text-xs text-slate-400">/ 5.0</span>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${recommendationBand.badge}`}>
                  {recommendationBand.label.split('(')[0]}
                </span>
              </div>
            </div>

            {/* Competency Rubrics Grid */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                Scorecard Competency Evaluation (Anchored 1-5 Scale)
              </span>

              <div className="grid grid-cols-1 gap-3">
                {activePreset.dimensions.map((dim, idx) => {
                  const currentRating = ratings[idx] ?? 3;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">
                            {idx + 1}. {dim.name}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 ml-2">
                            Weight: {dim.weight}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-400">Rating:</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() => updateRating(idx, num)}
                                className={`w-6 h-6 rounded flex items-center justify-center font-bold text-[11px] transition-colors cursor-pointer ${
                                  currentRating === num
                                    ? 'bg-emerald-600 text-white shadow-2xs'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{dim.description}</p>

                      {/* Anchored Rubric Indicators */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[10px]">
                        <div className="p-2 rounded bg-rose-50/50 dark:bg-rose-950/20 text-slate-700 dark:text-slate-300 border border-rose-200/60 dark:border-rose-900/40">
                          <span className="font-bold text-rose-700 dark:text-rose-400">1 — Poor:</span> {dim.rubric1}
                        </div>
                        <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          <span className="font-bold text-slate-600 dark:text-slate-400">3 — Meets:</span> {dim.rubric3}
                        </div>
                        <div className="p-2 rounded bg-emerald-50/50 dark:bg-emerald-950/20 text-slate-700 dark:text-slate-300 border border-emerald-200/60 dark:border-emerald-900/40">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">5 — World-Class:</span> {dim.rubric5}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Second Half: Log Actual 6-Month Outcome */}
            <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 space-y-4 text-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-sm text-indigo-950 dark:text-indigo-200">
                    6-Month Actual Outcome Tracking &amp; Calibration Loop
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSaveCalibration}
                  className="px-3 py-1 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  {savedFeedback ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> <span>Logged to Calibration History</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> <span>Save Calibration Record</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Actual 6-Month Performance Score (1-5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={actualScore}
                    onChange={(e) => setActualScore(parseFloat(e.target.value))}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Retention Status
                  </label>
                  <select
                    value={actualStatus}
                    onChange={(e) => setActualStatus(e.target.value)}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="Retained - High Performer">Retained - High Performer</option>
                    <option value="Retained - Core">Retained - Core</option>
                    <option value="Underperforming">Underperforming</option>
                    <option value="Exited / Washout">Exited / Washout</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Actual Business Impact Delivered
                  </label>
                  <input
                    type="text"
                    value={actualNotes}
                    onChange={(e) => setActualNotes(e.target.value)}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Calibration History Table */}
              {calibrationRecords.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-indigo-200/60 dark:border-indigo-800/60">
                  <span className="font-bold text-[11px] text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Recent Calibration Records ({calibrationRecords.length})
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {calibrationRecords.map((rec) => (
                      <div
                        key={rec.id}
                        className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]"
                      >
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">{rec.candidateName}</span> (
                          <span className="text-slate-500">{rec.roleTitle.split('—')[0]}</span>)
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-indigo-600 dark:text-indigo-400">
                            Pred: {rec.predictedScore}
                          </span>
                          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            Actual: {rec.actualScore}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {rec.retentionStatus.split('-')[0]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* INTERACTIVE TOOL 2: COST OF A MIS-HIRE CALCULATOR */}
          {/* ========================================================================= */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                  Interactive Master Tool 2
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  Cost of a Mis-Hire Financial Calculator
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Compute the complete loaded economic liability of an underperforming or failed hire across role complexity tiers.
                </p>
              </div>

              {/* 3 Preset Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyMisHirePreset(12, 'Medium', 6)}
                  className="px-2.5 py-1 text-xs font-bold rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Sales Rep (₹12L)
                </button>
                <button
                  type="button"
                  onClick={() => applyMisHirePreset(18, 'High', 6)}
                  className="px-2.5 py-1 text-xs font-bold rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Software Engineer (₹18L)
                </button>
                <button
                  type="button"
                  onClick={() => applyMisHirePreset(35, 'High', 8)}
                  className="px-2.5 py-1 text-xs font-bold rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Sales Director (₹35L)
                </button>
              </div>
            </div>

            {/* Input Sliders Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Annual Base CTC</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {formatCurrency(misHireCTC * 100000)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={misHireCTC}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setMisHireCTC(v);
                    try {
                      localStorage.setItem('hrbp_mishire_ctc', String(v));
                    } catch {}
                  }}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Months to Detect Failure</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {monthsToDetect} Months
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={monthsToDetect}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    setMonthsToDetect(v);
                    try {
                      localStorage.setItem('hrbp_mishire_months', String(v));
                    } catch {}
                  }}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="font-bold text-slate-700 dark:text-slate-300 block">Role Output Complexity</span>
                <div className="grid grid-cols-3 gap-1 pt-1">
                  {(['Low', 'Medium', 'High'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setComplexity(lvl);
                        try {
                          localStorage.setItem('hrbp_mishire_complexity', lvl);
                        } catch {}
                      }}
                      className={`py-1 text-[11px] font-bold rounded transition-colors ${
                        complexity === lvl
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      {lvl} ({lvl === 'High' ? '4.0×' : lvl === 'Medium' ? '2.5×' : '1.5×'})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Recruiting Sunk Cost</span>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(misHireCalculation.recruitmentCost)}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Salary &amp; Ramp Loss</span>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(misHireCalculation.salaryPaid + misHireCalculation.rampProductivityLoss)}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Lost Opportunity Cost</span>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(misHireCalculation.opportunityCost)}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Severance &amp; Drag</span>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(misHireCalculation.managementOverhead + misHireCalculation.severanceCost)}
                </div>
              </div>
            </div>

            {/* Big Total Callout */}
            <div className="p-4 rounded-xl bg-linear-to-r from-rose-950/80 via-slate-900 to-indigo-950 text-white border-2 border-rose-500/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-rose-300 tracking-wider">
                  Total Loaded Economic Mis-Hire Liability
                </span>
                <div className="text-xl sm:text-2xl font-mono font-extrabold text-white">
                  {formatCurrency(misHireCalculation.total)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-300">Damage Multiplier</span>
                <div className="text-xl sm:text-2xl font-mono font-extrabold text-rose-400">
                  {misHireCalculation.multiple}× Annual CTC
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SUB-CHAPTER 4: RIGHT PERSON, RIGHT PLACE */}
          {/* ========================================================================= */}
          <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Sub-Chapter 4 • Structural Talent Alignment
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                Right Person, Right Place: The Tragedy of the Misplaced A-Player
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                The most dangerous talent destruction does not come from hiring poor performers; it comes from <strong>promoting brilliant individual contributors into managerial seats where they are set up to fail</strong>. A 10× software engineer promoted into engineering management without capability or aspiration fit destroys ₹40 Lakhs in sprint velocity while suffering immense psychological burnout.
              </p>
            </div>

            {/* 4 Fit Dimensions Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">1. Capability Fit</span>
                <div className="font-bold text-slate-900 dark:text-white">Can they do it?</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Technical mastery, cognitive problem-solving, and emotional bandwidth required for this specific seat.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">2. Capacity Fit</span>
                <div className="font-bold text-slate-900 dark:text-white">Is it sustainable?</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Workload volume, cognitive pacing, and emotional stamina to operate without chronic burnout.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">3. Values Fit</span>
                <div className="font-bold text-slate-900 dark:text-white">How do they operate?</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Operating integrity, transparency, and alignment with organizational non-negotiables.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">4. Aspiration Fit</span>
                <div className="font-bold text-slate-900 dark:text-white">Where do they want to go?</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Does this role lead toward their genuine intrinsic ambitions, or are they taking it purely for title/status?
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* INTERACTIVE TOOL 3: RIGHT PERSON RIGHT PLACE FIT DIAGNOSTIC */}
          {/* ========================================================================= */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Interactive Master Tool 3
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Right Person, Right Place Fit Diagnostic (2×2 Matrix)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Assess any team member across Execution Readiness vs. Alignment to diagnose misplacement and generate action plans.
                </p>
              </div>

              {/* 3 Real Indian Scenario Presets */}
              <div className="flex flex-wrap items-center gap-1.5">
                {fitDiagnosticPresets.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                      selectedFitScenarioId === sc.id
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sc.employeeName}
                  </button>
                ))}
              </div>
            </div>

            {/* Context Box */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">
                  {fitName} — <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{fitRole}</span>
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${fitAnalysis.badge}`}>
                  {fitAnalysis.quadrant.split(':')[0]}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-snug">{fitContext}</p>
            </div>

            {/* 4 Dimension Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Capability (Skills)</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{fitCapability}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={fitCapability}
                  onChange={(e) => setFitCapability(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Capacity (Stamina)</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{fitCapacity}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={fitCapacity}
                  onChange={(e) => setFitCapacity(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Values (Integrity)</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{fitValues}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={fitValues}
                  onChange={(e) => setFitValues(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Aspiration (Desire)</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{fitAspiration}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={fitAspiration}
                  onChange={(e) => setFitAspiration(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Diagnostic Matrix Result Card */}
            <div className={`p-4 rounded-xl border ${fitAnalysis.border} bg-white dark:bg-slate-900 space-y-3 text-xs`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <div>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase text-[10px]">
                    {fitAnalysis.quadrant}
                  </span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                    Recommended Strategy: {fitAnalysis.recommendation}
                  </h5>
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-500">
                  Execution: {((fitCapability + fitCapacity) / 2).toFixed(1)}/5 • Alignment:{' '}
                  {((fitValues + fitAspiration) / 2).toFixed(1)}/5
                </span>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                {fitAnalysis.analysis}
              </p>

              <div className="space-y-1.5 pt-1">
                <span className="font-bold text-slate-900 dark:text-white uppercase text-[10px] tracking-wider block">
                  The HRBP 3-Step Action Checklist:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {fitAnalysis.actionChecklist.map((act, aIdx) => (
                    <div
                      key={aIdx}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SUB-CHAPTER 5: FROM HIRING TO INTERNAL MOBILITY */}
          {/* ========================================================================= */}
          <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Sub-Chapter 5 • Sustainable Talent Supply Chain
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                From Hiring to Right Placement: Internal Mobility as a Competitive Moat
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-4xl leading-relaxed">
                Why do the world’s most resilient corporations fill over 60% of senior vacancies internally? Because internal hires ramp <strong>40% faster</strong>, stay <strong>35% longer</strong>, cost <strong>60% less</strong> to onboard, and carry institutional customer knowledge that cannot be purchased from headhunters.
              </p>
            </div>

            {/* 3 Barriers & HRBP Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-rose-600 dark:text-rose-400 font-bold uppercase text-[10px]">
                  Barrier 1: Manager Talent Hoarding
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug">
                  Managers hide their top performers from internal job postings out of fear of short-term pod disruption.
                </p>
                <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 text-[11px] font-medium">
                  <strong>HRBP Fix:</strong> Tie 15% of manager bonus to internal export rate (promoting team members into other BUs).
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-rose-600 dark:text-rose-400 font-bold uppercase text-[10px]">
                  Barrier 2: Zero Skills Visibility
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug">
                  Leadership has no real-time inventory of employee skills, languages, or adjacent technical competencies.
                </p>
                <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 text-[11px] font-medium">
                  <strong>HRBP Fix:</strong> Deploy an internal talent marketplace matching project gig opportunities to verified competencies.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-rose-600 dark:text-rose-400 font-bold uppercase text-[10px]">
                  Barrier 3: Opaque Career Pathing
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug">
                  Employees believe the only way to get a promotion or market raise is to resign and join a rival.
                </p>
                <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 text-[11px] font-medium">
                  <strong>HRBP Fix:</strong> Publish transparent lateral mobility rubrics and internal wage parity bands accessible to all employees.
                </div>
              </div>
            </div>

            {/* 2 Real Examples: India & Global */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-slate-900 dark:text-white">
                    🇮🇳 Tata Consultancy Services (TCS) — Elevate &amp; Internal Talent Cloud
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  TCS automated internal project staffing through its proprietary talent marketplace, allowing 500,000+ engineers to bid for digital transformation projects based on certified skill badges. This lifted internal fulfillment of digital roles to over 72%, saving hundreds of crores in lateral recruitment and contract staffing fees.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-slate-900 dark:text-white">
                    🇺🇸 Procter &amp; Gamble (P&amp;G) — The Build-From-Within Standard
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  P&amp;G famously fills over 95% of its global general manager and brand vice president positions through internal promotion. By rotating leaders across diverse regional markets and product categories over 15-year career arcs, P&amp;G maintains institutional brand resilience that external lateral hiring could never match.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
