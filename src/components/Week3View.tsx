import React, { useState } from 'react';
import {
  ERCase,
  InvestigationChecklistPhase,
  InvestigationWitnessLog,
  DEIScorecard,
  PayEquityAudit,
  PulseSurveyQuestion,
  EngagementActionPlan,
  CultureDimensionItem,
  EVPStatement,
} from '../types/hrbp';
import { DayCard } from './DayCard';
import { useCurrency } from '../lib/currency';
import {
  Plus,
  Trash2,
  Info,
  Scale,
  ShieldAlert,
  Sliders,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';

interface Week3ViewProps {
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
  // Day 11
  erCases: ERCase[];
  setErCases: React.Dispatch<React.SetStateAction<ERCase[]>>;
  // Day 12
  investigationChecklist: InvestigationChecklistPhase[];
  setInvestigationChecklist: React.Dispatch<React.SetStateAction<InvestigationChecklistPhase[]>>;
  investigationWitnessLog: InvestigationWitnessLog[];
  setInvestigationWitnessLog: React.Dispatch<React.SetStateAction<InvestigationWitnessLog[]>>;
  // Day 13
  deiScorecard: DEIScorecard[];
  setDeiScorecard: React.Dispatch<React.SetStateAction<DEIScorecard[]>>;
  payEquityAudit: PayEquityAudit[];
  setPayEquityAudit: React.Dispatch<React.SetStateAction<PayEquityAudit[]>>;
  // Day 14
  pulseQuestions: PulseSurveyQuestion[];
  setPulseQuestions: React.Dispatch<React.SetStateAction<PulseSurveyQuestion[]>>;
  engagementActionPlan: EngagementActionPlan[];
  setEngagementActionPlan: React.Dispatch<React.SetStateAction<EngagementActionPlan[]>>;
  // Day 15
  cultureDimensions: CultureDimensionItem[];
  setCultureDimensions: React.Dispatch<React.SetStateAction<CultureDimensionItem[]>>;
  evpStatement: EVPStatement;
  setEvpStatement: React.Dispatch<React.SetStateAction<EVPStatement>>;
}

export const Week3View: React.FC<Week3ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
  erCases,
  setErCases,
  investigationChecklist,
  setInvestigationChecklist,
  investigationWitnessLog,
  setInvestigationWitnessLog,
  deiScorecard,
  setDeiScorecard,
  payEquityAudit,
  setPayEquityAudit,
  pulseQuestions,
  setPulseQuestions,
  engagementActionPlan,
  setEngagementActionPlan,
  cultureDimensions,
  setCultureDimensions,
  evpStatement,
  setEvpStatement,
}) => {
  const { formatCurrency } = useCurrency();

  // Day 11 Calculations
  const openCasesCount = erCases.filter((c) => c.status === 'Open' || c.status === 'Investigating').length;
  const resolvedCases = erCases.filter((c) => c.status === 'Resolved' || c.status === 'Closed');

  const avgResolutionDays = resolvedCases.length > 0
    ? Math.round(
        resolvedCases.reduce((acc, c) => {
          if (!c.filedDate || !c.resolvedDate) return acc + 10;
          const diff = Math.max(1, Math.round((new Date(c.resolvedDate).getTime() - new Date(c.filedDate).getTime()) / (1000 * 3600 * 24)));
          return acc + (isNaN(diff) ? 10 : diff);
        }, 0) / resolvedCases.length
      )
    : 0;

  // Day 11 handlers
  const handleAddERCase = () => {
    const newCase: ERCase = {
      id: `erc-${Date.now()}`,
      caseId: `ER-2026-${String(Math.floor(100 + Math.random() * 900))}`,
      employeeName: 'New Employee',
      type: 'Grievance',
      severity: 'Low',
      status: 'Open',
      investigator: 'Assigned HRBP',
      filedDate: new Date().toISOString().split('T')[0],
      resolvedDate: '',
      outcome: 'Pending triage',
      legalRisk: 'No',
    };
    setErCases([...erCases, newCase]);
  };

  const handleUpdateERCase = (id: string, field: keyof ERCase, val: any) => {
    setErCases(erCases.map((c) => (c.id === id ? { ...c, [field]: val } : c)));
  };

  const handleDeleteERCase = (id: string) => {
    setErCases(erCases.filter((c) => c.id !== id));
  };

  // Day 12 handlers
  const handleToggleChecklistPhase = (id: string) => {
    setInvestigationChecklist(
      investigationChecklist.map((phase) => {
        if (phase.id === id) {
          const nextCompleted = !phase.completed;
          return {
            ...phase,
            completed: nextCompleted,
            status: nextCompleted ? 'Completed' : 'In Progress',
          };
        }
        return phase;
      })
    );
  };

  const handleUpdateChecklist = (id: string, field: keyof InvestigationChecklistPhase, val: any) => {
    setInvestigationChecklist(
      investigationChecklist.map((p) => (p.id === id ? { ...p, [field]: val } : p))
    );
  };

  const handleAddWitnessLog = () => {
    const newWitness: InvestigationWitnessLog = {
      id: `iwl-${Date.now()}`,
      witnessName: 'New Witness',
      role: 'Peer Witness',
      date: new Date().toISOString().split('T')[0],
      keyStatements: '',
      credibility: 4,
      followUpNeeded: '',
    };
    setInvestigationWitnessLog([...investigationWitnessLog, newWitness]);
  };

  const handleUpdateWitnessLog = (id: string, field: keyof InvestigationWitnessLog, val: any) => {
    setInvestigationWitnessLog(
      investigationWitnessLog.map((w) => (w.id === id ? { ...w, [field]: val } : w))
    );
  };

  const handleDeleteWitnessLog = (id: string) => {
    setInvestigationWitnessLog(investigationWitnessLog.filter((w) => w.id !== id));
  };

  // Day 13 handlers
  const handleUpdateDEI = (id: string, field: keyof DEIScorecard, val: any) => {
    setDeiScorecard(deiScorecard.map((d) => (d.id === id ? { ...d, [field]: val } : d)));
  };

  const handleUpdatePayEquity = (id: string, field: keyof PayEquityAudit, val: any) => {
    setPayEquityAudit(payEquityAudit.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  };

  const handleAddPayEquity = () => {
    const newRow: PayEquityAudit = {
      id: `pea-${Date.now()}`,
      role: 'Software Engineer',
      gender: 'Female vs Male',
      avgBaseSalaryINR: 2000000,
      marketMidINR: 2100000,
      actionRequired: 'Review in calibration',
    };
    setPayEquityAudit([...payEquityAudit, newRow]);
  };

  const handleDeletePayEquity = (id: string) => {
    setPayEquityAudit(payEquityAudit.filter((p) => p.id !== id));
  };

  // Day 14 calculations (eNPS)
  const [promotersPct, setPromotersPct] = useState<number>(64);
  const [passivesPct, setPassivesPct] = useState<number>(22);
  const [detractorsPct, setDetractorsPct] = useState<number>(14);

  // Auto-calculated eNPS: % Promoters (9-10) minus % Detractors (0-6)
  const calculatedEnps = Math.round(promotersPct - detractorsPct);
  const enpsTier = calculatedEnps > 50 ? 'Excellent' : calculatedEnps >= 20 ? 'Good' : 'Needs Work';
  const enpsBadgeColor = calculatedEnps > 50
    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
    : calculatedEnps >= 20
    ? 'bg-blue-100 text-blue-800 border-blue-300'
    : 'bg-rose-100 text-rose-800 border-rose-300';

  const avgPulseScore = pulseQuestions.length > 0
    ? pulseQuestions.reduce((acc, q) => acc + q.avgRating, 0) / pulseQuestions.length
    : 4.0;

  const handleAddPulseQuestion = () => {
    const newQ: PulseSurveyQuestion = {
      id: `pq-${Date.now()}`,
      question: 'I feel motivated to go beyond the call of duty for team goals.',
      category: 'Engagement',
      avgRating: 4.0,
      responseCount: 250,
    };
    setPulseQuestions([...pulseQuestions, newQ]);
  };

  const handleUpdatePulseQuestion = (id: string, field: keyof PulseSurveyQuestion, val: any) => {
    setPulseQuestions(pulseQuestions.map((q) => (q.id === id ? { ...q, [field]: val } : q)));
  };

  const handleDeletePulseQuestion = (id: string) => {
    setPulseQuestions(pulseQuestions.filter((q) => q.id !== id));
  };

  const handleAddActionPlan = () => {
    const newPlan: EngagementActionPlan = {
      id: `eap-${Date.now()}`,
      driver: 'New Driver',
      currentScore: 3.5,
      trend: 'flat',
      priority: 'P2',
      action: 'Action step',
      owner: 'Assigned Owner',
      deadline: '2026-11-30',
      status: 'Not Started',
    };
    setEngagementActionPlan([...engagementActionPlan, newPlan]);
  };

  const handleUpdateActionPlan = (id: string, field: keyof EngagementActionPlan, val: any) => {
    setEngagementActionPlan(
      engagementActionPlan.map((p) => (p.id === id ? { ...p, [field]: val } : p))
    );
  };

  const handleDeleteActionPlan = (id: string) => {
    setEngagementActionPlan(engagementActionPlan.filter((p) => p.id !== id));
  };

  // Day 15 handlers (Culture Canvas)
  const handleUpdateCulture = (id: string, field: keyof CultureDimensionItem, val: any) => {
    setCultureDimensions(cultureDimensions.map((c) => (c.id === id ? { ...c, [field]: val } : c)));
  };

  return (
    <div className="space-y-4">
      {/* Week Header */}
      <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200 shadow-xs mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Week 3: Employee Relations &amp; Culture
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Focus: ER case management &amp; POSH Act compliance, workplace investigations, DEI &amp; pay equity audit, employee pulse &amp; eNPS, culture canvas &amp; EVP statement design.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-500">
            <span>Days 11 through 15</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* ========================================================= */}
        {/* DAY 11: ER Fundamentals & Case Management */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={11}
          title="ER Fundamentals &amp; Case Management"
          badgeText="Case Governance &amp; POSH"
          isComplete={!!completedDays[11]}
          isOpen={!!openCards[11]}
          onToggleComplete={() => toggleDayComplete(11)}
          onToggleOpen={() => toggleCardOpen(11)}
        >
          <div className="space-y-3">
            {/* KPI Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3 rounded-lg border border-slate-200">
              <div>
                <span className="text-[11px] text-slate-500 block">Total Active Cases</span>
                <span className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                  {erCases.length}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Open / In Investigation</span>
                <span className="text-xl font-bold font-mono text-amber-600 tabular-nums">
                  {openCasesCount}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Avg Resolution Time</span>
                <span className="text-xl font-bold font-mono text-blue-700 tabular-nums">
                  {avgResolutionDays} Days
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Statutory POSH Cases</span>
                <span className="text-xl font-bold font-mono text-purple-700 tabular-nums">
                  {erCases.filter((c) => c.type === 'POSH').length}
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Employee Relations Case Tracker
                </h4>
                <p className="text-xs text-slate-500">
                  Track employee grievances, disciplinary proceedings, and statutory compliance cases with objective audit trails.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddERCase}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log New Case</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 w-24">Case ID</th>
                    <th className="p-2 min-w-[120px]">Employee</th>
                    <th className="p-2 w-28">Type</th>
                    <th className="p-2 text-center w-24">Severity</th>
                    <th className="p-2 text-center w-28">Status</th>
                    <th className="p-2 min-w-[130px]">Investigator</th>
                    <th className="p-2 w-24 font-mono text-[11px]">Filed</th>
                    <th className="p-2 w-24 font-mono text-[11px]">Resolved</th>
                    <th className="p-2 min-w-[200px]">Outcome / Action</th>
                    <th className="p-2 text-center w-20">Legal Risk</th>
                    <th className="p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {erCases.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-mono text-xs font-semibold text-slate-800">
                        <input
                          type="text"
                          value={row.caseId}
                          onChange={(e) => handleUpdateERCase(row.id, 'caseId', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 font-mono text-xs"
                        />
                      </td>
                      <td className="p-2 font-medium text-slate-900">
                        <input
                          type="text"
                          value={row.employeeName}
                          onChange={(e) => handleUpdateERCase(row.id, 'employeeName', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <select
                          value={row.type}
                          onChange={(e) => handleUpdateERCase(row.id, 'type', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-slate-200 text-xs bg-white"
                        >
                          <option value="Harassment">Harassment</option>
                          <option value="Discipline">Discipline</option>
                          <option value="Grievance">Grievance</option>
                          <option value="Attendance">Attendance</option>
                          <option value="POSH">POSH (India)</option>
                        </select>
                      </td>
                      <td className="p-2 text-center">
                        <select
                          value={row.severity}
                          onChange={(e) => handleUpdateERCase(row.id, 'severity', e.target.value)}
                          className={`px-1.5 py-0.5 rounded text-xs font-medium border ${
                            row.severity === 'Critical'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : row.severity === 'High'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : row.severity === 'Med'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Low">Low</option>
                          <option value="Med">Med</option>
                          <option value="High">High</option>
                          <option value="Critical">Critical</option>
                        </select>
                      </td>
                      <td className="p-2 text-center">
                        <select
                          value={row.status}
                          onChange={(e) => handleUpdateERCase(row.id, 'status', e.target.value)}
                          className={`px-1.5 py-0.5 rounded text-xs font-medium border ${
                            row.status === 'Resolved' || row.status === 'Closed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : row.status === 'Investigating'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}
                        >
                          <option value="Open">Open</option>
                          <option value="Investigating">Investigating</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td className="p-2 text-slate-600">
                        <input
                          type="text"
                          value={row.investigator}
                          onChange={(e) => handleUpdateERCase(row.id, 'investigator', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="date"
                          value={row.filedDate}
                          onChange={(e) => handleUpdateERCase(row.id, 'filedDate', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="date"
                          value={row.resolvedDate}
                          onChange={(e) => handleUpdateERCase(row.id, 'resolvedDate', e.target.value)}
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.outcome}
                          onChange={(e) => handleUpdateERCase(row.id, 'outcome', e.target.value)}
                          placeholder="Outcome, counseling, action..."
                          className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <select
                          value={row.legalRisk}
                          onChange={(e) => handleUpdateERCase(row.id, 'legalRisk', e.target.value)}
                          className={`px-1.5 py-0.5 rounded text-xs font-semibold border ${
                            row.legalRisk === 'Yes'
                              ? 'bg-rose-50 text-rose-700 border-rose-300'
                              : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          <option value="No">No</option>
                          <option value="Yes">Yes</option>
                        </select>
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteERCase(row.id)}
                          className="text-slate-400 hover:text-red-600 p-1 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* POSH Act Note */}
            <div className="p-3 bg-blue-50/70 border border-blue-200/80 rounded-lg text-xs text-blue-900 space-y-1">
              <div className="font-semibold flex items-center gap-1.5 text-blue-950">
                <ShieldAlert className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Statutory Compliance Note: POSH Act (India), 2013</span>
              </div>
              <p className="text-[11px] text-blue-800 leading-relaxed">
                Under the <strong>Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013</strong>, any workplace with 10+ employees must maintain an <strong>Internal Complaints Committee (ICC)</strong> with a female presiding officer and external member. Inquiries must be completed within <strong>90 days</strong> of filing, with findings submitted within 10 days of completion and employer implementation enforced within 60 days.
              </p>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 12: Workplace Investigation Process */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={12}
          title="Workplace Investigation Process"
          badgeText="7-Phase Protocol &amp; Evidence"
          isComplete={!!completedDays[12]}
          isOpen={!!openCards[12]}
          onToggleComplete={() => toggleDayComplete(12)}
          onToggleOpen={() => toggleCardOpen(12)}
        >
          <div className="space-y-4">
            {/* Checklist */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                7-Phase Investigation Protocol
              </h4>
              <p className="text-xs text-slate-500">
                Standardized procedure ensuring natural justice, procedural fairness, and legally defensible documentation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {investigationChecklist.map((phase) => (
                  <div
                    key={phase.id}
                    className={`p-3 rounded-lg border transition-colors flex items-start justify-between gap-3 ${
                      phase.completed
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={phase.completed}
                        onChange={() => handleToggleChecklistPhase(phase.id)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs text-slate-900">
                            Phase {phase.phaseNumber}: {phase.phaseName}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {phase.deadline}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                          {phase.description}
                        </p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1.5">
                          <span>Owner: {phase.owner}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded border shrink-0 ${
                        phase.completed
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : phase.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {phase.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Witness Interview Log */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Witness Interview &amp; Credibility Log
                  </h4>
                  <p className="text-xs text-slate-500">
                    Record witness accounts, evaluate reliability, and assign credibility metrics (1-5 scale).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddWitnessLog}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Interview</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[130px]">Witness Name</th>
                      <th className="p-2 min-w-[130px]">Role / Position</th>
                      <th className="p-2 w-24 font-mono text-[11px]">Interview Date</th>
                      <th className="p-2 min-w-[240px]">Key Statements &amp; Material Facts</th>
                      <th className="p-2 text-center w-28">Credibility (1-5)</th>
                      <th className="p-2 min-w-[180px]">Follow-up Corroboration Needed</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {investigationWitnessLog.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={log.witnessName}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'witnessName', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                          />
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={log.role}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'role', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="date"
                            value={log.date}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'date', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                          />
                        </td>
                        <td className="p-2">
                          <textarea
                            rows={2}
                            value={log.keyStatements}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'keyStatements', e.target.value)}
                            placeholder="Direct statements, admissions, factual timeline..."
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            min="1"
                            max="5"
                            value={log.credibility}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'credibility', Number(e.target.value))}
                            className="w-12 px-1 py-0.5 text-center font-mono font-bold text-blue-700 border border-slate-200 rounded text-xs"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={log.followUpNeeded}
                            onChange={(e) => handleUpdateWitnessLog(log.id, 'followUpNeeded', e.target.value)}
                            placeholder="Check CCTV, log cross-references..."
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs text-slate-600"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteWitnessLog(log.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Natural Justice Principles Note */}
            <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-lg text-xs text-amber-900 space-y-1">
              <div className="font-semibold flex items-center gap-1.5 text-amber-950">
                <Scale className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Foundational Legal Standard: Principles of Natural Justice</span>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Workplace inquiry findings are judicially reviewable under two mandatory constitutional canons:
                (1) <em>Nemo judex in causa sua</em> (the rule against bias — investigators must have no personal or managerial stake in the outcome);
                (2) <em>Audi alteram partem</em> (the right to be heard — the respondent must receive the exact allegations in writing, access to non-confidential evidence, and a reasonable timeframe to submit their formal rebuttal).
              </p>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 13: DEI Strategy & Metrics */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={13}
          title="DEI Strategy &amp; Pay Equity"
          badgeText="Representation &amp; Compensation Audit"
          isComplete={!!completedDays[13]}
          isOpen={!!openCards[13]}
          onToggleComplete={() => toggleDayComplete(13)}
          onToggleOpen={() => toggleCardOpen(13)}
        >
          <div className="space-y-4">
            {/* Section 1: DEI Scorecard */}
            <div className="space-y-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  DEI Capability Scorecard
                </h4>
                <p className="text-xs text-slate-500">
                  Track demographic pipeline velocity, representation ratios, and promotion equity across multiple diversity dimensions.
                </p>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[180px]">Diversity Dimension</th>
                      <th className="p-2 text-right">Representation %</th>
                      <th className="p-2 text-right">Hiring Rate %</th>
                      <th className="p-2 text-right">Promotion Rate %</th>
                      <th className="p-2 text-right">Attrition Rate %</th>
                      <th className="p-2 text-right">Unadjusted Pay Gap %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {deiScorecard.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">{row.dimension}</td>
                        <td className="p-2 text-right font-mono tabular-nums">
                          <input
                            type="number"
                            step="0.1"
                            value={row.representationPct}
                            onChange={(e) => handleUpdateDEI(row.id, 'representationPct', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-right font-mono text-xs rounded border border-transparent hover:border-slate-300"
                          />
                          %
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums text-emerald-700 font-semibold">
                          <input
                            type="number"
                            step="0.1"
                            value={row.hiringRatePct}
                            onChange={(e) => handleUpdateDEI(row.id, 'hiringRatePct', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-right font-mono text-xs rounded border border-transparent hover:border-slate-300"
                          />
                          %
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums text-blue-700">
                          <input
                            type="number"
                            step="0.1"
                            value={row.promotionRatePct}
                            onChange={(e) => handleUpdateDEI(row.id, 'promotionRatePct', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-right font-mono text-xs rounded border border-transparent hover:border-slate-300"
                          />
                          %
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums text-rose-700">
                          <input
                            type="number"
                            step="0.1"
                            value={row.attritionRatePct}
                            onChange={(e) => handleUpdateDEI(row.id, 'attritionRatePct', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-right font-mono text-xs rounded border border-transparent hover:border-slate-300"
                          />
                          %
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums font-semibold">
                          <input
                            type="number"
                            step="0.1"
                            value={row.payGapPct}
                            onChange={(e) => handleUpdateDEI(row.id, 'payGapPct', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-right font-mono text-xs rounded border border-transparent hover:border-slate-300"
                          />
                          %
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 2: Pay Equity Audit */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Role-Level Pay Equity Audit (Base Compensation)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Analyze internal pay equity gaps within identical grades and formulate merit pool market adjustments.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddPayEquity}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role Audit</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[160px]">Role / Job Family</th>
                      <th className="p-2 w-28">Demographic Comparison</th>
                      <th className="p-2 text-right min-w-[120px]">Avg Base Salary</th>
                      <th className="p-2 text-right min-w-[120px]">Market Midpoint</th>
                      <th className="p-2 text-center w-24">Gap %</th>
                      <th className="p-2 min-w-[220px]">Action Required</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {payEquityAudit.map((row) => {
                      const gapPct = row.marketMidINR > 0
                        ? (((row.avgBaseSalaryINR - row.marketMidINR) / row.marketMidINR) * 100).toFixed(1)
                        : '0.0';
                      return (
                        <tr key={row.id} className="hover:bg-slate-50/80">
                          <td className="p-2 font-medium text-slate-900">
                            <input
                              type="text"
                              value={row.role}
                              onChange={(e) => handleUpdatePayEquity(row.id, 'role', e.target.value)}
                              className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                            />
                          </td>
                          <td className="p-2 text-slate-600">
                            <input
                              type="text"
                              value={row.gender}
                              onChange={(e) => handleUpdatePayEquity(row.id, 'gender', e.target.value)}
                              className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                            />
                          </td>
                          <td className="p-2 text-right font-mono tabular-nums font-semibold text-slate-900">
                            {formatCurrency(row.avgBaseSalaryINR)}
                          </td>
                          <td className="p-2 text-right font-mono tabular-nums text-slate-600">
                            {formatCurrency(row.marketMidINR)}
                          </td>
                          <td className="p-2 text-center font-mono tabular-nums">
                            <span
                              className={`px-1.5 py-0.5 rounded font-semibold ${
                                Number(gapPct) < -3
                                  ? 'bg-rose-50 text-rose-700'
                                  : Number(gapPct) > 3
                                  ? 'bg-blue-50 text-blue-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {gapPct}%
                            </span>
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.actionRequired}
                              onChange={(e) => handleUpdatePayEquity(row.id, 'actionRequired', e.target.value)}
                              placeholder="Action plan or merit allocation..."
                              className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs text-slate-700"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeletePayEquity(row.id)}
                              className="text-slate-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 14: Employee Engagement */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={14}
          title="Employee Engagement &amp; eNPS"
          badgeText="Pulse Survey &amp; Action Plan"
          isComplete={!!completedDays[14]}
          isOpen={!!openCards[14]}
          onToggleComplete={() => toggleDayComplete(14)}
          onToggleOpen={() => toggleCardOpen(14)}
        >
          <div className="space-y-4">
            {/* eNPS Gauge Bar & Interactive Formula */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    Auto-calculated Employee Net Promoter Score (eNPS)
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-extrabold font-mono text-slate-900 tabular-nums">
                      {calculatedEnps > 0 ? `+${calculatedEnps}` : calculatedEnps}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${enpsBadgeColor}`}>
                      {enpsTier} ({calculatedEnps > 50 ? '> 50' : calculatedEnps >= 20 ? '20–50' : '< 20'})
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Formula: <code className="font-mono text-blue-700 bg-blue-50 px-1 py-0.5 rounded">% Promoters (9-10) − % Detractors (0-6)</code>
                  </p>
                </div>

                <div className="text-xs text-slate-600 space-y-1 sm:text-right">
                  <div>Pulse Survey Total Sample: <span className="font-mono font-semibold">284 Responders</span></div>
                  <div>Avg Likert Rating: <span className="font-mono font-bold text-blue-700">{avgPulseScore.toFixed(2)} / 5.0</span></div>
                  <div className="text-[11px] text-slate-400">Tiers: Excellent (&gt;50) · Good (20-50) · Needs Work (&lt;20)</div>
                </div>
              </div>

              {/* Interactive Sentiment Distribution Sliders/Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                <div className="p-2.5 rounded bg-emerald-50/70 border border-emerald-200/80">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-emerald-900">Promoters (9–10)</span>
                    <span className="font-mono font-bold text-emerald-700">{promotersPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={promotersPct}
                    onChange={(e) => setPromotersPct(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer h-1.5"
                  />
                  <span className="text-[10px] text-emerald-700 block mt-0.5">High advocacy & retention</span>
                </div>

                <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700">Passives (7–8)</span>
                    <span className="font-mono font-bold text-slate-700">{passivesPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={passivesPct}
                    onChange={(e) => setPassivesPct(Number(e.target.value))}
                    className="w-full accent-slate-500 cursor-pointer h-1.5"
                  />
                  <span className="text-[10px] text-slate-500 block mt-0.5">Neutral, uncommitted</span>
                </div>

                <div className="p-2.5 rounded bg-rose-50/70 border border-rose-200/80">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-rose-900">Detractors (0–6)</span>
                    <span className="font-mono font-bold text-rose-700">{detractorsPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={detractorsPct}
                    onChange={(e) => setDetractorsPct(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer h-1.5"
                  />
                  <span className="text-[10px] text-rose-700 block mt-0.5">Attrition risk & negative word</span>
                </div>
              </div>
            </div>

            {/* Pulse Questions */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Pulse Survey Builder (Likert 1-5 Scale)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Design and track high-frequency sentiment questions across key organizational engagement pillars.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddPulseQuestion}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Question</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[280px]">Survey Question</th>
                      <th className="p-2 w-36">Category Tag</th>
                      <th className="p-2 text-center w-28">Avg Rating (1-5)</th>
                      <th className="p-2 text-right w-24">Responses</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {pulseQuestions.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={q.question}
                            onChange={(e) => handleUpdatePulseQuestion(q.id, 'question', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                          />
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={q.category}
                            onChange={(e) => handleUpdatePulseQuestion(q.id, 'category', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            step="0.1"
                            min="1.0"
                            max="5.0"
                            value={q.avgRating}
                            onChange={(e) => handleUpdatePulseQuestion(q.id, 'avgRating', Number(e.target.value))}
                            className="w-16 px-1 py-0.5 text-center font-mono font-bold text-blue-700 border border-slate-200 rounded text-xs"
                          />
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums text-slate-500">
                          {q.responseCount}
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeletePulseQuestion(q.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Engagement Action Plan */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Engagement Action Plan
                  </h4>
                  <p className="text-xs text-slate-500">
                    Translate survey insights into concrete accountability roadmaps with assigned executive leads.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddActionPlan}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Action Item</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[140px]">Driver</th>
                      <th className="p-2 text-center w-20">Score</th>
                      <th className="p-2 text-center w-20">Trend</th>
                      <th className="p-2 text-center w-20">Priority</th>
                      <th className="p-2 min-w-[220px]">Target Action</th>
                      <th className="p-2 min-w-[130px]">Owner</th>
                      <th className="p-2 w-24 font-mono text-[11px]">Deadline</th>
                      <th className="p-2 w-28">Status</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {engagementActionPlan.map((plan) => (
                      <tr key={plan.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={plan.driver}
                            onChange={(e) => handleUpdateActionPlan(plan.id, 'driver', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                          />
                        </td>
                        <td className="p-2 text-center font-mono font-bold text-slate-800">
                          {plan.currentScore}
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              const next = plan.trend === 'up' ? 'down' : plan.trend === 'down' ? 'flat' : 'up';
                              handleUpdateActionPlan(plan.id, 'trend', next);
                            }}
                            className="p-1 rounded hover:bg-slate-100"
                          >
                            {plan.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-600 inline" />}
                            {plan.trend === 'down' && <TrendingDown className="w-4 h-4 text-rose-600 inline" />}
                            {plan.trend === 'flat' && <Minus className="w-4 h-4 text-slate-400 inline" />}
                          </button>
                        </td>
                        <td className="p-2 text-center">
                          <span
                            className={`px-1.5 py-0.5 rounded font-mono font-bold text-[10px] ${
                              plan.priority === 'P1'
                                ? 'bg-red-50 text-red-700 border border-red-200'
                                : plan.priority === 'P2'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-slate-50 text-slate-600 border border-slate-200'
                            }`}
                          >
                            {plan.priority}
                          </span>
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={plan.action}
                            onChange={(e) => handleUpdateActionPlan(plan.id, 'action', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs text-slate-700"
                          />
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={plan.owner}
                            onChange={(e) => handleUpdateActionPlan(plan.id, 'owner', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="date"
                            value={plan.deadline}
                            onChange={(e) => handleUpdateActionPlan(plan.id, 'deadline', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                          />
                        </td>
                        <td className="p-2">
                          <select
                            value={plan.status}
                            onChange={(e) => handleUpdateActionPlan(plan.id, 'status', e.target.value)}
                            className={`w-full px-1.5 py-0.5 rounded text-xs font-medium border ${
                              plan.status === 'Completed'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : plan.status === 'In Progress'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteActionPlan(plan.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 15: Culture & EVP Design */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={15}
          title="Culture &amp; EVP Design"
          badgeText="6-Dimension Canvas &amp; Employee Value Proposition"
          isComplete={!!completedDays[15]}
          isOpen={!!openCards[15]}
          onToggleComplete={() => toggleDayComplete(15)}
          onToggleOpen={() => toggleCardOpen(15)}
        >
          <div className="space-y-4">
            {/* Culture Canvas */}
            <div className="space-y-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Culture Canvas (Current vs Desired State 1-10)
                </h4>
                <p className="text-xs text-slate-500">
                  Assess cultural health across 6 core pillars, calculate organizational gaps, and plan transformative actions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cultureDimensions.map((dim) => {
                  const gap = dim.desiredState - dim.currentState;
                  return (
                    <div
                      key={dim.id}
                      className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 tracking-tight">
                          {dim.dimension}
                        </span>
                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                            gap > 2
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : gap > 0
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          Gap: {gap > 0 ? `+${gap}` : gap} pts
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-snug">
                        {dim.description}
                      </p>

                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600">Current State: <strong className="font-mono">{dim.currentState}/10</strong></span>
                          <input
                            type="range"
                            min="1"
                            max="10"
                            value={dim.currentState}
                            onChange={(e) => handleUpdateCulture(dim.id, 'currentState', Number(e.target.value))}
                            className="w-32 accent-blue-600 cursor-pointer"
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600">Desired State: <strong className="font-mono text-emerald-700">{dim.desiredState}/10</strong></span>
                          <input
                            type="range"
                            min="1"
                            max="10"
                            value={dim.desiredState}
                            onChange={(e) => handleUpdateCulture(dim.id, 'desiredState', Number(e.target.value))}
                            className="w-32 accent-emerald-600 cursor-pointer"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                          Action Items to Close Gap
                        </label>
                        <input
                          type="text"
                          value={dim.actionItems}
                          onChange={(e) => handleUpdateCulture(dim.id, 'actionItems', e.target.value)}
                          placeholder="Initiatives to close cultural gap..."
                          className="w-full px-2 py-1 text-xs border border-slate-200 rounded focus:outline-blue-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EVP Statement Builder */}
            <div className="space-y-3 pt-3 border-t border-slate-200">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Employee Value Proposition (EVP) Statement Builder</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Construct your organization's differentiated employer value proposition using the standard HRBP positioning framework.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Company / Org Name</label>
                    <input
                      type="text"
                      value={evpStatement.company}
                      onChange={(e) => setEvpStatement({ ...evpStatement, company: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Target Talent Audience</label>
                    <input
                      type="text"
                      value={evpStatement.targetAudience}
                      onChange={(e) => setEvpStatement({ ...evpStatement, targetAudience: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Unique Value Offering</label>
                    <input
                      type="text"
                      value={evpStatement.uniqueValue}
                      onChange={(e) => setEvpStatement({ ...evpStatement, uniqueValue: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Core Aspiration Fulfilled</label>
                    <input
                      type="text"
                      value={evpStatement.aspiration}
                      onChange={(e) => setEvpStatement({ ...evpStatement, aspiration: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Key Competitors for Talent</label>
                    <input
                      type="text"
                      value={evpStatement.competitors}
                      onChange={(e) => setEvpStatement({ ...evpStatement, competitors: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Competitor Weakness / Industry Flaw</label>
                    <input
                      type="text"
                      value={evpStatement.competitorWeakness}
                      onChange={(e) => setEvpStatement({ ...evpStatement, competitorWeakness: e.target.value })}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-blue-500"
                    />
                  </div>
                </div>

                {/* Formatted EVP Preview Banner */}
                <div className="p-4 bg-gradient-to-r from-blue-50 via-indigo-50/40 to-slate-50 border border-blue-200/80 rounded-lg">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block mb-1">
                    Live Formatted EVP Manifesto
                  </span>
                  <p className="text-sm text-slate-800 leading-relaxed font-serif italic">
                    &ldquo;At <span className="font-semibold not-italic text-blue-900 underline decoration-blue-300">{evpStatement.company || '[Company]'}</span>, we offer <span className="font-semibold not-italic text-indigo-900 underline decoration-indigo-300">{evpStatement.uniqueValue || '[Unique Value]'}</span> to <span className="font-semibold not-italic text-slate-900 underline decoration-slate-300">{evpStatement.targetAudience || '[Target Audience]'}</span> who want to <span className="font-semibold not-italic text-emerald-900 underline decoration-emerald-300">{evpStatement.aspiration || '[Aspiration]'}</span>, unlike <span className="font-semibold not-italic text-rose-900 underline decoration-rose-300">{evpStatement.competitors || '[Competitors]'}</span> who <span className="font-semibold not-italic text-slate-900 underline decoration-slate-300">{evpStatement.competitorWeakness || '[Their Weakness]'}</span>.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DayCard>
      </div>
    </div>
  );
};
