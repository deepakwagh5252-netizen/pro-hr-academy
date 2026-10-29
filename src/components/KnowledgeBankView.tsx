import React, { useState } from 'react';
import { Week1View } from './Week1View';
import { Week2View } from './Week2View';
import { Week3View } from './Week3View';
import { Week4View } from './Week4View';
import { Week5View } from './Week5View';
import { Week6View } from './Week6View';
import { OverviewView } from './OverviewView';
import { BusinessImpactView } from './BusinessImpactView';
import { GlobalLawView } from './GlobalLawView';
import { CaseSimulationLabView } from './CaseSimulationLabView';
import { LabourCodesView } from './LabourCodesView';
import { FinanceView } from './FinanceView';
import { FrameworksView } from './FrameworksView';
import {
  BookOpen,
  TrendingUp,
  Globe,
  Building2,
  Scale,
  DollarSign,
  Layers,
  Lock,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Calendar,
  AlertCircle,
  FileSpreadsheet,
} from 'lucide-react';

export type KnowledgeSubTab =
  | 'course'
  | 'business_impact'
  | 'global_law'
  | 'case_lab'
  | 'labour_codes'
  | 'finance'
  | 'frameworks';

export type WeekTab = 'overview' | 'week1' | 'week2' | 'week3' | 'week4' | 'week5' | 'week6';

interface KnowledgeBankViewProps {
  isApproved: boolean;
  onGoToFees: () => void;
  // Workspace state for week views
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
  // Datasets
  strategicAlignment: any;
  setStrategicAlignment: any;
  workforcePlanning: any;
  setWorkforcePlanning: any;
  orgDesign: any;
  setOrgDesign: any;
  employeeRelations: any;
  setEmployeeRelations: any;
  peopleScorecard: any;
  setPeopleScorecard: any;
  sourcingRoi: any;
  setSourcingRoi: any;
  channelMix: any;
  setChannelMix: any;
  calibration: any;
  setCalibration: any;
  ratingDist: any;
  setRatingDist: any;
  compaRatio: any;
  setCompaRatio: any;
  marketBenchmark: any;
  setMarketBenchmark: any;
  onOpenCalculator: () => void;
  talentLeaders: any;
  setTalentLeaders: any;
  successionSlate: any;
  setSuccessionSlate: any;
  onboardingPlan: any;
  setOnboardingPlan: any;
  onboardingMetrics: any;
  setOnboardingMetrics: any;
  erCases: any;
  setErCases: any;
  investigationChecklist: any;
  setInvestigationChecklist: any;
  investigationWitnessLog: any;
  setInvestigationWitnessLog: any;
  deiScorecard: any;
  setDeiScorecard: any;
  payEquityAudit: any;
  setPayEquityAudit: any;
  pulseQuestions: any;
  setPulseQuestions: any;
  engagementActionPlan: any;
  setEngagementActionPlan: any;
  cultureDimensions: any;
  setCultureDimensions: any;
  evpStatement: any;
  setEvpStatement: any;
  hrMetrics: any;
  setHrMetrics: any;
  chartData: any;
  stakeholders: any;
  setStakeholders: any;
  changeReadinessQuestions: any;
  setChangeReadinessQuestions: any;
  businessCase: any;
  setBusinessCase: any;
  gridItems: any;
  setGridItems: any;
  meetingCadence: any;
  setMeetingCadence: any;
  allWorkspaceData: any;
}

interface ModuleMeta {
  id: KnowledgeSubTab;
  title: string;
  badge: string;
  icon: React.ElementType;
  description: string;
  stats: string;
  highlights: string[];
}

