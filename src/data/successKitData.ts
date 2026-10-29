// Data for HRBP Success Kit

export interface FiveStepProtocol {
  stepNumber: number;
  title: string;
  shortName: string;
  explanation: string;
  example: string;
  iconName: string;
  color: string;
}

export interface DailyRhythmSlot {
  timeBlock: string;
  duration: string;
  label: string;
  description: string;
  deliverable: string;
  badgeColor: string;
}

export interface QuarterPlan {
  quarter: string;
  months: string;
  title: string;
  subtitle: string;
  focus: string;
  keyInitiatives: string[];
  metricsToTrack: string[];
  stakeholderAction: string;
  courseFeatureLink?: {
    label: string;
    description: string;
  };
}

export interface ResumeTemplate {
  id: string;
  level: string;
  experienceRange: string;
  targetRole: string;
  headline: string;
  summary: string;
  competencies: string[];
  experience: {
    role: string;
    company: string;
    duration: string;
    location: string;
    bullets: string[];
  }[];
  education: string;
  certifications: string[];
}

export interface LinkedInHeadlineFormula {
  stage: string;
  formula: string;
  example: string;
  bestFor: string;
}

export interface LinkedInPostTemplate {
  id: string;
  name: string;
  structure: string;
  breakdown: string[];
  fullSample: string;
}

export interface IncidentFile {
  id: number;
  title: string;
  category: string;
  incident: string;
  howHandled: string;
  lesson: string;
  riskLevel: 'High' | 'Medium' | 'Critical';
}

export interface BookBrief {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
  coreThesis: string;
  keyTakeaways: string[];
  howHRBPUsesThis: string;
  quote?: string;
}

// -------------------------------------------------------------
// SUB-SECTION 1: 5-STEP PROTOCOL & DAILY RHYTHM
// -------------------------------------------------------------

export const FIVE_STEP_PROTOCOL: FiveStepProtocol[] = [
  {
    stepNumber: 1,
    title: 'Listen & Diagnose',
    shortName: 'Diagnose First',
    explanation:
      'Begin by conducting structured discovery with the business leader before looking at HR policy. Distinguish the surface-level symptom (e.g., "Engineering is quitting because of salaries") from the systemic root cause (e.g., toxic sprint pressure, arbitrary manager reviews, or lack of architectural ownership).',
    example:
      'VP complained of "talent poaching"; deep-dive 1:1s revealed 80% of exits were under one specific newly promoted engineering manager.',
    iconName: 'Ear',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    stepNumber: 2,
    title: 'Quantify the Impact',
    shortName: 'Quantify in ₹ / Time / Risk',
    explanation:
      'Never propose HR interventions in purely abstract emotional terms. Translate every workforce pathology into financial impact (direct replacement cost, lost customer delivery billable hours, severance liabilities) or enterprise compliance risk.',
    example:
      'Demonstrated that losing 6 mid-level full-stack devs cost ₹48 Lakhs in agency replacement fees and delayed Q3 SaaS release by 7 weeks.',
    iconName: 'Calculator',
    color: 'from-amber-500 to-orange-600',
  },
  {
    stepNumber: 3,
    title: 'Map the Stakeholders',
    shortName: 'Decider / Influencer / Blocker',
    explanation:
      'Identify who actually holds decision rights, who has informal political influence, and who will quietly resist implementation. Align your proposal directly with the Chief Executive or CFO’s primary quarterly scorecard targets.',
    example:
      'CFO was the fiscal blocker on salary band correction until presented with proof that the cost of 12 resignations exceeded the entire correction budget.',
    iconName: 'Users',
    color: 'from-purple-500 to-violet-600',
  },
  {
    stepNumber: 4,
    title: 'Design 2-3 Options',
    shortName: 'Never Bring One Solution',
    explanation:
      'Executives reject binary ultimatums. Present 2 to 3 distinct operational paths illustrating trade-offs across cost, implementation speed, cultural disruption, and legal risk (e.g., Option A: Aggressive restructure; Option B: Phased performance calibration; Option C: Targeted retention bonuses).',
    example:
      'Offered Option A (immediate team restructuring in 30 days) vs. Option B (90-day managerial coaching with skip-level monitoring and clear exit triggers).',
    iconName: 'Sliders',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    stepNumber: 5,
    title: 'Recommend & Own Execution',
    shortName: 'Clear Recommendation & Ownership',
    explanation:
      'Do not sit on the fence as a neutral observer. Give an explicit, reasoned recommendation ("I strongly advise Option B") and commit personal follow-through ownership by setting 30-60-90 day review gates with weekly metric telemetry.',
    example:
      'Committed to personally chairing bi-weekly engineering calibration clinics and delivering a 5% attrition reduction within 6 months.',
    iconName: 'CheckCircle',
    color: 'from-rose-500 to-pink-600',
  },
];

