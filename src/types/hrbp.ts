export type TabType =
  | 'overview'
  | 'case_lab'
  | 'week1'
  | 'week2'
  | 'week3'
  | 'week4'
  | 'week5'
  | 'week6'
  | 'labour_codes'
  | 'finance'
  | 'frameworks'
  | 'business_impact'
  | 'global_law'
  | 'final_exam'
  | 'calculator'
  | 'resources'
  | 'certificates'
  | 'profile'
  | 'faq';
export type Currency = 'INR' | 'USD';

// User & Access
export interface User {
  id: string;
  email: string;
  name: string;
  access_granted_at: string;
  is_active: boolean;
  role?: 'user' | 'admin';
  progress_pct?: number;
  order_id?: string | null;
}

// Orders, Pricing & Audit Log
export type OrderStatus = 'draft' | 'paid' | 'approved' | 'rejected';
export type PriceTier = 'early_bird' | 'regular';
export type Region = 'IN' | 'INTL';

export interface Order {
  id: string;
  email: string;
  full_name?: string | null;
  phone?: string | null;
  region: Region;
  price_tier: PriceTier;
  amount: number;
  currency: 'INR' | 'USD';
  status: OrderStatus;
  payment_reference?: string | null;
  notes?: string | null;
  created_at: string;
  paid_at?: string | null;
  approved_at?: string | null;
  approved_by?: string | null;
  rejected_reason?: string | null;
}

export interface OrderAuditLog {
  id: string;
  order_id: string;
  action: string;
  performed_by: string;
  performed_at: string;
  details?: string | null;
}

export interface PricingSettings {
  id: string;
  early_bird_seats_total: number;
  early_bird_seats_used: number;
  early_bird_price_inr: number;
  regular_price_inr: number;
  early_bird_price_usd: number;
  regular_price_usd: number;
  usd_to_inr_rate: number;
  updated_at: string;
}

// Week 2 Types (Talent & Performance)
export interface SourcingRoiRow {
  id: string;
  role: string;
  location: string;
  channel: string;
  reqs: number;
  qualified: number;
  hires: number;
  channelCost: number; // Stored in base currency or base USD/INR
  timeToFillDays: number;
  qualityScore: number; // 1.0 - 5.0
  notes: string;
}

export interface ChannelMixRow {
  id: string;
  channel: string;
  pctApplications: number;
  pctHires: number;
  avgCostPerHire: number;
  avgTimeToFill: number;
  qualityIndex: number;
  decision: 'Increase' | 'Maintain' | 'Reduce';
}

export interface CalibrationRow {
  id: string;
  employee: string;
  roleLevel: string;
  manager: string;
  selfRating: number;
  mgrRating: number;
  calibratedRating: number;
  rationale: string;
  segment: 'Core' | 'Critical' | 'Growth' | 'At Risk';
  keyActions: string;
}

export interface RatingDistRow {
  id: string;
  orgUnit: string;
  headcount: number;
  pctExceeds: number;
  pctMeets: number;
  pctBelow: number;
  variance: string;
  deiChecks: string;
  followUp: string;
}

export interface CompaRatioRow {
  id: string;
  employee: string;
  title: string;
  gradeLevel: string;
  location: string;
  salaryMin: number;
  salaryMid: number;
  salaryMax: number;
  baseSalary: number;
  riskNotes: string;
  action: string;
}

export interface MarketBenchmarkRow {
  id: string;
  jobFamily: string;
  source: string;
  geoLevel: string;
  marketP50: number;
  internalAvgBase: number;
  payPosition: string;
  recommendation: string;
}

export interface TalentLeader {
  id: string;
  name: string;
  title: string;
  department: string;
  box: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  retentionRisk: 'Low' | 'Medium' | 'High';
  successionReadiness: 'Ready Now' | '1-2 Years' | '3+ Years' | 'Specialist Track';
  notes: string;
}

