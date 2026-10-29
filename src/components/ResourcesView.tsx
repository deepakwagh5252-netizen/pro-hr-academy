import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  Search,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookCheck,
  Bookmark,
  Layers,
  CheckCircle2,
  FileSpreadsheet,
  Presentation,
  Copy,
  Check,
  FileText,
} from 'lucide-react';
import { saveAs } from 'file-saver';
import { EXECUTIVE_DECKS, ExecutiveDeck } from '../data/presentationTemplates';

interface TemplateItem {
  id: string;
  number: number;
  title: string;
  week: string;
  weekBadge: string;
  description: string;
  fileType: 'CSV';
  headers: string[];
  rows: (string | number)[][];
}

interface GlossaryItem {
  id: number;
  term: string;
  definition: string;
}

interface ReadingItem {
  title: string;
  author: string;
  description: string;
  link: string;
}

// 20 TEMPLATES WITH REAL COLUMN HEADERS & 2-3 SAMPLE ROWS EACH
const TEMPLATES_LIST: TemplateItem[] = [
  // --- WEEK 1 ---
  {
    id: 'tpl-1',
    number: 1,
    title: 'OKR Tracker',
    week: 'Week 1',
    weekBadge: 'Week 1',
    description: 'Track strategic business objectives and quantifiable key results aligned with organizational priorities.',
    fileType: 'CSV',
    headers: ['Objective', 'Key Result', 'Target', 'Current', 'Status', 'Owner'],
    rows: [
      ['Scale Cloud Engineering Capacity', 'Hire 12 Senior Cloud Architects', '12 hires', '9 hires', 'On Track', 'Deepak Wagh'],
      ['Improve Tech Talent Retention', 'Reduce voluntary regretted attrition below 10%', '< 10%', '8.4%', 'Achieved', 'Pooja Iyer'],
      ['Accelerate Time-to-Productivity', 'Cut 90-day ramp time from 45 to 30 days', '30 days', '34 days', 'At Risk', 'Arjun Sharma'],
    ],
  },
  {
    id: 'tpl-2',
    number: 2,
    title: 'Workforce Planning Sheet',
    week: 'Week 1',
    weekBadge: 'Week 1',
    description: 'Headcount forecasting model comparing current staff vs. targets, vacancy gaps, and hiring schedules.',
    fileType: 'CSV',
    headers: ['Department', 'Current HC', 'Target HC', 'Gap', 'Critical Roles', 'Timeline'],
    rows: [
      ['Cloud Engineering', 45, 58, 13, 'Principal Architect, DevOps Lead', 'Q2 2026'],
      ['Product Management', 18, 24, 6, 'Staff Technical PM, Group PM', 'Q3 2026'],
      ['Enterprise Sales', 32, 40, 8, 'Strategic Account Director', 'Q2 2026'],
    ],
  },
  {
    id: 'tpl-3',
    number: 3,
    title: 'Org Design Calculator',
    week: 'Week 1',
    weekBadge: 'Week 1',
    description: 'Managerial span of control analyzer tracking direct report ratios, managerial levels, and de-layering.',
    fileType: 'CSV',
    headers: ['Manager', 'Direct Reports', 'Span Ratio', 'Level', 'Recommendation'],
    rows: [
      ['Vikram Mehta (VP Engineering)', 9, '1:9', 'L2 (Executive)', 'Maintain optimal managerial span'],
      ['Rhea Sengupta (Director Product)', 3, '1:3', 'L3 (Director)', 'De-layer or expand direct report scope to 6-8'],
      ['Amitabh Joshi (QA Manager)', 14, '1:14', 'L4 (Manager)', 'Split team; introduce Squad Lead to prevent burnout'],
    ],
  },
  {
    id: 'tpl-4',
    number: 4,
    title: 'ER Case Log',
    week: 'Week 1',
    weekBadge: 'Week 1',
    description: 'Operational incident register logging case classifications, severity ratings, investigators, and resolutions.',
    fileType: 'CSV',
    headers: ['Case ID', 'Employee', 'Type', 'Severity', 'Status', 'Investigator', 'Filed Date', 'Outcome'],
    rows: [
      ['ER-2026-001', 'Karan Malhotra', 'Performance Disciplinary', 'Medium', 'Closed', 'Pooja Iyer', '2026-01-12', 'Formal PIP Completed'],
      ['ER-2026-004', 'Sneha Roy', 'Interpersonal Grievance', 'Low', 'Resolved', 'Deepak Wagh', '2026-02-03', 'Mediation Agreed'],
      ['ER-2026-009', 'Anand Pillai', 'POSH Misconduct Allegation', 'High', 'Under Investigation', 'IC Committee', '2026-03-15', 'Pending Final Hearing'],
    ],
  },
  {
    id: 'tpl-5',
    number: 5,
    title: 'People Analytics Scorecard',
    week: 'Week 1',
    weekBadge: 'Week 1',
    description: 'Executive human capital KPI scorecard tracking headcount velocity, retention, and strategic actions.',
    fileType: 'CSV',
    headers: ['Metric', 'Current', 'Target', 'Trend', 'Status', 'Action'],
    rows: [
      ['Annualized Attrition Rate', '11.4%', '< 12.0%', 'Decreasing', 'Green', 'Continue stay interviews in Tech units'],
      ['Average Time-to-Fill', '42 Days', '38 Days', 'Stable', 'Amber', 'Expand direct sourcing on LinkedIn'],
      ['Offer Acceptance Rate', '88.5%', '> 85.0%', 'Increasing', 'Green', 'Maintain competitive compensation benchmarking'],
    ],
  },

  // --- WEEK 2 ---
  {
    id: 'tpl-6',
    number: 6,
    title: 'Sourcing Mix ROI Tracker',
    week: 'Week 2',
    weekBadge: 'Week 2',
    description: 'Recruiting channel comparison analyzing applications, hires, channel expenditure, and cost per hire.',
    fileType: 'CSV',
    headers: ['Role', 'Channel', 'Reqs', 'Candidates', 'Hires', 'Cost', 'Cost Per Hire', 'Time to Fill', 'Quality'],
    rows: [
      ['Staff Backend Engineer', 'Internal Referral', 4, 18, 3, 150000, 50000, 28, '4.8 / 5.0'],
      ['Lead DevOps Specialist', 'External Agency', 2, 12, 2, 360000, 180000, 54, '4.1 / 5.0'],
      ['Senior Frontend Dev', 'LinkedIn Recruiter', 6, 65, 4, 220000, 55000, 36, '4.4 / 5.0'],
    ],
  },
  {
    id: 'tpl-7',
    number: 7,
    title: 'Calibration Session Planner',
    week: 'Week 2',
    weekBadge: 'Week 2',
    description: 'Facilitator matrix aligning self and manager appraisal ratings into calibrated ratings with evidence.',
    fileType: 'CSV',
    headers: ['Employee', 'Role', 'Self Rating', 'Manager Rating', 'Calibrated Rating', 'Rationale', 'Segment'],
    rows: [
      ['Aditi Sharma', 'Senior Data Scientist', 4, 4, 5, 'Led GenAI prototype delivering INR 2 Cr ARR', 'Critical'],
      ['Rahul Deshmukh', 'Engineering Lead', 4, 4, 4, 'Consistent sprint delivery; strong team mentorship', 'Core'],
      ['Neha Gupta', 'Associate Product Manager', 3, 2, 2, 'Missed Q1 release milestones; needs coaching', 'Growth'],
    ],
  },
  {
    id: 'tpl-8',
    number: 8,
    title: 'Compa-Ratio Tracker',
    week: 'Week 2',
    weekBadge: 'Week 2',
    description: 'Salary benchmark analyzer evaluating employee base pay against market midpoint and quartile range position.',
    fileType: 'CSV',
    headers: ['Employee', 'Title', 'Grade', 'Min', 'Mid', 'Max', 'Base', 'Compa-Ratio', 'Range Position', 'Action'],
    rows: [
      ['Rohan Varma', 'Senior Software Engineer', 'G5', 1800000, 2200000, 2600000, 1950000, 0.89, 'Lower Quartile', 'Budget +12% merit equity correction'],
      ['Pooja Kulkarni', 'Principal Architect', 'G7', 3200000, 3800000, 4400000, 3850000, 1.01, 'Midpoint Parity', 'Maintain current compensation track'],
      ['Sameer Nair', 'HRBP Lead', 'G6', 2400000, 2800000, 3200000, 3100000, 1.11, 'Upper Quartile', 'Cap cash hike; award retention RSUs'],
    ],
  },
  {
    id: 'tpl-9',
    number: 9,
    title: '9-Box Grid Data',
    week: 'Week 2',
    weekBadge: 'Week 2',
    description: 'Talent matrix plotting performance vs. potential to determine succession readiness, flight risk, and retention.',
    fileType: 'CSV',
    headers: ['Employee', 'Performance', 'Potential', 'Box Number', 'Readiness', 'Risk', 'Actions'],
    rows: [
      ['Deepak Wagh', 'High (3)', 'High (3)', 'Box 9 (Star)', 'Ready Now', 'Low', 'Fast-track for Business Unit VP succession'],
      ['Ananya Sen', 'High (3)', 'Medium (2)', 'Box 6 (High Performer)', 'Ready in 1 Year', 'Medium', 'Expand cross-functional leadership remit'],
      ['Vivek Patil', 'Low (1)', 'Low (1)', 'Box 1 (Underperformer)', 'Not Ready', 'High', 'Initiate 60-day structured performance improvement plan'],
    ],
  },
  {
    id: 'tpl-10',
    number: 10,
    title: '90-Day Onboarding Plan',
    week: 'Week 2',
    weekBadge: 'Week 2',
    description: 'Structured roadmap detailing milestone activities, executive owners, and success criteria for new hires.',
    fileType: 'CSV',
    headers: ['Phase', 'Focus', 'Owner', 'Activities', 'Success Criteria', 'Status'],
    rows: [
      ['Day 1 - 30', 'Cultural & Business Immersion', 'Manager & HRBP', '1:1s with 12 stakeholders, tool access, culture canvas', 'First 30-day alignment check passed', 'Completed'],
      ['Day 31 - 60', 'First Deliverable & Team Shadowing', 'Mentor & Employee', 'Co-author departmental OKR document, shadow client review', 'Deliverable approved by VP', 'In Progress'],
      ['Day 61 - 90', 'Autonomous Ownership', 'Direct Manager', 'Lead quarterly capacity forecast, present strategy to CXO', '90-day retention confirmation signed', 'Scheduled'],
    ],
  },

  // --- WEEK 3 ---
  {
    id: 'tpl-11',
    number: 11,
    title: 'ER Case Tracker',
    week: 'Week 3',
    weekBadge: 'Week 3',
    description: 'End-to-end employee relations dispute tracker evaluating investigation timelines, legal risks, and findings.',
    fileType: 'CSV',
    headers: ['Case ID', 'Employee', 'Type', 'Severity', 'Status', 'Investigator', 'Filed', 'Resolved', 'Outcome', 'Legal Risk'],
    rows: [
      ['ER-2026-101', 'Vikram Solanki', 'Workplace Harassment', 'High', 'Closed', 'Deepak Wagh', '2026-01-10', '2026-01-28', 'Written Warning Issued', 'Low'],
      ['ER-2026-102', 'Geeta Raman', 'Wage Dispute', 'Medium', 'Resolved', 'Legal Counsel', '2026-02-04', '2026-02-19', 'Payroll Adjustment Credited', 'None'],
      ['ER-2026-103', 'Manish Rao', 'Breach of Confidentiality', 'Critical', 'Under Inquiry', 'ICC Panel', '2026-03-01', 'Pending', 'Evidence Review in Progress', 'Medium'],
    ],
  },
  {
    id: 'tpl-12',
    number: 12,
    title: 'Investigation Checklist',
    week: 'Week 3',
    weekBadge: 'Week 3',
    description: '7-phase procedural checklist upholding natural justice, witness log verification, and evidence governance.',
    fileType: 'CSV',
    headers: ['Phase', 'Task', 'Owner', 'Deadline', 'Status', 'Notes'],
    rows: [
      ['Phase 1: Intake', 'Issue notice to respondent with specific charges', 'Lead Investigator', 'Day 3', 'Completed', 'Charge-sheet served securely via formal email'],
      ['Phase 2: Fact Finding', 'Conduct recorded witness interviews under Natural Justice', 'Inquiry Officer', 'Day 10', 'In Progress', '3 of 5 key witnesses deposed'],
      ['Phase 3: Reporting', 'Submit final findings and sanction recommendation', 'Inquiry Committee', 'Day 21', 'Pending', 'Drafting evidentiary synthesis'],
    ],
  },
  {
    id: 'tpl-13',
    number: 13,
    title: 'DEI Scorecard',
    week: 'Week 3',
    weekBadge: 'Week 3',
    description: 'Demographic equity audit evaluating gender and diversity representation, promotion velocity, and pay parity.',
    fileType: 'CSV',
    headers: ['Dimension', 'Representation %', 'Hiring %', 'Promotion %', 'Attrition %', 'Pay Gap %'],
    rows: [
      ['Female Representation - Tech', '28.4%', '34.0%', '30.5%', '10.2%', '4.2% Gap'],
      ['Female Representation - Leadership', '22.0%', '26.0%', '25.0%', '8.5%', '6.1% Gap'],
      ['Underrepresented Groups', '14.5%', '18.0%', '15.0%', '11.0%', '2.8% Gap'],
    ],
  },
  {
    id: 'tpl-14',
    number: 14,
    title: 'Pulse Survey Builder',
    week: 'Week 3',
    weekBadge: 'Week 3',
    description: 'Engagement diagnostic questionnaire computing Likert averages, promoter percentages, and Net Promoter Scores.',
    fileType: 'CSV',
    headers: ['Question', 'Category', 'Avg Score', 'Promoters %', 'Detractors %', 'eNPS'],
    rows: [
      ['I have clear understanding of how my goals support company mission', 'Strategic Alignment', '4.4 / 5.0', '72%', '8%', '+64'],
      ['My manager provides actionable and fair constructive feedback', 'Management Effectiveness', '4.1 / 5.0', '64%', '14%', '+50'],
      ['I would enthusiastically recommend this company as a great workplace', 'Advocacy & eNPS', '3.9 / 5.0', '55%', '18%', '+37'],
    ],
  },
  {
    id: 'tpl-15',
    number: 15,
    title: 'Culture Canvas',
    week: 'Week 3',
    weekBadge: 'Week 3',
    description: 'Organizational culture framework identifying baseline behaviors, target culture, and transformation levers.',
    fileType: 'CSV',
    headers: ['Dimension', 'Current State', 'Desired State', 'Gap', 'Action Items'],
    rows: [
      ['Psychological Safety', 'Reluctance to challenge VP decisions in open forums', 'Blameless post-mortems and constructive dissent encouraged', 'High fear of failure', 'Institute blameless retrospectives across tech squads'],
      ['Autonomy & Ownership', '3 levels of sign-off required for customer concessions', 'Frontline teams authorized up to INR 50,000 discretion', 'Decision velocity lag', 'Publish updated Delegated Authority Matrix'],
      ['Recognition & EVP', 'Ad-hoc manager shout-outs without clear criteria', 'Transparent peer-voted quarterly impact awards', 'Inconsistent recognition', 'Launch peer spot-bonus recognition program'],
    ],
  },

  // --- WEEK 4 ---
  {
    id: 'tpl-16',
    number: 16,
    title: 'HR Metrics Dashboard',
    week: 'Week 4',
    weekBadge: 'Week 4',
    description: 'Executive analytics dashboard consolidating productivity, regretted turnover, and strategic talent metrics.',
    fileType: 'CSV',
    headers: ['Metric', 'Current', 'Target', 'Trend', 'Status', 'Owner'],
    rows: [
      ['Revenue Per Employee', 'INR 38,50,000', 'INR 42,00,000', 'Upward', 'Amber', 'Head of Finance & HRBP'],
      ['Regretted Tech Attrition', '6.8%', '< 8.0%', 'Stable', 'Green', 'HRBP Director'],
      ['Internal Mobility Rate', '34.0%', '> 30.0%', 'Upward', 'Green', 'Talent Acquisition Lead'],
    ],
  },
  {
    id: 'tpl-17',
    number: 17,
    title: 'Stakeholder Map',
    week: 'Week 4',
    weekBadge: 'Week 4',
    description: 'Power vs. interest stakeholder matrix categorizing business executive sentiment and engagement cadences.',
    fileType: 'CSV',
    headers: ['Stakeholder', 'Role', 'Influence', 'Impact', 'Sentiment', 'Strategy'],
    rows: [
      ['Arun Bansal', 'Chief Financial Officer', 'High', 'High', 'Supportive', 'Bi-weekly headcount ROI and budget variance briefings'],
      ['Divya Nair', 'VP of Product', 'High', 'High', 'Neutral', 'Demonstrate product manager competency matrix mapping'],
      ['Sanjay Mitra', 'Director Customer Success', 'Medium', 'Medium', 'Advocate', 'Co-sponsor frontline customer support retention pilot'],
    ],
  },
  {
    id: 'tpl-18',
    number: 18,
    title: 'Business Case Template',
    week: 'Week 4',
    weekBadge: 'Week 4',
    description: 'C-suite investment proposal model calculating payback period, cost-benefit ratios, and ROI percentages.',
    fileType: 'CSV',
    headers: ['Problem', 'Option', 'Cost INR', 'Benefit INR', 'ROI %', 'Risk', 'Recommendation'],
    rows: [
      ['High attrition among mid-level data engineers', 'Implement retention bonus & tech skill stipend', 1800000, 5400000, '200%', 'Precedent across teams', 'Approve Option A for top 15 critical performers'],
      ['Excessive agency spend for tech recruiting', 'Build in-house talent sourcing engine & CRM', 2400000, 6800000, '183%', 'Slower initial ramp', 'Proceed with hiring 2 dedicated sourcers'],
      ['Manual HR workflows delaying manager onboarding', 'Deploy automated self-serve workflows', 1200000, 3200000, '167%', 'Adoption resistance', 'Deploy with mandatory manager enablement webinars'],
    ],
  },
  {
    id: 'tpl-19',
    number: 19,
    title: 'Meeting Cadence Planner',
    week: 'Week 4',
    weekBadge: 'Week 4',
    description: 'Governance cadence schedule aligning strategic partner touchpoints, discussion agendas, and dates.',
    fileType: 'CSV',
    headers: ['Stakeholder', 'Frequency', 'Format', 'Metrics', 'Last Meeting', 'Next Meeting'],
    rows: [
      ['Business Unit Head (SVP)', 'Bi-Weekly', '1:1 In-Person', 'Headcount Gap, Attrition, HiPo Retention', '2026-03-24', '2026-04-07'],
      ['Engineering Management Team', 'Monthly', 'Working Session', 'Span of Control, Compa-Ratio, PIP Status', '2026-03-15', '2026-04-15'],
      ['Employee Relations Committee', 'Weekly', 'Standup', 'Active Cases, POSH Inquiries, Legal Risk', '2026-04-01', '2026-04-08'],
    ],
  },
  {
    id: 'tpl-20',
    number: 20,
    title: 'HRBP Playbook Summary',
    week: 'Week 4',
    weekBadge: 'Week 4',
    description: 'Master 20-day capability milestone compendium mapping operational topics to deliverable outputs.',
    fileType: 'CSV',
    headers: ['Week', 'Day', 'Topic', 'Status', 'Key Output'],
    rows: [
      ['Week 1', 'Day 1', 'Strategic Alignment & Business Acumen', 'Completed', 'Executive OKR Cascading Framework'],
      ['Week 2', 'Day 8', 'Compensation Benchmarking & Compa-Ratio', 'Completed', 'Market Benchmark & Parity Action Plan'],
      ['Week 4', 'Day 18', 'Strategic Business Case & Financial Pitch', 'Completed', 'Approved Executive Talent Investment Proposal'],
    ],
  },
];