export const DAILY_RHYTHM: DailyRhythmSlot[] = [
  {
    timeBlock: 'Morning Focus',
    duration: '45-60 min',
    label: 'Core Learning & Calibration',
    description:
      'Complete the day’s structured curriculum module: absorb the conceptual framework, work through the real-world business case study, and test yourself on the diagnostic scenario quiz.',
    deliverable: 'Mastery of 1 core HRBP principle & 100% quiz score.',
    badgeColor: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
  },
  {
    timeBlock: 'Afternoon / Field Task',
    duration: '30-45 min',
    label: 'Field Research & Workplace Audit',
    description:
      'Find ONE tangible, live example in your current workplace or broader industry directly matching today’s concept (e.g., check your company’s compa-ratios, audit span of control, inspect a recent attrition exit).',
    deliverable: '1 real-life data point or workplace artifact logged.',
    badgeColor: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  },
  {
    timeBlock: 'End of Day Reflection',
    duration: '10 min',
    label: 'Daily Learning Log Synthesis',
    description:
      'Record your insights in the fillable Daily Learning Log below: document the key concept, the real workplace parallel, the exact KPI you will track, and one tactical action for the week.',
    deliverable: 'Persistent daily entry saved to local repository.',
    badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
  {
    timeBlock: 'Weekly Milestone',
    duration: 'Week-End (1-2 hrs)',
    label: 'Mini-Project & Template Execution',
    description:
      'Consolidate the week’s lessons by downloading and completing that week’s operational spreadsheet template (e.g., Strategic Workforce Plan, Compa-Ratio Parity Audit, or Executive Board Deck Outline).',
    deliverable: 'One boardroom-grade artifact ready for stakeholder review.',
    badgeColor: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  },
];

// -------------------------------------------------------------
// SUB-SECTION 2: YOUR FIRST-YEAR HRBP CAREER PLAN
// -------------------------------------------------------------

export const FIRST_YEAR_ROADMAP: QuarterPlan[] = [
  {
    quarter: 'Q1',
    months: 'Months 1 – 3',
    title: 'Foundation & Commercial Credibility',
    subtitle: 'Shift from "HR person asking questions" to "business colleague who understands money"',
    focus: 'Audit the business unit’s financial drivers, unit economics, and operational bottlenecks.',
    keyInitiatives: [
      'Complete a comprehensive P&L audit of your assigned business unit: revenue lines, margin profile, payroll as % of OpEx, and billable utilization.',
      'Conduct 1:1 commercial discovery meetings with at least 3 critical leaders outside HR (e.g., Head of Engineering, Finance Controller, Sales Director).',
      'Identify 2 "quick-win" operational frictions (e.g., speeding up offer approvals from 8 days to 48 hours; clarifying vague job descriptions for critical open roles).',
      'Initialize your personal HRBP Impact Ledger to track every hour saved and financial loss prevented.',
    ],
    metricsToTrack: [
      'Time-to-fill on top 3 priority roles',
      'Voluntary regretted turnover rate in assigned unit',
      'Hiring manager satisfaction baseline score',
    ],
    stakeholderAction:
      'Host 30-minute introductory listening sessions with zero HR agenda; ask only: "What are your top 3 targets for the year and where is talent slowing you down?"',
    courseFeatureLink: {
      label: 'Impact Ledger',
      description: 'Track monetary and efficiency gains in the Business Impact Lab.',
    },
  },
  {
    quarter: 'Q2',
    months: 'Months 4 – 6',
    title: 'First Quantified Wins & Executive Visibility',
    subtitle: 'Deliver your first financial win and present it in CXO language',
    focus: 'Demonstrate measurable ROI on a targeted people initiative and establish regular business cadences.',
    keyInitiatives: [
      'Deliver your first documented financial or operational win (e.g., compa-ratio correction that stemmed tech departures or direct agency spend reduction).',
      'Build and present your first 3-slide executive update deck ("Achieved / Saved / Will Improve") using the Board Deck Builder.',
      'Volunteer to lead or co-chair one cross-functional steering project (e.g., sales incentive recalibration, engineering career ladder design).',
      'Institute disciplined monthly business-metric 1:1s with your unit VP, discussing capacity forecasting and flight risk rather than routine leave requests.',
    ],
    metricsToTrack: [
      'Quantified cost savings (agency fees saved, overtime reduced)',
      'Quarterly employee Net Promoter Score (eNPS) delta',
      'Key performer retention rate (% of top 20% retained)',
    ],
    stakeholderAction:
      'Present a 10-minute slot at the Business Unit All-Hands sharing data on internal promotions and employee career mobility.',
    courseFeatureLink: {
      label: 'Board Deck Builder',
      description: 'Generate 3-slide C-suite presentations in the Business Impact module.',
    },
  },
  {
    quarter: 'Q3',
    months: 'Months 7 – 9',
    title: 'Strategic Architecture & Stakeholder Expansion',
    subtitle: 'Move from tactical problem solver to organizational architect',
    focus: 'Lead end-to-end strategic initiatives and build a formal dossier for career advancement.',
    keyInitiatives: [
      'Lead a comprehensive 9-Box talent calibration and succession planning cycle across the entire business unit.',
      'Partner closely with Finance and Operations to model next year’s headcount and workforce skill-mix requirements.',
      'Address systemic employee relations or cultural bottlenecks using formal natural justice and investigation protocols.',
      'Establish a personal "Case for Promotion" portfolio documenting baseline vs. after numbers for all your initiatives.',
    ],
    metricsToTrack: [
      'Succession bench depth (% of critical roles with Ready-Now successors)',
      'Internal mobility rate (percentage of open roles filled internally)',
      'Span of control optimization (ratio of managers to individual contributors)',
    ],
    stakeholderAction:
      'Co-author the annual workforce budget with the business unit finance controller for executive board submission.',
    courseFeatureLink: {
      label: 'Frameworks Library',
      description: 'Deploy 9-Box calibrations and Span of Control calculators.',
    },
  },
  {
    quarter: 'Q4',
    months: 'Months 10 – 12',
    title: 'Board-Ready Impact & Promotion Case',
    subtitle: 'Validate your role as an indispensable business partner and secure promotion',
    focus: 'Compile your annual Impact Statement, present executive outcomes, and execute scope expansion.',
    keyInitiatives: [
      'Synthesize your full-year financial and talent impact into a verified Annual HRBP Impact Statement.',
      'Present a comprehensive board-style year-end review deck to the CXO / Board Remuneration Committee.',
      'Initiate a structured promotion and scope expansion dialogue backed by verifiable ₹/time/risk ledger metrics.',
      'Design and mentor an Associate HRBP or People Operations specialist to scale your best practices.',
    ],
    metricsToTrack: [
      'Total annual cost avoided or saved (e.g., ₹1+ Crore in turnover reduction)',
      'Overall business unit revenue/productivity per employee growth',
      'Voluntary attrition reduction vs. company-wide benchmark',
    ],
    stakeholderAction:
      'Hold an annual strategic talent review with the CXO and request formal executive sponsor recommendations.',
    courseFeatureLink: {
      label: 'Executive Impact Statement',
      description: 'Export your certified year-end business partnering portfolio.',
    },
  },
];

// -------------------------------------------------------------
// SUB-SECTION 3: PROFESSIONAL RESUME TOOLKIT
// -------------------------------------------------------------

export const RESUME_GUIDE_POINTS = {
  headlineFormula:
    '[Title] | Driving [X]% Attrition Reduction / ₹[X] Cost Savings / [X] Strategic Projects Led',
  headlineFormulaTips:
    'Never write just "HRBP" or "HR Professional". Always pair your functional title with a concrete commercial outcome, scale of operation, or strategic specialization.',
  summaryAdvice:
    'Lead with commercial business impact, not a list of administrative duties. Mention P&L scale, headcount remit, C-suite business partnering scope, and verified cost savings in the first 3 lines.',
  bulletFormula:
    '[Strong Action Verb] + [What You Implemented] + [Quantified Output / Delta] + [Bottom-Line Business Impact]',
  bulletExamples: [
    {
      verb: 'Engineered',
      text: 'Engineered compa-ratio salary parity model across 340 software engineers, reducing voluntary tech attrition from 21.4% to 12.8% and saving ₹1.45 Cr in recruitment agency fees within 9 months.',
    },
    {
      verb: 'Architected',
      text: 'Architected 9-box talent calibration and succession slate for 42 leadership positions, identifying 14 "Ready-Now" successors and elevating internal promotion rate from 18% to 44%.',
    },
    {
      verb: 'Negotiated',
      text: 'Re-negotiated pan-India staffing vendor contracts and implemented automated sourcing funnel, trimming average time-to-fill from 58 days to 34 days while slashing cost-per-hire by 38%.',
    },
  ],
  competencies: [
    { name: 'Business & Commercial Acumen', desc: 'P&L comprehension, unit economics, EBITDA impact, headcount budgeting.' },
    { name: 'Strategic Talent & Org Design', desc: 'Span of control, de-layering, 9-box calibration, succession planning.' },
    { name: 'Workforce Analytics & Metrics', desc: 'Compa-ratios, retention cohort analysis, eNPS, cost-per-hire modeling.' },
    { name: 'Employee Relations & Compliance', desc: 'Labour Codes, POSH investigations, domestic inquiry, natural justice.' },
    { name: 'Executive Stakeholder Management', desc: 'C-suite partnering, C&B committee briefs, change management.' },
  ],
  formattingRules: [
    'Length: Strictly 1 page for professionals with under 8 years experience; maximum 2 pages for senior executives with 10+ years.',
    'Chronology: Always reverse-chronological; current role must showcase the highest density of quantified metrics.',
    'Privacy & Compliance: Do NOT include photograph, marital status, religion, age, or full home street address.',
    'Typography: Clean, legible font (Plus Jakarta Sans, Inter, Calibri, or Arial) at 10-11pt body, 0.5-0.75 inch margins.',
  ],
};

export const SAMPLE_RESUMES: ResumeTemplate[] = [
  {
    id: 'fresher-hrbp',
    level: 'Associate / Fresher HRBP',
    experienceRange: '0 – 2 Years',
    targetRole: 'Associate HRBP / Junior HRBP / People Partner',
    headline: 'Associate HRBP | Talent Analytics & Onboarding Specialist | Driving 94% 90-Day Retention in Fast-Growth SaaS',
    summary:
      'Data-driven Associate HRBP with 1.8 years of hands-on experience supporting a 220-person Product & Engineering business unit. Leveraged talent analytics, compa-ratio benchmarking, and structured onboarding frameworks to cut early-stage attrition and streamline hiring velocity.',
    competencies: [
      'Strategic Workforce Tracking',
      'Onboarding Experience & 90-Day Retention',
      'Compa-Ratio Data Analysis',
      'HR Metrics & Dashboarding',
      'Grievance Intake & ER Support',
    ],
    experience: [
      {
        role: 'Associate HR Business Partner',
        company: 'CloudMatrix Technologies, Bengaluru',
        duration: 'June 2024 – Present (1.5 Years)',
        location: 'Bengaluru, India',
        bullets: [
          'Partnered directly with 4 Engineering Directors overseeing 180 developers; designed a 30-60-90 day onboarding framework that improved 90-day retention from 81% to 94.2%.',
          'Audited internal compa-ratios across entry and mid-level developer grades, identifying 18 underpaid engineers and proposing budget corrections that eliminated 100% of flight risks.',
          'Built and maintained real-time weekly People Analytics Scorecard tracking time-to-fill, offer dropouts, and eNPS, cutting recruitment reporting latency from 5 days to real-time.',
          'Assisted Lead HRBP in conducting 14 employee grievance sessions and preliminary inquiry documentation under natural justice guidelines.',
        ],
      },
      {
        role: 'Human Resources Management Trainee',
        company: 'NexGen Digital Services, Pune',
        duration: 'Aug 2023 – May 2024 (10 Months)',
        location: 'Pune, India',
        bullets: [
          'Coordinated campus recruitment drives across 8 tier-1 engineering institutions, processing 1,400+ applications and onboarding 65 graduate trainees.',
          'Standardized exit interview protocol and introduced categorized departure analytics, revealing that 42% of junior exits stemmed from unclear promotion benchmarks.',
        ],
      },
    ],
    education: 'MBA in Human Resource Management (First Class) · Symbiosis International University (2023)',
    certifications: [
      'PRO HR — Certified HRBP (Accredited)',
      'SHRM Essentials of Human Resources (2024)',
    ],
  },
  {
    id: 'mid-level-hrbp',
    level: 'Mid-Level HRBP',
    experienceRange: '3 – 6 Years',
    targetRole: 'HR Business Partner / People Strategy Partner',
    headline: 'HRBP | Strategic Partner to Tech & Product (450+ HC) | Cut Regretted Attrition to 9.2% | Saved ₹1.8 Cr via Retention & In-House Sourcing',
    summary:
      'Commercial HR Business Partner with 5 years of progressive experience delivering workforce transformation across technology and fintech enterprises. Proven track record in P&L headcount alignment, compensation calibration, manager enablement, and employee relations governance.',
    competencies: [
      'Strategic Business Partnering',
      'Compa-Ratio & Band Calibration',
      '9-Box Succession Management',
      'Employee Relations & POSH Compliance',
      'Labour Codes Preparedness',
      'Executive Board Decks',
    ],
    experience: [
      {
        role: 'Human Resources Business Partner (Tech & Ops)',
        company: 'FinVantage Solutions, Mumbai',
        duration: 'Jan 2023 – Present (2.5 Years)',
        location: 'Mumbai, India',
        bullets: [
          'Sole strategic partner to Chief Technology Officer and 8 VP/Directors across a 480-person engineering organization with an annual payroll of ₹62 Crores.',
          'Conducted deep-dive compa-ratio and market parity correction for 72 critical software architects, slashing voluntary tech attrition from 22.8% to 9.2% and saving ₹1.8 Crores in agency re-hiring costs.',
          'Facilitated biannual 9-Box talent calibration sessions; established formal succession slates for 24 critical leadership roles, resulting in 38% internal promotion rate in FY25.',
          'Led independent fact-finding in 8 sensitive workplace harassment and disciplinary inquiries upholding natural justice with zero legal challenges.',
          'Piloted managerial span-of-control optimization study, increasing average team ratio from 1:4.2 to 1:7.1, eliminating 11 redundant managerial overhead layers.',
        ],
      },
      {
        role: 'Assistant HRBP / Talent Partner',
        company: 'Apex Global Logistics, Gurugram',
        duration: 'July 2020 – Dec 2022 (2.5 Years)',
        location: 'Gurugram, India',
        bullets: [
          'Managed talent management and ER operations for 300 supply chain professionals across North India fulfillment hubs.',
          'Instituted monthly employee pulse surveys and quarterly stay interviews for top-quartile performers, lifting eNPS score from +14 to +48.',
          'Overhauled employee PIP (Performance Improvement Plan) framework, transitioning 44% of underperformers to acceptable output while compliantly managing non-regretted exits.',
        ],
      },
    ],
    education: 'Master of Human Resource Development (MHRD) · Delhi School of Economics (2020)',
    certifications: [
      'PRO HR — Certified HRBP (Honors)',
      'Certified Compensation & Benefits Professional (Aon Hewitt, 2022)',
    ],
  },
  {
    id: 'senior-lead-hrbp',
    level: 'Senior / Lead HRBP',
    experienceRange: '8+ Years',
    targetRole: 'Senior HRBP / Director People Partnering / Head of HRBP',
    headline: 'Senior HRBP | Enterprise Talent Strategy Leader (1,200+ HC) | ₹4.2 Cr Bottom-Line Impact | Boardroom Compensation & M&A Integration',
    summary:
      'Executive-facing Senior HR Business Partner with 9+ years driving human capital strategy, org restructuring, and executive succession for high-growth global enterprises. Deep expertise in partnering with C-suite leaders to align headcount investments with EBITDA expansion, restructuring underperforming divisions, and managing complex multi-state compliance.',
    competencies: [
      'Enterprise Workforce Planning',
      'C-Suite & Boardroom Advisory',
      'M&A Cultural & Comp Integration',
      'Labour Codes & Regulatory Compliance',
      'Executive Succession & Retention',
      'Total Rewards & Long-Term Incentives',
    ],
    experience: [
      {
        role: 'Lead HR Business Partner (Global Engineering & Product)',
        company: 'OmniGlobal Cloud Systems, Hyderabad',
        duration: 'March 2022 – Present (4 Years)',
        location: 'Hyderabad, India',
        bullets: [
          'Partner with Global President of Product & Engineering across 1,250 engineers in India, Singapore, and Europe managing a ₹180 Cr annualized people budget.',
          'Architected the workforce restructuring and skill-migration roadmap to GenAI, eliminating 85 obsolete manual QA roles and reskilling 220 developers, yielding ₹4.2 Cr in recurring OpEx savings.',
          'Authored quarterly Board Nomination & Remuneration Committee (NRC) slide decks outlining executive retention risks, bench readiness, and gender pay equity audit metrics.',
          'Audited Indian Labour Codes compliance readiness across 4 regional delivery centers, proactively restructuring employee salary structures to adhere to the 50% basic wage ceiling with zero employer liability.',
          'Successfully led HR integration during a $45M cross-border acquisition of an AI analytics startup, retaining 96% of mission-critical engineering leads through targeted retention grants.',
        ],
      },
      {
        role: 'Senior Manager — HR Business Partnering',
        company: 'InfraTech Enterprises, Bengaluru',
        duration: 'April 2018 – Feb 2022 (4 Years)',
        location: 'Bengaluru, India',
        bullets: [
          'Led a high-performing team of 4 HRBPs supporting 800 employees across Enterprise Sales and Professional Services divisions.',
          'Introduced sales incentive redesign and quota calibration in collaboration with CFO, lifting sales representative quota attainment from 52% to 74%.',
          'Resolved 19 complex POSH and disciplinary cases; represented the corporation during labor conciliation hearings before the Labour Commissioner with 100% win rate.',
        ],
      },
    ],
    education: 'Post Graduate Diploma in Management (HR) · XLRI Jamshedpur (2016)',
    certifications: [
      'PRO HR — Certified HRBP (Boardroom Master)',
      'Senior Professional in Human Resources — International (SPHRi, HRCI)',
    ],
  },
];

// -------------------------------------------------------------
// SUB-SECTION 4: LINKEDIN PROFILE BUILDER FOR HRBPS
// -------------------------------------------------------------

export const LINKEDIN_HEADLINES: LinkedInHeadlineFormula[] = [
  {
    stage: 'Transitioning HR Generalist',
    formula: 'HR Generalist → HRBP Transition | Driving Business-Aligned People Strategy | [Industry] | [Key Metric / Impact]',
    example: 'HR Generalist → HRBP Transition | Aligning Talent Strategy with Business EBITDA | SaaS & Tech | Reduced Engineering Attrition by 12%',
    bestFor: 'Professionals moving from operational HR/admin into commercial business partnering.',
  },
  {
    stage: 'Performance & Retention Focused HRBP',
    formula: 'HRBP | Reduced Attrition by [X]% | ₹[X] Cr Cost Impact | Talent Strategy & Workforce Planning | [Target Functions]',
    example: 'HRBP | Reduced Voluntary Attrition by 14% | ₹1.8 Cr Cost Impact | Compa-Ratio Modeling & 9-Box Calibration | Tech & Product',
    bestFor: 'Mid-level HRBPs who have delivered clear financial/turnover outcomes.',
  },
  {
    stage: 'Senior Strategic Partner',
    formula: 'Senior HRBP | Strategic Partner to [Function / CXO] Leadership | Board-Level People Analytics | Org Design & Workforce Strategy',
    example: 'Senior HRBP | Strategic Partner to CTO & Engineering VPs (500+ HC) | Succession Planning & Comp Calibration | Labour Codes Ready',
    bestFor: 'Seasoned HRBPs advising VP/Director/C-level leaders on organizational scale.',
  },
  {
    stage: 'Total Rewards & Analytics Specialist',
    formula: 'HRBP — Total Rewards & People Analytics | Market Parity & Benchmarking | Transforming HR from Cost Center to Asset',
    example: 'HRBP — Compensation Calibration & Org Design | Market Compa-Ratio Modeling | Helping CXOs Build High-Retention Tech Teams',
    bestFor: 'HRBPs with strong quantitative, compensation, or finance backgrounds.',
  },
  {
    stage: 'High-Growth Startup / Scaleup HRBP',
    formula: 'People Partner | Scaling Tech Orgs 100 → 500 | Manager Enablement & Performance Architecture | Culture & Retention',
    example: 'People Partner | Scaling High-Growth Fintech 80 → 400 HC | 92% 90-Day Retention | Data-Led Calibration & Fair Performance Cycles',
    bestFor: 'HR professionals in high-velocity VC-backed scaleups.',
  },
];

export const LINKEDIN_ABOUT_TEMPLATE = {
  template: `I help [target business leaders, e.g. Engineering & Product Leaders] build high-performing, high-retention teams that hit their commercial numbers on time and within budget.

Over the past [X] years, I have worked at the intersection of business strategy and human capital. I don’t view HR as policy enforcement or administrative paperwork — I treat people decisions as financial and operational levers that directly influence EBITDA, margin expansion, and speed-to-market.

Selected Commercial Impact Highlights:
• Headcount & Retention: Lowered voluntary tech attrition from [X]% to [Y]% through targeted compa-ratio corrections and stay-interview interventions, saving ₹[X] Lakhs in agency replacement spend.
• Org Architecture: Redesigned managerial span of control across [X] departments, cutting [X] redundant management layers and accelerating decision velocity.
• Calibration & Succession: Led 9-box calibration for [X] leaders, generating a [X]% internal promotion velocity and mitigating flight risk for mission-critical architects.
• Compliance & Governance: Audited employment contracts and workplace investigations with 100% adherence to Natural Justice and Indian Labour Codes standards.

Currently focused on [next frontier, e.g., strategic workforce planning for AI-first engineering units, executive succession planning, or total rewards restructuring]. 

Always open to connecting with fellow business leaders, founders, and people strategists who believe HR should be an indispensable commercial asset.`,

  fullExample: `I help Engineering, Product, and Go-To-Market executives build high-retention, high-velocity teams that deliver on their annual revenue and product roadmaps.

Over the past 6 years, I have operated at the intersection of technology business operations and talent strategy. I do not treat HR as an administrative cost center or a policy policing department. Instead, I treat workforce investments with the same rigor as capital allocation — analyzing compa-ratios, managerial spans of control, and vacancy costs to preserve margins.

Recent Milestones & Commercial Value Delivered:
• Retention & Cost Optimization: Cut regretted software engineering departures from 21.4% to 11.2% across a 380-person division, preserving ₹1.65 Crores in recruiter placement fees and preventing critical delivery slips.
• Succession Depth: Built 9-box talent matrix and individualized retention slates for 32 key leadership roles, elevating internal fill-rate for director vacancies from 20% to 55%.
• Compensation Architecture: Calibrated salary bands against 75th percentile market data, eliminating pay inequities while staying within the CFO's approved 9.5% annual merit increase pool.
• Employee Relations: Chaired 12 formal workplace dispute hearings and disciplinary inquiries under strict Natural Justice and POSH compliance protocols with zero legal escalations.

Currently deepening my focus on strategic workforce forecasting for AI-native engineering teams, executive remuneration governance, and Indian Labour Codes transition.

Feel free to connect or drop me a message if you want to exchange notes on organizational design, people analytics, or shifting HR from a liability to a strategic asset.`,
};

export const LINKEDIN_FEATURED_IDEAS = [
  {
    title: 'Sanitized Boardroom Presentation Deck',
    description: 'A 3-slide executive presentation ("Achieved / Saved / Will Improve") showing how you presented workforce metrics to CXOs.',
    badge: 'High Impact',
  },
  {
    title: 'PRO HR Accredited Certificate & Credential',
    description: 'Your official PRO HR credential linking directly to the tamper-evident public verification URL (/verify?serial=...).',
    badge: 'Credibility',
  },
  {
    title: 'Quantified Case Study / Field Article',
    description: 'A 500-word breakdown of how you reduced attrition or calibrated compensation without spending exorbitant capital.',
    badge: 'Thought Leadership',
  },
  {
    title: 'Visual Org Design or 9-Box Framework',
    description: 'An infographic or conceptual diagram summarizing your methodology for assessing leadership potential vs performance.',
    badge: 'Visual Asset',
  },
  {
    title: 'Written Business Stakeholder Testimonial',
    description: 'A screenshot or excerpt of a recommendation from a VP of Engineering, CFO, or General Manager praising your commercial acumen.',
    badge: 'Social Proof',
  },
];

export const LINKEDIN_POST_TEMPLATES: LinkedInPostTemplate[] = [
  {
    id: 'framework-post',
    name: 'The Problem → Diagnosis → Math → Resolution Blueprint',
    structure: 'Problem Hook → Stated Symptom vs Real Pathology → The Math / Impact → What We Changed → The 3-Bullet Takeaway',
    breakdown: [
      'Hook: Challenge a common HR cliché or headline.',
      'Conflict: Describe a scenario where standard HR advice failed.',
      'The Math: Show the cost in ₹, hours, or lost delivery.',
      'The Shift: Explain the tactical commercial intervention.',
      'Lesson: Offer a reusable framework readers can apply today.',
    ],
    fullSample: `Most leaders think employees quit because of salary. 
Last quarter, our data proved the exact opposite.

A department head came to me insisting: 
"We need to bump everyone’s base pay by 20%. Competitors are poaching our best software engineers."

Instead of asking finance for an emergency ₹80 Lakh budget, we did a 48-hour diagnostic audit:
1. We calculated the compa-ratio for all 45 engineers in the team.
   → 38 of them were already at 1.05 (paying above market median).
2. We mapped the departures over the last 9 months.
   → 82% of all exits came from ONE single squad led by a manager who had zero weekly 1:1s and ran 14-hour crunch sprints before client releases.

The real problem wasn’t salary. 
It was management debt masquerading as a compensation issue.

Here is what we did instead:
• Did not initiate a blank-check salary hike.
• Coached the manager on sprint capacity and paired them with an executive mentor.
• Instituted skip-level pulse checks and blameless retrospectives.

Result 4 months later:
• Attrition in that unit dropped to 0%.
• Saved ₹65 Lakhs in unnecessary salary inflation.
• Team delivery velocity actually improved by 22%.

When HR partners don’t run the numbers, companies solve cultural problems with expensive compensation band-aids.

Partner with the business, but bring the data first.`,
  },
  {
    id: 'contrarian-post',
    name: 'The "HR Myth Buster" Executive Post',
    structure: 'Common Corporate Practice → Why It Fails → The Financial Reality → The HRBP Solution',
    breakdown: [
      'Identify a sacred cow (e.g. annual performance reviews, counter-offers, mandatory return to office).',
      'Explain the unintended financial or retention cost.',
      'Introduce the HRBP counter-measure with practical steps.',
    ],
    fullSample: `Counter-offers are the most expensive mistake an HR department can make.

Here is the financial reality nobody talks about:

When an engineer hands in their resignation with an offer in hand, and you counter with a 25% salary bump:
1. You have just paid a "hostage premium" to retain someone who already mentally checked out 3 months ago.
2. Industry data shows 70%+ of employees who accept a counter-offer leave anyway within 12 months.
3. You have wrecked internal pay parity for the 10 quiet high-performers on the team who didn’t threaten to quit.

What an effective HRBP does instead:
• Run quarterly compa-ratio calibrations BEFORE people start interviewing.
• Never counter-offer on emotion. If they leave, conduct a rigorous, blameless exit diagnosis.
• Invest that retention budget into proactive market corrections for your top 20% "Ready-Now" succession talent.

Loyalty shouldn’t require a resignation letter to be rewarded.`,
  },
  {
    id: 'reflection-post',
    name: 'The "Behind-the-Scenes HRBP War Story"',
    structure: 'High-Stakes Situation → Initial Tension → The Human + Legal Balance → Outcome',
    breakdown: [
      'Set the scene of a high-pressure workplace dispute or restructure.',
      'Show the balance between empathy and business discipline.',
      'Highlight the key leadership lesson learned.',
    ],
    fullSample: `Last year, a manager walked into my office and said: 
"I need to fire X by 5 PM today. They made a major deployment mistake."

The easy option would have been to print a termination letter and avoid an uncomfortable argument.

The HRBP option was to pause the panic:
"If we terminate today without documented prior warnings or a fair chance to respond, we violate Natural Justice and expose the company to significant labor tribunal risk. Furthermore, why was one engineer able to take down production alone without a code review gate?"

We held an objective fact-finding inquiry instead:
• We discovered the engineer had been working 16 days without a break due to understaffing.
• The deployment process lacked automated staging tests.

Instead of an illegal summary termination:
• We put the engineer on a structured 30-day coaching track (they are still with us and thriving).
• We fixed the deployment staging pipeline.
• The manager learned the difference between an honest procedural failure and malicious misconduct.

An HRBP’s job is not to rubber-stamp emotional manager reactions. It is to protect the organization from both bad decisions and bad lawsuits.`,
  },
];

// -------------------------------------------------------------
// SUB-SECTION 5: REAL HRBP INCIDENT FILES (12 INCIDENTS)
// -------------------------------------------------------------

export const INCIDENT_FILES: IncidentFile[] = [
  {
    id: 1,
    title: 'The "Better Opportunity" Resignation That Wasn’t',
    category: 'Exit Diagnosis & Manager Friction',
    riskLevel: 'High',
    incident:
      'A top-performing Senior Backend Architect submitted their resignation citing "an offer I couldn’t refuse from a fintech startup with a 35% hike". The engineering VP accepted the notice passively, assuming it was an unavoidable compensation loss.',
    howHandled:
      'The HRBP conducted an off-site confidential exit discovery. The architect revealed they were eager to stay, but their direct engineering lead had systematically assigned all architectural design credits to himself and publicly belittled them during sprint demos. The HRBP immediately orchestrated a lateral transfer to an autonomous Core Infrastructure squad under a respected Director, matched the market comp parity at a modest 12% adjustment, and initiated mandatory 360-degree feedback for the problem manager.',
    lesson:
      'Never accept "better compensation" at face value during an exit; digging into manager friction often saves your most critical individual contributors.',
  },
  {
    id: 2,
    title: 'The "Fire Him by 5 PM" Demanding Manager',
    category: 'Legal Compliance & Natural Justice',
    riskLevel: 'Critical',
    incident:
      'A high-strung Sales Director barged into HR demanding immediate summary termination of a junior account executive before end-of-day, claiming the employee had "ruined a client pitch" and was completely incompetent.',
    howHandled:
      'The HRBP refused to issue an immediate termination letter, citing the principle of natural justice and Indian Industrial Disputes jurisprudence on unfair dismissals. The HRBP reviewed the employee’s official file and discovered zero prior written warnings or documented performance metrics on record. Instead, the HRBP established an expedited, transparent 30-day formal PIP with quantifiable daily sales milestones and written weekly check-ins, legally shielding the company from wrongful termination liability while giving the employee clear due process.',
    lesson:
      'HR must act as a legal and ethical shock absorber when managers try to circumvent documented due process in moments of anger.',
  },
  {
    id: 3,
    title: 'Cross-Fire Complaints Between Two Leads',
    category: 'Interpersonal Conflict & Harassment Intake',
    riskLevel: 'High',
    incident:
      'Within two hours of each other, the Lead Data Scientist and the Lead Product Manager filed reciprocal formal complaints against each other. The Data Scientist alleged "workplace bullying and toxic micromanagement," while the Product Manager alleged "willful insubordination and sexist obstruction".',
    howHandled:
      'The HRBP immediately separated their reporting lines to prevent immediate retaliation while avoiding taking either side. Rather than merging the issues, the HRBP investigated each allegation independently, reviewed Slack transcripts and sprint tickets with an unbiased third-party technical observer, and confirmed that the conflict was driven by overlapping role charters and conflicting OKR incentives rather than POSH/harassment. The HRBP redesigned the RACI matrix for the product roadmap and held a structured mediation session with explicit accountability boundaries.',
    lesson:
      'When two leaders file cross-complaints simultaneously, look beneath the emotional accusations for broken organizational governance and misaligned OKRs.',
  },
  {
    id: 4,
    title: 'The Business Head’s "Unbeatable" Nephew',
    category: 'Ethics & Hiring Governance',
    riskLevel: 'Medium',
    incident:
      'A Senior Business Unit Head instructed the talent acquisition team to bypass the normal interview process and fast-track the hiring of a personal friend’s son for a lucrative Business Analyst opening, claiming the candidate was an "exceptional industry prodigy".',
    howHandled:
      'The HRBP tactfully reminded the Business Head of the company’s mandatory anti-nepotism and conflict-of-interest policy, emphasizing that an irregular hire would undermine team morale and fail internal audit scrutiny. The HRBP agreed to evaluate the candidate through the exact same blind technical assessment and panel interview as all external applicants, ensuring the hiring panel consisted entirely of independent leads from other departments. The candidate scored in the bottom 25th percentile and was politely disqualified with documented scorecard evidence.',
    lesson:
      'Objective, blind assessment scorecards protect the organization from nepotism while allowing leaders to save face through standardized processes.',
  },
  {
    id: 5,
    title: 'The Overnight Crash of Team Engagement Scores',
    category: 'Pulse Diagnostics & Root Cause Analysis',
    riskLevel: 'High',
    incident:
      'The annual pulse survey results revealed that an 85-person Customer Operations department experienced a catastrophic collapse in eNPS from +42 to -28 in six months, with scores in "Manager Fairness" and "Psychological Safety" dropping into the bottom decile.',
    howHandled:
      'The HRBP resisted the temptation to conduct a generic team-building offsite. Instead, the HRBP held 6 anonymized, cross-stratified focus groups across shifts. The discovery revealed that a new regional vice president had secretly implemented automated keystroke-tracking surveillance software and revoked all emergency flexible work permissions without prior notice. The HRBP presented the data directly to the Chief Operating Officer, demonstrating that the micromanagement policy had triggered 14 resignations, and successfully lobbied for the immediate repeal of the surveillance policy in favor of milestone-based output metrics.',
    lesson:
      'Do not treat low engagement survey scores with pizza parties; treat them as forensic evidence of an unannounced leadership or policy malfunction.',
  },
  {
    id: 6,
    title: 'The Counter-Offer Bidding War for a Star Developer',
    category: 'Compensation Strategy & Retention',
    riskLevel: 'High',
    incident:
      'A Principal DevOps Engineer responsible for the company’s payment gateway architecture announced they were leaving for a competitor offering a 45% compensation hike, and demanded that the company match the figure within 24 hours.',
    howHandled:
      'The HRBP calculated that matching a 45% base increase would skew the engineering compa-ratio to 1.35 and cause immense dissatisfaction across the remaining 22 senior engineers. Instead of a reckless base salary jump, the HRBP structured an alternative package: a 12% market base adjustment, a performance-tied milestone retention bonus disbursed over 18 months, and accelerated vesting on 10,000 RSUs. Concurrently, the HRBP instituted a mandatory cross-training sprint to document all payment gateway runbooks, immediately de-risking the single-point-of-failure dependency.',
    lesson:
      'Solve critical flight risks with structured retention bonuses and knowledge redundancy, never with base pay spikes that wreck internal equity.',
  },
  {
    id: 7,
    title: 'The Sudden RIF (Reduction in Force) Mandate',
    category: 'Restructuring & Labour Compliance',
    riskLevel: 'Critical',
    incident:
      'Following a loss of a primary enterprise customer contract, the Executive Board mandated that a 60-person legacy enterprise delivery squad be downsized by 35 employees within 14 business days.',
    howHandled:
      'The HRBP worked closely with legal counsel to audit Indian Industrial Disputes Act requirements (Chapter V-A and V-B retrenchment rules, Last-Come-First-Go principle, and statutory notice wages). The HRBP established an objective, skills-based selection matrix rather than allowing managers to pick arbitrarily. For affected staff, the HRBP negotiated an enhanced compassionate severance package (2 months base + 15 days per year of service + extended healthcare coverage) and organized dedicated career transition and CV workshops, resulting in zero labor court disputes and 100% voluntary release deed signatures.',
    lesson:
      'Downsizing must combine rigorous statutory compliance with genuine human empathy; how you exit people defines your employer brand for decades.',
  },
  {
    id: 8,
    title: 'The "Everyone is a 3" Manager Calibration Deadlock',
    category: 'Performance Management & Calibration',
    riskLevel: 'Medium',
    incident:
      'During annual performance reviews, a veteran Director of Quality Assurance submitted identical "Meets Expectations" (3.0 out of 5.0) ratings for all 28 engineers on their team, claiming "my entire team is equal and grading them creates toxic competition".',
    howHandled:
      'The HRBP declined to sign off on the homogenized appraisal submissions. In a private calibration pre-meeting, the HRBP shared data showing that two junior engineers on the team had single-handedly rewritten the automation framework saving 300 testing hours, while three others had repeatedly missed critical sprint deadlines. The HRBP walked the manager through the 9-Box talent framework, illustrating that failing to differentiate top performers would lead to regretted exits among top talent. The manager was guided to calibrate ratings based on documented project outputs.',
    lesson:
      'Homogenous appraisal ratings are a form of managerial laziness that penalizes high performers and demotivates high-potential talent.',
  },
  {
    id: 9,
    title: 'The Declining Remote Contributor Mystery',
    category: 'Remote Work & Performance Diagnostics',
    riskLevel: 'Medium',
    incident:
      'A previously reliable Senior Software Engineer working fully remotely from Tier-2 India began missing daily standups, turned their camera off during client syncs, and committed 40% less code over an 8-week stretch. The manager wanted to place them on an immediate PIP for disengagement.',
    howHandled:
      'The HRBP intervened before issuing a PIP, organizing an empathetic 1:1 check-in focusing on well-being rather than accusations. The employee broke down and disclosed that both elderly parents had contracted severe illnesses requiring nightly hospital care, and their internet connectivity in their home town had been severely degraded. The HRBP worked out a temporary flexible asynchronous schedule, approved a short compassionate leave, and provided an enterprise mobile hotspot stipend. Within 6 weeks, the employee’s code output rebounded to top-quartile velocity.',
    lesson:
      'Always diagnose personal, health, and logistical friction before categorizing declining remote performance as a lack of capability or disengagement.',
  },
  {
    id: 10,
    title: 'The Whistleblower Allegation Against a Rainmaker',
    category: 'Whistleblower Governance & Senior Ethics',
    riskLevel: 'Critical',
    incident:
      'An anonymous whistleblower complaint was dropped into the HRBP portal accusing the company’s highest-billing Senior VP of Sales of verbal abuse, expense report fraud, and threatening junior associates with termination if they reported the behavior.',
    howHandled:
      'The HRBP immediately recognized that the seniority of the subject required airtight confidentiality and external escalation. Without notifying the sales VP, the HRBP alerted the Audit Committee of the Board and the Internal Complaints Committee (ICC). The HRBP partnered with external forensic auditors to pull expense ledgers and conducted off-site interviews with junior associates under strict non-retaliation protections. When clear financial and behavioral misconduct was substantiated, the Board dismissed the executive despite their revenue track record, demonstrating zero tolerance for unethical behavior.',
    lesson:
      'Revenue generation does not grant immunity from ethical standards; handling whistleblower claims against senior executives requires strict governance.',
  },
  {
    id: 11,
    title: 'The Regional Delivery Hub Attrition Spike',
    category: 'Cohort Analysis & Regional Culture',
    riskLevel: 'High',
    incident:
      'Over a 60-day period, 19 mid-level developers and quality engineers suddenly resigned from the company’s Chennai development center, while the Bengaluru and Pune hubs maintained steady, healthy retention rates below 8%.',
    howHandled:
      'The HRBP flew to the regional center and conducted structured cohort analysis of the departures. It was discovered that a recently appointed site head had mandated a strict 5-day in-office policy with rigid biometric punch-in times, while peer tech companies in Chennai’s OMR IT corridor were offering hybrid 2-day schedules and flexible commute allowances. The HRBP presented the recruitment cost of 19 vacant roles (₹1.14 Cr) to the COO and secured approval to harmonize the hybrid policy across all regional centers, halting the localized attrition wave immediately.',
    lesson:
      'Localized turnover spikes usually point to localized leadership rigidity or misaligned regional employment market conditions.',
  },
  {
    id: 12,
    title: 'The Overlooked High-Potential Flight Risk',
    category: 'Succession Planning & Career Ladders',
    riskLevel: 'High',
    incident:
      'A brilliant Lead Product Designer with 4 years of stellar track record was passed over for promotion to Director in favor of an external hire brought in by the newly joined Chief Product Officer. The designer immediately updated their LinkedIn profile and began interviewing with top competitors.',
    howHandled:
      'The HRBP spotted the sudden flight risk during weekly talent monitoring and acted within 24 hours. The HRBP met with the CPO to explain the institutional capital and loyalty being endangered. Recognizing that two director slots were unnecessary, the HRBP created an individual contributor Principal Fellow pathway with equivalent Director-grade compensation, direct reporting access to the CXO, and sponsorship for an executive design leadership program at Stanford d.school. The designer rescinded outside interviews and signed a 2-year retention agreement.',
    lesson:
      'When leadership brings in external talent over internal high-potentials, the HRBP must actively engineer alternative growth pathways to avoid losing key institutional talent.',
  },
];

// -------------------------------------------------------------
// SUB-SECTION 6: THE HRBP READING LIST (10 BOOK BRIEFS)
// -------------------------------------------------------------

export const BOOK_BRIEFS: BookBrief[] = [
  {
    id: 1,
    title: 'HR from the Outside In',
    author: 'Dave Ulrich, Jon Younger, Wayne Brockbank, Mike Ulrich',
    year: 2012,
    category: 'Strategic HRBP Competency',
    coreThesis:
      'Human Resources cannot define success by internal HR activities or policy enforcement. Real business value is created only when HR designs talent, culture, and leadership systems that directly serve customers, external investors, and the commercial bottom line.',
    keyTakeaways: [
      'Outside-in perspective: Measure HR effectiveness by business outcomes (customer retention, investor confidence, revenue per employee) rather than internal HR metrics like training hours completed.',
      'Six modern HR competencies: Strategic Positioner, Credible Activist, Capability Builder, Change Champion, HR Innovator & Integrator, and Technology Proponent.',
      'The Credible Activist mandate: HR professionals must earn trust through professional credibility and take active stands on business problems with data.',
      'Organizational capability over individual talent: Sustainable competitive advantage comes from systemic org capability (speed, agility, brand culture) rather than relying exclusively on isolated star performers.',
    ],
    howHRBPUsesThis:
      'Use Ulrich’s "Outside-In" framework whenever presenting to business leaders: begin every talent review with customer and market dynamics before mentioning headcount or training needs. When proposing an initiative, state how it will impact customer satisfaction or shareholder return, instantly proving your commercial literacy.',
    quote: '"HR is not about HR. HR begins and ends with the business."',
  },
  {
    id: 2,
    title: 'The HR Scorecard',
    author: 'Brian Becker, Mark Huselid, Dave Ulrich',
    year: 2001,
    category: 'Metrics & Financial Modeling',
    coreThesis:
      'Human Resources will remain a low-influence administrative cost center until practitioners build a disciplined measurement architecture linking workforce competencies directly to the corporate strategy map and financial deliverables.',
    keyTakeaways: [
      'The 7-Step Model: From clarifying business strategy to identifying high-performance work systems, creating the HR strategy map, and calculating HR ROI.',
      'Leading vs. Lagging indicators: Distinguish between lagging financial metrics (attrition cost, revenue per employee) and leading talent drivers (competency mastery, onboarding velocity, high-potential flight risk).',
      'The Cost of Misalignment: Shows how unaligned HR programs consume millions in enterprise capital while failing to move strategic needle.',
      'Quantifying intangibles: Provides methodologies for assigning monetary values to employee retention, knowledge transfer, and managerial bench readiness.',
    ],
    howHRBPUsesThis:
      'Deploy the HR Scorecard model to replace generic HR dashboards with strategic causal chain scorecards. Connect employee engagement directly to customer retention rates and EBITDA margin, enabling you to defend talent budgets during rigorous CFO budget reviews.',
    quote: '"If you cannot measure it, you cannot manage it, and you certainly cannot prove its value to the board."',
  },
  {
    id: 3,
    title: 'Good to Great',
    author: 'Jim Collins',
    year: 2001,
    category: 'Leadership & Talent Architecture',
    coreThesis:
      'Enduring, elite companies achieve market outperformance not by starting with strategic direction or technology, but by relentlessly ensuring they have the right people on the bus, the wrong people off the bus, and the right people in the key seats before deciding where to drive.',
    keyTakeaways: [
      'First Who, Then What: Great leaders first assemble the right talent who are self-motivated, disciplined, and culturally aligned; strategy is secondary to talent density.',
      'Level 5 Leadership: Combining extreme personal humility with an unwavering, fierce professional resolve to build lasting institutional greatness.',
      'The Stockdale Paradox: Retain unwavering faith that you will prevail in the end, while simultaneously confronting the most brutal facts of your current reality.',
      'Rigorous, not ruthless: When a talent mismatch is clear, acting promptly with dignity is far more compassionate than letting underperformance fester and drag down a high-performing squad.',
    ],
    howHRBPUsesThis:
      'Whenever business leaders rush into new product or market expansions without staffing readiness, invoke Collins’ "First Who, Then What" principle. Use this framework to insist on rigorous hiring filters and swift, dignified exits of culturally toxic individuals who degrade team velocity.',
    quote: '"People are not your most important asset. The right people are."',
  },
  {
    id: 4,
    title: 'Talent Wins',
    author: 'Ram Charan, Dominic Barton, Dennis Carey',
    year: 2018,
    category: 'Executive Governance & C-Suite',
    coreThesis:
      'In the modern economy, human capital is more scarce and valuable than financial capital. The CEO, CFO, and CHRO must form an elite "G3" governing triumvirate that allocates talent with the same aggressive, agile discipline that finance allocates capital.',
    keyTakeaways: [
      'The G3 Governance Model: Elevate talent management to an equal footing with financial management through regular, high-frequency CEO-CFO-CHRO decision summits.',
      'The Critical 2%: Identify the 2% of organizational roles that generate 80% of future enterprise value (often individual contributor architects, not just EVPs).',
      'Agile talent deployment: Move key talent across business units dynamically, treating talent as enterprise-wide strategic assets rather than departmental property hoarded by managers.',
      'Board talent committees: Transform the Board Compensation Committee into a comprehensive Talent and Development Committee overseeing organizational health.',
    ],
    howHRBPUsesThis:
      'Use this book’s concepts to establish your own "Mini-G3" partnership at the business unit level between yourself, the Business Unit VP, and the assigned Finance Controller. Help business leaders identify and over-index investment on their "Critical 2%" value-generating positions.',
    quote: '"If we managed financial capital the way we manage human capital, most companies would be bankrupt."',
  },
  {
    id: 5,
    title: 'The Talent Delusion',
    author: 'Tomas Chamorro-Premuzic',
    year: 2017,
    category: 'Assessment Science & Behavioral Analytics',
    coreThesis:
      'Most corporate talent identification is based on intuition, charisma, and subjective bias rather than scientific behavioral psychology. Organizations consistently confuse confidence with competence and promote individuals who harm organizational health.',
    keyTakeaways: [
      'Confidence vs. Competence: Charismatic extroverts who project self-assurance are routinely favored over humble, conscientious high-performers who quietly drive actual output.',
      'The scientific trifecta: True talent consists of three verifiable components: Ability (can you do it?), Likability (do others want to work with you?), and Drive (will you sustain effort?).',
      'The flaw of unscientific interviews: Unstructured conversational interviews have virtually zero predictive validity for future job performance.',
      'Toxic leadership risks: The very traits that help narcissistic individuals climb corporate ladders (assertiveness, charm, ruthlessness) are precisely what destroy team trust and psychological safety.',
    ],
    howHRBPUsesThis:
      'Rely on Chamorro-Premuzic’s research to dismantle subjective hiring and appraisal biases. Introduce structured, competency-based behavioral interviews, work-sample tests, and objective calibrated evaluations to prevent business leaders from promoting smooth-talking underperformers over humble high-output builders.',
    quote: '"The main problem with intuition is that it feels so right, even when it is completely wrong."',
  },
  {
    id: 6,
    title: 'First, Break All the Rules',
    author: 'Marcus Buckingham & Curt Coffman',
    year: 1999,
    category: 'Manager Enablement & Engagement',
    coreThesis:
      'Drawing on Gallup’s study of 80,000 managers across 400 companies, the authors reveal that the greatest managers break conventional HR wisdom: people join companies, but they leave managers. Managers determine daily engagement far more than corporate perks or executive speeches.',
    keyTakeaways: [
      'The Gallup Q12 Framework: 12 fundamental engagement questions ranging from "Do I know what is expected of me at work?" to "Does my supervisor care about me as a person?"',
      'Focus on strengths, not weaknesses: The best managers do not attempt to fix fundamental flaws; they help employees direct their innate strengths while engineering workarounds for gaps.',
      'Select for talent, not just experience: Raw talent (recurrent patterns of thought, feeling, or behavior) cannot be taught; skills and knowledge can.',
      'Create alternate career paths: Avoid pushing great individual contributors into people management simply because management is the only way to earn higher compensation.',
    ],
    howHRBPUsesThis:
      'Use the Q12 framework when diagnosing teams with plunging retention or poor engagement survey scores. Coach managers to stop trying to mold every team member into a carbon copy of themselves, and create distinct technical vs. management career progressions in your business unit.',
    quote: '"People leave managers, not companies."',
  },
  {
    id: 7,
    title: 'Radical Candor',
    author: 'Kim Scott',
    year: 2017,
    category: 'Performance Coaching & Culture',
    coreThesis:
      'Effective management requires operating in the quadrant of "Radical Candor" — where you Care Personally about your team members while simultaneously Challenging Directly. Failing to challenge directly leads to "Ruinous Empathy", which is the single most common cause of managerial failure.',
    keyTakeaways: [
      'The Four Quadrants: Radical Candor (Care + Challenge), Obnoxious Aggression (No Care + Challenge), Ruinous Empathy (Care + No Challenge), and Manipulative Insincerity (No Care + No Challenge).',
      'The danger of Ruinous Empathy: Withholding constructive criticism out of fear of hurting feelings guarantees that underperformance persists until abrupt termination becomes inevitable.',
      'Rock stars vs. Superstars: Recognize that every team needs both "Rock Stars" (steady, content experts who love their current role) and "Superstars" (rapidly evolving high-potentials hungry for next promotion).',
      'Immediate, bite-sized feedback: Feedback should be delivered in 2-3 minute conversations immediately following an event, not hoarded for annual review cycles.',
    ],
    howHRBPUsesThis:
      'Equip managers with the Radical Candor quadrant during performance improvement (PIP) discussions and 1:1 coaching. Train managers to stop practicing "Ruinous Empathy" so they can address issues early, preventing sudden, messy disciplinary escalations later.',
    quote: '"Caring personally makes it much easier to do the hard thing: challenge directly."',
  },
  {
    id: 8,
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    year: 2011,
    category: 'Cognitive Bias & Decision Architecture',
    coreThesis:
      'Human judgment is driven by two distinct modes of thought: fast, automatic, emotional "System 1", and slow, deliberative, logical "System 2". High-stakes talent decisions (hiring, calibration, promotion) are constantly sabotaged by System 1 cognitive illusions, halo effects, and availability heuristics.',
    keyTakeaways: [
      'System 1 vs System 2: Automatic intuitive impressions feel compelling but are systematic sources of cognitive bias and error.',
      'The Halo Effect: If a candidate graduated from a prestigious university or has great poise, managers subconsciously assume they possess high engineering or leadership skill without verification.',
      'Availability Heuristic & Recency Bias: Managers evaluate employee performance based on what happened in the last 30 days rather than analyzing annualized performance data.',
      'Anchoring Bias: Initial compensation figures or first impressions disproportionately anchor all subsequent negotiation and rating judgments.',
    ],
    howHRBPUsesThis:
      'Serve as the "System 2" cognitive anchor in calibration committees and promotion panels. When managers argue for a promotion based on gut feeling or recent successes, introduce structured objective data rubrics to neutralize halo effects and recency bias.',
    quote: '"We can be blind to the obvious, and we are also blind to our blindness."',
  },
  {
    id: 9,
    title: 'The Effective Executive',
    author: 'Peter F. Drucker',
    year: 1967,
    category: 'Executive Effectiveness & Productivity',
    coreThesis:
      'Effectiveness is a discipline that can and must be learned. Knowledge workers and executives are judged solely by their contribution to the organization’s mission, which requires ruthless time management, focusing on strengths, and making few, but fundamental, decisions.',
    keyTakeaways: [
      'Know Thy Time: Executives spend most of their time on trivial administrative tasks; systematic time recording and pruning unproductive meetings is prerequisite to effectiveness.',
      'Focus on Contribution: Ask constantly: "What can I contribute that will significantly affect the performance and results of the enterprise I serve?"',
      'Staff from strength: Effective leaders never look for people with no weaknesses; they seek exceptional strength in one primary dimension and structure the organization to make individual weaknesses irrelevant.',
      'First things first: Concentration is essential; doing many things mediocrely is the hallmark of ineffective leaders.',
    ],
    howHRBPUsesThis:
      'Use Drucker’s timeless principles to audit your own time allocation as an HRBP: eliminate low-value operational paperwork so you can dedicate 60%+ of your capacity to high-leverage strategic partnerships and workforce architecture. Apply the "strength-based staffing" principle when building org designs.',
    quote: '"Management is doing things right; leadership is doing the right things."',
  },
  {
    id: 10,
    title: 'Measure What Matters',
    author: 'John Doerr',
    year: 2017,
    category: 'Goal Architecture & OKR Cascades',
    coreThesis:
      'Objectives and Key Results (OKRs) are the ultimate management methodology for aligning enterprise priorities, maintaining ruthless focus, and creating transparency from the boardroom down to frontline engineering squads.',
    keyTakeaways: [
      'Objective vs. Key Result: The Objective is the qualitative statement of what is to be achieved (inspirational, concrete). The Key Results are the 3-5 quantitative metrics that prove it was accomplished.',
      'Focus and commit to priorities: Limit organizational OKRs to 3 to 5 objectives per quarter; having 20 priorities means having none.',
      'Align and connect for teamwork: Transparent OKRs allow cross-functional teams to identify dependencies and eliminate siloed, redundant efforts.',
      'Separate OKRs from compensation: Tying OKR achievement directly to compensation bonuses encourages sandbagging and eliminates ambitious, stretch innovation.',
    ],
    howHRBPUsesThis:
      'Lead the OKR cascading process for your business unit at the start of each fiscal year. Ensure every talent program you run directly maps to one of the CEO’s enterprise Key Results, and coach business leaders to decouple stretch goal-setting from basic appraisal ratings to encourage innovation.',
    quote: '"Ideas are easy. Execution is everything."',
  },
];