export interface SuccessionSlateRow {
  id: string;
  criticalRole: string;
  incumbent: string;
  readyNow: string;
  ready1to2Years: string;
  ready3to5Years: string;
  riskOfLoss: 'Low' | 'Medium' | 'High';
  successionRisk: 'Low' | 'Medium' | 'High';
  keyActions: string;
}

export interface OnboardingPlanRow {
  id: string;
  phase: string;
  focus: string;
  owner: string;
  activities: string;
  criteria: string;
  status: 'Completed' | 'In Progress' | 'Upcoming' | 'Pending Review';
}

export interface OnboardingMetricsRow {
  id: string;
  cohort: string;
  newHires: number;
  retention30Day: number; // percentage
  retention90Day: number; // percentage
  timeToProductivity: number; // days
  onboardingNps: number;
  topThemes: string;
  topGaps: string;
}

// Week 1 Types (Foundations)
export interface StrategicAlignmentRow {
  id: string;
  businessPriority: string;
  businessMetric: string;
  peopleObjective: string;
  hrbpInitiative: string;
  targetTimeline: string;
  leadOwner: string;
  status: 'On Track' | 'At Risk' | 'Delivered' | 'Scoping';
}

export interface WorkforcePlanningRow {
  id: string;
  department: string;
  currentFte: number;
  targetFte: number;
  plannedHires: number;
  attritionForecast: number;
  netGap: number;
  criticalSkillNeeded: string;
  contingencyStrategy: string;
}

export interface OrgDesignRow {
  id: string;
  team: string;
  headcount: number;
  currentSpanOfControl: string;
  targetSpan: string;
  managementLayers: number;
  frictionPoint: string;
  restructureProposal: string;
}

export interface EmployeeRelationsRow {
  id: string;
  caseId: string;
  businessUnit: string;
  category: 'Performance' | 'Policy/Conduct' | 'Grievance' | 'Conflict' | 'Accommodation';
  riskSeverity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'Under Investigation' | 'Remediation' | 'Closed';
  dateOpened: string;
  resolutionStrategy: string;
}

export interface PeopleScorecardRow {
  id: string;
  pillar: string;
  metric: string;
  q1Actual: string;
  targetBenchmark: string;
  trend: 'Positive' | 'Neutral' | 'Concern';
  actionableInsight: string;
}

// ==========================================
// Week 3 Types (Employee Relations & Culture)
// ==========================================

export interface ERCase {
  id: string;
  caseId: string;
  employeeName: string;
  type: 'Harassment' | 'Discipline' | 'Grievance' | 'Attendance' | 'POSH';
  severity: 'Low' | 'Med' | 'High' | 'Critical';
  status: 'Open' | 'Investigating' | 'Resolved' | 'Closed';
  investigator: string;
  filedDate: string;
  resolvedDate: string;
  outcome: string;
  legalRisk: 'Yes' | 'No';
}

export interface InvestigationChecklistPhase {
  id: string;
  phaseNumber: number;
  phaseName: string;
  description: string;
  owner: string;
  deadline: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  completed: boolean;
}

export interface InvestigationWitnessLog {
  id: string;
  witnessName: string;
  role: string;
  date: string;
  keyStatements: string;
  credibility: number; // 1-5
  followUpNeeded: string;
}

export interface DEIScorecard {
  id: string;
  dimension: string; // Gender, Caste-Category, Disability, Age, LGBTQ+, Religion
  representationPct: number;
  hiringRatePct: number;
  promotionRatePct: number;
  attritionRatePct: number;
  payGapPct: number;
}

export interface PayEquityAudit {
  id: string;
  role: string;
  gender: string;
  avgBaseSalaryINR: number;
  marketMidINR: number;
  actionRequired: string;
}

export interface PulseSurveyQuestion {
  id: string;
  question: string;
  category: string;
  avgRating: number; // 1-5
  responseCount: number;
}

export interface EngagementActionPlan {
  id: string;
  driver: string;
  currentScore: number;
  trend: 'up' | 'down' | 'flat';
  priority: 'P1' | 'P2' | 'P3';
  action: string;
  owner: string;
  deadline: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
}

