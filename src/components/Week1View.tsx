import React from 'react';
import {
  StrategicAlignmentRow,
  WorkforcePlanningRow,
  OrgDesignRow,
  EmployeeRelationsRow,
  PeopleScorecardRow,
} from '../types/hrbp';
import { DayCard } from './DayCard';
import { Plus, Trash2, Info } from 'lucide-react';

interface Week1ViewProps {
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
  // Day 1
  strategicAlignment: StrategicAlignmentRow[];
  setStrategicAlignment: React.Dispatch<React.SetStateAction<StrategicAlignmentRow[]>>;
  // Day 2
  workforcePlanning: WorkforcePlanningRow[];
  setWorkforcePlanning: React.Dispatch<React.SetStateAction<WorkforcePlanningRow[]>>;
  // Day 3
  orgDesign: OrgDesignRow[];
  setOrgDesign: React.Dispatch<React.SetStateAction<OrgDesignRow[]>>;
  // Day 4
  employeeRelations: EmployeeRelationsRow[];
  setEmployeeRelations: React.Dispatch<React.SetStateAction<EmployeeRelationsRow[]>>;
  // Day 5
  peopleScorecard: PeopleScorecardRow[];
  setPeopleScorecard: React.Dispatch<React.SetStateAction<PeopleScorecardRow[]>>;
}