// 20 REAL GLOSSARY DEFINITIONS
const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    id: 1,
    term: 'Compa-Ratio',
    definition: 'Employee salary divided by market midpoint. 1.0 = at market. Below 0.90 = underpaid risk. Above 1.10 = overpaid.',
  },
  {
    id: 2,
    term: 'eNPS (Employee Net Promoter Score)',
    definition: '% Promoters minus % Detractors. Measures employee loyalty. Scale: -100 to +100.',
  },
  {
    id: 3,
    term: '9-Box Grid',
    definition: 'Talent assessment tool plotting Performance (x-axis) vs Potential (y-axis) to identify top talent, core contributors, and at-risk employees.',
  },
  {
    id: 4,
    term: 'Calibration',
    definition: 'Process where managers meet to align performance ratings across teams, reducing bias and ensuring consistency.',
  },
  {
    id: 5,
    term: 'Span of Control',
    definition: 'Number of direct reports per manager. Best practice: 1:7 to 1:8 for knowledge workers.',
  },
  {
    id: 6,
    term: 'Attrition Rate',
    definition: '% of employees leaving in a period. Formula: (Exits ÷ Avg Headcount) × 100.',
  },
  {
    id: 7,
    term: 'Time to Fill',
    definition: 'Days from job requisition approval to offer acceptance.',
  },
  {
    id: 8,
    term: 'Cost per Hire',
    definition: 'Total recruitment cost ÷ number of hires. Includes ads, agency fees, recruiter time.',
  },
  {
    id: 9,
    term: 'Quality of Hire',
    definition: 'Composite score of new hire performance, retention, and cultural fit at 6-12 months.',
  },
  {
    id: 10,
    term: 'Succession Planning',
    definition: 'Identifying and developing internal talent to fill critical leadership roles.',
  },
  {
    id: 11,
    term: 'Pay Equity Audit',
    definition: 'Analysis comparing compensation across gender, caste, age to identify unjustified pay gaps.',
  },
  {
    id: 12,
    term: 'POSH Act',
    definition: 'Prevention of Sexual Harassment at Workplace Act, 2013 (India). Mandates ICC, 90-day inquiry.',
  },
  {
    id: 13,
    term: 'Natural Justice',
    definition: 'Legal principle: (1) No one judges their own case, (2) Right to be heard before action.',
  },
  {
    id: 14,
    term: 'EVP (Employee Value Proposition)',
    definition: 'The unique set of benefits, culture, and growth an employer offers in exchange for employee skills.',
  },
  {
    id: 15,
    term: 'HiPo (High Potential)',
    definition: 'Employee identified as having ability, aspiration, and engagement for senior leadership.',
  },
  {
    id: 16,
    term: 'OKR (Objectives & Key Results)',
    definition: 'Goal-setting framework. Objective = what to achieve. Key Result = measurable outcome.',
  },
  {
    id: 17,
    term: 'Pulse Survey',
    definition: 'Short, frequent employee survey (5-10 questions) measuring engagement in real-time.',
  },
  {
    id: 18,
    term: 'Revenue per Employee',
    definition: 'Total revenue ÷ total headcount. Measures workforce productivity.',
  },
  {
    id: 19,
    term: 'Internal Mobility Rate',
    definition: '% of open roles filled by internal candidates. Higher = better retention and development.',
  },
  {
    id: 20,
    term: 'Change Readiness',
    definition: 'Assessment of organizational capacity to absorb and sustain a transformation initiative.',
  },
];