export interface CultureDimensionItem {
  id: string;
  dimension: 'Purpose' | 'Autonomy' | 'Growth' | 'Recognition' | 'Belonging' | 'Wellbeing';
  description: string;
  currentState: number; // 1-10
  desiredState: number; // 1-10
  actionItems: string;
}

export interface EVPStatement {
  company: string;
  uniqueValue: string;
  targetAudience: string;
  aspiration: string;
  competitors: string;
  competitorWeakness: string;
}

// ==========================================
// Week 4 Types (Analytics, Strategy & Capstone)
// ==========================================

export interface HRMetricItem {
  id: string;
  metric: string;
  currentValueDisplay: string;
  currentNumericINR?: number;
  targetDisplay: string;
  trend: 'up' | 'down' | 'flat';
  status: 'On Track' | 'At Risk' | 'Critical';
  category: 'Financial' | 'Talent' | 'Operations';
}

export interface HRMetricChartData {
  month: string;
  attritionPct: number;
  costPerHireINR: number;
  revenuePerEmpINR: number;
}

export interface StakeholderMapItem {
  id: string;
  name: string;
  role: string;
  influence: 'High' | 'Med' | 'Low';
  impact: 'High' | 'Med' | 'Low';
  sentiment: 'Champion' | 'Supporter' | 'Neutral' | 'Resistor' | 'Blocker';
  engagementStrategy: string;
  lastContactDate: string;
}

export interface ChangeReadinessQuestion {
  id: string;
  question: string;
  category: string;
  score: number; // 1-5
}

export interface BusinessCaseOption {
  id: string;
  label: string; // e.g. "Option A", "Option B", "Option C"
  description: string;
  costINR: number;
  benefitINR: number;
  risk: string;
}

export interface BusinessCase {
  problemStatement: string;
  options: BusinessCaseOption[];
  recommendation: string;
  approvalStatus: 'Draft' | 'Submitted' | 'Approved' | 'Rejected';
}

export interface InfluenceInterestGridItem {
  id: string;
  name: string;
  role: string;
  quadrant: 'manage-closely' | 'keep-satisfied' | 'keep-informed' | 'monitor';
}

export interface MeetingCadenceItem {
  id: string;
  stakeholder: string;
  frequency: 'Weekly' | 'Biweekly' | 'Monthly' | 'Quarterly';
  format: '1:1' | 'Team' | 'Email' | 'Report';
  keyMetricsToShare: string;
  lastMeetingDate: string;
  nextMeetingDate: string;
}

// Convenient Aliases matching specifications
export type InvestigationPhase = InvestigationChecklistPhase;
export type DEIMetric = DEIScorecard;
export type EngagementQuestion = PulseSurveyQuestion;
export type CultureDimension = CultureDimensionItem;
export type HRMetric = HRMetricItem;
export type Stakeholder = StakeholderMapItem;

// Certificate Authority Types
export type CertificateStatus = 'active' | 'revoked';

export interface Certificate {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  serial_number: string; // PROHR-YYYY-NNNN
  verify_hash: string;
  issued_at: string;
  exam_score: number;
  status: CertificateStatus;
  revoked_at?: string | null;
  revoked_reason?: string | null;
  pdf_url?: string | null;
}

export interface CertificateAuditLog {
  id: string;
  certificate_id: string;
  action: 'issued' | 'revoked' | 'verified';
  performed_by?: string | null;
  performed_at: string;
  details?: string | null;
}

export interface CertificateEligibility {
  eligible: boolean;
  daysCompleted: number;
  totalDays: 30;
  examPassed: boolean;
  examScore: number | null;
}

// User Progress & Final Exam Storage (Part B)
export interface UserProgress {
  id?: string;
  user_email: string;
  day_number: number;
  completed: boolean;
  completed_at?: string | null;
  exam_score?: number | null;
  exam_passed?: boolean;
  updated_at?: string;
}

export interface FinalExamResult {
  id?: string;
  user_email: string;
  score: number;
  passed: boolean;
  submitted_at: string;
  updated_at?: string;
}