const MODULE_CATALOG: ModuleMeta[] = [
  {
    id: 'course',
    title: '30-Day HRBP Mastery Course',
    badge: 'Core Curriculum',
    icon: BookOpen,
    description:
      'The complete 30-day transformation from transactional HR to strategic business partnering across 6 intense thematic weeks with interactive tools and worksheets.',
    stats: '30 Days · 6 Weeks · 30 Exercises',
    highlights: [
      'Strategic Workforce Planning & Org Design',
      'Talent Acquisition ROI & Compa-Ratio Models',
      'Employee Relations, Investigations & DEI Audit',
      'HR Analytics, Change Management & Business Cases',
      'Global HR, Restructuring & Cross-Border Ops',
      'HR Tech Architecture & AI Orchestration',
    ],
  },
  {
    id: 'business_impact',
    title: 'Business Impact Lab',
    badge: '7 Practical Sections',
    icon: TrendingUp,
    description:
      'Hard financial quantification of HR initiatives. 25 cost-saving strategies, 25 sales acceleration playbooks, live HRBP Board Deck Builder, and ROI calculators.',
    stats: '50+ Financial Playbooks · Board Deck Generator',
    highlights: [
      '25 Direct Cost-Saving HR Strategies with worked ₹/$ formulas',
      '25 Sales Acceleration & Revenue Growth Playbooks',
      'HRBP Board Deck Builder: Achieved / Saved / Will Improve',
      'Live Impact Ledger & CFO-ready financial modeling',
      'The Science of Hiring & Quality of Hire Quantification',
    ],
  },
  {
    id: 'global_law',
    title: 'Global Employment Law',
    badge: 'Jurisdiction Masterclass',
    icon: Globe,
    description:
      'Cross-border compliance and legal frameworks for hiring, managing, and exiting across the United States, United Kingdom, and European Union.',
    stats: '3 Major Global Jurisdictions',
    highlights: [
      'US: At-Will Doctrine, FLSA Exemptions, WARN Act, Title VII & Severance',
      'UK: Employment Rights Act, Redundancy, Unfair Dismissal & TUPE',
      'EU: Works Councils, GDPR Employee Privacy & Fixed-Term Regulations',
      'Jurisdiction comparison cheat-sheets and compliance checklists',
    ],
  },
  {
    id: 'case_lab',
    title: 'Case Simulation Lab',
    badge: 'Executive Simulations',
    icon: Building2,
    description:
      'Immersive, real-world scenario simulations where you advise the CEO and CFO during crises, M&A integrations, hostile unions, and hypergrowth pivots.',
    stats: '4 Weekly Multi-Choice Branching Cases',
    highlights: [
      'TechUnicorn: 40% Growth Pivot vs Burn Rate Crunch',
      'RetailGiant: Sudden Restructuring & Severance Strategy',
      'FinCorp: Whistleblower Harassment & Board Investigation',
      'BioHealth: Merger Culture Clash & Retaining Flight-Risk VPs',
    ],
  },
  {
    id: 'labour_codes',
    title: 'Labour Codes Masterclass',
    badge: 'Indian Labour Law',
    icon: Scale,
    description:
      'Exhaustive breakdown of the 4 Indian Labour Codes: Code on Wages, Industrial Relations, Social Security, and Occupational Safety (OSH Code).',
    stats: '4 Codes · 29 Subsumed Laws · Compliance Matrix',
    highlights: [
      '50% Wage Ceiling Rule & CTC Restructuring Impact',
      'Fixed-Term Employment (FTE) vs Contract Labour Transition',
      'Standing Orders Threshold (100 to 300) & Layoff Rules',
      'Gig & Platform Worker Social Security Fund Compliance',
    ],
  },
  {
    id: 'finance',
    title: 'Finance for HRBPs',
    badge: 'P&L Mastery',
    icon: DollarSign,
    description:
      'Decode the balance sheet, income statement, EBITDA, and CAC. Learn how to speak the CFO’s dialect and defend headcount investments.',
    stats: 'Financial Ratios · DCF Models · Headcount Capex',
    highlights: [
      'Reading P&L: Gross Margin, Operating Margin, EBITDA & Net Profit',
      'Revenue Per Employee (RPE) and Human Capital ROI (HCROI)',
      'Calculating Total Cost of Workforce (TCOW)',
      'Building a CFO-defensible business case with NPV and IRR',
    ],
  },
  {
    id: 'frameworks',
    title: 'Strategic Frameworks',
    badge: 'Consulting Models',
    icon: Layers,
    description:
      'Top-tier management consulting frameworks applied specifically to HR: Galbraith Star Model, McKinsey 7S, Ulrich 3-Box, and Agile Squad design.',
    stats: '8 Executive Models · Interactive Diagnostic Canvas',
    highlights: [
      'Dave Ulrich HR Operating Model & Shared Services',
      'Galbraith Star Model for Organization Design',
      'Nadler-Tushman Congruence Model for Root Cause Analysis',
      'Kotter 8-Step Change Framework for Enterprise Rollouts',
    ],
  },
];