// 5 RECOMMENDED READINGS WITH REAL EXTERNAL LINKS
const RECOMMENDED_READINGS: ReadingItem[] = [
  {
    title: 'HR from the Outside In',
    author: 'Dave Ulrich',
    description: 'Six core competencies required to transform Human Resources into an outside-in commercial driver for customers and investors.',
    link: 'https://www.amazon.com/dp/0071802681',
  },
  {
    title: 'Work Rules!',
    author: 'Laszlo Bock',
    description: 'Actionable blueprints on data-driven hiring, calibration, freedom-centric culture, and stripping arbitrary manager power.',
    link: 'https://www.amazon.com/dp/1455554790',
  },
  {
    title: 'The HR Scorecard',
    author: 'Becker, Huselid, Ulrich',
    description: 'Proven methodology for linking people strategy and workforce deliverables directly to financial bottom-line performance.',
    link: 'https://www.amazon.com/dp/1578511321',
  },
  {
    title: 'SHRM Competency Model',
    author: 'SHRM Research',
    description: 'The global standard framework detailing behavioral competencies and technical HR knowledge for strategic partners.',
    link: 'https://www.shrm.org/resourcesandtools/hr-topics/behavioral-competencies/pages/shrm-competency-model.aspx',
  },
  {
    title: 'AIHR People Analytics Certificate',
    author: 'Academy to Innovate HR',
    description: 'Comprehensive digital training programs and toolkits for people analytics, metrics reporting, and workforce modeling.',
    link: 'https://www.aihr.com/academy/people-analytics/',
  },
];