export const Week1View: React.FC<Week1ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
  strategicAlignment,
  setStrategicAlignment,
  workforcePlanning,
  setWorkforcePlanning,
  orgDesign,
  setOrgDesign,
  employeeRelations,
  setEmployeeRelations,
  peopleScorecard,
  setPeopleScorecard,
}) => {
  return (
    <div className="space-y-4">
      {/* Week Header */}
      <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200 shadow-xs mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Week 1: Foundations
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Focus: strategic alignment, strategic workforce planning, organizational design, employee relations governance, and executive people metrics.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-500">
            <span>Days 1 through 5</span>
          </div>
        </div>
      </div>

      {/* 3 Case Companies Simulation Callout */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-900 text-white rounded-xl p-4 shadow-sm border border-teal-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-teal-900/80 rounded-lg text-lg">🏢</span>
          <div>
            <h4 className="text-sm font-bold text-teal-200">
              Active Case Simulation: 3 Case Companies Across Days 1 to 5
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Test your strategy with <b>Verve Tech Solutions (IT)</b>, <b>Prakash Manufacturing (Auto)</b>, and <b>Loop Retail Co (FMCG)</b>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[11px] text-teal-300 font-mono bg-teal-950/80 px-2.5 py-1 rounded border border-teal-700/60">
            Ulrich Audit · P&amp;L Translator · Attrition Buffer
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* DAY 1 */}
        <DayCard
          dayNumber={1}
          title="Strategic Business Partnering & OKR Alignment"
          badgeText="Strategic Alignment Matrix"
          isComplete={!!completedDays[1]}
          isOpen={!!openCards[1]}
          onToggleComplete={() => toggleDayComplete(1)}
          onToggleOpen={() => toggleCardOpen(1)}
        >
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Business Priority to People OKRs Alignment
              </h4>
              <p className="text-xs text-slate-500">
                Translate top business strategy objectives into tangible human capital initiatives and success measures.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[160px]">Business Priority</th>
                    <th className="p-2 min-w-[150px]">Target Business Metric</th>
                    <th className="p-2 min-w-[180px]">People Objective</th>
                    <th className="p-2 min-w-[200px]">HRBP Initiative</th>
                    <th className="p-2 min-w-[100px]">Timeline</th>
                    <th className="p-2 min-w-[140px]">Lead Owner</th>
                    <th className="p-2 min-w-[100px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {strategicAlignment.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{row.businessPriority}</td>
                      <td className="p-2 text-slate-700 font-mono text-[11px]">{row.businessMetric}</td>
                      <td className="p-2 text-slate-600 leading-relaxed">{row.peopleObjective}</td>
                      <td className="p-2 text-slate-600 leading-relaxed">{row.hrbpInitiative}</td>
                      <td className="p-2 font-mono text-[11px] text-slate-500">{row.targetTimeline}</td>
                      <td className="p-2 text-slate-600">{row.leadOwner}</td>
                      <td className="p-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                          row.status === 'On Track'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : row.status === 'At Risk'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>
                Tip: Ensure every HR initiative is directly traceable to an executive OKR or revenue/margin commitment.
              </span>
            </p>
          </div>
        </DayCard>

        {/* DAY 2 */}
        <DayCard
          dayNumber={2}
          title="Workforce Planning & Capacity Modeling"
          badgeText="Headcount & Skills Modeling"
          isComplete={!!completedDays[2]}
          isOpen={!!openCards[2]}
          onToggleComplete={() => toggleDayComplete(2)}
          onToggleOpen={() => toggleCardOpen(2)}
        >
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Headcount Supply vs Demand &amp; Skills Gap Matrix
              </h4>
              <p className="text-xs text-slate-500">
                Model departmental capacity gaps, attrition velocity, and critical technical skills needed.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[150px]">Department</th>
                    <th className="p-2 text-right">Current FTE</th>
                    <th className="p-2 text-right">Target FTE</th>
                    <th className="p-2 text-right">Planned Hires</th>
                    <th className="p-2 text-right">Forecast Attrition</th>
                    <th className="p-2 text-right">Net Gap</th>
                    <th className="p-2 min-w-[200px]">Critical Capabilities Needed</th>
                    <th className="p-2 min-w-[200px]">Contingency / Build-Buy Strategy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {workforcePlanning.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{row.department}</td>
                      <td className="p-2 text-right font-mono tabular-nums">{row.currentFte}</td>
                      <td className="p-2 text-right font-mono tabular-nums">{row.targetFte}</td>
                      <td className="p-2 text-right font-mono tabular-nums text-blue-700 font-semibold">+{row.plannedHires}</td>
                      <td className="p-2 text-right font-mono tabular-nums text-rose-600">-{row.attritionForecast}</td>
                      <td className="p-2 text-right font-mono tabular-nums font-bold text-slate-900 bg-slate-50/50">
                        {row.netGap}
                      </td>
                      <td className="p-2 text-slate-700">{row.criticalSkillNeeded}</td>
                      <td className="p-2 text-slate-600">{row.contingencyStrategy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 3 */}
        <DayCard
          dayNumber={3}
          title="Org Design & Span of Control"
          badgeText="Spans & Layers Optimizer"
          isComplete={!!completedDays[3]}
          isOpen={!!openCards[3]}
          onToggleComplete={() => toggleDayComplete(3)}
          onToggleOpen={() => toggleCardOpen(3)}
        >
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Management Span of Control &amp; Layer Analysis
              </h4>
              <p className="text-xs text-slate-500">
                Audit managerial span of control (ideal 1:7 to 1:8) and eliminate micro-hierarchies.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[160px]">Team / Function</th>
                    <th className="p-2 text-right">Headcount</th>
                    <th className="p-2 text-center min-w-[120px]">Current Span</th>
                    <th className="p-2 text-center min-w-[110px]">Target Span</th>
                    <th className="p-2 text-center w-20">Layers</th>
                    <th className="p-2 min-w-[200px]">Observed Friction Point</th>
                    <th className="p-2 min-w-[220px]">Restructure Proposal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {orgDesign.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{row.team}</td>
                      <td className="p-2 text-right font-mono tabular-nums">{row.headcount}</td>
                      <td className="p-2 text-center font-mono tabular-nums text-amber-700 bg-amber-50/50">{row.currentSpanOfControl}</td>
                      <td className="p-2 text-center font-mono tabular-nums text-emerald-700">{row.targetSpan}</td>
                      <td className="p-2 text-center font-mono tabular-nums">{row.managementLayers}</td>
                      <td className="p-2 text-slate-600">{row.frictionPoint}</td>
                      <td className="p-2 text-slate-700">{row.restructureProposal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 4 */}
        <DayCard
          dayNumber={4}
          title="Employee Relations Case Log & Governance"
          badgeText="Risk & Case Log"
          isComplete={!!completedDays[4]}
          isOpen={!!openCards[4]}
          onToggleComplete={() => toggleDayComplete(4)}
          onToggleOpen={() => toggleCardOpen(4)}
        >
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                ER Governance &amp; Remediation Tracker
              </h4>
              <p className="text-xs text-slate-500">
                Log and monitor employee relations investigations, PIPs, and dispute resolution workflows.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 w-28">Case ID</th>
                    <th className="p-2 min-w-[140px]">Business Unit</th>
                    <th className="p-2 min-w-[120px]">Category</th>
                    <th className="p-2 text-center w-24">Risk Severity</th>
                    <th className="p-2 text-center w-28">Status</th>
                    <th className="p-2 w-24 font-mono text-[11px]">Opened</th>
                    <th className="p-2 min-w-[240px]">Resolution Strategy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {employeeRelations.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-mono text-xs font-semibold text-slate-800">{row.caseId}</td>
                      <td className="p-2 text-slate-700">{row.businessUnit}</td>
                      <td className="p-2 text-slate-600">{row.category}</td>
                      <td className="p-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                          row.riskSeverity === 'High' || row.riskSeverity === 'Critical'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : row.riskSeverity === 'Medium'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}>
                          {row.riskSeverity}
                        </span>
                      </td>
                      <td className="p-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                          row.status === 'Closed'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="p-2 font-mono text-[11px] text-slate-500">{row.dateOpened}</td>
                      <td className="p-2 text-slate-600">{row.resolutionStrategy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DayCard>

        {/* DAY 5 */}
        <DayCard
          dayNumber={5}
          title="People Analytics & Talent Health Scorecard"
          badgeText="Quarterly Talent Health"
          isComplete={!!completedDays[5]}
          isOpen={!!openCards[5]}
          onToggleComplete={() => toggleDayComplete(5)}
          onToggleOpen={() => toggleCardOpen(5)}
        >
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Quarterly Talent Health Scorecard
              </h4>
              <p className="text-xs text-slate-500">
                Executive dashboard tracking core people metrics against market benchmarks.
              </p>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="p-2 min-w-[140px]">Strategic Pillar</th>
                    <th className="p-2 min-w-[180px]">Key Metric</th>
                    <th className="p-2 text-right font-mono min-w-[100px]">Actual</th>
                    <th className="p-2 text-right font-mono min-w-[100px]">Target Benchmark</th>
                    <th className="p-2 text-center w-24">Trend</th>
                    <th className="p-2 min-w-[260px]">Actionable Insight for Leadership</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {peopleScorecard.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-2 font-medium text-slate-900">{row.pillar}</td>
                      <td className="p-2 text-slate-700">{row.metric}</td>
                      <td className="p-2 text-right font-mono font-bold text-slate-900">{row.q1Actual}</td>
                      <td className="p-2 text-right font-mono text-slate-500">{row.targetBenchmark}</td>
                      <td className="p-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                          row.trend === 'Positive'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : row.trend === 'Concern'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}>
                          {row.trend}
                        </span>
                      </td>
                      <td className="p-2 text-slate-600">{row.actionableInsight}</td>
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
