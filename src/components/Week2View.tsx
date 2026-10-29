import React from 'react';
import {
  SourcingRoiRow,
  ChannelMixRow,
  CalibrationRow,
  RatingDistRow,
  CompaRatioRow,
  MarketBenchmarkRow,
  TalentLeader,
  SuccessionSlateRow,
  OnboardingPlanRow,
  OnboardingMetricsRow,
} from '../types/hrbp';
import { DayCard } from './DayCard';
import { NineBoxGrid } from './NineBoxGrid';
import { Plus, Trash2, Calculator, Info, CheckCircle2 } from 'lucide-react';
import { useCurrency } from '../lib/currency';

interface Week2ViewProps {
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
  // Day 6
  sourcingRoi: SourcingRoiRow[];
  setSourcingRoi: React.Dispatch<React.SetStateAction<SourcingRoiRow[]>>;
  channelMix: ChannelMixRow[];
  setChannelMix: React.Dispatch<React.SetStateAction<ChannelMixRow[]>>;
  // Day 7
  calibration: CalibrationRow[];
  setCalibration: React.Dispatch<React.SetStateAction<CalibrationRow[]>>;
  ratingDist: RatingDistRow[];
  setRatingDist: React.Dispatch<React.SetStateAction<RatingDistRow[]>>;
  // Day 8
  compaRatio: CompaRatioRow[];
  setCompaRatio: React.Dispatch<React.SetStateAction<CompaRatioRow[]>>;
  marketBenchmark: MarketBenchmarkRow[];
  setMarketBenchmark: React.Dispatch<React.SetStateAction<MarketBenchmarkRow[]>>;
  onOpenCalculator: () => void;
  // Day 9
  talentLeaders: TalentLeader[];
  setTalentLeaders: React.Dispatch<React.SetStateAction<TalentLeader[]>>;
  successionSlate: SuccessionSlateRow[];
  setSuccessionSlate: React.Dispatch<React.SetStateAction<SuccessionSlateRow[]>>;
  // Day 10
  onboardingPlan: OnboardingPlanRow[];
  setOnboardingPlan: React.Dispatch<React.SetStateAction<OnboardingPlanRow[]>>;
  onboardingMetrics: OnboardingMetricsRow[];
  setOnboardingMetrics: React.Dispatch<React.SetStateAction<OnboardingMetricsRow[]>>;
}