export const ResourcesView: React.FC = () => {
  const [activeWeekFilter, setActiveWeekFilter] = useState<string>('all');
  const [glossarySearch, setGlossarySearch] = useState<string>('');
  const [openGlossaryItem, setOpenGlossaryItem] = useState<string | null>(null);
  const [downloadSuccessTitle, setDownloadSuccessTitle] = useState<string | null>(null);

  // Executive Decks state
  const [expandedDeckId, setExpandedDeckId] = useState<string | null>(null);
  const [copiedDeckId, setCopiedDeckId] = useState<string | null>(null);

  const handleCopyOutline = (deck: ExecutiveDeck) => {
    let text = `=================================================================\n`;
    text += `${deck.title.toUpperCase()} (${deck.slideCount} SLIDES)\n`;
    text += `Category: ${deck.category} | Target Audience: ${deck.targetAudience}\n`;
    text += `${deck.description}\n`;
    text += `=================================================================\n\n`;

    deck.slides.forEach((s) => {
      text += `SLIDE ${s.slideNumber}: ${s.slideTitle.toUpperCase()}\n`;
      s.bullets.forEach((b) => {
        text += `  • ${b}\n`;
      });
      text += `\n`;
    });

    navigator.clipboard.writeText(text);
    setCopiedDeckId(deck.id);
    setTimeout(() => {
      setCopiedDeckId(null);
    }, 3000);
  };

  // Generate real CSV content and download
  const handleDownloadCsv = (template: TemplateItem) => {
    // 1. Format headers line
    const headerLine = template.headers
      .map((h) => (h.includes(',') ? `"${h}"` : h))
      .join(',');

    // 2. Format row lines with proper CSV escaping
    const rowLines = template.rows
      .map((row) =>
        row
          .map((cell) => {
            const cellStr = String(cell);
            if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
              return `"${cellStr.replace(/"/g, '""')}"`;
            }
            return cellStr;
          })
          .join(',')
      )
      .join('\n');

    const csvContent = `${headerLine}\n${rowLines}\n`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const filename = `${template.title.replace(/[^a-zA-Z0-9_-]/g, '_')}_Template.csv`;

    saveAs(blob, filename);

    setDownloadSuccessTitle(template.title);
    setTimeout(() => {
      setDownloadSuccessTitle(null);
    }, 3500);
  };

  const toggleGlossary = (term: string) => {
    setOpenGlossaryItem((prev) => (prev === term ? null : term));
  };

  const filteredGlossary = GLOSSARY_TERMS.filter((g) => {
    const q = glossarySearch.toLowerCase().trim();
    if (!q) return true;
    return g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
  });

  const filteredTemplates = TEMPLATES_LIST.filter((tpl) => {
    if (activeWeekFilter === 'all') return true;
    return tpl.week === activeWeekFilter;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>20 Practical Toolkits &amp; Executive Knowledge Base</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            HRBP Templates, Definitions &amp; Literature Library
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Download production-ready CSV templates with authentic headers and benchmark data across all 4 curriculum weeks.
            Master key organizational terminologies and explore seminal literature.
          </p>
        </div>
      </div>

      {/* Download Toast Notification */}
      {downloadSuccessTitle && (
        <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/60 rounded-lg text-emerald-900 dark:text-emerald-200 text-xs flex items-center justify-between shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Downloaded <strong>{downloadSuccessTitle}</strong> as a CSV spreadsheet.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDownloadSuccessTitle(null)}
            className="text-emerald-700 dark:text-emerald-300 hover:underline font-bold text-xs ml-4 cursor-pointer"
          >
            Close
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 0: 📊 EXECUTIVE PRESENTATION TEMPLATES (10 DECKS) */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Presentation className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>📊 Executive Presentation Templates</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              10 CXO slide deck outlines with authentic Indian corporate figures, regulatory citations, and structured briefing slides.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            10 Production Decks
          </span>
        </div>

        {/* 10 Decks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXECUTIVE_DECKS.map((deck) => {
            const isExpanded = expandedDeckId === deck.id;
            const isCopied = copiedDeckId === deck.id;

            return (
              <div
                key={deck.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all overflow-hidden flex flex-col justify-between"
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {deck.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                      {deck.slideCount} Slides
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {deck.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {deck.description}
                    </p>
                  </div>

                  <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                    <strong className="text-slate-700 dark:text-slate-300">Audience:</strong> {deck.targetAudience}
                  </div>

                  {/* Expanded Slide-by-Slide Outline */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs animate-fadeIn">
                      <div className="flex items-center justify-between">
                        <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 text-[10px]">
                          Slide-by-Slide Architecture:
                        </span>
                        <span className="text-[10px] text-indigo-600 font-semibold">
                          {deck.slideCount} of {deck.slideCount} slides detailed
                        </span>
                      </div>

                      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                        {deck.slides.map((s) => (
                          <div
                            key={s.slideNumber}
                            className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1.5"
                          >
                            <h5 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                              <span className="w-4 h-4 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                                {s.slideNumber}
                              </span>
                              <span>{s.slideTitle}</span>
                            </h5>
                            <ul className="space-y-1 pl-5 list-disc text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                              {s.bullets.map((b, idx) => (
                                <li key={idx}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-slate-50/70 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedDeckId(isExpanded ? null : deck.id)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Slide Details' : 'View Slide Outline'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyOutline(deck)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied Outline!' : 'Copy Outline'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: DOWNLOADABLE TEMPLATES (20 CARDS) */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <span>20 Operational HRBP Templates</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Each template includes authentic column structures and pre-populated sample rows ready for CSV download.
            </p>
          </div>

          {/* Week Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {['all', 'Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week) => (
              <button
                key={week}
                type="button"
                onClick={() => setActiveWeekFilter(week)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeWeekFilter === week
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                }`}
              >
                {week === 'all' ? 'All 20 Templates' : week}
              </button>
            ))}
          </div>
        </div>

        {/* 20 Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 dark:hover:border-emerald-500/60 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-4 transition-all hover:shadow-sm group"
            >
              <div className="space-y-2.5">
                {/* Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider font-mono bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {template.weekBadge}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider font-mono bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                    <FileSpreadsheet className="w-3 h-3" />
                    <span>{template.fileType}</span>
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    <span className="text-slate-400 font-mono text-xs">{template.number}.</span>
                    <span>{template.title}</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {template.description}
                  </p>
                </div>

                {/* Columns Preview Tag List */}
                <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Headers ({template.headers.length}):
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {template.headers.slice(0, 4).map((h) => (
                      <span
                        key={h}
                        className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded truncate max-w-[120px]"
                      >
                        {h}
                      </span>
                    ))}
                    {template.headers.length > 4 && (
                      <span className="text-[10px] text-slate-400 self-center">
                        +{template.headers.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Green Download CSV Button */}
              <button
                type="button"
                onClick={() => handleDownloadCsv(template)}
                className="w-full py-2 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-lg shadow-2xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CSV</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: HRBP EXECUTIVE GLOSSARY (20 REAL TERMS) */}
      {/* ========================================================================= */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookCheck className="w-5 h-5 text-indigo-600" />
              <span>HRBP Executive Glossary (20 Terms)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Precise operational definitions and metric formulas for strategic business partnering.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search 20 terms..."
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 dark:text-white focus:outline-blue-600 text-slate-900"
            />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-2">
          {filteredGlossary.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-4 text-center">
              No glossary terms found matching &ldquo;{glossarySearch}&rdquo;.
            </p>
          ) : (
            filteredGlossary.map((item) => {
              const isOpen = openGlossaryItem === item.term;
              return (
                <div
                  key={item.id}
                  className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleGlossary(item.term)}
                    className="w-full p-3.5 text-left bg-slate-50/70 dark:bg-slate-850/60 hover:bg-slate-100/70 dark:hover:bg-slate-800 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 border border-indigo-200 dark:border-indigo-800">
                        {item.id}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {item.term}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs leading-relaxed animate-fadeIn">
                      <p className="text-slate-700 dark:text-slate-300 pl-7 font-medium">
                        {item.definition}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: RECOMMENDED READING LIST (5 REAL RESOURCES) */}
      {/* ========================================================================= */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600" />
            <span>Recommended Reading List</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Authoritative books, certification models, and global toolkits with direct links.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RECOMMENDED_READINGS.map((book) => (
            <div
              key={book.title}
              className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-slate-50/50 dark:bg-slate-850/40 flex flex-col justify-between gap-3 hover:shadow-xs transition-all"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2 py-0.5 rounded">
                  By {book.author}
                </span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                  &ldquo;{book.title}&rdquo;
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {book.description}
                </p>
              </div>

              {/* Blue View Resource Button */}
              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-md transition-colors shadow-2xs"
              >
                <span>View Resource</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