export const KnowledgeBankView: React.FC<KnowledgeBankViewProps> = (props) => {
  const { isApproved, onGoToFees } = props;
  const [activeSubTab, setActiveSubTab] = useState<KnowledgeSubTab>('course');
  const [activeWeek, setActiveWeek] = useState<WeekTab>('overview');
  const [lockedModalModule, setLockedModalModule] = useState<string | null>(null);

  // If user is NOT approved (visitor or unpaid), show locked preview curriculum
  if (!isApproved) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Banner with clear call to action */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Lock className="w-3.5 h-3.5" />
                <span>Knowledge Bank · Full Curriculum Preview</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Master the Strategic HR Playbook
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Explore the complete suite of 30 daily modules, financial labs, global employment laws, and board-level case simulations. Unlock full interactive access with early-bird pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToFees}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg hover:shadow-amber-500/20 transition-all shrink-0 hover:scale-[1.02]"
            >
              <span>Unlock Full Access — See Fees Structure</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 7 Modules Grid Preview */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>The 7 Executive Knowledge Modules</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Click any module or lesson below to view the syllabus and unlock instructions.
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800 self-start sm:self-auto">
              Early-Bird Access Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULE_CATALOG.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        <Lock className="w-3 h-3 text-amber-500" />
                        {mod.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                        {mod.stats}
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Curriculum Highlights:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {mod.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-indigo-500 font-bold shrink-0">✓</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setLockedModalModule(mod.title)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Unlock Module</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Locked Modal Prompt */}
        {lockedModalModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-150">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {lockedModalModule}
                </h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Unlock full access — see Fees Structure tab
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Join hundreds of HR leaders upgrading their financial and partnering acumen. Enroll with the Early-Bird rate to get instant lifetime access.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setLockedModalModule(null);
                    onGoToFees();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Go to Fees Structure</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLockedModalModule(null)}
                  className="w-full py-2 px-4 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // If user IS approved, show full interactive masterclass suite!
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Sub-Navigation Pill Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-2xs overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {MODULE_CATALOG.map((mod) => {
            const isActive = activeSubTab === mod.id;
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveSubTab(mod.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all focus:outline-hidden ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{mod.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Module */}
      {activeSubTab === 'course' && (
        <div className="space-y-6">
          {/* Week Selector Sub-tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
            {[
              { id: 'overview', label: 'Curriculum Overview' },
              { id: 'week1', label: 'Week 1: Strategic Alignment' },
              { id: 'week2', label: 'Week 2: Talent Acquisition & Comp' },
              { id: 'week3', label: 'Week 3: ER, Culture & Inclusion' },
              { id: 'week4', label: 'Week 4: Analytics & Org Change' },
              { id: 'week5', label: 'Week 5: Global HR & Restructuring' },
              { id: 'week6', label: 'Week 6: HR Tech & AI Mastery' },
            ].map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWeek(w.id as WeekTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeWeek === w.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          {activeWeek === 'overview' && (
            <OverviewView
              completedDays={props.completedDays}
              onNavigateTab={(tab) => {
                if (tab.startsWith('week')) {
                  setActiveWeek(tab as WeekTab);
                } else if (tab === 'business_impact') {
                  setActiveSubTab('business_impact');
                } else if (tab === 'labour_codes') {
                  setActiveSubTab('labour_codes');
                } else if (tab === 'finance') {
                  setActiveSubTab('finance');
                } else if (tab === 'frameworks') {
                  setActiveSubTab('frameworks');
                }
              }}
            />
          )}

          {activeWeek === 'week1' && (
            <Week1View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
              strategicAlignment={props.strategicAlignment}
              setStrategicAlignment={props.setStrategicAlignment}
              workforcePlanning={props.workforcePlanning}
              setWorkforcePlanning={props.setWorkforcePlanning}
              orgDesign={props.orgDesign}
              setOrgDesign={props.setOrgDesign}
              employeeRelations={props.employeeRelations}
              setEmployeeRelations={props.setEmployeeRelations}
              peopleScorecard={props.peopleScorecard}
              setPeopleScorecard={props.setPeopleScorecard}
            />
          )}

          {activeWeek === 'week2' && (
            <Week2View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
              sourcingRoi={props.sourcingRoi}
              setSourcingRoi={props.setSourcingRoi}
              channelMix={props.channelMix}
              setChannelMix={props.setChannelMix}
              calibration={props.calibration}
              setCalibration={props.setCalibration}
              ratingDist={props.ratingDist}
              setRatingDist={props.setRatingDist}
              compaRatio={props.compaRatio}
              setCompaRatio={props.setCompaRatio}
              marketBenchmark={props.marketBenchmark}
              setMarketBenchmark={props.setMarketBenchmark}
              onOpenCalculator={props.onOpenCalculator}
              talentLeaders={props.talentLeaders}
              setTalentLeaders={props.setTalentLeaders}
              successionSlate={props.successionSlate}
              setSuccessionSlate={props.setSuccessionSlate}
              onboardingPlan={props.onboardingPlan}
              setOnboardingPlan={props.setOnboardingPlan}
              onboardingMetrics={props.onboardingMetrics}
              setOnboardingMetrics={props.setOnboardingMetrics}
            />
          )}

          {activeWeek === 'week3' && (
            <Week3View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
              erCases={props.erCases}
              setErCases={props.setErCases}
              investigationChecklist={props.investigationChecklist}
              setInvestigationChecklist={props.setInvestigationChecklist}
              investigationWitnessLog={props.investigationWitnessLog}
              setInvestigationWitnessLog={props.setInvestigationWitnessLog}
              deiScorecard={props.deiScorecard}
              setDeiScorecard={props.setDeiScorecard}
              payEquityAudit={props.payEquityAudit}
              setPayEquityAudit={props.setPayEquityAudit}
              pulseQuestions={props.pulseQuestions}
              setPulseQuestions={props.setPulseQuestions}
              engagementActionPlan={props.engagementActionPlan}
              setEngagementActionPlan={props.setEngagementActionPlan}
              cultureDimensions={props.cultureDimensions}
              setCultureDimensions={props.setCultureDimensions}
              evpStatement={props.evpStatement}
              setEvpStatement={props.setEvpStatement}
            />
          )}

          {activeWeek === 'week4' && (
            <Week4View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
              hrMetrics={props.hrMetrics}
              setHrMetrics={props.setHrMetrics}
              chartData={props.chartData}
              stakeholders={props.stakeholders}
              setStakeholders={props.setStakeholders}
              changeReadinessQuestions={props.changeReadinessQuestions}
              setChangeReadinessQuestions={props.setChangeReadinessQuestions}
              businessCase={props.businessCase}
              setBusinessCase={props.setBusinessCase}
              gridItems={props.gridItems}
              setGridItems={props.setGridItems}
              meetingCadence={props.meetingCadence}
              setMeetingCadence={props.setMeetingCadence}
              allWorkspaceData={props.allWorkspaceData}
            />
          )}

          {activeWeek === 'week5' && (
            <Week5View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
            />
          )}

          {activeWeek === 'week6' && (
            <Week6View
              completedDays={props.completedDays}
              openCards={props.openCards}
              toggleDayComplete={props.toggleDayComplete}
              toggleCardOpen={props.toggleCardOpen}
            />
          )}
        </div>
      )}

      {activeSubTab === 'business_impact' && <BusinessImpactView />}

      {activeSubTab === 'global_law' && <GlobalLawView />}

      {activeSubTab === 'case_lab' && (
        <CaseSimulationLabView
          onJumpToDay={(d) => {
            setActiveSubTab('course');
            if (d <= 5) setActiveWeek('week1');
            else if (d <= 10) setActiveWeek('week2');
            else if (d <= 15) setActiveWeek('week3');
            else if (d <= 20) setActiveWeek('week4');
            else if (d <= 25) setActiveWeek('week5');
            else setActiveWeek('week6');
          }}
        />
      )}

      {activeSubTab === 'labour_codes' && <LabourCodesView />}

      {activeSubTab === 'finance' && <FinanceView />}

      {activeSubTab === 'frameworks' && <FrameworksView />}
    </div>
  );
};