export const Week2View: React.FC<Week2ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
  sourcingRoi,
  setSourcingRoi,
  channelMix,
  setChannelMix,
  calibration,
  setCalibration,
  ratingDist,
  setRatingDist,
  compaRatio,
  setCompaRatio,
  marketBenchmark,
  setMarketBenchmark,
  onOpenCalculator,
  talentLeaders,
  setTalentLeaders,
  successionSlate,
  setSuccessionSlate,
  onboardingPlan,
  setOnboardingPlan,
  onboardingMetrics,
  setOnboardingMetrics,
}) => {
  const { formatFromUSD } = useCurrency();

  // Sourcing ROI handlers
  const handleAddSourcingRow = () => {
    const newRow: SourcingRoiRow = {
      id: `sroi-${Date.now()}`,
      role: 'New Role Title',
      location: 'Remote',
      channel: 'LinkedIn Recruiter',
      reqs: 1,
      qualified: 10,
      hires: 1,
      channelCost: 5000,
      timeToFillDays: 30,
      qualityScore: 4.0,
      notes: '',
    };
    setSourcingRoi([...sourcingRoi, newRow]);
  };

  const handleUpdateSourcingRow = (id: string, field: keyof SourcingRoiRow, value: any) => {
    setSourcingRoi(sourcingRoi.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleDeleteSourcingRow = (id: string) => {
    setSourcingRoi(sourcingRoi.filter((r) => r.id !== id));
  };

  // Calibration handlers
  const handleAddCalibrationRow = () => {
    const newRow: CalibrationRow = {
      id: `cal-${Date.now()}`,
      employee: 'New Employee',
      roleLevel: 'Mid-Level (L3)',
      manager: 'Manager Name',
      selfRating: 3.5,
      mgrRating: 3.5,
      calibratedRating: 3.5,
      rationale: '',
      segment: 'Core',
      keyActions: '',
    };
    setCalibration([...calibration, newRow]);
  };

  const handleUpdateCalibrationRow = (id: string, field: keyof CalibrationRow, value: any) => {
    setCalibration(calibration.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleDeleteCalibrationRow = (id: string) => {
    setCalibration(calibration.filter((r) => r.id !== id));
  };

  // Compa-Ratio handlers
  const handleAddCompaRow = () => {
    const newRow: CompaRatioRow = {
      id: `cr-${Date.now()}`,
      employee: 'Employee Name',
      title: 'Job Title',
      gradeLevel: 'L4',
      location: 'US',
      salaryMin: 100000,
      salaryMid: 120000,
      salaryMax: 140000,
      baseSalary: 115000,
      riskNotes: '',
      action: 'Hold / Review at next merit cycle',
    };
    setCompaRatio([...compaRatio, newRow]);
  };

  const handleUpdateCompaRow = (id: string, field: keyof CompaRatioRow, value: any) => {
    setCompaRatio(compaRatio.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleDeleteCompaRow = (id: string) => {
    setCompaRatio(compaRatio.filter((r) => r.id !== id));
  };

  // Succession Slate handlers
  const handleAddSuccessionRow = () => {
    const newRow: SuccessionSlateRow = {
      id: `ss-${Date.now()}`,
      criticalRole: 'Director Role',
      incumbent: 'Current Leader',
      readyNow: '',
      ready1to2Years: '',
      ready3to5Years: '',
      riskOfLoss: 'Medium',
      successionRisk: 'Medium',
      keyActions: '',
    };
    setSuccessionSlate([...successionSlate, newRow]);
  };

  const handleUpdateSuccessionRow = (id: string, field: keyof SuccessionSlateRow, value: any) => {
    setSuccessionSlate(successionSlate.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleDeleteSuccessionRow = (id: string) => {
    setSuccessionSlate(successionSlate.filter((r) => r.id !== id));
  };

  // 9-Box handlers
  const handleUpdateLeader = (updated: TalentLeader) => {
    setTalentLeaders(talentLeaders.map((l) => (l.id === updated.id ? updated : l)));
  };

  const handleAddLeader = (newLeader: Omit<TalentLeader, 'id'>) => {
    const created: TalentLeader = {
      ...newLeader,
      id: `tl-${Date.now()}`,
    };
    setTalentLeaders([...talentLeaders, created]);
  };

  const handleDeleteLeader = (id: string) => {
    setTalentLeaders(talentLeaders.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Week Header */}
      <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200 shadow-xs mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Week 2: Talent &amp; Performance
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Focus: talent acquisition strategy, performance management design, rewards insight, succession planning, and onboarding experience.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-500">
            <span>Days 6 through 10</span>
          </div>
        </div>
      </div>

      {/* 3 Case Companies Simulation Callout */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-900 text-white rounded-xl p-4 shadow-sm border border-teal-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-teal-900/80 rounded-lg text-lg">🏢</span>
          <div>
            <h4 className="text-sm font-bold text-teal-200">
              Active Case Simulation: 3 Case Companies Across Days 6 to 10
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Live data from <b>Verve Tech (Sourcing ROI &amp; Onboarding)</b>, <b>Prakash Mfg (Calibration)</b>, and <b>Loop Retail (9-Box Succession)</b>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[11px] text-teal-300 font-mono bg-teal-950/80 px-2.5 py-1 rounded border border-teal-700/60">
            Sourcing Mix · 45-Min Calibration · Compa-Ratio · 90-Day Map
          </span>
        </div>
      </div>

      {/* Day Cards List */}
      <div className="space-y-4">
        {/* DAY 6 */}
        <DayCard
          dayNumber={6}
          title="Talent Acquisition Strategy"
          badgeText="Sourcing Mix ROI"
          isComplete={!!completedDays[6]}
          isOpen={!!openCards[6]}
          onToggleComplete={() => toggleDayComplete(6)}
          onToggleOpen={() => toggleCardOpen(6)}
        >
          {/* Section 1: Sourcing Mix ROI Tracker */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Sourcing Mix ROI Tracker
                </h4>
                <p className="text-xs text-slate-500">
                  Compare channel performance and ROI by role family to shift spend toward the most effective sources.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddSourcingRow}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Role</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[140px]">Role / Job Family</th>
                    <th className="p-2 min-w-[100px]">Location</th>
                    <th className="p-2 min-w-[130px]">Sourcing Channel</th>
                    <th className="p-2 text-right">Reqs</th>
                    <th className="p-2 text-right">Qualified</th>
                    <th className="p-2 text-right">Hires</th>
                    <th className="p-2 text-right min-w-[100px]">Channel Cost</th>
                    <th className="p-2 text-right min-w-[100px]">Cost / Hire</th>
                    <th className="p-2 text-right">Time to Fill</th>
                    <th className="p-2 text-right">Quality (1-5)</th>
                    <th className="p-2 min-w-[180px]">ROI Notes</th>
                    <th className="p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {sourcingRoi.map((row) => {
                    const costPerHire = row.hires > 0 ? Math.round(row.channelCost / row.hires) : 0;
                    return (
                      <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.role}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'role', e.target.value)}
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white text-xs font-medium text-slate-900"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.location}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'location', e.target.value)}
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white text-xs text-slate-600"
                          />
                        </td>
                        <td className="p-2">
                          <select
                            value={row.channel}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'channel', e.target.value)}
                            className="w-full px-1 py-1 rounded border border-slate-200 text-xs text-slate-700 bg-white"
                          >
                            <option value="LinkedIn Recruiter">LinkedIn Recruiter</option>
                            <option value="Employee Referral">Employee Referral</option>
                            <option value="Job Board">Job Board (Indeed/Glassdoor)</option>
                            <option value="Specialized Agency">Specialized Agency</option>
                            <option value="Direct Outreach">Direct Outreach</option>
                            <option value="Campus / University">Campus / University</option>
                          </select>
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            min="0"
                            value={row.reqs}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'reqs', Number(e.target.value))}
                            className="w-14 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            min="0"
                            value={row.qualified}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'qualified', Number(e.target.value))}
                            className="w-14 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            min="0"
                            value={row.hires}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'hires', Number(e.target.value))}
                            className="w-14 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs font-semibold text-blue-700"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <div className="relative inline-block w-24">
                            <input
                              type="number"
                              step="500"
                              value={row.channelCost}
                              onChange={(e) => handleUpdateSourcingRow(row.id, 'channelCost', Number(e.target.value))}
                              className="w-full px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                            />
                          </div>
                        </td>
                        <td className="p-2 text-right font-mono tabular-nums font-semibold text-slate-900 bg-slate-50/50">
                          {formatFromUSD(costPerHire)}
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            value={row.timeToFillDays}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'timeToFillDays', Number(e.target.value))}
                            className="w-14 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            step="0.1"
                            min="1.0"
                            max="5.0"
                            value={row.qualityScore}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'qualityScore', Number(e.target.value))}
                            className="w-14 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs font-semibold text-emerald-700"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.notes}
                            onChange={(e) => handleUpdateSourcingRow(row.id, 'notes', e.target.value)}
                            placeholder="ROI notes & observations..."
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs text-slate-600"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteSourcingRow(row.id)}
                            className="text-slate-400 hover:text-red-600 p-1 rounded"
                            title="Delete row"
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

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: calculate <strong>Cost per Hire</strong> as Channel Cost ÷ Hires. Add a simple scoring (e.g., 1–5) for Quality of Hire based on 90-day performance + retention.
              </span>
            </p>
          </div>

          {/* Section 2: Channel Mix Summary */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Channel Mix Summary (per quarter)
              </h4>
              <p className="text-xs text-slate-500">
                Use this summary to present sourcing strategy trade-offs to business leaders.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2">Channel</th>
                    <th className="p-2 text-right">% of Applications</th>
                    <th className="p-2 text-right">% of Hires</th>
                    <th className="p-2 text-right">Average Cost per Hire</th>
                    <th className="p-2 text-right">Average Time to Fill (days)</th>
                    <th className="p-2 text-right">Quality of Hire Index</th>
                    <th className="p-2 min-w-[140px]">Investment Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {channelMix.map((cm, idx) => (
                    <tr key={cm.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{cm.channel}</td>
                      <td className="p-2 text-right">
                        <input
                          type="number"
                          value={cm.pctApplications}
                          onChange={(e) => {
                            const updated = [...channelMix];
                            updated[idx].pctApplications = Number(e.target.value);
                            setChannelMix(updated);
                          }}
                          className="w-16 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                        />
                        %
                      </td>
                      <td className="p-2 text-right">
                        <input
                          type="number"
                          value={cm.pctHires}
                          onChange={(e) => {
                            const updated = [...channelMix];
                            updated[idx].pctHires = Number(e.target.value);
                            setChannelMix(updated);
                          }}
                          className="w-16 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs font-semibold"
                        />
                        %
                      </td>
                      <td className="p-2 text-right font-mono tabular-nums">
                        {formatFromUSD(cm.avgCostPerHire)}
                      </td>
                      <td className="p-2 text-right">
                        <input
                          type="number"
                          value={cm.avgTimeToFill}
                          onChange={(e) => {
                            const updated = [...channelMix];
                            updated[idx].avgTimeToFill = Number(e.target.value);
                            setChannelMix(updated);
                          }}
                          className="w-16 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                        />
                      </td>
                      <td className="p-2 text-right">
                        <input
                          type="number"
                          step="0.1"
                          value={cm.qualityIndex}
                          onChange={(e) => {
                            const updated = [...channelMix];
                            updated[idx].qualityIndex = Number(e.target.value);
                            setChannelMix(updated);
                          }}
                          className="w-16 px-1.5 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <select
                          value={cm.decision}
                          onChange={(e) => {
                            const updated = [...channelMix];
                            updated[idx].decision = e.target.value as ChannelMixRow['decision'];
                            setChannelMix(updated);
                          }}
                          className={`px-2 py-1 rounded text-xs font-medium border ${
                            cm.decision === 'Increase'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : cm.decision === 'Reduce'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Increase">Increase Spend</option>
                          <option value="Maintain">Maintain Current</option>
                          <option value="Reduce">Reduce Allocation</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 7 */}
        <DayCard
          dayNumber={7}
          title="Performance Management Design"
          badgeText="Calibration Guide"
          isComplete={!!completedDays[7]}
          isOpen={!!openCards[7]}
          onToggleComplete={() => toggleDayComplete(7)}
          onToggleOpen={() => toggleCardOpen(7)}
        >
          {/* Section 1: Calibration Session Planner */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Calibration Session Planner
                </h4>
                <p className="text-xs text-slate-500">
                  Structure performance calibration meetings across managers and ensure consistent rating decisions.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddCalibrationRow}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Employee</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[130px]">Employee</th>
                    <th className="p-2 min-w-[140px]">Role / Level</th>
                    <th className="p-2 min-w-[130px]">Manager</th>
                    <th className="p-2 text-center w-16">Self</th>
                    <th className="p-2 text-center w-16">Mgr</th>
                    <th className="p-2 text-center w-20">Calibrated</th>
                    <th className="p-2 min-w-[200px]">Rationale (evidence, impact)</th>
                    <th className="p-2 min-w-[110px]">Talent Segment</th>
                    <th className="p-2 min-w-[180px]">Key Actions (next 6–12 mo)</th>
                    <th className="p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {calibration.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.employee}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'employee', e.target.value)}
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs font-medium text-slate-900"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.roleLevel}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'roleLevel', e.target.value)}
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs text-slate-600"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.manager}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'manager', e.target.value)}
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs text-slate-600"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <input
                          type="number"
                          step="0.5"
                          min="1"
                          max="5"
                          value={row.selfRating}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'selfRating', Number(e.target.value))}
                          className="w-12 px-1 py-1 text-center rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono text-xs"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <input
                          type="number"
                          step="0.5"
                          min="1"
                          max="5"
                          value={row.mgrRating}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'mgrRating', Number(e.target.value))}
                          className="w-12 px-1 py-1 text-center rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono text-xs"
                        />
                      </td>
                      <td className="p-2 text-center bg-blue-50/40">
                        <input
                          type="number"
                          step="0.5"
                          min="1"
                          max="5"
                          value={row.calibratedRating}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'calibratedRating', Number(e.target.value))}
                          className="w-12 px-1 py-1 text-center rounded border border-slate-200 focus:border-blue-500 font-mono font-bold text-blue-700 text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.rationale}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'rationale', e.target.value)}
                          placeholder="Evidence, objective outcomes..."
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs text-slate-700"
                        />
                      </td>
                      <td className="p-2">
                        <select
                          value={row.segment}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'segment', e.target.value)}
                          className={`px-2 py-1 rounded text-xs font-medium border ${
                            row.segment === 'Critical'
                              ? 'bg-purple-50 text-purple-700 border-purple-200'
                              : row.segment === 'Growth'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : row.segment === 'At Risk'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Critical">Critical</option>
                          <option value="Growth">Growth</option>
                          <option value="Core">Core</option>
                          <option value="At Risk">At Risk</option>
                        </select>
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.keyActions}
                          onChange={(e) => handleUpdateCalibrationRow(row.id, 'keyActions', e.target.value)}
                          placeholder="e.g., stretch project, PIP, promotion"
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-xs text-slate-600"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteCalibrationRow(row.id)}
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

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: Use consistent criteria for each rating level. Capture <strong>concrete evidence</strong>, not just opinion, in the rationale column.
              </span>
            </p>
          </div>

          {/* Section 2: Rating Distribution & Checks */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Rating Distribution &amp; Checks
              </h4>
              <p className="text-xs text-slate-500">
                Use this summary in calibration debriefs to check for rating inflation, compression, and bias.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2">Org Unit / Team</th>
                    <th className="p-2 text-right">Headcount</th>
                    <th className="p-2 text-right">% Exceeds</th>
                    <th className="p-2 text-right">% Meets</th>
                    <th className="p-2 text-right">% Below</th>
                    <th className="p-2 min-w-[140px]">Calibration Variance</th>
                    <th className="p-2 min-w-[200px]">Diversity &amp; Equity Checks</th>
                    <th className="p-2 min-w-[180px]">Follow-up Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {ratingDist.map((rd, idx) => (
                    <tr key={rd.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{rd.orgUnit}</td>
                      <td className="p-2 text-right font-mono tabular-nums">{rd.headcount}</td>
                      <td className="p-2 text-right">
                        <span className="font-mono tabular-nums text-purple-700 font-semibold">{rd.pctExceeds}%</span>
                      </td>
                      <td className="p-2 text-right">
                        <span className="font-mono tabular-nums text-slate-700">{rd.pctMeets}%</span>
                      </td>
                      <td className="p-2 text-right">
                        <span className="font-mono tabular-nums text-rose-700">{rd.pctBelow}%</span>
                      </td>
                      <td className="p-2 text-slate-600">{rd.variance}</td>
                      <td className="p-2 text-slate-600">{rd.deiChecks}</td>
                      <td className="p-2 text-slate-600">{rd.followUp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 8 */}
        <DayCard
          dayNumber={8}
          title="Compensation Benchmarking"
          badgeText="Compa-Ratio Tracker"
          isComplete={!!completedDays[8]}
          isOpen={!!openCards[8]}
          onToggleComplete={() => toggleDayComplete(8)}
          onToggleOpen={() => toggleCardOpen(8)}
        >
          {/* Section 1: Compa-Ratio Tracker */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Compa-Ratio Tracker (by employee)
                </h4>
                <p className="text-xs text-slate-500">
                  Track pay positioning versus market midpoints to inform increase decisions and pay equity discussions.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 rounded border border-slate-300 shadow-2xs transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5 text-blue-600" />
                  <span>Salary Simulator</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddCompaRow}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Employee</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[130px]">Employee</th>
                    <th className="p-2 min-w-[140px]">Job Title</th>
                    <th className="p-2 w-16">Grade</th>
                    <th className="p-2 min-w-[90px]">Location</th>
                    <th className="p-2 text-right">Min</th>
                    <th className="p-2 text-right">Mid (P50)</th>
                    <th className="p-2 text-right">Max</th>
                    <th className="p-2 text-right">Base Salary</th>
                    <th className="p-2 text-center min-w-[100px]">Compa-Ratio</th>
                    <th className="p-2 text-center min-w-[90px]">Range Pos.</th>
                    <th className="p-2 min-w-[180px]">Risk / Equity Notes</th>
                    <th className="p-2 min-w-[170px]">Recommended Action</th>
                    <th className="p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {compaRatio.map((row) => {
                    const compa = row.salaryMid > 0 ? row.baseSalary / row.salaryMid : 1;
                    const rangeSpan = row.salaryMax - row.salaryMin;
                    const rangePos = rangeSpan > 0 ? ((row.baseSalary - row.salaryMin) / rangeSpan) * 100 : 0;

                    let compaBadgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
                    if (compa < 0.90) compaBadgeClass = 'bg-rose-50 text-rose-700 border-rose-200 font-semibold';
                    else if (compa <= 1.05) compaBadgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold';
                    else if (compa <= 1.15) compaBadgeClass = 'bg-blue-50 text-blue-700 border-blue-200';
                    else compaBadgeClass = 'bg-purple-50 text-purple-700 border-purple-200 font-semibold';

                    return (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={row.employee}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'employee', e.target.value)}
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-medium"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.title}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'title', e.target.value)}
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-600"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.gradeLevel}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'gradeLevel', e.target.value)}
                            className="w-14 px-1 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono text-xs"
                          />
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={row.location}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'location', e.target.value)}
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-600"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            step="1000"
                            value={row.salaryMin}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'salaryMin', Number(e.target.value))}
                            className="w-20 px-1 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums"
                          />
                        </td>
                        <td className="p-2 text-right font-medium">
                          <input
                            type="number"
                            step="1000"
                            value={row.salaryMid}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'salaryMid', Number(e.target.value))}
                            className="w-20 px-1 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums text-slate-700"
                          />
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            step="1000"
                            value={row.salaryMax}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'salaryMax', Number(e.target.value))}
                            className="w-20 px-1 py-1 text-right rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-mono tabular-nums"
                          />
                        </td>
                        <td className="p-2 text-right bg-slate-50/50">
                          <input
                            type="number"
                            step="1000"
                            value={row.baseSalary}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'baseSalary', Number(e.target.value))}
                            className="w-20 px-1 py-1 text-right rounded border border-slate-200 focus:border-blue-500 font-mono tabular-nums font-bold text-slate-900"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded text-xs font-mono tabular-nums border ${compaBadgeClass}`}>
                            {compa.toFixed(2)}
                          </span>
                        </td>
                        <td className="p-2 text-center font-mono tabular-nums text-slate-600">
                          {rangePos.toFixed(0)}%
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.riskNotes}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'riskNotes', e.target.value)}
                            placeholder="Retention or pay parity risk notes..."
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-600"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.action}
                            onChange={(e) => handleUpdateCompaRow(row.id, 'action', e.target.value)}
                            placeholder="e.g. Adjust 3-5%, Hold, Market equity"
                            className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-700"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteCompaRow(row.id)}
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

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: Compa-ratio &lt; 0.90 can signal potential flight risk if performance is strong; &gt; 1.10 may indicate pay above market target.
              </span>
            </p>
          </div>

          {/* Section 2: Market Benchmark Summary */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Market Benchmark Summary (by role)
              </h4>
              <p className="text-xs text-slate-500">
                Use this view with Finance to align merit pools and market adjustments where gaps are largest.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[150px]">Job Family / Role</th>
                    <th className="p-2 min-w-[180px]">Market Source</th>
                    <th className="p-2 min-w-[130px]">Geo / Level</th>
                    <th className="p-2 text-right">Market P50 (Mid)</th>
                    <th className="p-2 text-right">Internal Avg Base</th>
                    <th className="p-2 text-center">Avg Compa</th>
                    <th className="p-2 min-w-[150px]">Pay Position vs Market</th>
                    <th className="p-2 min-w-[200px]">Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {marketBenchmark.map((mb) => {
                    const avgCompa = mb.marketP50 > 0 ? (mb.internalAvgBase / mb.marketP50).toFixed(2) : '-';
                    return (
                      <tr key={mb.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">{mb.jobFamily}</td>
                        <td className="p-2 text-slate-600">{mb.source}</td>
                        <td className="p-2 text-slate-600">{mb.geoLevel}</td>
                        <td className="p-2 text-right font-mono tabular-nums">{formatFromUSD(mb.marketP50)}</td>
                        <td className="p-2 text-right font-mono tabular-nums">{formatFromUSD(mb.internalAvgBase)}</td>
                        <td className="p-2 text-center font-mono tabular-nums font-semibold text-slate-900">{avgCompa}</td>
                        <td className="p-2 text-slate-700">{mb.payPosition}</td>
                        <td className="p-2 text-slate-600">{mb.recommendation}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 9 */}
        <DayCard
          dayNumber={9}
          title="Succession Planning"
          badgeText="9-Box Grid"
          isComplete={!!completedDays[9]}
          isOpen={!!openCards[9]}
          onToggleComplete={() => toggleDayComplete(9)}
          onToggleOpen={() => toggleCardOpen(9)}
        >
          {/* Section 1: 9-Box Talent Grid */}
          <div className="space-y-3">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                9-Box Talent Grid
              </h4>
              <p className="text-xs text-slate-500">
                Plot leaders by performance and potential, then translate the grid into concrete development and succession actions.
              </p>
            </div>

            <NineBoxGrid
              leaders={talentLeaders}
              onUpdateLeader={handleUpdateLeader}
              onAddLeader={handleAddLeader}
              onDeleteLeader={handleDeleteLeader}
            />

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: Use consistent definitions for <strong>performance</strong> and <strong>potential</strong> before placing names into the 9-box.
              </span>
            </p>
          </div>

          {/* Section 2: Succession Slate Tracker */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Succession Slate Tracker (per key role)
                </h4>
                <p className="text-xs text-slate-500">
                  Combine the 9-box and succession slate to prioritize development investments and external mapping.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddSuccessionRow}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Critical Role</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[140px]">Critical Role</th>
                    <th className="p-2 min-w-[130px]">Incumbent</th>
                    <th className="p-2 min-w-[120px]">Ready Now</th>
                    <th className="p-2 min-w-[130px]">Ready in 1–2 Years</th>
                    <th className="p-2 min-w-[120px]">Ready in 3–5 Years</th>
                    <th className="p-2 text-center w-24">Risk of Loss</th>
                    <th className="p-2 text-center w-28">Succession Risk</th>
                    <th className="p-2 min-w-[200px]">Key Actions</th>
                    <th className="p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {successionSlate.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">
                        <input
                          type="text"
                          value={row.criticalRole}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'criticalRole', e.target.value)}
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-medium"
                        />
                      </td>
                      <td className="p-2 text-slate-600">
                        <input
                          type="text"
                          value={row.incumbent}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'incumbent', e.target.value)}
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.readyNow}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'readyNow', e.target.value)}
                          placeholder="Leader names..."
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 font-semibold text-emerald-700"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.ready1to2Years}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'ready1to2Years', e.target.value)}
                          placeholder="Leader names..."
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-blue-700"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.ready3to5Years}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'ready3to5Years', e.target.value)}
                          placeholder="Leader names..."
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-600"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <select
                          value={row.riskOfLoss}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'riskOfLoss', e.target.value)}
                          className={`px-2 py-0.5 rounded text-xs border font-medium ${
                            row.riskOfLoss === 'High'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : row.riskOfLoss === 'Medium'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      </td>
                      <td className="p-2 text-center">
                        <select
                          value={row.successionRisk}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'successionRisk', e.target.value)}
                          className={`px-2 py-0.5 rounded text-xs border font-medium ${
                            row.successionRisk === 'High'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : row.successionRisk === 'Medium'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          <option value="Low">Low Risk</option>
                          <option value="Medium">Medium Risk</option>
                          <option value="High">High Gap</option>
                        </select>
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={row.keyActions}
                          onChange={(e) => handleUpdateSuccessionRow(row.id, 'keyActions', e.target.value)}
                          placeholder="Targeted executive coaching, rotation, mapping..."
                          className="w-full px-1.5 py-1 rounded border border-transparent hover:border-slate-300 focus:border-blue-500 text-slate-600"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteSuccessionRow(row.id)}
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
        </DayCard>

        {/* DAY 10 */}
        <DayCard
          dayNumber={10}
          title="Employee Lifecycle"
          badgeText="90-Day Onboarding"
          isComplete={!!completedDays[10]}
          isOpen={!!openCards[10]}
          onToggleComplete={() => toggleDayComplete(10)}
          onToggleOpen={() => toggleCardOpen(10)}
        >
          {/* Section 1: 90-Day Onboarding Plan */}
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                90-Day Onboarding Plan (per new hire)
              </h4>
              <p className="text-xs text-slate-500">
                Map key onboarding milestones across the first 90 days, with clear ownership and success measures.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[140px]">Phase / Timeframe</th>
                    <th className="p-2 min-w-[140px]">Primary Focus</th>
                    <th className="p-2 min-w-[140px]">Owner</th>
                    <th className="p-2 min-w-[260px]">Key Activities</th>
                    <th className="p-2 min-w-[220px]">Success Criteria</th>
                    <th className="p-2 min-w-[110px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {onboardingPlan.map((op, idx) => (
                    <tr key={op.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{op.phase}</td>
                      <td className="p-2 text-slate-700 font-medium">{op.focus}</td>
                      <td className="p-2 text-slate-600">{op.owner}</td>
                      <td className="p-2 text-slate-600 leading-relaxed">{op.activities}</td>
                      <td className="p-2 text-slate-600 leading-relaxed">{op.criteria}</td>
                      <td className="p-2">
                        <select
                          value={op.status}
                          onChange={(e) => {
                            const updated = [...onboardingPlan];
                            updated[idx].status = e.target.value as OnboardingPlanRow['status'];
                            setOnboardingPlan(updated);
                          }}
                          className={`px-2 py-0.5 rounded text-xs font-medium border ${
                            op.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : op.status === 'In Progress'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Completed">Completed</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Upcoming">Upcoming</option>
                          <option value="Pending Review">Pending Review</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: Duplicate this table for each new hire and review during regular 30, 60, and 90-day check-in conversations.
              </span>
            </p>
          </div>

          {/* Section 2: Onboarding Experience Metrics */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Onboarding Experience Metrics
              </h4>
              <p className="text-xs text-slate-500">
                Connect onboarding quality to early retention and productivity outcomes to adjust your design.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[140px]">Cohort / Period</th>
                    <th className="p-2 text-right">New Hires</th>
                    <th className="p-2 text-right">30-Day Retention</th>
                    <th className="p-2 text-right">90-Day Retention</th>
                    <th className="p-2 text-right">Time to Productivity</th>
                    <th className="p-2 text-right">Onboarding NPS</th>
                    <th className="p-2 min-w-[180px]">Top 3 Themes (Working)</th>
                    <th className="p-2 min-w-[180px]">Top 3 Gaps (To Improve)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {onboardingMetrics.map((obm) => (
                    <tr key={obm.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{obm.cohort}</td>
                      <td className="p-2 text-right font-mono tabular-nums">{obm.newHires}</td>
                      <td className="p-2 text-right font-mono tabular-nums text-emerald-700 font-medium">
                        {obm.retention30Day}%
                      </td>
                      <td className="p-2 text-right font-mono tabular-nums text-emerald-700 font-medium">
                        {obm.retention90Day}%
                      </td>
                      <td className="p-2 text-right font-mono tabular-nums">{obm.timeToProductivity} days</td>
                      <td className="p-2 text-right font-mono tabular-nums font-semibold text-blue-700">
                        +{obm.onboardingNps}
                      </td>
                      <td className="p-2 text-slate-600">{obm.topThemes}</td>
                      <td className="p-2 text-slate-600">{obm.topGaps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>
      </div>
    </div>
  );
};
