export interface Week6LessonStep {
  stepNumber: number;
  title: string;
  action: string;
  proTip?: string;
}

export interface Week6Mistake {
  mistake: string;
  whyItFails: string;
  strategicFix: string;
}

export interface CaseStudyHrbpLens {
  whatThisTeaches: string;
  whyRoleWasCritical: string;
  checklist: string[];
}

export interface Week6CaseStudy {
  flag: string;
  company: string;
  badge: string;
  title: string;
  description: string;
  impactMetric?: string;
  background?: string;
  problem?: string;
  actions?: string[];
  result?: string;
  hrbpLens?: CaseStudyHrbpLens;
}

export interface Week6FinancialImpact {
  title: string;
  metricExampleINR: string;
  metricExampleUSD: string;
  formula: string;
  cfoTip: string;
}

export interface MultiCountryLaw {
  jurisdiction: string;
  flag: string;
  statute: string;
  keyRule: string;
}

export interface Week6LegalCompliance {
  title: string;
  overview: string;
  countries: MultiCountryLaw[];
  crossBorderPrivacy: string;
  auditRiskAlert: string;
}

export interface Week6ScenarioOption {
  key: 'A' | 'B' | 'C';
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Week6Scenario {
  dilemma: string;
  options: Week6ScenarioOption[];
}

export interface Week6QuizOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface Week6QuizQuestion {
  id: number;
  question: string;
  options: Week6QuizOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface Week6FurtherReading {
  title: string;
  source: string;
  chapterOrNote: string;
}

export interface Week6DayContent {
  dayNumber: number;
  title: string;
  badgeText: string;
  lesson: {
    overview: string;
    coreConcepts: string[];
    deepDiveParagraphs: string[];
    caseStudies: Week6CaseStudy[];
    stepByStepProcess: {
      title: string;
      intro: string;
      steps: Week6LessonStep[];
    };
    commonMistakes: Week6Mistake[];
  };
  keyTakeaways: string[];
  financialImpact: Week6FinancialImpact;
  legalCompliance: Week6LegalCompliance;
  scenario: Week6Scenario;
  quickCheck: string[];
  furtherReading: Week6FurtherReading[];
  quizQuestions: Week6QuizQuestion[];
}

// -------------------------------------------------------------
// Interactive Tool Types for Week 6
// -------------------------------------------------------------

export interface AIPromptItem {
  id: string;
  category: 'Sourcing & Outreach' | 'JD Optimization' | 'Performance & Goals' | 'Policy & ER' | 'Analytics & Board';
  title: string;
  description: string;
  promptText: string;
  recommendedModel: string;
  estimatedTokens: number;
  sampleOutput: string;
}

export interface AIReadinessQuestion {
  id: number;
  pillar: 'Data Foundation' | 'Culture & Trust' | 'Legal & Governance' | 'Tooling & Infra' | 'HR Competency';
  question: string;
  description: string;
}

export interface ConversationOption {
  key: 'A' | 'B' | 'C';
  text: string;
  eqScore: number; // e.g., -10 to +10
  consequence: string;
  isBestPractice: boolean;
}

export interface DifficultConversationDilemma {
  id: string;
  scenarioNumber: number;
  title: string;
  stakeholder: string;
  context: string;
  options: ConversationOption[];
  modelScript: string;
  deescalationKey: string;
}

export interface ESGMetricItem {
  id: string;
  framework: 'SEBI BRSR' | 'EU CSRD' | 'GRI Standards' | 'Universal ESG';
  code: string;
  metricName: string;
  unit: string;
  target: number;
  actual: number;
  lowerIsBetter?: boolean;
  disclosurePillar: 'Social (Own Workforce)' | 'Governance (NRC & Remuneration)' | 'Human Rights & Safety';
}

export interface TechNovaCapstoneData {
  diagnosticAssessment: string;
  strategicPriorities: string;
  workforcePlanning: string;
  compRestructuring: string;
  talentAcquisition: string;
  erCultureReset: string;
  hrTechRoadmap: string;
  boardBusinessCase: string;
}

// -------------------------------------------------------------
// DAY 26: HR Technology Landscape & Digital Transformation
// -------------------------------------------------------------
export const day26Content: Week6DayContent = {
  dayNumber: 26,
  title: 'HR Technology Landscape & Digital Transformation',
  badgeText: 'Architecture & TCO',
  lesson: {
    overview:
      'Modern HR business partnering demands deep technological literacy. As organizations scale beyond 500 employees, the traditional spreadsheet-driven operating model collapses under data latency, human error, and compliance vulnerabilities. Strategic HRBPs must view technology not as an administrative utility, but as the foundational digital nervous system enabling predictive decision-making, frictionless employee experiences, and board-level workforce governance.',
    coreConcepts: [
      'The 7-Layer HR Tech Stack: Core HRIS (Workday, Darwinbox, Keka), ATS (Greenhouse, Lever, HirePro), LMS (Cornerstone, Docebo), Performance (Lattice, 15Five), Compensation (Payscale, Aon), Engagement (Glint, Culture Amp), Analytics (Visier, Power BI).',
      'Shift from Systems of Record to Systems of Intelligence: Transitioning from passive databases storing static employee records to proactive intelligence platforms providing real-time nudges, skill mapping, and flight-risk alerts.',
      'Total Cost of Ownership (TCO) & RFP Governance: Evaluating software beyond upfront subscription fees to encompass implementation consulting, historical data migration, custom API integration, internal change management, and ongoing administrator maintenance over a 3-to-5-year horizon.',
      'API Integration Architecture & Data Synchronization: Designing unified data pipelines between payroll engines, biometric attendance clocks, ATS requisition feeds, and ERP financial ledgers to eliminate dual-entry reconciliation debt.',
    ],
    deepDiveParagraphs: [
      'Enterprise HR tech procurement frequently falters due to feature obsession over adoption realities. When evaluating Core HRIS platforms, global multi-nationals require strict global tax localization, multi-currency payroll, and matrixed org reporting. In high-growth Indian enterprises, however, rigid legacy Western systems often struggle with hyper-localized statutory complexities—such as fluctuating state professional taxes, variable Dearness Allowance (DA) computations, and intricate contractor PF wage ceiling rules. This divergence fueled the meteoric rise of homegrown platforms like Darwinbox, which solved Indian and Asian regulatory compliance natively while delivering a consumer-grade mobile interface.',
      'A successful digital HR transformation follows an unyielding sequence: Cleanse Data → Harmonize Policies → Digitize Process → Automate Workflows → Apply Predictive Analytics. Attempting to deploy automated AI workflows onto dirty master data or unstandardized job bands simply creates accelerated chaos. HRBPs must lead the data governance charter, enforcing strict field taxonomy across departments, defining unambiguous system-of-record ownership, and structuring role-based access controls that comply with international data protection mandates.',
      'Furthermore, change management represents the decisive variable between digital triumph and multi-crore write-downs. Technology rollouts fail not because the software is defective, but because people reject forced workflow changes. Seasoned HRBPs construct a network of departmental change champions, establish "office hours" during cutover weeks, deploy micro-learning videos instead of 60-page PDF manuals, and link manager software adoption metrics to quarterly leadership performance scorecards.',
    ],
    caseStudies: [
      {
        flag: '🇮🇳',
        company: 'Darwinbox',
        badge: 'Enterprise HR Tech Unicorn',
        title: 'Solving Hyper-Localized Compliance & Blue-Collar Mobile Clock-In for a 12,000-Worker Enterprise',
        description:
          'How Darwinbox solved multi-state Indian labor law complexity, factory shift rostering, and mobile-first biometrics where legacy Western ERPs repeatedly failed.',
        impactMetric: 'Cut payroll reconciliation cycle from 9 days to 4 hours, achieved 99.8% statutory PF/ESI filing accuracy, and eliminated ₹1.8 Cr in recurring contractor attendance leakage.',
        background:
          'A 12,000-employee manufacturing and retail conglomerate operating across 14 Indian states was running payroll, attendance, and benefits on a patched legacy US-based ERP system alongside 8 local payroll spreadsheets.',
        problem:
          'The enterprise faced acute compliance gridlock: fluctuating state-specific Professional Tax (PT) slabs, variable Dearness Allowance (DA) revisions, intricate Provident Fund (PF) wage ceiling rules under EPFO, and chaotic blue-collar contractor attendance tracking. Manual monthly payroll reconciliation took 9 business days and 42 accounting clerks, generating ₹45 Lakhs in late-filing statutory fines and recurrent union disputes over overtime miscalculations.',
        actions: [
          'Executed Phased Core HRIS & Attendance Migration: deployed Darwinbox’s cloud platform in a phased 90-day cutover, starting with a 1,500-worker pilot manufacturing plant in Pune before pan-India rollout.',
          'Implemented Geofenced Facial-Recognition Mobile Clock-In: replaced faulty physical fingerprint scanners with GPS-geofenced, offline-capable mobile facial recognition for shopfloor workers and field retail staff.',
          'Automated Multi-State Statutory Engines: configured automated deduction rules for state-specific Labour Welfare Funds (LWF), ESI, PF, and Professional Tax, with auto-generated ECR XML files for one-click EPFO portal upload.',
          'Built Single Source of Truth Employee Central: consolidated 12,000 disparate personnel files, contractor badges, and bank accounts into a unified digital core with Aadhaar-based KYC verification.',
          'Established Regional Change Champion Network: trained 45 plant supervisors and bilingual HR champions who conducted 10-minute floor huddles in Hindi, Marathi, and Tamil to drive 96% employee mobile app adoption within 30 days.',
        ],
        result:
          'Slashed monthly payroll closing from 9 days to just 4 hours. Reduced statutory non-compliance penalties to zero, avoided ₹1.8 Crores in contractor overtime leakage, and provided the CFO with real-time labor cost dashboards across all 14 states.',
        hrbpLens: {
          whatThisTeaches:
            'HR tech must fit the operational and statutory reality of the workforce on the ground. A glamorous global tool that cannot compute Indian state Professional Tax or work on a budget Android phone on a factory shopfloor will fail completely.',
          whyRoleWasCritical:
            'The Lead HRBP drove the business case with the CFO, resisted executive pressure to buy a generic Western suite, and championed the shopfloor change management that ensured frontline worker adoption.',
          checklist: [
            'Evaluate HRIS vendors against hyper-local compliance: multi-state PT, ESI, PF wage ceilings, and Labour Welfare Funds.',
            'Ensure mobile usability for deskless and blue-collar workers (offline sync, low bandwidth, regional language UI).',
            'Tie vendor milestone payment releases directly to successful dual-run payroll reconciliation and statutory ECR generation.',
          ],
        },
      },
      {
        flag: '🇬🇧',
        company: 'Unilever',
        badge: 'Talent Acquisition AI Transformation',
        title: 'Transforming Global Early-Careers Hiring Across 250,000 Candidates Annually with HireVue AI',
        description:
          'Unilever completely dismantled manual campus recruitment in favor of an AI-driven digital funnel combining gamified cognitive assessments and asynchronous video screening.',
        impactMetric: 'Slashed time-to-hire from 4 months to 2 weeks, saved 50,000 recruiter hours annually, and boosted socio-economic and demographic diversity by 16%.',
        background:
          'Global consumer goods giant Unilever (maker of Dove, Lifebuoy, Knorr) receives over 250,000 early-career and graduate applications annually across 68 countries, competing fiercely with tech companies for top commercial and digital talent.',
        problem:
          'The traditional campus recruitment funnel was sluggish, elitist, and unsustainable. Recruiters spent 4 months traveling to a handful of elite universities, manually sifting through tens of thousands of paper resumes. Underrepresented talent from regional universities was systematically excluded, 60% of top candidates accepted competitor offers before Unilever finished interviewing, and the recruiting team was burned out by manual scheduling.',
        actions: [
          'Replaced Resume Screening with Pymetrics Gamification: eliminated resume drops entirely for first-round candidates, replacing them with 20 minutes of neuroscience-based behavioral games measuring cognitive flexibility and risk appetite.',
          'Implemented Asynchronous AI Video Screening (HireVue): qualified candidates answered 3 scenario-based video prompts on their smartphones; AI evaluated competency-based response patterns against validated successful role benchmarks.',
          'Instituted Structured "Discovery Center" Final Rounds: replaced unstructured panel interviews with immersive, day-long real-business simulation case studies, judged by calibrated senior business leaders using objective rubrics.',
          'Enforced Demographic Adverse Impact Guardrails: audited algorithm scoring continuously against the 4/5ths (80%) disparate impact rule across gender, ethnicity, and socio-economic indicators.',
          'Built Rapid Candidate Feedback Loops: provided every applicant—regardless of outcome—with a personalized cognitive feedback report within 48 hours, preserving candidate NPS and brand goodwill.',
        ],
        result:
          'Compressed end-to-end time-to-hire from 120 days to just 14 days. Recruiter manual review hours dropped by 75% (saving 50,000 hours/year), candidate NPS reached 88%, and the incoming graduate cohort achieved its highest-ever socio-economic and university diversity, with female representation increasing by 16%.',
        hrbpLens: {
          whatThisTeaches:
            'Digital transformation in recruitment is not about replacing human judgment; it is about eliminating administrative drag and pedigree bias at the top of the funnel so humans can focus on deep evaluation at the final stage.',
          whyRoleWasCritical:
            'HR leadership persuaded skeptical executive vice presidents to abandon their bias for hiring only from elite alma maters, proving through predictive performance data that cognitive aptitude outperformed college prestige.',
          checklist: [
            'Dismantle top-of-funnel resume screening to eliminate pedigree and socio-economic bias.',
            'Mandate that automated screening tools provide every candidate with developmental feedback within 48 hours.',
            'Audit AI scoring quarterly across demographic subgroups to ensure zero adverse disparate impact.',
          ],
        },
      },
    ],
    stepByStepProcess: {
      title: 'The 5-Phase HR Tech RFP & Implementation Playbook',
      intro: 'Follow this proven framework when evaluating and deploying enterprise workforce technology:',
      steps: [
        {
          stepNumber: 1,
          title: 'Requirements Matrix & Persona Mapping',
          action:
            'Conduct cross-functional discovery workshops with line managers, recruiters, payroll specialists, and employees. Group requirements into Mandatory (P0), High Value (P1), and Nice-to-Have (P2).',
          proTip: 'Never allow vendors to demo off canned scripts; force them to execute your top 5 complex internal scenarios live in their staging sandbox.',
        },
        {
          stepNumber: 2,
          title: 'Rigorous RFP Scoring & Security Due Diligence',
          action:
            'Issue standardized RFP questionnaires covering functional depth, SOC-2 Type II certification, ISO 27001 compliance, GDPR/DPDP readiness, and open REST API availability.',
        },
        {
          stepNumber: 3,
          title: '5-Year Total Cost of Ownership (TCO) Modeling',
          action:
            'Model license fees, professional implementation services (typically 1.0× to 1.5× first-year license), data migration costs, custom API connectors, and annual 5-8% escalation buffers.',
        },
        {
          stepNumber: 4,
          title: 'Phased Cutover & Dual-Run Pilot',
          action:
            'Execute a phased rollout starting with Core Employee Data & Leave/Attendance, followed by Payroll, then Performance and Talent. Run parallel dual payrolls for at least 2 consecutive months.',
          proTip: 'A single unverified payroll cycle can instantly destroy employee trust in the new platform.',
        },
        {
          stepNumber: 5,
          title: 'Adoption Measurement & Continuous Value Realization',
          action:
            'Track system login frequency, mobile app active usage, manager self-service (MSS) approval turnaround times, and support ticket escalation volumes on weekly executive dashboards.',
        },
      ],
    },
    commonMistakes: [
      {
        mistake: 'Buying based on executive sales demos rather than actual integration feasibility',
        whyItFails: 'Vendors show slick frontends while hiding that syncing with your on-premise ERP requires ₹35L in custom middleware coding.',
        strategicFix: 'Demand live API payload testing and architecture sign-off from your Enterprise IT team before commercial execution.',
      },
      {
        mistake: 'Replicating broken offline paper processes directly into software workflows',
        whyItFails: 'Digitizing a bureaucratic 7-level approval chain simply creates automated bureaucracy at digital speed.',
        strategicFix: 'Radically simplify approval matrices to maximum 2 steps (Manager + HRBP) before configuring system workflows.',
      },
      {
        mistake: 'Underestimating historical data cleansing timelines',
        whyItFails: 'Migrating duplicate, unverified, or incomplete employee records results in payroll calculation failures on cutover day.',
        strategicFix: 'Lock master data formats and conduct mandatory employee self-verification sprints 60 days prior to migration.',
      },
    ],
  },
  keyTakeaways: [
    'Enterprise HR Tech TCO is typically 2.5× the base software subscription fee once integration, change management, and data migration are tallied.',
    'System adoption depends 80% on manager self-service UX and 20% on back-office HR administrator tooling.',
    'Modern HR stacks must prioritize Open API architectures to avoid vendor lock-in and enable best-of-breed tool connectivity.',
    'Parallel dual-payroll runs for 2 consecutive cycles are an inviolable risk safeguard before decommissioning legacy payroll systems.',
  ],
  financialImpact: {
    title: 'Quantifying Enterprise HR Tech ROI & Cost Avoidance',
    metricExampleINR:
      'Replacing manual spreadsheets with an integrated ATS & HRIS (₹25L annual investment) saves 2,400 recruiter hours (₹28.8L), eliminates recruitment agency fees by 40% (₹45L saved), and prevents statutory payroll miscalculation fines (₹12L) = Net ₹60.8L First-Year Value.',
    metricExampleUSD:
      'Deploying an automated HR tech stack ($35,000/yr) saves 2,400 recruiter/ops hours ($42,000), reduces third-party agency reliance ($65,000), and eliminates compliance fines ($18,000) = Net $89,000 Annual Value (254% ROI).',
    formula:
      'HR Tech ROI % = [ (Hours Saved × Blended Hourly Wage) + Agency Cost Avoidance + Compliance Risk Reduction - Total Annual TCO ] ÷ Total Annual TCO × 100',
    cfoTip:
      'Position HR tech investments as workforce capacity multipliers rather than overhead costs by explicitly showing how automating 2,000+ administrative hours frees human capital to drive revenue operations.',
  },
  legalCompliance: {
    title: 'Global Employee Data Privacy & Cross-Border Architecture',
    overview:
      'Modern HRIS platforms process highly sensitive personally identifiable information (PII), biometric clock-in logs, and health records across international server networks, triggering complex compliance mandates across multiple legal frameworks.',
    countries: [
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'Digital Personal Data Protection (DPDP) Act, 2023',
        keyRule:
          'Requires unambiguous consent or verified employment purpose notice; mandates reasonable security safeguards to prevent employee data breaches with penalties up to ₹250 Crores.',
      },
      {
        jurisdiction: 'European Union',
        flag: '🇪🇺',
        statute: 'GDPR Article 88 & EU-US Data Privacy Framework',
        keyRule:
          'Strict limits on employee consent validity due to workplace power imbalance; cross-border transfer of employee records to non-EU cloud servers requires Standard Contractual Clauses (SCCs).',
      },
      {
        jurisdiction: 'United States',
        flag: '🇺🇸',
        statute: 'CCPA / CPRA & State Biometric Privacy Laws (e.g., Illinois BIPA)',
        keyRule:
          'Requires explicit disclosure of categories of workforce PII collected; biometric punch clocks require written employee releases prior to capture.',
      },
      {
        jurisdiction: 'Singapore',
        flag: '🇸🇬',
        statute: 'Personal Data Protection Act (PDPA)',
        keyRule:
          'Prohibits collection of national identity numbers (NRIC) unless required by law; data intermediaries (cloud HR SaaS) must comply with strict protection provisions.',
      },
    ],
    crossBorderPrivacy:
      'Cloud HRIS instances hosted on AWS/Azure multi-region tenants must configure data residency controls ensuring EU and Indian employee PII resides in geographically localized clusters.',
    auditRiskAlert:
      'Operating unencrypted employee salary spreadsheets or sharing unmasked Aadhaar/SSN numbers over Slack/Teams creates immediate non-compliance exposure under DPDP Sec 8 and GDPR Art 32.',
  },
  scenario: {
    dilemma:
      'Your CHRO wants to sign a 3-year enterprise contract with a Tier-1 US ERP provider (Workday) with an estimated ₹4.5 Crore ($540,000) 3-year TCO. However, your organization consists of 2,200 employees located across India, the Philippines, and Vietnam. The Chief Technology Officer and Regional Operations Heads argue that regional HCM platforms (Darwinbox or Keka) cost less than ₹85 Lakhs ($100,000) and feature superior native statutory tax engines for APAC. The CEO requests your strategic recommendation before the upcoming board review.',
    options: [
      {
        key: 'A',
        text: 'Endorse Workday unconditionally because Fortune 500 branding will impress prospective investors during your upcoming Series D funding round.',
        isCorrect: false,
        feedback:
          'Incorrect. Brand prestige does not compensate for severe functional gaps in local APAC statutory payroll or a 4.5× cost disparity that destroys ROI.',
      },
      {
        key: 'B',
        text: 'Recommend the cheapest possible SMB tool immediately to show instant fiscal austerity to the CFO, disregarding multi-country scalability.',
        isCorrect: false,
        feedback:
          'Incorrect. Choosing an underpowered SMB tool will force manual workarounds and trigger an expensive re-platforming crisis within 18 months.',
      },
      {
        key: 'C',
        text: 'Conduct a formal weighted RFP evaluation benchmarking APAC statutory localization, mobile adoption, API flexibility, and 3-year TCO. Present a comparative business case showing the regional enterprise platform delivers 92% of required capability at 22% of the cost with near-zero customization risk.',
        isCorrect: true,
        feedback:
          'Correct! Strategic HRBPs leverage objective decision scorecards combining functional fit, total cost of ownership, and regional regulatory compliance.',
      },
    ],
  },
  quickCheck: [
    'Does your current HR technology stack rely on manual CSV downloads to reconcile attendance with monthly payroll?',
    'What percentage of your HR technology budget is allocated to post-go-live change management and user training versus vendor licensing?',
    'Can your organization produce a legally compliant employee PII audit log across all integrated SaaS platforms within 48 hours?',
  ],
  furtherReading: [
    {
      title: 'HR Technology Market 2024: The Shift to Skills & Intelligence',
      source: 'Josh Bersin Company Research',
      chapterOrNote: 'Comprehensive analysis of modern enterprise HCM architectures and AI integration vectors.',
    },
    {
      title: 'Gartner Magic Quadrant for Cloud HCM Suites for 1,000+ Employee Enterprises',
      source: 'Gartner Research',
      chapterOrNote: 'Comparative capability evaluation of Tier-1 ERPs vs specialized Regional Cloud Suites.',
    },
    {
      title: 'Digital Transformation in Human Resources: Overcoming the Implementation Chasm',
      source: 'MIT Sloan Management Review',
      chapterOrNote: 'Frameworks for managing workforce adoption and preventing software shelfware.',
    },
  ],
  quizQuestions: [
    {
      id: 1,
      question: 'Which component is traditionally the single largest hidden driver of 5-year HR Tech Total Cost of Ownership (TCO)?',
      options: [
        { key: 'A', text: 'Software license subscription fees' },
        { key: 'B', text: 'Implementation consulting, systems integration, and internal change management' },
        { key: 'C', text: 'Cloud hosting server electricity costs' },
        { key: 'D', text: 'Hardware monitor replacements for HR staff' },
      ],
      correctAnswer: 'B',
      explanation:
        'Professional implementation services, custom API middleware connectors, data cleansing, and user training routinely equal or exceed base license fees.',
    },
    {
      id: 2,
      question: 'Under India’s Digital Personal Data Protection (DPDP) Act 2023, what is the primary compliance requirement regarding employee data processed by cloud HRIS systems?',
      options: [
        { key: 'A', text: 'All employee data must be stored exclusively on paper records in fireproof safes' },
        { key: 'B', text: 'Processing requires legitimate use grounds or valid notice, with strict security safeguards against unauthorized access' },
        { key: 'C', text: 'HR is forbidden from storing employee performance reviews digitally' },
        { key: 'D', text: 'Companies must delete all employee records immediately after monthly payroll execution' },
      ],
      correctAnswer: 'B',
      explanation:
        'The DPDP Act mandates clear notice/consent frameworks for personal data and imposes severe penalties up to ₹250 Crores for failure to maintain security safeguards.',
    },
    {
      id: 3,
      question: 'What is the primary operational purpose of running "Parallel Dual-Payroll" during an HRIS migration cutover?',
      options: [
        { key: 'A', text: 'To pay employees twice in the first month as a celebration bonus' },
        { key: 'B', text: 'To test whether the marketing department can access payroll files' },
        { key: 'C', text: 'To run legacy and new payroll calculations concurrently to identify and resolve calculation discrepancies before live cutover' },
        { key: 'D', text: 'To comply with stock exchange dividend distribution guidelines' },
      ],
      correctAnswer: 'C',
      explanation:
        'Dual-running identifies tax rounding variances, overtime formula glitches, and deduction errors while the legacy system serves as a foolproof safety net.',
    },
    {
      id: 4,
      question: 'Which architectural shift distinguishes "Systems of Intelligence" from traditional "Systems of Record"?',
      options: [
        { key: 'A', text: 'Systems of Intelligence replace monitors with virtual reality headsets' },
        { key: 'B', text: 'Systems of Record only work on weekends, while Systems of Intelligence run on holidays' },
        { key: 'C', text: 'Systems of Intelligence actively synthesize workforce data to provide real-time recommendations, flight-risk alerts, and predictive actions' },
        { key: 'D', text: 'Systems of Intelligence do not require any employee data input' },
      ],
      correctAnswer: 'C',
      explanation:
        'Systems of Record store passive historical facts; Systems of Intelligence use algorithms and predictive models to guide proactive managerial decisions.',
    },
    {
      id: 5,
      question: 'When evaluating Core HRIS software for a rapidly expanding company across India and Southeast Asia, why do regional enterprise platforms (e.g., Darwinbox) often outperform Western legacy suites (e.g., Workday)?',
      options: [
        { key: 'A', text: 'They do not require internet access' },
        { key: 'B', text: 'They provide native statutory payroll localization, regional attendance nuances, and mobile-first UX at a competitive regional TCO' },
        { key: 'C', text: 'Western ERP suites are legally banned in APAC territories' },
        { key: 'D', text: 'Regional platforms only manage blue-collar manufacturing workers' },
      ],
      correctAnswer: 'B',
      explanation:
        'Complex regional tax regimes, variable statutory allowances, and mobile attendance workflows are built natively into regional leaders without exorbitant custom coding.',
    },
  ],
};

// -------------------------------------------------------------
// DAY 27: AI in HR & People Analytics Automation (FLAGSHIP DAY)
// -------------------------------------------------------------
export const day27Content: Week6DayContent = {
  dayNumber: 27,
  title: 'AI in HR & People Analytics Automation',
  badgeText: 'Flagship Masterclass',
  lesson: {
    overview:
      'Artificial Intelligence represents the most disruptive capability leap in the history of human capital management. From predictive attrition algorithms and natural language job architecture to automated talent redeployment and intelligent employee relation triage, AI empowers HRBPs to transition from reactive transactional firefighting to strategic workforce architects. However, realizing sustainable value requires mastering prompt engineering, understanding the mechanics of predictive machine learning, and rigorously enforcing ethical and legal guardrails against algorithmic bias.',
    coreConcepts: [
      'The 5 Applied AI Vectors in Modern Human Capital: (1) Talent Acquisition AI (semantic resume matching, automated candidate sourcing, skills inference); (2) Performance & Goal AI (continuous feedback summarization, goal alignment NLP, bias detection in reviews); (3) Learning & Mobility AI (dynamic skills taxonomy mapping, personalized career pathways); (4) Predictive People Analytics (attrition flight-risk modeling, flight-risk drivers, organizational network analysis); (5) Generative AI & Automation (policy drafting, executive briefing preparation, structured ER investigation synthesis).',
      'The 5 Core Prompt Engineering Patterns for HRBPs: Persona-Task-Context-Constraint (PTCC), Few-Shot Demonstration, Chain-of-Thought (CoT) Reasoning, Multi-Perspective Critique, and Role-Playing Simulation.',
      'Predictive Modeling Mechanics & Flight-Risk Diagnostics: How logistic regression, random forests, and gradient boosting algorithms evaluate compensation compression, tenure cliffs, manager turnover, and badge-swipe anomalies to predict flight risk with quantified confidence intervals.',
      'Algorithmic Bias & Adverse Impact Mitigation: Understanding disparate impact (the 80% / 4-fifths rule), training data skewness, proxy variable bias (e.g., zip codes correlating with race/caste), and why black-box automated candidate rejections violate international employment standards.',
    ],
    deepDiveParagraphs: [
      'Generative AI has democratized executive-level HR capabilities, allowing a single strategic HRBP to synthesize months of organizational data in seconds. However, the quality of AI output is strictly bound by the fidelity of the prompt. Mediocre, unstructured queries like "write a job description for an engineer" yield generic, clichéd text laden with unconscious gender bias. Conversely, applying the PTCC pattern (Persona: Principal Talent Architect; Task: Structure a Level 5 Distributed Systems Engineer JD; Context: Scaling a fintech payments engine to 50M transactions/day; Constraints: Zero biased adjectives, clear measurable OKRs for first 180 days, compliant with India DPDP and US EEOC) yields world-class organizational assets in minutes.',
      'Predictive people analytics represents the next frontier of workforce retention. Rather than waiting for exit interviews to discover why top performers resign, sophisticated HR organizations deploy predictive retention engines. These models aggregate anonymized telemetry—such as tenure milestones, compa-ratio stagnation, promotion latency, pulse sentiment drops, and organizational network isolation—to flag high-impact flight risks 90 days before formal resignation notice. Crucially, the algorithm must never automate punitive actions; it serves as an advisory alert directing the HRBP to initiate targeted career development conversations, equity refreshes, or internal mobility options.',
      'Nevertheless, ethical governance remains the ultimate responsibility of the HRBP. The cautionary tale of Amazon scrapping its experimental hiring algorithm—which taught itself to penalize resumes containing the word "women\'s" because it was trained on a decade of male-dominated tech resumes—underscores that AI mirrors historical human prejudice. Under the European Union AI Act and NYC Local Law 144, automated employment decision tools (AEDTs) are formally designated as "High-Risk Systems." HRBPs must institute mandatory annual adverse impact audits, preserve human-in-the-loop decision vetoes, and guarantee explainability for any AI-influenced workforce action.',
    ],
    caseStudies: [
      {
        flag: '🇺🇸',
        company: 'Amazon',
        badge: 'Algorithmic Governance Failure',
        title: 'Scrapping the Machine Learning Recruiting Tool Due to Systemic Training Data Gender Bias',
        description:
          'Amazon built an automated resume ranking engine designed to mechanize software engineering hiring, only to discover the model had taught itself to systematically penalize female candidates.',
        impactMetric: 'Dismantled experimental recruiting algorithm, instituted global mandatory AI bias testing, and catalyzed international workplace AI legislation.',
        background:
          'In 2014, Amazon’s machine learning engineering teams in Edinburgh began building an automated resume screening system to rate incoming engineering candidates on a 1-to-5 star scale, aiming to automate the first-round hiring screen.',
        problem:
          'The engine was trained on 10 years of historical resumes submitted to Amazon—a period during which the tech industry and Amazon’s technical workforce were overwhelmingly male. In 2015, HR and machine learning auditors discovered the model had taught itself that male candidates were preferred. The algorithm actively penalized resumes that included the word "women’s" (such as "president of women’s chess club") and downgraded graduates of all-female colleges, even after programmers scrubbed explicit gender fields.',
        actions: [
          'Audited Algorithmic Proxy Variables: discovered that natural language processing (NLP) models identified masculine-coded verbs ("executed", "captured", "spearheaded") as statistically correlated with historic hiring success.',
          'Attempted Algorithmic Neutralization: engineers altered the code to make the model neutral to explicit keywords, but could not guarantee the system would not invent other non-neutral proxy markers (e.g., phrasing, athletic clubs).',
          'HR Leadership Intervened to Halt Production Rollout: the People Operations leadership team refused to approve the system for live production hiring, declaring that an unexplainable, biased algorithm violated federal anti-discrimination standards under Title VII.',
          'Formally Scrapped the Tool in 2017: disbanded the project team and prohibited automated resume-ranking algorithms from making autonomous candidate selection or rejection decisions.',
          'Established Corporate Responsible AI Principles: created a dedicated cross-functional AI ethics board requiring empirical adverse impact audits and mandatory "human-in-the-loop" decision ownership for all future talent technology.',
        ],
        result:
          'Avoided catastrophic federal civil rights lawsuits from the US EEOC and protected the company from massive brand damage. The case became the world’s definitive textbook example of training data bias, directly inspiring NYC Local Law 144 and the EU AI Act (Annex III High-Risk classification).',
        hrbpLens: {
          whatThisTeaches:
            'Machine learning models do not invent the future; they mathematically replicate the past. If your historical hiring data was biased, your AI will automate and accelerate discrimination with mathematical efficiency.',
          whyRoleWasCritical:
            'HR leadership possessed the courage and governance backbone to shut down a multi-million-dollar technical project developed by brilliant machine learning scientists, prioritizing legal compliance and ethical equity over hiring speed.',
          checklist: [
            'Demand complete transparency into the training data origin and demographic composition of any talent AI tool.',
            'Never allow automated algorithmic candidate rejections without documented human verification.',
            'Test candidate screening models against the 4/5ths (80%) disparate impact rule across gender and protected demographic groups.',
          ],
        },
      },
      {
        flag: '🇮🇳',
        company: 'Flipkart',
        badge: 'Predictive People Analytics',
        title: 'Deploying an Attrition Prediction Model Flagging Delivery Executive Flight Risk 30 Days Ahead',
        description:
          'Flipkart built a machine learning retention engine that predicted frontline delivery associate attrition with 85% accuracy, enabling proactive hub-level stay interventions.',
        impactMetric: 'Reduced voluntary frontline attrition by 22%, saving ₹14.8 Crores in peak-season replacement costs and stabilizing Big Billion Days fulfillment.',
        background:
          'Flipkart’s supply chain division (eKart) employs over 50,000 frontline delivery executives (wishmasters) and warehouse associates across India, providing the backbone for nationwide e-commerce logistics.',
        problem:
          'Voluntary frontline delivery attrition during high-intensity festival sale periods (such as The Big Billion Days) regularly spiked to 35-40% per month. Replacing and onboarding a delivery associate cost ₹28,000 in background checks, uniform kits, route training, and delivery supervisor shadow days. Late-stage festival resignations caused massive delivery delays, crushed customer CSAT, and cost over ₹32 Crores in peak-season overtime and emergency contractor surge rates.',
        actions: [
          'Built Multi-Variable Machine Learning Retention Model: data science and HRBPs analyzed 40+ operational variables—including route difficulty, average daily rain exposure, payout delay latency, customer rating friction, and hub manager turnover.',
          'Identified the Leading Flight Indicators: discovered that flight risk was driven primarily by 3 variables: sudden reduction in daily package allocations, delivery route travel distances exceeding 35 km/day on two-wheelers, and payment reconciliation disputes.',
          'Implemented a 30-Day Early Warning Dashboard: trained a gradient boosting model achieving 85% predictive accuracy, alerting local hub HRBPs 30 days before an associate reached their predicted tipping point.',
          'Instituted Proactive "Wishmaster Care Labs": hub HRBPs conducted structured, empathetic 10-minute check-ins focused on resolving route fatigue, providing rain gear, and correcting incentive payout discrepancies.',
          'Redesigned Milestone Retention Bonuses: introduced 60-day and 90-day retention bonuses timed to precede historical attrition cliff weeks during the festive quarter.',
        ],
        result:
          'Reduced monthly frontline delivery attrition from 38% to 16% across 220 fulfillment hubs. Saved Flipkart ₹14.8 Crores in festive hiring and emergency contractor expenses, and achieved a 99.4% on-time delivery rate during peak Big Billion Days volume.',
        hrbpLens: {
          whatThisTeaches:
            'Predictive analytics delivers value only when paired with compassionate, operational human intervention. A prediction dashboard without an empathetic HRBP on the ground is just useless digital overhead.',
          whyRoleWasCritical:
            'Hub HRBPs translated algorithmic risk scores into operational trust: listening to rider grievances, resolving payout disputes, and coaching hub managers to treat delivery executives with dignity.',
          checklist: [
            'Identify operational telemetry (route distance, ticket loads, compa-ratio stagnation) as predictive flight drivers.',
            'Ensure predictive alerts trigger listening-oriented stay interviews rather than accusatory or defensive manager behavior.',
            'Tie retention bonuses to predictive attrition cliff timelines to maximize financial return on retention capital.',
          ],
        },
      },
    ],
    stepByStepProcess: {
      title: 'The HRBP Ethical AI Deployment Governance Workflow',
      intro: 'Follow these 5 mandatory guardrails before approving any AI system touching the employee lifecycle:',
      steps: [
        {
          stepNumber: 1,
          title: 'Conduct an Adverse Impact Baseline Audit',
          action:
            'Test the tool against historical candidate datasets. Calculate selection ratios across protected categories (gender, race, caste, age) to verify compliance with the 4/5ths (80%) rule.',
          proTip: 'Never trust vendor self-certification; mandate independent third-party bias audit reports.',
        },
        {
          stepNumber: 2,
          title: 'Establish Mandatory Human-in-the-Loop Safeguards',
          action:
            'Formally prohibit 100% automated rejection or disciplinary decisions. Ensure every algorithmically generated score serves only as an assistive recommendation reviewed by a certified human evaluator.',
        },
        {
          stepNumber: 3,
          title: 'Deploy Data Privacy & Anonymization Scrubber',
          action:
            'Strip PII (names, residential addresses, college names, graduation years) before feeding resume text into Large Language Model inference endpoints to mitigate demographic bias and protect privacy.',
        },
        {
          stepNumber: 4,
          title: 'Formulate an Algorithmic Explainability Dossier',
          action:
            'Ensure the system can clearly articulate the exact job-related competencies and skill scores that determined a candidate’s rank, fulfilling EU AI Act transparency mandates.',
        },
        {
          stepNumber: 5,
          title: 'Implement Continuous Model Drift Monitoring',
          action:
            'Review quarterly algorithmic scoring distributions. Watch for model drift where changing organizational terminology unintentionally shifts ranking weights over time.',
        },
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using public consumer AI tools with confidential employee salary or disciplinary data',
        whyItFails: 'Entering employee names and grievance details into consumer LLMs breaches corporate confidentiality and violates GDPR/DPDP.',
        strategicFix: 'Ensure your enterprise uses dedicated API endpoints or private cloud tenants with zero-data-retention agreements.',
      },
      {
        mistake: 'Treating predictive flight-risk scores as deterministic proof an employee is leaving',
        whyItFails: 'Managers confront employees aggressively, damaging trust and accelerating the very departure the model sought to prevent.',
        strategicFix: 'Train leaders to use predictive insights as a silent cue to schedule supportive, listening-oriented stay interviews.',
      },
      {
        mistake: 'Relying on generic prompts for mission-critical HR deliverables',
        whyItFails: 'Generic prompts produce hallucinated, legalistic mush that damages executive credibility during board reviews.',
        strategicFix: 'Utilize specialized multi-step prompt engineering frameworks (e.g., PTCC and Few-Shot) with strict constraint guidelines.',
      },
    ],
  },
  keyTakeaways: [
    'AI in HR must always operate as an "assistive co-pilot with human oversight," never as an autonomous judge of employment decisions.',
    'The 4/5ths (80%) rule is the mathematical bedrock of algorithmic equity: selection rates for any demographic group must not fall below 80% of the highest group.',
    'Mastering prompt engineering (PTCC, Chain-of-Thought) enables HRBPs to generate high-fidelity policies, interview guides, and executive memos in minutes.',
    'Under the EU AI Act, workforce AI systems are classified as High-Risk (Annex III), carrying fines up to €35M or 7% of global annual turnover for non-compliance.',
  ],
  financialImpact: {
    title: 'Financial Value Creation: AI-Powered Talent Optimization',
    metricExampleINR:
      'Deploying predictive retention AI flags 12 critical flight-risk senior system architects early; structured stay-interviews retain 8 of them. Avoiding 8 replacements at ₹32L CTC (replacement cost 2.5× CTC = ₹80L per loss) saves ₹6.4 Crores in turnover damage against a ₹35L AI software investment = Net ₹6.05 Cr Value (1,728% ROI).',
    metricExampleUSD:
      'Predictive talent intelligence retains 8 key software architects ($160,000 salary; 2.5× turnover replacement cost = $400,000 per loss). Preserving $3,200,000 in human capital against a $45,000 annual AI platform license creates 7,011% Net ROI.',
    formula:
      'AI Human Capital ROI = [ (Retained Key Personnel × Replacement Cost Multiplier) + Recruiter Productivity Hours Saved - Annual AI Licensing & Audit Costs ] ÷ Total AI Investment',
    cfoTip:
      'Frame AI in talent retention as financial risk hedging: losing two top-billing enterprise account executives costs more in lost pipeline than your entire enterprise HR technology budget for the year.',
  },
  legalCompliance: {
    title: 'International Legal & Regulatory Architecture for HR AI',
    overview:
      'The regulatory landscape governing artificial intelligence in the workplace has shifted from voluntary ethics guidelines to binding statutory liability with severe financial and criminal penalties.',
    countries: [
      {
        jurisdiction: 'European Union',
        flag: '🇪🇺',
        statute: 'EU Artificial Intelligence Act (2024), Annex III High-Risk Classification',
        keyRule:
          'Workplace AI systems used for recruitment, task allocation, performance monitoring, or termination are classified as High-Risk. Requires mandatory conformity assessments, fundamental rights impact assessments, human oversight, and data governance.',
      },
      {
        jurisdiction: 'United States',
        flag: '🇺🇸',
        statute: 'NYC Local Law 144 & EEOC Guidance on Algorithmic Decision-Making',
        keyRule:
          'Mandates annual independent bias audits for automated employment decision tools (AEDTs); employers must post audit results publicly and provide 10-day notice to candidates.',
      },
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'DPDP Act 2023 & NITI Aayog Responsible AI Framework',
        keyRule:
          'Employee consent must be explicit if training internal machine learning models on internal communications or performance logs; data fiduciary obligations apply.',
      },
      {
        jurisdiction: 'United Kingdom',
        flag: '🇬🇧',
        statute: 'Equality Act 2010 & ICO AI and Data Protection Guidance',
        keyRule:
          'Employers are vicariously liable if an AI tool indirectly discriminates against individuals with protected characteristics (disability, age, sex).',
      },
    ],
    crossBorderPrivacy:
      'Organizations using cloud-based AI APIs (e.g., OpenAI, Anthropic, Google Cloud) must execute Data Processing Addendums (DPAs) guaranteeing enterprise customer data is never used to train foundational public models.',
    auditRiskAlert:
      'Deploying an un-audited automated candidate resume ranking tool in jurisdictions like New York City or the EU can trigger statutory fines of $1,500 per candidate per day under Local Law 144.',
  },
  scenario: {
    dilemma:
      'Your Head of Talent Acquisition is excited to launch an AI candidate ranking software that scores thousands of incoming campus resumes from 1 to 100, automatically rejecting anyone scoring below 75 without any human review. The vendor claims a 99% accuracy rate and promises to cut hiring time by 70%. When you ask for the algorithmic audit documentation, the vendor admits the model was trained on the company’s past 5 years of top-rated engineering hires—a cohort that happens to be 88% male and 92% from elite urban institutions.',
    options: [
      {
        key: 'A',
        text: 'Authorize full immediate deployment across all open engineering positions because cutting hiring cycle time by 70% is the CEO’s primary Q3 OKR.',
        isCorrect: false,
        feedback:
          'Incorrect. Launching a model trained on heavily skewed historical data without human oversight creates severe legal liability, systemic bias, and reputational disaster.',
      },
      {
        key: 'B',
        text: 'Ban all forms of artificial intelligence and machine learning permanently across the HR organization due to regulatory fear.',
        isCorrect: false,
        feedback:
          'Incorrect. Blanket bans cripple organizational competitiveness and ignore the immense, safe productivity gains achievable through responsible AI design.',
      },
      {
        key: 'C',
        text: 'Halt autonomous rejections immediately. Mandate a pilot in "shadow-mode" with human-in-the-loop oversight, commission an independent adverse impact bias audit across protected demographic cohorts, and strip proxy variables before allowing the tool to serve purely as an assistive recommender.',
        isCorrect: true,
        feedback:
          'Correct! Responsible HR leadership mandates empirical bias auditing, maintains human decision authority, and ensures compliance with global AI governance standards.',
      },
    ],
  },
  quickCheck: [
    'Does your organization currently allow hiring managers to feed confidential candidate resumes into public, consumer-facing AI chatbots?',
    'If challenged by an unsuccessful candidate, can your talent team articulate the exact objective criteria behind an algorithmically influenced ranking?',
    'Has your HR team tested its AI tools against the 4/5ths (80%) rule to ensure no demographic group suffers disparate impact?',
  ],
  furtherReading: [
    {
      title: 'Artificial Intelligence in the Workplace: Legal & Ethical Guidelines for HR',
      source: 'Equal Employment Opportunity Commission (EEOC)',
      chapterOrNote: 'Federal technical assistance on Title VII and algorithmic decision-making tools.',
    },
    {
      title: 'EU AI Act: Navigating Annex III High-Risk Obligations for People Leaders',
      source: 'European Commission Regulatory Dossier',
      chapterOrNote: 'Comprehensive compliance roadmap for enterprise recruitment and talent monitoring systems.',
    },
    {
      title: 'Prompt Engineering for Enterprise Talent Architecture',
      source: 'MIT Center for Information Systems Research',
      chapterOrNote: 'Practical prompt design patterns for workflow automation, skills ontology, and employee communications.',
    },
  ],
  quizQuestions: [
    {
      id: 1,
      question: 'Under the European Union Artificial Intelligence Act (2024), how are AI systems utilized in recruitment, performance evaluation, and workplace monitoring classified?',
      options: [
        { key: 'A', text: 'Minimal Risk (Unregulated)' },
        { key: 'B', text: 'High Risk (Annex III) requiring mandatory conformity audits and human oversight' },
        { key: 'C', text: 'Permitted only on national holidays' },
        { key: 'D', text: 'Completely prohibited under all circumstances' },
      ],
      correctAnswer: 'B',
      explanation:
        'The EU AI Act classifies employment and workforce management AI systems as High-Risk (Annex III), subjecting them to strict conformity assessments, data governance, and logging rules.',
    },
    {
      id: 2,
      question: 'In prompt engineering for HRBPs, what does the PTCC framework stand for?',
      options: [
        { key: 'A', text: 'Payroll, Taxes, Compliance, Calculation' },
        { key: 'B', text: 'Persona, Task, Context, Constraints' },
        { key: 'C', text: 'Personnel, Training, Coaching, Career' },
        { key: 'D', text: 'Predictive, Testing, Calibration, Control' },
      ],
      correctAnswer: 'B',
      explanation:
        'PTCC stands for Persona (role adopted), Task (action required), Context (organizational background), and Constraints (boundaries, tone, format, and legal limits).',
    },
    {
      id: 3,
      question: 'What is the standard mathematical threshold established by the "4/5ths (80%) Rule" used to detect adverse impact in selection procedures?',
      options: [
        { key: 'A', text: 'At least 80% of all applicants must be hired' },
        { key: 'B', text: 'The selection rate for any protected demographic group must be at least 80% of the selection rate for the highest group' },
        { key: 'C', text: '80% of job descriptions must be generated by generative AI' },
        { key: 'D', text: 'Candidate interviews must last exactly 80 minutes' },
      ],
      correctAnswer: 'B',
      explanation:
        'Under EEOC and international labor standards, if a group’s selection rate is less than 80% (4/5ths) of the most-selected group, it serves as prima facie evidence of adverse impact.',
    },
    {
      id: 4,
      question: 'Why did Amazon famously abandon its experimental automated hiring algorithm in 2018?',
      options: [
        { key: 'A', text: 'The servers were too noisy for the Seattle office' },
        { key: 'B', text: 'The algorithm learned historical bias from 10 years of male-dominated resumes and systematically penalized female applicants' },
        { key: 'C', text: 'Candidates refused to use computers to apply for jobs' },
        { key: 'D', text: 'The software accidentally sent job offers to employees of competing retailers' },
      ],
      correctAnswer: 'B',
      explanation:
        'Because historical training data was heavily skewed toward male candidates, the machine learning model taught itself that male applicants were preferable and penalized words like "women\'s".',
    },
    {
      id: 5,
      question: 'What is the primary risk of entering sensitive employee grievance details or salary compensation records into public, consumer-facing AI chatbots?',
      options: [
        { key: 'A', text: 'The chatbot might ask for a salary increment' },
        { key: 'B', text: 'Data leakage and violation of international privacy laws (GDPR, DPDP) as queries may be stored and used to train public models' },
        { key: 'C', text: 'The computer screen will turn off automatically' },
        { key: 'D', text: 'Public chatbots will send automatic emails to all company employees' },
      ],
      correctAnswer: 'B',
      explanation:
        'Public models frequently retain conversation prompts for model training, creating catastrophic confidentiality breaches and severe regulatory liability.',
    },
  ],
};

// -------------------------------------------------------------
// AI Prompt Library Data (15 Prompts across 5 Categories)
// -------------------------------------------------------------
export const aiPromptLibrary: AIPromptItem[] = [
  // Category 1: Sourcing & Outreach (3 prompts)
  {
    id: 'p1',
    category: 'Sourcing & Outreach',
    title: 'Advanced Boolean & Semantic Search String Generator',
    description: 'Generates cross-platform Boolean search strings for LinkedIn Recruiter, GitHub, and Google X-ray tailored to niche technical roles.',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 380,
    promptText: `Act as a Principal Technical Talent Sourcing Architect. 
TASK: Build 3 precision Boolean search strings (Standard LinkedIn, Google X-ray for GitHub, and Boolean for Naukri/JobBoards) for the following role:
- Role: Staff Distributed Systems Engineer
- Core Skills: Golang, Rust, High-throughput Kafka, Kubernetes, Distributed Consensus (Raft/Paxos)
- Location: Bengaluru, India (or Remote India)
- Seniority: 8-12 years experience, excluding entry-level and generic web developers

CONSTRAINTS:
1. Include industry synonyms and common spelling variations.
2. Use NOT operators to eliminate QA, DevOps, and Junior/Frontend developers.
3. Provide a brief 1-sentence logic explanation for each string.`,
    sampleOutput: `LinkedIn String: ("Staff Engineer" OR "Principal Engineer" OR "Lead Engineer") AND (Golang OR Go OR Rust) AND (Kafka OR "distributed systems" OR "Raft" OR "Paxos") AND (Kubernetes OR K8s) NOT ("Frontend" OR "QA" OR "Manual Tester")`,
  },
  {
    id: 'p2',
    category: 'Sourcing & Outreach',
    title: 'High-Response Hyper-Personalized Passive Candidate Pitch',
    description: 'Creates a compelling, tailored outreach email for passive tier-1 talent focusing on impact, technical challenge, and autonomy.',
    recommendedModel: 'Claude 3.5 Sonnet / Gemini 1.5 Pro',
    estimatedTokens: 420,
    promptText: `Act as an Executive Talent Partner at a high-growth fintech unicorn ($800M valuation).
TASK: Draft a personalized, non-salesy LinkedIn InMail to a passive Senior Director of Engineering currently at a legacy IT services firm.
- Target Profile: 14 years experience, leads a team of 40, recently published a technical paper on event-driven microservices.
- Opportunity: VP of Platform Engineering, reporting directly to CTO, owning architecture scaling from 10M to 100M daily transactions.
- Tone: Intellectual peer, respectful of their time, focused on architectural autonomy and equity upside.
- Length: Under 175 words. Include a low-friction call-to-action (15-min exploratory audio call, no resume required).`,
    sampleOutput: `Subject: Your paper on event-driven microservices & our 100M tx/day scaling frontier...`,
  },
  {
    id: 'p3',
    category: 'Sourcing & Outreach',
    title: 'Passive Talent Competitor Talent-Mapping Framework',
    description: 'Analyzes public market movements and structures an outbound poaching battle-card against direct competitors.',
    recommendedModel: 'GPT-4o / Claude 3.5 Sonnet',
    estimatedTokens: 450,
    promptText: `Act as a Strategic Talent Intelligence Analyst.
TASK: Create a talent-mapping battle-card for hiring Senior Product Managers from enterprise SaaS competitors experiencing recent restructuring or hiring freezes.
- Focus: Highlight 3 compelling Employee Value Proposition (EVP) differentiators: faster shipping cycles, uncapped equity upside, and zero bureaucracy.
- Deliverable: Provide a 4-touchpoint cadence (Day 1: InMail, Day 4: Content Share, Day 9: Peer Engineer Nudge, Day 14: Final Soft Close) with tailored messaging scripts.`,
    sampleOutput: `Touchpoint 1 (Day 1): Focus on shipping autonomy vs enterprise roadmap stagnation...`,
  },

  // Category 2: JD Optimization (3 prompts)
  {
    id: 'p4',
    category: 'JD Optimization',
    title: 'De-Biasing & Gender-Neutral Language Transformer',
    description: 'Scans existing job descriptions to replace masculine-coded aggressive language with inclusive, competency-based phrasing.',
    recommendedModel: 'GPT-4o / Claude 3.5 Sonnet',
    estimatedTokens: 410,
    promptText: `Act as a Diversity, Equity & Inclusion (DEI) Talent Specialist.
TASK: Analyze the following job description excerpt and rewrite it to eliminate masculine-coded language, aggressive corporate jargon, and artificial credential barriers.
INPUT TEXT:
"We are looking for a rockstar, aggressive ninja sales hunter to dominate competitors, crush quotas, and thrive in an extreme high-pressure environment. Must have an MBA from a Top-5 premier B-School and 10+ years unbroken track record."
REQUIREMENTS:
1. Replace aggressive idioms ("rockstar", "crush", "dominate") with collaborative, outcome-focused vocabulary.
2. Convert degree requirements to demonstrated skills equivalents (e.g., executive relationship management, complex enterprise deal structuring).
3. Provide a side-by-side comparison table of original phrase vs rewritten phrase with research rationale.`,
    sampleOutput: `Rewritten: "We are seeking a consultative Enterprise Account Director to lead complex client relationships, drive sustainable revenue growth, and foster enduring cross-functional partnerships..."`,
  },
  {
    id: 'p5',
    category: 'JD Optimization',
    title: 'Skills-Based & Outcome-Oriented 30-60-90 Day JD Builder',
    description: 'Transforms traditional "years of experience" job postings into rigorous, outcome-based deliverables tied to business OKRs.',
    recommendedModel: 'Claude 3.5 Sonnet / Gemini 1.5 Pro',
    estimatedTokens: 490,
    promptText: `Act as a VP of People & Organizational Design.
TASK: Convert a conventional job description into a high-performance "Scorecard Job Description" for a Lead HRBP role in a tech company.
Structure must include:
1. Core Mission Statement (Why this role exists in 2 sentences)
2. Quantitative 30-60-90 Day Deliverables (e.g., Day 30: Complete org health audit; Day 60: Redesign attrition scorecard; Day 90: Implement calibration framework)
3. 5 Measurable Competencies (with behavior anchors: 1=Developing, 5=Role Model)
4. Key Business Metrics Impacted (Compa-ratio compliance, Attrition delta, Time-to-fill)
Constraints: Zero clichés ("go-getter", "team player"). Clear accountability.`,
    sampleOutput: `Role Scorecard: Lead HR Business Partner... Mission: Align business unit strategy with human capital capability to accelerate product velocity...`,
  },
  {
    id: 'p6',
    category: 'JD Optimization',
    title: 'Job Architecture Leveling & Career Ladder Calibration',
    description: 'Defines unambiguous scope, autonomy, and impact distinctions between adjacent job levels (e.g., Senior vs Staff vs Principal).',
    recommendedModel: 'GPT-4o / Claude 3.5 Sonnet',
    estimatedTokens: 520,
    promptText: `Act as a Global Compensation & Job Architecture Architect.
TASK: Create a clear leveling matrix differentiating Senior (L4), Lead (L5), and Principal (L6) roles within the Product Management job family.
Evaluate each level across 4 specific dimensions:
1. Scope of Influence (Single team vs Multiple teams vs Company-wide)
2. Decision Autonomy & Ambiguity (Pre-defined goals vs Problem discovery)
3. Technical & Strategic Complexity
4. Mentorship & Organizational Impact
Format as an executive Markdown table followed by 3 concrete boundary examples to resolve promotion calibration debates.`,
    sampleOutput: `| Dimension | L4 (Senior PM) | L5 (Lead PM) | L6 (Principal PM) | ...`,
  },

  // Category 3: Performance & Goals (3 prompts)
  {
    id: 'p7',
    category: 'Performance & Goals',
    title: 'Executive OKR Cascader (Company Strategy to Departmental OKRs)',
    description: 'Cascades top-line board revenue and profitability targets into rigorously measurable departmental and individual OKRs.',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 480,
    promptText: `Act as a Chief Strategy Officer and Senior HRBP.
CONTEXT: The company has set a fiscal year corporate OKR: "Increase Annual Recurring Revenue from ₹200 Cr to ₹320 Cr while improving Net Retention Rate (NRR) from 104% to 118% and maintaining gross margin > 72%."
TASK: Cascade this into aligned Key Performance Results for:
1. Customer Success Department (Focus on churn reduction and expansion)
2. Engineering & Product Department (Focus on platform uptime and enterprise feature delivery)
3. People / HR Department (Focus on critical tech retention and time-to-productivity)
Each department must have 1 Objective and 3 measurable, quantitative Key Results (KRs) with clear baseline and target numbers.`,
    sampleOutput: `Department 3: People / HR... Objective: Build high-retention talent capability supporting 60% revenue expansion...`,
  },
  {
    id: 'p8',
    category: 'Performance & Goals',
    title: 'Constructive Feedback Rephraser (SBI-I Framework)',
    description: 'Rephrases emotional, subjective manager criticism into objective, actionable feedback using the Situation-Behavior-Impact-Inquiry model.',
    recommendedModel: 'GPT-4o / Claude 3.5 Sonnet',
    estimatedTokens: 430,
    promptText: `Act as an Executive Leadership Coach.
INPUT: An angry engineering director writes this performance appraisal for a lead architect:
"He has a terrible attitude, refuses to collaborate, is always arrogant in design reviews, and acts like he knows better than everyone else. He is toxic to team morale."
TASK: Rephrase this critique using the SBI-I (Situation, Behavior, Impact, Inquiry) framework.
1. Strip all subjective character attacks and emotional labels ("terrible attitude", "arrogant", "toxic").
2. Anchor feedback in observable behaviors and specific business consequences (e.g., project delay, junior engineers afraid to speak up).
3. Formulate 2 open-ended coaching questions that invite the architect to reflect and co-create an improvement plan.`,
    sampleOutput: `Situation: During the Sprint 44 Architecture Review... Behavior: When junior engineers proposed alternate cache designs, you interrupted and dismissed their benchmarks... Impact: This created reluctance...`,
  },
  {
    id: 'p9',
    category: 'Performance & Goals',
    title: 'Performance Calibration Defense Narrative Generator',
    description: 'Drafts evidence-based defense narratives for high-performing employees during contentious departmental talent calibration committees.',
    recommendedModel: 'Claude 3.5 Sonnet / Gemini 1.5 Pro',
    estimatedTokens: 470,
    promptText: `Act as an HRBP representing a high-potential Senior Manager of Operations in an executive talent calibration committee.
DATA POINTS:
- Target rating: "Exceeds Expectations" (Top 10% tier; budget is severely constrained).
- Achievements: Delivered ₹3.2 Cr in logistics cost savings (140% of target); mentored 3 team members who received promotions; successfully led ISO audit with zero non-conformances.
- Skepticism from Peer Directors: "She has only been in role for 10 months and didn't spend enough time building relationships with sales."
TASK: Draft a 2-minute persuasive verbal defense for the HRBP to present to the calibration committee.
- Use the Maister Trust framework (demonstrating Credibility, Reliability, and Objective Business Impact).
- Address the tenure objection directly and show why under-rewarding her creates severe retention risk.`,
    sampleOutput: `Colleagues, let's look at the verified data: over the past 10 months, she has delivered ₹3.2 Cr in validated bottom-line savings...`,
  },

  // Category 4: Policy & ER (3 prompts)
  {
    id: 'p10',
    category: 'Policy & ER',
    title: 'Comprehensive Workplace AI Acceptable Use Policy',
    description: 'Drafts a legally sound, enterprise-grade AI governance policy compliant with Indian DPDP Act 2023 and EU GDPR standards.',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 550,
    promptText: `Act as a Labor Law Attorney and Chief People Officer.
TASK: Draft a comprehensive Enterprise Generative AI Acceptable Use Policy for an organization of 2,500 employees.
Mandatory Sections:
1. Purpose & Scope (Covering full-time, contract, and vendor personnel)
2. Permitted vs Prohibited Use Cases (Explicitly forbidding uploading customer PII, unreleased financials, trade secrets, or employee medical/disciplinary data to public models)
3. Intellectual Property & Code Ownership (Rules for engineers using GitHub Copilot / Cursor)
4. Verification & Hallucination Clause (Employee accountability for factual verification)
5. Disciplinary Consequences for Non-Compliance (Referencing DPDP 2023 and IT Act 2000)
Tone: Enabling yet legally stringent; clear bullet points.`,
    sampleOutput: `Enterprise Policy #HR-AI-2024: Acceptable Use of Generative AI Systems... 1. Purpose... 2. Absolute Prohibitions...`,
  },
  {
    id: 'p11',
    category: 'Policy & ER',
    title: 'POSH Investigation Neutral Interview Question Protocol',
    description: 'Generates legally vetted, trauma-informed, non-leading interview questions for an Internal Committee (IC) inquiry under India POSH Act 2013.',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 520,
    promptText: `Act as an External Member of an Internal Committee under India's Prevention of Sexual Harassment (POSH) at Workplace Act, 2013.
CASE CONTEXT: A female Associate Director has filed a formal complaint against a Senior Vice President alleging persistent unwelcome personal advances, inappropriate late-night WhatsApp messages, and implicit threats regarding her performance appraisal.
TASK: Formulate a structured, non-leading interview protocol for:
1. Interviewing the Complainant (Trauma-informed, chronological fact-gathering, digital evidence preservation)
2. Interviewing the Respondent (Ensuring Natural Justice, presenting allegations neutrally without prejudging guilt, reviewing communications logs)
3. Interviewing a Key Witness (Colleague present during offsite dinner)
CONSTRAINTS: Strictly adhere to Section 11 of the POSH Act and principles of Natural Justice. No leading or accusatory phrasing.`,
    sampleOutput: `Interview Protocol - Complainant: 1. Can you describe the sequence of events that occurred following the conclusion of the client dinner on October 12th?...`,
  },
  {
    id: 'p12',
    category: 'Policy & ER',
    title: 'De-escalation Mediation Script for Senior Executive Peer Conflict',
    description: 'Provides a structured conflict resolution mediation framework for an HRBP resolving toxic friction between two C-suite executives.',
    recommendedModel: 'Claude 3.5 Sonnet / Gemini 1.5 Pro',
    estimatedTokens: 490,
    promptText: `Act as a Senior HRBP mediating an escalating interpersonal dispute between the Chief Marketing Officer (CMO) and Head of Sales.
CONFLICT DYNAMICS: Sales accuses Marketing of generating "useless low-quality junk leads"; Marketing accuses Sales of "lazy follow-up and failing to understand modern inbound buyer journeys." Public arguments have erupted in executive staff meetings.
TASK: Develop a 60-minute structured mediation meeting agenda and verbatim HRBP facilitation script:
1. Opening Frame (Setting ground rules, psychological safety, and shared company mission)
2. Joint Fact Discovery (Reviewing lead conversion metrics objectively without blame)
3. Empathy Reverse-Role Exercise (Having each leader articulate the other's pressures)
4. Co-creation of Service Level Agreement (SLA) with measurable handoff criteria
5. Closing Commitment & Accountability Cadence`,
    sampleOutput: `Opening Frame (HRBP): "Welcome, both of you. We are not here to debate who is right; we are here because our growth target requires marketing and sales to operate as one unified engine..."`,
  },

  // Category 5: Analytics & Board (3 prompts)
  {
    id: 'p13',
    category: 'Analytics & Board',
    title: 'Board-Level Executive Talent & Human Capital Briefing',
    description: 'Synthesizes complex quarterly workforce metrics into an executive-ready 1-page narrative for the Board Nomination & Remuneration Committee (NRC).',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 510,
    promptText: `Act as the Chief Human Resources Officer presenting to the Board Nomination & Remuneration Committee (NRC).
RAW QUARTERLY METRICS:
- Headcount: 2,450 (up from 2,320); Attrition: 17.2% annualized (Tech: 24.1%, Sales: 19.5%, G&A: 8.2%)
- Regrettable Attrition: 18 key performers (estimated replacement cost ₹5.4 Cr)
- Time-to-Fill Critical Roles: 68 days (Target: 45 days)
- Gender Diversity: 31% overall, but only 14% at Director level and above
- Internal Succession Coverage: Ready-Now successors identified for only 35% of VP+ roles
TASK: Write an executive narrative briefing (max 450 words) structured in 4 sections:
1. Executive Health Summary (Signal vs Noise)
2. Strategic Vulnerabilities & Financial Exposure
3. Root Cause Diagnostic
4. Targeted 90-Day Mitigation Interventions & Expected Metric Deltas
Tone: Rigorous, candid, business-fluent, free of HR jargon.`,
    sampleOutput: `Executive Briefing to the NRC: Human Capital Risk & Capability Synthesis - Q3... 1. Strategic Vulnerabilities: While overall attrition stabilized at 17.2%, tech turnover of 24.1% creates acute delivery risk...`,
  },
  {
    id: 'p14',
    category: 'Analytics & Board',
    title: 'Predictive Attrition Driver Root-Cause Diagnostic',
    description: 'Analyzes multi-variable workforce survey and turnover telemetry to diagnose underlying structural causes behind voluntary attrition spikes.',
    recommendedModel: 'GPT-4o / Claude 3.5 Sonnet',
    estimatedTokens: 480,
    promptText: `Act as a Principal People Analytics Data Scientist.
DATASET SYNOPSIS:
A product division of 450 software engineers experienced an attrition spike from 14% to 29% over the past two quarters. Exit interviews cite "better opportunities." However, cross-referencing telemetry reveals:
- Manager changes occurred in 65% of resigning cohorts within 90 days prior to departure.
- Compa-ratio average for resigning cohort is 0.88 (below market midpoint).
- Average overtime hours surged by 38% following a major cloud migration delay.
- Pulse survey eNPS for the division plummeted from +42 to -18.
TASK: Prepare a diagnostic causal analysis report for the Division VP:
1. Deconstruct the correlation vs causation between Manager Changes, Compensation Lag, and Burnout.
2. Calculate the financial cost of this attrition spike (using 2.5× average CTC of ₹28L).
3. Recommend 3 immediate high-impact retention interventions to stem the bleeding within 30 days.`,
    sampleOutput: `Diagnostic Report: Dissecting the Product Division Attrition Surge... Root Cause Finding: Compensation lag created latent vulnerability, but manager turnover triggered immediate flight...`,
  },
  {
    id: 'p15',
    category: 'Analytics & Board',
    title: 'Financial ROI Business Case for Board Capital Allocation',
    description: 'Structures a formal capital investment proposal for the CFO and Board pitching a major human capital transformation program.',
    recommendedModel: 'Claude 3.5 Sonnet / GPT-4o',
    estimatedTokens: 530,
    promptText: `Act as an Executive HRBP partnering with the CFO.
PROPOSAL: A comprehensive ₹2.4 Crore ($290,000) People Transformation Initiative encompassing:
- Modern Cloud HRIS & ATS Migration (₹1.1 Cr)
- Leadership Coaching & Manager Enablement Program (₹60 Lakhs)
- Total Rewards Harmonization & Market Compa-Ratio Correction (₹70 Lakhs)
TASK: Build a rigorous 3-year discounted cash flow (DCF) business case presentation:
1. Executive Summary & Problem Statement
2. Financial Cost Avoidance Breakdown (Quantifying: Attrition reduction from 24% to 15% saving ₹6.8 Cr; Recruiter agency spend reduction saving ₹1.8 Cr; Avoidance of Labour Code non-compliance penalties)
3. 3-Year Net Present Value (NPV), Payback Period (in months), and Internal Rate of Return (IRR) calculation assuming a 12% discount rate
4. Sensitivity Analysis (Worst Case, Base Case, Bull Case scenarios)
Tone: Quantitative, board-ready financial modeling.`,
    sampleOutput: `Capital Allocation Business Case: Strategic People Infrastructure Modernization... Net Projected Benefit: ₹8.6 Cr over 36 months, delivering Payback in 9.4 months...`,
  },
];

// -------------------------------------------------------------
// AI Readiness Diagnostic Questions (10 Questions across 5 Pillars)
// -------------------------------------------------------------
export const aiReadinessQuestions: AIReadinessQuestion[] = [
  {
    id: 1,
    pillar: 'Data Foundation',
    question: 'How centralized, clean, and standardized is your core employee and talent data?',
    description: 'Single source of truth vs scattered departmental spreadsheets with conflicting records.',
  },
  {
    id: 2,
    pillar: 'Data Foundation',
    question: 'Does your organization maintain an updated, verified skills ontology mapped to job families?',
    description: 'Granular competency taxonomy vs generic legacy job titles with no skill tags.',
  },
  {
    id: 3,
    pillar: 'Culture & Trust',
    question: 'What is the current level of psychological safety and workforce trust regarding AI automation?',
    description: 'Employees embrace AI as a productivity partner vs widespread fear of AI-driven layoffs.',
  },
  {
    id: 4,
    pillar: 'Culture & Trust',
    question: 'Are managers trained to conduct empathetic, listening-oriented stay interviews when alerted to flight risks?',
    description: 'Constructive career dialogues vs accusatory confrontations that accelerate resignation.',
  },
  {
    id: 5,
    pillar: 'Legal & Governance',
    question: 'Does your company enforce a formal AI Acceptable Use Policy compliant with DPDP/GDPR?',
    description: 'Clear rules prohibiting PII uploads vs uncontrolled usage of public consumer chatbots.',
  },
  {
    id: 6,
    pillar: 'Legal & Governance',
    question: 'Are algorithmic hiring and evaluation tools subjected to recurring adverse-impact bias audits?',
    description: 'Empirical verification against the 80% rule vs blind reliance on vendor sales claims.',
  },
  {
    id: 7,
    pillar: 'Tooling & Infra',
    question: 'Are your enterprise HR systems integrated via modern, secure REST APIs with automated pipelines?',
    description: 'Seamless real-time data sync vs manual CSV file downloads and uploads.',
  },
  {
    id: 8,
    pillar: 'Tooling & Infra',
    question: 'Does your organization have enterprise access to private, zero-data-retention LLM endpoints?',
    description: 'Contractually protected private cloud instances vs public open-web AI interfaces.',
  },
  {
    id: 9,
    pillar: 'HR Competency',
    question: 'How proficient are your HRBPs and recruiters in prompt engineering and algorithmic literacy?',
    description: 'Advanced prompt patterns and analytical reasoning vs surface-level copy-pasting.',
  },
  {
    id: 10,
    pillar: 'HR Competency',
    question: 'Can HR leadership translate predictive workforce analytics into validated financial P&L business impact?',
    description: 'CFO-ready cost-avoidance modeling vs vanity metrics and engagement scores.',
  },
];

// -------------------------------------------------------------
// DAY 28: HRBP Coaching, Executive Presence & Influencing
// -------------------------------------------------------------
export const day28Content: Week6DayContent = {
  dayNumber: 28,
  title: 'HRBP Coaching, Executive Presence & Influencing',
  badgeText: 'Executive Advisory',
  lesson: {
    overview:
      'The definitive transition in an HRBP’s career occurs when moving from a process enforcer to a trusted C-suite strategic advisor. Senior executives do not seek HR partners who merely quote company policy or administer performance forms; they demand confidential sounding boards who grasp business unit economics, challenge flawed leadership assumptions with empirical data, and deliver masterclass executive coaching during organizational crises.',
    coreConcepts: [
      'David Maister’s Trusted Advisor Equation: Trustworthiness = (Credibility + Reliability + Intimacy) ÷ Self-Orientation. Why lowering personal ego (Self-Orientation) and deepening emotional vulnerability (Intimacy) builds unshakable executive influence.',
      'Robert Cialdini’s 6 Principles of Ethical Influence in HR: Reciprocity, Scarcity, Authority, Consistency, Liking, and Consensus applied to leadership alignment and change navigation.',
      'The GROW Coaching Architecture: Goal (defining true desired outcome), Reality (unvarnished self-awareness and data), Options (divergent strategic choices), Will (uncompromising commitment and immediate next step).',
      'Nancy Duarte’s Executive Storytelling Framework: Structuring business cases by contrasting "What Is" (painful status quo, financial leakage) with "What Could Be" (the transformed state), culminating in an unambiguous call to executive action.',
    ],
    deepDiveParagraphs: [
      'Executive coaching requires navigating delicate interpersonal dynamics where defensiveness, ego, and power imbalances collide. When coaching an abrasive, high-billing Vice President whose toxic management style drives 35% attrition among junior engineers, quoting the employee handbook is completely ineffective. An executive HRBP anchors the conversation in the leader’s own self-interest and commercial goals: "You have an ambitious mandate to ship the V2 architecture by Q4. When your three lead architects resign due to public humiliation, your delivery date is ruined. Coaching your communication style is not about HR politeness—it is about protecting your Q4 delivery bonus."',
      'Furthermore, executive presence is rooted in concise, data-backed brevity. Senior executives operate in 15-minute cognitive sprints. When presenting an initiative, never start with process chronology or HR administrative steps. Lead immediately with the bottom-line financial impact, present the 3 strategic alternatives, articulate your reasoned recommendation, and explicitly define the specific decision required from the executive today.',
      'Crucially, an executive coach must master the boundary between coaching confidentiality and statutory reporting obligations. While coaching conversations demand high psychological safety, HRBPs are legally and ethically bound to report instances of sexual harassment (POSH), financial fraud, insider trading, or severe worker safety violations. Establishing these non-negotiable boundaries upfront preserves personal integrity and insulates the organization from catastrophic liability.',
    ],
    caseStudies: [
      {
        flag: '🇮🇳',
        company: 'Bangalore AI Unicorn Startup',
        badge: 'Executive Influencing & Culture Protection',
        title: 'Convincing a Resistant Founder to Adopt Structured PIPs Reframed as "Culture & Velocity Protection"',
        description:
          'How a senior HRBP convinced an aggressive 28-year-old founder that performance improvement plans are not bureaucratic HR compliance, but an essential immune system protecting high performers.',
        impactMetric: 'Eliminated arbitrary firing liabilities, turned around 40% of underperforming engineers, and lifted top-performer eNPS from +8 to +44.',
        background:
          'A fast-scaling Series B AI startup in Koramangala, Bangalore, employing 350 personnel and doubling headcount annually, led by a charismatic technical founder who openly despised HR processes, calling performance appraisals and PIPs "slow corporate bureaucracy that kills hustle."',
        problem:
          'The founder’s habit of firing engineers impulsively on Slack after a single code glitch created widespread terror and cynical disengagement. High-performing senior engineers refused to take technical risks, while three dismissed engineers filed formal petitions with the Bangalore Labour Commissioner claiming wrongful termination and unpaid bonuses, threatening upcoming Series C due diligence. Attrition among top quartile engineers reached 31%.',
        actions: [
          'Reframed the Narrative from "HR Compliance" to "Culture Protection": avoided citing labor laws; instead showed the founder that abrupt, subjective firings demoralized top performers and tolerated chronic underperformers whom peers secretly had to carry.',
          'Presented Empirical Attrition Telemetry: demonstrated that 6 of their best architects resigned not for compensation, but because they spent 15 hours/week refactoring sloppy code from underperforming peers who received zero feedback.',
          'Co-Designed a 30-Day "Velocity & Support Plan": redesigned the PIP into a transparent, sprint-aligned framework featuring clear weekly measurable git commit milestones, senior engineering buddy pairing, and weekly founder check-ins.',
          'Framed the PIP as an Honest Diagnostic: established that a PIP gives struggling employees genuine support to succeed, but if they fail, provides undeniable objective documentation that protects the company during investor due diligence.',
          'Coached the Founder in 1-on-1 Feedback Delivery: trained the founder to replace public emotional Slack outbursts with structured private conversations focused on outputs and standards.',
        ],
        result:
          'In the first cohort of 10 underperforming engineers, 4 successfully met performance criteria and remained productive; the other 6 separated amicably with agreed severance without any labor petitions or legal disputes. Engineering top-performer retention jumped to 92%, eNPS surged from +8 to +44, and the Series C round closed at a $450M valuation.',
        hrbpLens: {
          whatThisTeaches:
            'Founders and commercial leaders resist HR processes when they perceive them as slowing down the business. When an HRBP demonstrates how structured governance protects high-velocity culture and top talent, leaders become eager champions.',
          whyRoleWasCritical:
            'The HRBP refused to be intimidated by the founder’s aggressive anti-HR stance, speaking the language of engineering throughput, investor risk, and team fairness.',
          checklist: [
            'Never pitch HR initiatives as "statutory compliance"; frame them as protection of business execution and high standards.',
            'Use telemetry to show how unaddressed underperformance burns out and alienates your highest-performing talent.',
            'Design performance plans around concrete sprint deliverables rather than vague behavioral adjectives.',
          ],
        },
      },
      {
        flag: '🇺🇸',
        company: 'Netflix',
        badge: 'Data Storytelling & Executive Influencing',
        title: 'How HR Leadership Used Data Storytelling to Expand Paid Parental Leave to 52 Weeks',
        description:
          'Netflix’s Chief Talent Officer leveraged rigorous data storytelling and talent retention economics to convince the executive committee to pioneer an unprecedented 1-year paid parental leave policy.',
        impactMetric: 'Surged post-maternity female senior engineering retention to 94%, eliminated $12M in mid-career search replacement costs, and established a global employer brand benchmark.',
        background:
          'Netflix, renowned for its radical "Freedom & Responsibility" culture and high-density talent philosophy, operates in Silicon Valley where competition for elite software architects and creative content executives is ruthless.',
        problem:
          'Netflix observed a painful retention drop: senior female engineers and mid-career creative directors with 4 to 7 years of high-performance tenure were resigning 6 to 12 months after having children. The existing 12-week parental leave policy forced parents into rigid trade-offs. Replacing a senior Silicon Valley architect cost $350,000+ in recruiting fees and disrupted 6-9 months of production, costing Netflix an estimated $12M annually in avoidable talent attrition.',
        actions: [
          'Gathered Qualitative and Quantitative Telemetry: surveyed departed mothers and fathers, discovering that lack of schedule flexibility in child year-one—not money—was the decisive resignation driver.',
          'Modeled Total Cost of Attrition vs Leave P&L: calculated that the salary cost of offering flexible, paid leave up to 1 year was less than half the cost of losing and replacing high-context senior engineers.',
          'Structured the Proposal around "Freedom & Responsibility": framed parental leave not as an entitlement, but as an expression of autonomy: employees could take as much or as little time off as needed during their child’s first year, returning part-time or full-time on their own terms.',
          'Deployed Nancy Duarte’s Executive Storytelling Architecture: presented the contrast between "What Is" (losing battle-tested architects after 5 years of training) and "What Could Be" (becoming the undisputed magnet for the world’s best mid-career talent).',
          'Secured CEO & C-Suite Sponsorship: partnered directly with Reed Hastings to announce the policy globally, creating an immediate international talent magnet.',
        ],
        result:
          'Post-maternity retention among senior female engineers surged to 94%. Inbound job applications from Tier-1 tech competitors jumped by 320%, while average time-to-fill for critical director roles dropped by 45 days, permanently establishing Netflix as an elite employer brand.',
        hrbpLens: {
          whatThisTeaches:
            'Major investments in employee wellbeing succeed in the C-suite when presented through financial logic and talent density economics. Empathy backed by data is the most potent persuasive force in corporate strategy.',
          whyRoleWasCritical:
            'The Chief Talent Officer aligned a compassionate people policy with Netflix’s core cultural philosophy (Freedom & Responsibility), showing that treating adults with trust creates disproportionate shareholder returns.',
          checklist: [
            'Ground proposed employee benefits in hard turnover replacement economics and institutional knowledge preservation.',
            'Frame progressive policies as direct extensions of your company’s core cultural values, not generic HR perks.',
            'Use Duarte’s contrast model: show the compounding cost of inaction versus the commercial upside of leadership.',
          ],
        },
      },
    ],
    stepByStepProcess: {
      title: 'The 4-Step Executive Difficult Conversation Playbook',
      intro: 'Follow this framework when navigating high-stakes executive tension:',
      steps: [
        {
          stepNumber: 1,
          title: 'Establish the Shared Commercial Anchor',
          action:
            'Open by validating the leader’s business objective. Frame the conversation around mutual dedication to business success rather than an HR policing intervention.',
          proTip: 'Never say "HR received a complaint." Say "I want to ensure your team has the delivery capacity to hit our Q3 revenue commitments."',
        },
        {
          stepNumber: 2,
          title: 'Present Objective Telemetry & Consequences',
          action:
            'Introduce unarguable data: attrition rates, project slip days, 360 feedback quotes, or compensation compa-ratios. Separate observable behaviors from subjective personality labels.',
        },
        {
          stepNumber: 3,
          title: 'Execute Divergent Reality Testing (GROW Framework)',
          action:
            'Ask powerful open questions: "If nothing changes, where does this team stand 6 months from now? What is the risk to your reputation if this escalates to the Board?"',
        },
        {
          stepNumber: 4,
          title: 'Lock Specific Behavioral Commitments & Micro-Checkpoints',
          action:
            'Agree on 2 tangible behavior modifications. Schedule a private 15-minute coffee check-in in 14 days to review mutual progress.',
        },
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using HR jargon and corporate policy language with C-suite executives',
        whyItFails: 'Executives immediately tune out terms like "competency framework" and "employee wellness synergy."',
        strategicFix: 'Translate all people initiatives into revenue per employee, headcount variance cost, and project delivery velocity.',
      },
      {
        mistake: 'Avoiding direct conflict with powerful revenue-generating leaders',
        whyItFails: 'Tolerating executive misbehavior destroys HR credibility with the broader workforce and fosters a toxic culture.',
        strategicFix: 'Frame difficult feedback as preventative risk management that protects the executive’s personal legacy.',
      },
      {
        mistake: 'Failing to establish upfront legal confidentiality boundaries in coaching',
        whyItFails: 'The leader feels betrayed if the HRBP is later compelled to report an illegal harassment or fraud disclosure.',
        strategicFix: 'Explicitly state at the outset: "Our discussions are strictly confidential, with the sole exception of statutory legal violations or fraud."',
      },
    ],
  },
  keyTakeaways: [
    'In Maister’s Trust Equation, Self-Orientation is in the denominator: the more an HRBP focuses on personal status or credit, the lower their executive trust.',
    'Executive presence is the synthesis of unshakeable commercial acumen, radical candor, and emotional composure under pressure.',
    'Great coaches rarely give direct answers; they ask precision questions that lead executives to discover the solution themselves.',
    'Never allow an executive to dismiss behavioral issues as "just my passion": passion that destroys team retention is a quantified financial liability.',
  ],
  financialImpact: {
    title: 'Financial Valuation: Executive Coaching & Culture Preservation',
    metricExampleINR:
      'Coaching an abrasive VP of Engineering preserves 6 senior system architects who were interviewing externally. Avoiding 6 replacements (₹30L CTC × 2.5 replacement cost = ₹75L per head) saves ₹4.5 Crores in turnover loss against a ₹12 Lakh coaching investment = 3,650% ROI.',
    metricExampleUSD:
      'Executive coaching intervention preserves 6 lead cloud architects ($180,000 salary × 2.5 turnover cost = $450,000 each). Total human capital preserved: $2,700,000 against a $20,000 coaching engagement.',
    formula:
      'Executive Coaching ROI = [ (Retained Key Talent × Turnover Replacement Cost) + Measurable Team Velocity Lift - Direct Coaching Cost ] ÷ Direct Coaching Cost × 100',
    cfoTip:
      'Remind finance leadership that replacing an executive costs up to 213% of their annual salary in search fees, golden handshakes, and operational stagnation.',
  },
  legalCompliance: {
    title: 'Statutory Reporting vs Coaching Confidentiality Boundaries',
    overview:
      'Executive HRBPs frequently learn sensitive corporate disclosures during 1:1 coaching. Navigating the legal tension between executive confidentiality and statutory reporting duties is critical.',
    countries: [
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'Companies Act 2013 Sec 177 & POSH Act 2013',
        keyRule:
          'Mandates formal whistleblower mechanisms for listed/prescribed companies; any disclosure of sexual harassment mandates immediate escalation to Internal Committee (IC).',
      },
      {
        jurisdiction: 'United States',
        flag: '🇺🇸',
        statute: 'Sarbanes-Oxley Act (SOX) Section 806 & Dodd-Frank Act',
        keyRule:
          'Strict whistleblower protection for reporting accounting irregularities, securities fraud, or shareholder deception; HR cannot contractually waive an employee’s right to report to SEC.',
      },
      {
        jurisdiction: 'United Kingdom',
        flag: '🇬🇧',
        statute: 'Public Interest Disclosure Act (PIDA) 1998',
        keyRule:
          'Protects workers who make "qualifying disclosures" regarding criminal offenses, failure to comply with legal obligations, or miscarriages of justice.',
      },
      {
        jurisdiction: 'European Union',
        flag: '🇪🇺',
        statute: 'EU Whistleblower Protection Directive (2019/1937)',
        keyRule:
          'Mandates confidential reporting channels in companies with 50+ workers; guarantees complete protection against retaliation, demotion, or negative appraisal.',
      },
    ],
    crossBorderPrivacy:
      'Never document unverified allegations or privileged legal advice in standard performance review software where it can be subpoenaed during litigation.',
    auditRiskAlert:
      'Failing to formally report an executive POSH disclosure shared in confidence during a 1:1 coaching session creates personal statutory liability for the HRBP under Indian law.',
  },
  scenario: {
    dilemma:
      'The top-billing Senior VP of Enterprise Sales (generating 42% of company revenue) approaches you in private: "Look, I have zero patience for this HR performance PIP process. Two of my account managers missed their Q2 targets. I want them fired by Friday and replaced with aggressive hungry reps. If HR tries to block this with red tape, I will personally inform the CEO that HR is jeopardizing our annual revenue targets."',
    options: [
      {
        key: 'A',
        text: 'Crumble under pressure and process the immediate terminations without severance or documentation to avoid antagonizing the star sales executive.',
        isCorrect: false,
        feedback:
          'Incorrect. Arbitrary terminations expose the company to wrongful termination lawsuits, statutory labour disputes, and destroy workforce psychological safety.',
      },
      {
        key: 'B',
        text: 'Report the Sales VP to the Board of Directors for unprofessional conduct and attempt to have him stripped of his commercial leadership duties.',
        isCorrect: false,
        feedback:
          'Incorrect. Escalating directly to the Board without attempting constructive business partnering destroys your working relationship and paints HR as combative.',
      },
      {
        key: 'C',
        text: 'Acknowledge his revenue pressure, then use business data: show that immediate arbitrary firing risks legal injunctions and ₹40L in wrongful dismissal damages. Offer an agile 14-day performance acceleration checkpoint with clear commercial targets that either turns them around or builds bulletproof legal documentation for termination.',
        isCorrect: true,
        feedback:
          'Correct! Strategic HRBPs validate business urgency while protecting the enterprise through legally sound, high-velocity performance frameworks.',
      },
    ],
  },
  quickCheck: [
    'When an executive pushes back on an HR initiative, do you respond by quoting company policy or by demonstrating commercial business impact?',
    'What is your personal score on David Maister’s Trust Equation—specifically your Self-Orientation ratio in executive meetings?',
    'Have you clearly articulated the non-negotiable legal limits of coaching confidentiality to every senior leader you advise?',
  ],
  furtherReading: [
    {
      title: 'The Trusted Advisor: 20th Anniversary Edition',
      source: 'David Maister, Charles Green & Robert Galford',
      chapterOrNote: 'The fundamental treatise on building enduring executive credibility and lowering self-orientation.',
    },
    {
      title: 'Influence: The Psychology of Persuasion',
      source: 'Dr. Robert Cialdini',
      chapterOrNote: 'The 6 principles of ethical influence and behavioral nudges in corporate decision making.',
    },
    {
      title: 'Coaching for Performance: GROW Model Principles',
      source: 'Sir John Whitmore',
      chapterOrNote: 'The definitive methodology for structured executive inquiry and self-directed accountability.',
    },
  ],
  quizQuestions: [
    {
      id: 1,
      question: 'In David Maister’s Trusted Advisor Equation: Trust = (Credibility + Reliability + Intimacy) ÷ Self-Orientation, what does "Self-Orientation" represent?',
      options: [
        { key: 'A', text: 'The ability to find one’s way around the office building' },
        { key: 'B', text: 'The degree to which the advisor focuses on their own ego, status, agenda, and credit versus the client’s success' },
        { key: 'C', text: 'The number of hours an employee works independently at home' },
        { key: 'D', text: 'The company’s annual shareholder orientation session' },
      ],
      correctAnswer: 'B',
      explanation:
        'Self-Orientation is in the denominator: high ego, self-promotion, and defensiveness immediately divide and destroy personal trustworthiness.',
    },
    {
      id: 2,
      question: 'Which of the following describes the correct sequence of the GROW coaching framework developed by Sir John Whitmore?',
      options: [
        { key: 'A', text: 'Governance, Remuneration, Organization, Workforce' },
        { key: 'B', text: 'Goal, Reality, Options, Will' },
        { key: 'C', text: 'Growth, Revenue, Operations, Wealth' },
        { key: 'D', text: 'Grievance, Resolution, Oversight, Warning' },
      ],
      correctAnswer: 'B',
      explanation:
        'GROW progresses through Goal (what do you want?), Reality (what is happening now?), Options (what could you do?), and Will (what will you commit to doing?).',
    },
    {
      id: 3,
      question: 'What is the absolute statutory boundary where an executive HRBP MUST break coaching confidentiality?',
      options: [
        { key: 'A', text: 'When an executive complains about the company cafeteria menu' },
        { key: 'B', text: 'When an executive discloses illegal sexual harassment (POSH), financial fraud, insider trading, or imminent physical harm' },
        { key: 'C', text: 'Whenever an executive expresses frustration with a project deadline' },
        { key: 'D', text: 'Coaching conversations can never be disclosed under any circumstance whatsoever' },
      ],
      correctAnswer: 'B',
      explanation:
        'Statutory laws (POSH Act, Companies Act, SOX) mandate immediate disclosure and investigation of harassment, fraud, and corporate crimes.',
    },
    {
      id: 4,
      question: 'According to Robert Cialdini’s principles of influence, what does the principle of "Consistency" leverage?',
      options: [
        { key: 'A', text: 'Wearing the exact same suit to work every day' },
        { key: 'B', text: 'People’s strong psychological desire to align future actions with prior public, voluntary commitments' },
        { key: 'C', text: 'Offering monetary bribes to team members' },
        { key: 'D', text: 'Speaking in a monotonous tone of voice' },
      ],
      correctAnswer: 'B',
      explanation:
        'When leaders make small, voluntary, public verbal or written commitments, they are far more likely to follow through to maintain self-integrity.',
    },
    {
      id: 5,
      question: 'How should an executive HRBP counter an engineering VP who claims: "I do not have time for 1:1 coaching because shipping product features is my only priority"?',
      options: [
        { key: 'A', text: 'Threaten to report him to the police for negligence' },
        { key: 'B', text: 'Frame coaching directly around feature delivery: show how his abrasive style drives engineer attrition that directly delays his shipping roadmap' },
        { key: 'C', text: 'Apologize and excuse him from all leadership responsibilities forever' },
        { key: 'D', text: 'Cry in his office to elicit sympathy' },
      ],
      correctAnswer: 'B',
      explanation:
        'Connecting leadership behavior directly to commercial delivery outcomes converts an perceived HR distraction into a high-priority business enabler.',
    },
  ],
};

// -------------------------------------------------------------
// Difficult Conversation Simulator Scenarios (5 Scenarios)
// -------------------------------------------------------------
export const difficultConversationScenarios: DifficultConversationDilemma[] = [
  {
    id: 'dc1',
    scenarioNumber: 1,
    title: 'Managing the Termination of a Toxic Top-Billing Sales Director',
    stakeholder: 'SVP of Global Sales (Vehemently protective of revenue)',
    context:
      'The Enterprise Sales Director accounts for ₹35 Crores in annual revenue (18% of company total). However, three junior account managers have resigned citing verbal abuse, racist remarks, and public humiliation. An Internal Committee investigation corroborated these claims. The SVP of Sales warns you: "If you terminate him, we miss our Q3 revenue targets and the stock tanks."',
    options: [
      {
        key: 'A',
        text: 'Propose a secret financial settlement and keep him on staff with a warning, hoping the behavior improves.',
        eqScore: -8,
        consequence:
          'Destroys company culture, signals that revenue excuses abuse, and leaves the company liable for hostile work environment litigation.',
        isBestPractice: false,
      },
      {
        key: 'B',
        text: 'Refuse to discuss the matter with the Sales SVP and send security to escort the Director out of the building unannounced.',
        eqScore: -5,
        consequence:
          'Triggers massive internal warfare with sales leadership, client panic, and immediate leaks to competitor recruitment agencies.',
        isBestPractice: false,
      },
      {
        key: 'C',
        text: 'Partner with the Sales SVP: explain the non-negotiable legal liability of retaining him, present an immediate account-transition plan to ring-fence existing clients among other senior reps, and structure a dignified, legally watertight exit.',
        eqScore: +10,
        consequence:
          'Preserves executive alignment, eliminates toxic liability, ring-fences enterprise client revenue, and establishes ethical leadership standard.',
        isBestPractice: true,
      },
    ],
    modelScript:
      '"Rahul, I recognize how crucial this account portfolio is to our Q3 targets. But the legal findings leave zero ambiguity: retaining him creates immediate statutory liability for the Board and guarantees we will lose our entire junior sales bench. Let us spend our energy today building an aggressive client ring-fencing plan with Meera and Vikram taking over his top 5 accounts, rather than defending behavior that destroys our enterprise value."',
    deescalationKey: 'Shift focus from defending the toxic individual to protecting client revenue continuity through alternative reps.',
  },
  {
    id: 'dc2',
    scenarioNumber: 2,
    title: 'Explaining a Zero Increment to a High Performer Capped by Compa-Ratio',
    stakeholder: 'Principal Software Architect (Rated "Exceeds Expectations")',
    context:
      'A brilliant Staff Architect delivered exceptional engineering results. However, because she was hired during a market peak, her current salary is at ₹58 Lakhs (Compa-Ratio = 1.28 against Grade Max of ₹60L). Company compensation guidelines strictly freeze base salary adjustments for employees >1.20 compa-ratio to prevent internal pay compression and pay equity lawsuits.',
    options: [
      {
        key: 'A',
        text: 'Blame the HR compensation department and CFO: "I fought for you, but corporate HR policy blocked your raise."',
        eqScore: -9,
        consequence:
          'Completely abdicates leadership responsibility, breeds cynicism, and virtually guarantees the architect will update her LinkedIn profile.',
        isBestPractice: false,
      },
      {
        key: 'B',
        text: 'Break compensation policy and grant an unauthorized 15% base salary increment to avoid an uncomfortable conversation.',
        eqScore: -7,
        consequence:
          'Triggers severe internal pay inequity, violates budget caps, and creates audit non-compliance during annual remuneration review.',
        isBestPractice: false,
      },
      {
        key: 'C',
        text: 'Transparently explain compa-ratio dynamics: validate her stellar performance, explain how her base is already at the top 95th percentile of the market, and pivot rewards toward a high-impact performance equity grant (RSUs) or lump-sum project milestone bonus.',
        eqScore: +10,
        consequence:
          'Maintains total compensation competitiveness, preserves base salary governance, and provides meaningful financial upside tied to long-term wealth.',
        isBestPractice: true,
      },
    ],
    modelScript:
      '"Priya, your engineering leadership on the cloud migration was exceptional. I want to be 100% transparent about how our total rewards structure works: your current base of ₹58L places you at the very top 95th percentile of the market benchmark. Giving further fixed base increases creates internal pay compression. Instead, to reward your high impact without capping your upside, I have secured executive approval for an additional ₹8L in performance RSUs and an uncapped milestone bonus tied to the V2 rollout."',
    deescalationKey: 'Validate performance wholeheartedly; separate fixed base salary caps from variable equity/bonus upside.',
  },
  {
    id: 'dc3',
    scenarioNumber: 3,
    title: 'Managing Founder Meddling in Promotion Cycles for Favorites',
    stakeholder: 'Company Founder & CEO (Bypassing calibrated talent reviews)',
    context:
      'During the mid-year promotion cycle, the Founder insists on immediately promoting his former college roommate from Senior Manager to Vice President, bypassing two far more qualified female directors with superior performance metrics. Department heads are threatening a revolt over blatant favoritism.',
    options: [
      {
        key: 'A',
        text: 'Quietly approve the promotion without objection because the Founder owns 35% of the company equity.',
        eqScore: -10,
        consequence:
          'Destroys all organizational credibility in the talent review process; triggers immediate resignation of top high-potential directors.',
        isBestPractice: false,
      },
      {
        key: 'B',
        text: 'Publicly accuse the Founder of cronyism and nepotism during the all-hands leadership calibration call.',
        eqScore: -6,
        consequence:
          'Triggers severe founder defensiveness, creates corporate embarrassment, and results in your immediate termination as HRBP.',
        isBestPractice: false,
      },
      {
        key: 'C',
        text: 'Request a private 1:1 with the Founder: anchor the discussion on investor scrutiny and executive succession governance. Present the objective 360-degree scorecards of all three candidates, showing that premature promotion damages the candidate’s credibility and exposes the company to board-level governance critique.',
        eqScore: +10,
        consequence:
          'Appeals to founder’s higher institutional ambition; structures a 6-month leadership acceleration track for his candidate while fairly promoting top performers.',
        isBestPractice: true,
      },
    ],
    modelScript:
      '"Karan, as your strategic partner, my job is to protect your vision and our institutional reputation as we head toward our IPO. Promoting Rohan straight to VP over directors with double his delivery metrics will be perceived across the organization—and by our lead investors on the NRC—as favoritism. It will actually undermine Rohan’s authority and alienate your best engineering leaders. Let us give Rohan an expanded strategic mandate with clear milestone metrics over the next two quarters so his eventual promotion is indisputable."',
    deescalationKey: 'Frame the resistance not as personal criticism, but as protecting the founder’s reputation and institutional IPO readiness.',
  },
  {
    id: 'dc4',
    scenarioNumber: 4,
    title: 'Navigating a Sensitive POSH Harassment Grievance Against a C-Suite Executive',
    stakeholder: 'Chief Technology Officer (Accused of inappropriate conduct)',
    context:
      'A female junior product manager submits a formal written complaint alleging that the CTO sent inappropriate late-night personal messages and conditioned project assignments on social compliance. The CTO storms into your office: "This is a complete misunderstanding! If an official investigation is launched, I will resign and take the entire core architecture team with me."',
    options: [
      {
        key: 'A',
        text: 'Attempt to mediate informally and convince the complainant to withdraw the grievance to preserve C-suite harmony.',
        eqScore: -10,
        consequence:
          'Direct violation of Section 11 of the POSH Act 2013; exposes HRBP to criminal fines and personal liability for suppression of harassment.',
        isBestPractice: false,
      },
      {
        key: 'B',
        text: 'Leak the complaint to the media or post on social media to force the CTO out through public pressure.',
        eqScore: -10,
        consequence:
          'Violates confidentiality mandates under Section 16 of the POSH Act with mandatory statutory penalties, destroying corporate integrity.',
        isBestPractice: false,
      },
      {
        key: 'C',
        text: 'Remain calm and unwavering: explain that under Indian law, once a formal complaint is submitted, convening the Internal Committee (IC) is a non-negotiable statutory obligation. Ensure interim relief for the complainant (reporting reassignment) while guaranteeing the CTO fair due process under Natural Justice.',
        eqScore: +10,
        consequence:
          'Upholds strict legal compliance, protects the complainant from retaliation, guarantees objective due process, and protects corporate governance.',
        isBestPractice: true,
      },
    ],
    modelScript:
      '"Vikram, I hear that you believe this is a misunderstanding. However, under the Prevention of Sexual Harassment Act, once a formal complaint is registered, neither you, I, nor the CEO has the legal authority to bypass the Internal Committee. The IC is an independent statutory body designed to examine facts impartially and guarantee full principles of Natural Justice. Threatening resignation does not halt the statutory process; participating with complete transparency is the only lawful path forward."',
    deescalationKey:
      'De-personalize the conflict by citing mandatory statutory law; emphasize that the IC protects both fair due process and complainant safety.',
  },
  {
    id: 'dc5',
    scenarioNumber: 5,
    title: 'Pushing Back on Unrealistic 48-Hour Hiring Deadlines from Engineering Head',
    stakeholder: 'VP of Engineering (Demanding shortcuts on senior architect hires)',
    context:
      'The VP of Engineering demands: "We just won a massive client contract. I need 10 senior distributed systems architects hired by next Friday. Skip the coding evaluations and reference checks; just roll out offer letters to anyone with 5+ years of experience who applies."',
    options: [
      {
        key: 'A',
        text: 'Comply with his instructions and immediately issue offers to unvetted applicants to hit the arbitrary 48-hour deadline.',
        eqScore: -9,
        consequence:
          'Floods the team with substandard talent, creates catastrophic codebase failures within 90 days, and spikes 90-day attrition.',
        isBestPractice: false,
      },
      {
        key: 'B',
        text: 'Tell him hiring takes 60 days minimum and refuse to help him accelerate in any way.',
        eqScore: -5,
        consequence:
          'Alienates the VP, endangers client contract delivery, and solidifies HR’s reputation as an obstructionist roadblock.',
        isBestPractice: false,
      },
      {
        key: 'C',
        text: 'Validate the commercial urgency, then present a pragmatic hybrid solution: initiate an immediate specialized contractor augmentation engagement for Day 1 delivery while running an accelerated 10-day interview sprint with weekend assessment hackathons to protect technical bar quality.',
        eqScore: +10,
        consequence:
          'Solves immediate client delivery pressure through flexible staffing while upholding long-term engineering quality standards.',
        isBestPractice: true,
      },
    ],
    modelScript:
      '"Sameer, I understand we cannot afford to lose this client contract. But hiring unvetted architects without technical evaluations will cripple our platform stability within 60 days. Here is our parallel execution plan: I am activating our pre-vetted specialist contractor bench to give you 6 senior developers on Monday for immediate delivery, while our talent team runs an intensive 10-day interview sprint with your tech leads to secure the 10 permanent hires without compromising our engineering bar."',
    deescalationKey: 'Bridge the gap between immediate contract delivery (contractors) and long-term architectural integrity (rigorous permanent vetting).',
  },
];

// -------------------------------------------------------------
// DAY 29: Board-Level HR Governance & ESG Reporting
// -------------------------------------------------------------
export const day29Content: Week6DayContent = {
  dayNumber: 29,
  title: 'Board-Level HR Governance & ESG Reporting',
  badgeText: 'Boardroom & Governance',
  lesson: {
    overview:
      'In the modern regulatory and corporate governance ecosystem, Human Resources has ascended from the back office to the apex of corporate accountability: the Boardroom. Institutional investors, sovereign wealth funds, and capital markets increasingly price human capital risk into equity valuations and debt costs. HRBPs operating at senior levels must understand the statutory mandates governing Board Nomination & Remuneration Committees (NRC), master the metrics disclosed under SEBI BRSR and EU CSRD frameworks, and structure executive compensation that harmonizes shareholder returns with sustainable human capital stewardship.',
    coreConcepts: [
      'The Statutory Mandate of the Nomination & Remuneration Committee (NRC): India Companies Act 2013 Section 178 and SEBI LODR Regulation 19. Requirements: Minimum 3 non-executive directors, with at least 50% independent directors and an independent chair. The NRC’s legal duty to formulate criteria for executive qualifications, positive attributes, independence, and remuneration balance.',
      'Executive Compensation Architecture: Structuring Total Direct Compensation (TDC) across Fixed Base Pay, Short-Term Incentives (STI / annual bonus), and Long-Term Incentives (LTI: ESOPs, RSUs, Performance Share Units). Implementing double-trigger change-of-control vesting, performance hurdles, and strict clawback covenants.',
      'The ESG Human Capital Taxonomy: SEBI Business Responsibility & Sustainability Reporting (BRSR) Principles 3 (Employee Wellbeing) & 5 (Human Rights); EU Corporate Sustainability Reporting Directive (CSRD) European Sustainability Reporting Standards (ESRS S1: Own Workforce); and Global Reporting Initiative (GRI 401: Employment, 404: Training, 405: Diversity).',
      'The Cost of Capital Connection: How top-decile ESG human capital ratings reduce corporate credit spreads by 20 to 50 basis points and unlock low-cost institutional green and sustainability-linked financing.',
    ],
    deepDiveParagraphs: [
      'Board-level human capital reporting requires a radical departure from traditional HR metric dashboards. While internal HR reviews obsess over training hours completed or intranet pageviews, Board Audit and Remuneration Committees scrutinize structural risk: What is our CEO-to-median worker remuneration ratio? What percentage of our critical revenue-generating roles have "Ready-Now" successors identified? What is our Loss Time Injury Frequency Rate (LTIFR)? Are female representation metrics progressing at executive leadership levels? Presenting vanity metrics in the boardroom destroys HR credibility; presenting verified statutory ratios commands immediate respect.',
      'Executive compensation governance has entered an era of aggressive shareholder activism. Shareholder advisory firms (such as Institutional Shareholder Services [ISS], Glass Lewis, and Indian proxies like Stakeholder Empowerment Services [SES] and IiAS) actively scrutinize executive pay packages. Under SEBI regulations and global corporate governance codes, executive compensation must reflect clear alignment between pay and sustainable performance. Packages loaded with guaranteed cash bonuses during workforce layoffs or unchallenging ESOP strike prices trigger public "Against" voting recommendations that embarrass boards and depress share prices.',
      'Furthermore, the statutory rollout of mandatory ESG disclosures—specifically SEBI’s BRSR Core framework in India and the EU’s CSRD—transforms human capital metrics into audited financial statements. HR data is no longer self-reported marketing fluff; it is subject to mandatory independent third-party reasonable assurance. An inaccurate representation of permanent versus contract labor counts, undisclosed workplace fatalities, or unaddressed gender pay gaps now carries direct securities fraud liabilities for Board Directors.',
    ],
    caseStudies: [
      {
        flag: '🇮🇳',
        company: 'Infosys Limited',
        badge: 'SEBI BRSR Core Gold Standard',
        title: 'Building Audited Human Capital, Diversity & Safety Disclosures from Scratch Across 300,000+ Staff',
        description:
          'Infosys established India’s benchmark Business Responsibility and Sustainability Report (BRSR), pioneering third-party reasonable assurance across complex workforce indicators.',
        impactMetric: 'Achieved 100% third-party reasonable assurance, secured Dow Jones Sustainability World Index leadership, and lowered institutional debt financing spreads by 28 bps.',
        background:
          'Infosys, employing over 315,000 technology and consulting professionals across India, the Americas, and Europe, was among the first Indian top-1,000 listed entities mandated by SEBI to transition from voluntary CSR filings to mandatory BRSR Core disclosures.',
        problem:
          'SEBI BRSR Principle 3 (Employee Wellbeing) and Principle 5 (Human Rights) mandated granular, legally attested disclosures: exact median remuneration multiples, gender pay ratios across job bands, return-to-work rates post-maternity, and third-party contractor welfare audits. Previously, data was siloed across 12 different regional payroll and vendor billing databases, with frequent discrepancies between HR headcount and finance contractor ledgers.',
        actions: [
          'Formed Cross-Functional ESG Governance Taskforce: co-led by the Head of Corporate HR and Corporate Controller, establishing direct quarterly reporting lines to the Board Nomination & Remuneration Committee (NRC).',
          'Built Automated ESG Data Pipeline: integrated Core HRIS, LMS, and biometric health logs into an audited data mart, eliminating manual spreadsheets and establishing an immutable audit trail for every disclosure.',
          'Audited Workforce Diversity & Maternity Retention: established precise tracking of female representation (achieving 39.4% overall and 24% at manager levels) and tracked 98.2% post-maternity 12-month return-to-work rates.',
          'Instituted Contractor Minimum Wage & Safety Assurance: mandated that all 25,000 third-party facility and security vendors submit monthly verified statutory PF/ESI challans before vendor invoice clearance.',
          'Engaged Tier-1 Auditors for Reasonable Assurance: subjected all 9 BRSR Core human capital attributes to independent reasonable assurance by Big 4 statutory auditors, certifying zero child labor, zero forced labor, and zero unresolved POSH complaints.',
        ],
        result:
          'Achieved flawless reasonable assurance certification with zero auditor qualifications. Ranked #1 in IT services globally on the Dow Jones Sustainability Index (DJSI), unlocking over $400M in low-cost sustainability-linked credit facilities from global ESG funds.',
        hrbpLens: {
          whatThisTeaches:
            'ESG is no longer a PR brochure; under SEBI and global regulations, human capital metrics are audited financial statements. The HRBP must possess the data discipline of an auditor to protect Board Directors from securities liability.',
          whyRoleWasCritical:
            'The People Operations HRBP reconciled disparate headcount and contractor definitions with finance, ensuring every number submitted to the Board Audit Committee was backed by verifiable primary documentation.',
          checklist: [
            'Reconcile contractor headcounts with finance subcontractor expense lines down to the individual invoice.',
            'Maintain verified documentation for all statutory BRSR Principle 3 metrics (maternity return rate, median pay ratio, LTIFR).',
            'Subject HR disclosures to pre-audit review before presenting to the Board Nomination & Remuneration Committee.',
          ],
        },
      },
      {
        flag: '🇬🇧',
        company: 'UK Financial Services & Asset Management Group',
        badge: 'Statutory Gender Pay Gap Reform',
        title: 'Navigating Mandatory UK Gender Pay Gap Audits Forcing C-Suite Remuneration & Promotion Equity',
        description:
          'A London investment banking and wealth management firm turned an embarrassing 31% statutory gender pay gap disclosure into a multi-year executive promotion and pay equity overhaul.',
        impactMetric: 'Narrowed mean gender pay gap from 31.4% to 14.2% in 36 months, promoted 28 female directors, and avoided institutional client mandate boycotts.',
        background:
          'A Tier-2 UK financial services and asset management institution based in the City of London employing 4,200 staff, managing £45B in assets under management (AUM).',
        problem:
          'Under the UK Equality Act 2010 (Gender Pay Gap Information) Regulations 2017, companies with 250+ employees must publish their mean and median gender pay gaps, bonus pay gaps, and gender quartiles annually on a public government portal. The firm’s inaugural audit revealed an embarrassing 31.4% mean hourly pay gap and an 82% bonus gap, triggered by an almost complete absence of women in upper-quartile trading and fund management roles. Major public pension funds threatened to pull £6B in asset management mandates over governance failures.',
        actions: [
          'Deconstructed the Pay Gap Root Cause: proved to the Board NRC that the gap was not unequal pay for equal work, but severe "demographic skew": 78% of lower-quartile administrative roles were women, while 89% of top-quartile bonus earners were men.',
          'Implemented Mandatory "Rooney Rule" for Senior Promotions: mandated that every short-list for Managing Director and Portfolio Manager roles must include at least two qualified female candidates.',
          'Overhauled Discretionary Bonus Allocation Formulas: replaced subjective "tombstone" discretionary bonus distributions with objective, formulaic scorecard rubrics evaluated by an independent remuneration oversight panel.',
          'Launched Accelerated Executive Sponsorship & Parental Re-Entry: paired high-potential female Vice Presidents with C-suite sponsors, accompanied by full bonus protection during maternity leave to stop mid-career drop-off.',
          'Tied C-Suite Long-Term Incentives to Diversity Targets: the Board NRC tied 20% of executive committee LTIP performance share vesting directly to reducing the demographic quartile gap over 3 years.',
        ],
        result:
          'Reduced the mean hourly pay gap from 31.4% to 14.2% and the bonus gap from 82% to 34% within 3 years. Promoted 28 women into Managing Director and Partner roles, and successfully retained 100% of institutional ESG asset management mandates worth £6B in AUM.',
        hrbpLens: {
          whatThisTeaches:
            'Transparency creates accountability. Mandatory statutory pay disclosures force boards and CEOs to confront structural talent pipeline failures that they previously ignored.',
          whyRoleWasCritical:
            'The Executive HRBP diagnosed that the issue was career pipeline blockage rather than base pay discrimination, designing the governance mechanisms and LTIP performance hurdles that aligned executive self-interest with diversity equity.',
          checklist: [
            'Audit pay and bonus equity across quartiles annually before statutory filing deadlines.',
            'Separate "equal pay for equal work" audits from "demographic representation" pay gap analysis.',
            'Tie executive long-term incentive vesting hurdles directly to measurable human capital and diversity milestones.',
          ],
        },
      },
    ],
    stepByStepProcess: {
      title: 'The 4-Step Board-Ready Human Capital Dossier Preparation',
      intro: 'Follow this framework when preparing the annual HR governance submission for the Board NRC:',
      steps: [
        {
          stepNumber: 1,
          title: 'Compile Audited Statutory Ratios & Pay Equity Multipliers',
          action:
            'Calculate the CEO-to-median employee compensation ratio, gender pay gap across quartiles, and permanent vs contractor headcount splits matching SEBI BRSR Principle 3 tables.',
          proTip: 'Ensure contractor payroll headcount reconciles to the rupee with financial general ledger subcontractor expense lines.',
        },
        {
          stepNumber: 2,
          title: 'Review Executive Remuneration Hurdle Alignments',
          action:
            'Verify that LTI (ESOP/RSU) vesting schedules incorporate dual hurdles: (1) Total Shareholder Return (TSR) relative to peer index, and (2) Human capital retention and ESG milestones.',
        },
        {
          stepNumber: 3,
          title: 'Conduct Succession Slate Depth Audit for Top 20 Roles',
          action:
            'Classify successors for all C-suite and critical P&L business unit heads into Ready-Now (0-6 months), Ready 1-2 Years, and Emergency Interim Acting coverage.',
        },
        {
          stepNumber: 4,
          title: 'Draft the Audit Committee ESG Assurance Summary',
          action:
            'Prepare the independent third-party reasonable assurance certificate confirming zero non-compliances regarding POSH grievances, minimum wage violations, or forced labor disclosures.',
        },
      ],
    },
    commonMistakes: [
      {
        mistake: 'Presenting operational HR activity metrics instead of strategic risk ratios to the Board',
        whyItFails: 'Boards don’t care about "number of resumes reviewed"; they care about critical role vacancy risk, litigation reserves, and pay-for-performance alignment.',
        strategicFix: 'Structure board slides around three pillars: (1) Capital Efficiency, (2) Governance & Compliance Risk, and (3) Leadership Succession Depth.',
      },
      {
        mistake: 'Failing to include clawback provisions in executive employment contracts',
        whyItFails: 'If financial statements are subsequently restated due to fraud, the company has no legal mechanism to recover bonuses paid to responsible executives.',
        strategicFix: 'Ensure all executive agreements incorporate enforceable clawback covenants compliant with Dodd-Frank and Companies Act guidelines.',
      },
      {
        mistake: 'Treating ESG and BRSR reporting as an annual marketing public relations exercise',
        whyItFails: 'SEBI and global regulators now enforce mandatory reasonable assurance audits; falsified data leads to regulatory enforcement and stock de-listing.',
        strategicFix: 'Integrate ESG human capital data collection directly into monthly Core HRIS automated audit reporting.',
      },
    ],
  },
  keyTakeaways: [
    'The Nomination & Remuneration Committee (NRC) is statutory under Sec 178 of Companies Act 2013 and SEBI LODR Reg 19, mandating independent director majority.',
    'Under SEBI BRSR and EU CSRD, human capital metrics (attrition, diversity, health, training) must be mathematically audited with the same rigor as financial balance sheets.',
    'Executive pay packages must balance fixed compensation with performance-contingent equity containing enforceable clawback clauses.',
    'High ESG ratings directly compress corporate debt yields and widen institutional investor access, transforming HR compliance into a direct financial catalyst.',
  ],
  financialImpact: {
    title: 'Financial Valuation: ESG Ratings & Cost of Capital Spread Compression',
    metricExampleINR:
      'A mid-market enterprise with ₹600 Crores in outstanding corporate debt improves its ESG governance score from Tier-3 to Tier-1 through audited BRSR disclosures and zero safety violations. Institutional lenders reduce the corporate borrowing spread by 35 basis points (0.35%), saving ₹2.1 Crores annually in interest expense across the facility.',
    metricExampleUSD:
      'Achieving top-quartile ESG human capital certification lowers commercial paper and credit facility borrowing spreads by 30 bps on a $100M debt facility, generating $300,000 in direct annual cash interest savings.',
    formula:
      'ESG Financing Benefit = Total Corporate Debt Facility × Interest Spread Compression (bps ÷ 10,000) - Annual ESG Audit & Assurance Investment',
    cfoTip:
      'Frame BRSR human capital reporting directly to the CFO and Treasurer as debt-yield optimization: our workforce safety and governance audit literally pays for itself in reduced interest expense.',
  },
  legalCompliance: {
    title: 'Board Governance Statutory Frameworks & Mandatory Filings',
    overview:
      'Publicly listed and large private corporate entities face stringent statutory reporting requirements governing board composition, executive remuneration, and human rights diligence.',
    countries: [
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'Companies Act 2013 Sec 178 & SEBI LODR Regulations 19, 20 & 25',
        keyRule:
          'Mandates NRC composition (≥3 non-executives, ≥50% independent); mandatory annual performance evaluation of the Board, its committees, and individual directors; mandatory BRSR Core reporting for top 1,000 listed entities.',
      },
      {
        jurisdiction: 'European Union',
        flag: '🇪🇺',
        statute: 'Corporate Sustainability Due Diligence Directive (CSDDD) & CSRD (ESRS S1)',
        keyRule:
          'Mandates human rights and environmental due diligence across global supply chains; board directors must oversee human capital policies with severe liability for systemic supply chain labor abuses.',
      },
      {
        jurisdiction: 'United States',
        flag: '🇺🇸',
        statute: 'SEC Human Capital Disclosure Rule & Dodd-Frank Rule 10D-1',
        keyRule:
          'Mandates public disclosure of human capital measures and objectives; enforces mandatory stock exchange clawback rules requiring recovery of erroneously awarded executive incentive pay.',
      },
      {
        jurisdiction: 'United Kingdom',
        flag: '🇬🇧',
        statute: 'UK Corporate Governance Code & Companies Act 2006 Section 172',
        keyRule:
          'Directors must formally demonstrate how they have considered employee interests in board decision-making; requires one of three workforce engagement mechanisms.',
      },
    ],
    crossBorderPrivacy:
      'Board briefing packets containing unmasked individual compensation details or sensitive whistleblower findings must be distributed via encrypted board portal software (e.g., Diligent, Nasdaq Boardvantage).',
    auditRiskAlert:
      'Falsifying BRSR Principle 3 employee counts or failing to disclose executive compensation ratios in the Directors’ Report carries statutory penalties and director disqualification under Companies Act Sec 134.',
  },
  scenario: {
    dilemma:
      'At the upcoming Board NRC meeting, the CEO proposes an executive compensation package for the incoming Chief Operating Officer: ₹8 Crores ($960,000) total annual compensation, structured as 85% guaranteed fixed cash with zero performance hurdles, plus an immediate unvested sign-on bonus of ₹1.5 Crores. Meanwhile, the company recently implemented a 5% workforce headcount reduction at junior levels to conserve cash. Leading shareholder advisory firms (SES / IiAS) have flagged excessive fixed executive compensation as a governance red flag.',
    options: [
      {
        key: 'A',
        text: 'Support the CEO’s proposal uncritically and advise the NRC to approve it to close the COO candidate quickly.',
        isCorrect: false,
        feedback:
          'Incorrect. Approving an 85% guaranteed fixed pay package following junior layoffs guarantees public shareholder revolt, adverse proxy advisory voting, and regulatory scrutiny.',
      },
      {
        key: 'B',
        text: 'Advise the NRC to reject the hire entirely and mandate that no new executive be hired at market rates.',
        isCorrect: false,
        feedback:
          'Incorrect. Halting executive hiring paralyzes operational growth and fails to provide a constructive total rewards solution.',
      },
      {
        key: 'C',
        text: 'Restructure the executive package to market governance best practice: reduce fixed cash to 40% (₹3.2 Cr), convert 60% into performance-linked RSUs with a 3-year vesting schedule tied to EPS growth and ESG human capital targets, and incorporate a double-trigger clawback covenant.',
        isCorrect: true,
        feedback:
          'Correct! Strategic HR governance aligns executive pay directly with sustainable corporate performance, satisfies proxy advisors, and protects boardroom integrity.',
      },
    ],
  },
  quickCheck: [
    'Does your Board Nomination & Remuneration Committee have an updated succession slate with Ready-Now candidates for all executive positions?',
    'Are your company’s SEBI BRSR or ESG workforce metrics independently audited, or are they unverified estimates?',
    'Do all executive employment agreements in your organization contain enforceable performance clawback clauses?',
  ],
  furtherReading: [
    {
      title: 'Guidance Note on Business Responsibility and Sustainability Reporting (BRSR)',
      source: 'Securities and Exchange Board of India (SEBI)',
      chapterOrNote: 'Statutory disclosure guidelines for Principles 3 and 5 governing workforce human capital.',
    },
    {
      title: 'Harvard Law School Forum on Corporate Governance: Executive Remuneration Principles',
      source: 'Harvard Law School',
      chapterOrNote: 'Best practices for structuring performance hurdles, clawbacks, and shareholder proxy alignment.',
    },
    {
      title: 'Deloitte Global Boardroom Frontier: The Human Capital Governance Mandate',
      source: 'Deloitte Center for Board Effectiveness',
      chapterOrNote: 'Framework for modernizing board oversight of workforce culture, diversity, and talent risk.',
    },
  ],
  quizQuestions: [
    {
      id: 1,
      question: 'Under Section 178 of the India Companies Act 2013 and SEBI LODR Regulation 19, what is the mandatory composition of the Nomination and Remuneration Committee (NRC)?',
      options: [
        { key: 'A', text: 'Three members, all of whom must be company employees' },
        { key: 'B', text: 'Minimum 3 non-executive directors, with at least 50% independent directors, chaired by an independent director' },
        { key: 'C', text: 'The CEO and CFO only' },
        { key: 'D', text: 'The company trade union leaders' },
      ],
      correctAnswer: 'B',
      explanation:
        'The law requires a minimum of 3 non-executive directors, a minimum of 50% independent directors, and mandates that the committee chair must be an independent director.',
    },
    {
      id: 2,
      question: 'Which two Principles of the SEBI Business Responsibility and Sustainability Reporting (BRSR) framework directly govern Human Capital and Workforce Management?',
      options: [
        { key: 'A', text: 'Principle 1 (Ethics) & Principle 2 (Product Safety)' },
        { key: 'B', text: 'Principle 3 (Employee Well-Being) & Principle 5 (Human Rights)' },
        { key: 'C', text: 'Principle 6 (Environment) & Principle 9 (Customer Service)' },
        { key: 'D', text: 'Principle 7 (Policy Advocacy) & Principle 8 (Inclusive Growth)' },
      ],
      correctAnswer: 'B',
      explanation:
        'Principle 3 covers employee well-being, diversity, turnover, and safety; Principle 5 mandates human rights diligence, nondiscrimination, and fair remuneration.',
    },
    {
      id: 3,
      question: 'What is the corporate governance purpose of a "Clawback Covenant" in an executive compensation agreement?',
      options: [
        { key: 'A', text: 'To allow the company to reclaim pet supplies from resigning executives' },
        { key: 'B', text: 'To legally recover previously paid incentive compensation from an executive if financial statements are restated or severe misconduct is discovered' },
        { key: 'C', text: 'To prevent employees from eating claw-based seafood in the cafeteria' },
        { key: 'D', text: 'To automatically double executive salaries every three years' },
      ],
      correctAnswer: 'B',
      explanation:
        'Clawbacks protect shareholders and corporate integrity by enforcing the legal recovery of bonuses awarded based on fraudulent metrics or financial restatements.',
    },
    {
      id: 4,
      question: 'How does high ESG Human Capital performance (audited safety, low turnover, fair pay) tangibly impact a corporation’s financial balance sheet?',
      options: [
        { key: 'A', text: 'It completely exempts the company from paying corporate taxes' },
        { key: 'B', text: 'It lowers credit borrowing spreads by 20 to 50 bps, reducing debt interest expense and expanding institutional capital access' },
        { key: 'C', text: 'It automatically generates free software licenses from Microsoft' },
        { key: 'D', text: 'It has zero financial impact whatsoever' },
      ],
      correctAnswer: 'B',
      explanation:
        'Institutional debt and equity markets actively price ESG risk; verified human capital governance reduces risk premiums, directly lowering the company’s weighted average cost of capital (WACC).',
    },
    {
      id: 5,
      question: 'What is the primary indicator of Board-level succession planning strength across mission-critical revenue and operational roles?',
      options: [
        { key: 'A', text: 'The number of resumes stored on the company intranet' },
        { key: 'B', text: 'The percentage of critical roles with validated "Ready-Now" successors capable of stepping into the role within 0 to 6 months' },
        { key: 'C', text: 'Having all executives promise never to retire' },
        { key: 'D', text: 'The total headcount of the human resources department' },
      ],
      correctAnswer: 'B',
      explanation:
        'Boards assess talent resilience through the "Ready-Now" succession coverage ratio, ensuring continuity without operational paralysis if an executive departs.',
    },
  ],
};

// -------------------------------------------------------------
// ESG HR Metrics Dashboard Data (15 Standard Metrics)
// -------------------------------------------------------------
export const initialEsgMetrics: ESGMetricItem[] = [
  // SEBI BRSR
  {
    id: 'esg1',
    framework: 'SEBI BRSR',
    code: 'BRSR-P3-01',
    metricName: 'Permanent vs Contractor Headcount Ratio',
    unit: '% Permanent',
    target: 75,
    actual: 68,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg2',
    framework: 'SEBI BRSR',
    code: 'BRSR-P3-02',
    metricName: 'Female Executive Leadership Representation',
    unit: '% Female (Dir+)',
    target: 30,
    actual: 22,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg3',
    framework: 'SEBI BRSR',
    code: 'BRSR-P3-03',
    metricName: 'Median CEO-to-Worker Pay Ratio',
    unit: 'Multiple (×)',
    target: 45,
    actual: 58,
    lowerIsBetter: true,
    disclosurePillar: 'Governance (NRC & Remuneration)',
  },
  {
    id: 'esg4',
    framework: 'SEBI BRSR',
    code: 'BRSR-P3-04',
    metricName: 'Return to Work Rate Post-Maternity Leave',
    unit: '% Returned',
    target: 95,
    actual: 94,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg5',
    framework: 'SEBI BRSR',
    code: 'BRSR-P5-01',
    metricName: 'POSH Grievances Resolution Within 90 Days',
    unit: '% Resolved',
    target: 100,
    actual: 100,
    disclosurePillar: 'Human Rights & Safety',
  },

  // EU CSRD
  {
    id: 'esg6',
    framework: 'EU CSRD',
    code: 'ESRS-S1-01',
    metricName: 'Unadjusted Gender Pay Gap Across Quartiles',
    unit: '% Gap',
    target: 5.0,
    actual: 7.8,
    lowerIsBetter: true,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg7',
    framework: 'EU CSRD',
    code: 'ESRS-S1-02',
    metricName: 'Annual Average Training Hours per FTE',
    unit: 'Hours / FTE',
    target: 40,
    actual: 44,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg8',
    framework: 'EU CSRD',
    code: 'ESRS-S1-03',
    metricName: 'Collective Bargaining Coverage Rate',
    unit: '% Covered',
    target: 50,
    actual: 38,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg9',
    framework: 'EU CSRD',
    code: 'ESRS-S1-04',
    metricName: 'Lost Time Injury Frequency Rate (LTIFR)',
    unit: 'Per 1M Hours',
    target: 0.5,
    actual: 0.32,
    lowerIsBetter: true,
    disclosurePillar: 'Human Rights & Safety',
  },
  {
    id: 'esg10',
    framework: 'EU CSRD',
    code: 'ESRS-G1-01',
    metricName: 'Executive Incentive Pay Tied to ESG Targets',
    unit: '% Variable Pay',
    target: 20,
    actual: 15,
    disclosurePillar: 'Governance (NRC & Remuneration)',
  },

  // GRI Standards
  {
    id: 'esg11',
    framework: 'GRI Standards',
    code: 'GRI-401-01',
    metricName: 'Annual Voluntary Employee Turnover Rate',
    unit: '% Annualized',
    target: 14.0,
    actual: 17.5,
    lowerIsBetter: true,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg12',
    framework: 'GRI Standards',
    code: 'GRI-404-02',
    metricName: 'Employees Receiving Regular Performance Review',
    unit: '% Appraised',
    target: 100,
    actual: 98,
    disclosurePillar: 'Social (Own Workforce)',
  },
  {
    id: 'esg13',
    framework: 'GRI Standards',
    code: 'GRI-405-01',
    metricName: 'Board of Directors Independent Gender Diversity',
    unit: '% Female Indep',
    target: 33,
    actual: 33,
    disclosurePillar: 'Governance (NRC & Remuneration)',
  },
  {
    id: 'esg14',
    framework: 'GRI Standards',
    code: 'GRI-406-01',
    metricName: 'Incidents of Workplace Discrimination Substantiated',
    unit: 'Cases',
    target: 0,
    actual: 0,
    lowerIsBetter: true,
    disclosurePillar: 'Human Rights & Safety',
  },
  {
    id: 'esg15',
    framework: 'Universal ESG',
    code: 'ESG-UNIV-01',
    metricName: 'Critical Roles Succession Depth (Ready-Now)',
    unit: '% Roles Covered',
    target: 80,
    actual: 54,
    disclosurePillar: 'Governance (NRC & Remuneration)',
  },
];

// -------------------------------------------------------------
// DAY 30: Final Capstone Project & HRBP Mastery
// -------------------------------------------------------------
export const day30Content: Week6DayContent = {
  dayNumber: 30,
  title: 'Final Capstone Project & HRBP Mastery',
  badgeText: 'Curriculum Synthesis',
  lesson: {
    overview:
      'The culmination of the 30-Day HRBP Certification Academy synthesizes every domain—from strategic alignment and financial acumen to labour code compliance, global mobility, AI automation, and boardroom governance—into an integrated Executive Transformation Playbook. When a senior HRBP takes charge of an organization, success is forged in the first 100 days through methodical diagnostic listening, aggressive co-design of quick commercial wins, scalable digital systems embedding, and authoritative board-level capital allocation defense.',
    coreConcepts: [
      'The 100-Day Executive HRBP Transformation Architecture: (1) Days 1–30: Listen, Diagnose & Map (Stakeholder listening tours, organizational design health checks, master data audit, baseline scorecard); (2) Days 31–60: Align, Co-Design & Quick Wins (Strategic business alignment, talent review calibrations, quick-win agency cost reductions, compensation band restructuring); (3) Days 61–90: Scale, Embed & Systematize (Core HRIS & ATS modernization, leadership coaching, policy harmonization, labour code compliance); (4) Days 91–100: Measure, Institutionalize & Board Defense (Executive scorecard presentation, financial ROI sign-off, Board NRC ESG briefing).',
      'The TechNova Solutions Transformation Scenario: Synthesizing real-world organizational turnaround for a ₹800 Cr revenue enterprise with 2,500 employees, 28% attrition, management bloat, obsolete spreadsheet HR operations, and upcoming India Labour Code restructuring.',
      'The Financial P&L Value Creation Formula: Calculating how reducing regrettable attrition, rightsizing managerial spans of control, and eliminating recruitment agency dependency unlocks over ₹16 Crores in validated enterprise value.',
      'Strategic HR Leadership as a Sovereign Business Driver: Permanently shifting the organization’s perception of HR from administrative overhead to a decisive competitive moat that multiplies shareholder equity.',
    ],
    deepDiveParagraphs: [
      'The hallmark of a master HRBP is the ability to walk into an enterprise in distress, diagnose the underlying structural pathogens beneath surface-level symptoms, and construct an irreproachable business case for transformation. Consider the case of TechNova Solutions: on the surface, line managers complain that "recruiters are too slow" and "salaries are below market." A junior HR practitioner responds by frantically asking the CFO for more salary budget. A certified master HRBP conducts deep telemetry diagnostics: they discover that manager spans of control have collapsed to 1:3.8 (creating 7 layers of management bloat), the recruitment agency fee spend is bleeding ₹3.5 Cr annually because hiring managers take 18 days to review resumes, and employee base pay represents only 32% of CTC—creating an impending ₹6.8 Cr statutory gratuity and PF non-compliance shock under India’s Code on Wages.',
      'By translating these structural dysfunctions into the language of the Chief Financial Officer and the Board of Directors, the HRBP changes the entire institutional dynamic. Rather than begging for operational budget, the HRBP presents an investment proposal: investing ₹2.5 Cr in digital HR tech infrastructure, manager coaching, and base pay restructuring yields ₹16.7 Cr in recurring annual savings through reduced attrition, streamlined managerial overhead, and avoided regulatory penalties. The transformation proposal self-funds within 8.5 months.',
      'As you complete this 30-day curriculum, remember that HRBP mastery is not about memorizing textbook definitions; it is about having the intellectual courage, commercial acumen, and ethical conviction to influence the decisions that shape human careers and enterprise destinies. You are now equipped with the complete strategic architecture to sit as an equal at the executive table.',
    ],
    caseStudies: [
      {
        flag: '🇮🇳',
        company: 'TechNova Solutions',
        badge: '100-Day Turnaround Capstone',
        title: 'The ₹800 Cr Turnaround: Re-Architecting Spans, Compensation & Culture Across 2,500 FTEs',
        description:
          'The master synthesis turnaround: how a certified Lead HRBP diagnosed structural failure, restructured managerial spans, sanitized POSH/legal risk, and unlocked ₹16.7 Cr in audited EBITDA value.',
        impactMetric: 'Voluntary attrition reduced from 28% to 16%, managerial spans expanded from 1:3.8 to 1:6.5, saving ₹16.7 Cr in recurring annual P&L value.',
        background:
          'TechNova Solutions, an enterprise cloud and software engineering firm with 2,500 full-time employees and ₹800 Crores in annual revenue across Bangalore, Hyderabad, and Pune, was caught in an operational death spiral: line managers demanded massive salary increases while the CFO threatened hiring freezes.',
        problem:
          'Voluntary attrition spiked to 28% (costing ₹16.8 Cr in replacement recruitment), managerial spans collapsed to 1:3.8 (creating 7 layers of management bloat costing ₹4.2 Cr in unnecessary overhead), and recruitment agency fees bled ₹3.5 Cr annually due to 18-day resume review delays. Furthermore, employee base pay represented only 32% of CTC—creating an impending ₹6.8 Cr statutory gratuity and PF liability shock under India’s Code on Wages—alongside 4 unresolved executive POSH complaints buried by former management.',
        actions: [
          'Days 1–30 (Listen & Diagnose): conducted 32 stakeholder listening tours, mapped real organizational hierarchy, audited master payroll data, and produced the unvarnished Org Health Diagnostic for the CEO and Board.',
          'Days 31–60 (Align & Quick Wins): co-designed a hiring SLA with engineering heads, cancelled 4 low-performing recruitment agencies (saving ₹45L immediately), and convened an independent Internal Committee to legally resolve all 4 POSH complaints within 35 days under Natural Justice.',
          'Days 61–80 (Org Design & Comp Restructuring): flattened management layers from 7 to 5, increasing average span of control to 1:6.5; restructured CTC templates to guarantee 50% Basic Pay under Section 2(y) of Code on Wages, neutralizing statutory gratuity deficit.',
          'Days 81–90 (HR Tech Modernization): replaced 14 disparate spreadsheets with a modern cloud HRIS and ATS workflow, automating interview scheduling and reducing time-to-hire from 74 days to 38 days.',
          'Days 91–100 (Board Presentation & Value Locking): presented the completed transformation scorecard to the Board Nomination & Remuneration Committee, validating ₹16.7 Crores in annualized cost savings against a ₹2.5 Crore transformation investment.',
        ],
        result:
          'Delivered ₹16.7 Crores in audited net P&L bottom-line value in Year 1. Voluntary attrition dropped from 28% to 16%, recruitment agency spend was cut by 65%, and TechNova passed institutional investor due diligence with zero legal or statutory labor qualifications.',
        hrbpLens: {
          whatThisTeaches:
            'True HRBP mastery is the ability to walk into chaos, look past emotional symptoms to diagnose systemic structural flaws, and execute a cohesive financial, legal, and cultural transformation that earns permanent trust at the board table.',
          whyRoleWasCritical:
            'The Lead HRBP acted not as a transactional HR manager, but as an operational Chief Operating Partner: restructuring balance sheet liabilities, eliminating management bloat, and restoring ethical integrity to corporate governance.',
          checklist: [
            'Never accept surface-level complaints without analyzing raw database telemetry (spans, CTC composition, tenure cliffs).',
            'Deliver immediate quick-win cost reductions within 60 days to self-fund broader digital and cultural transformations.',
            'Present human capital results to the Board NRC using audited financial metrics (NPV, payback period, and EBITDA lift).',
          ],
        },
      },
      {
        flag: '🇮🇳',
        company: 'National HRD Network (NHRDN) & Indian Corporate Benchmark',
        badge: 'Executive Career Mastery',
        title: 'The Rise from Frontline Plant HRBP to Group CHRO: The 8 Core Competencies of Masterclass HR Leadership',
        description:
          'Synthesizing the career trajectory of premier Indian human resources leaders who rose from factory floor industrial relations to the corporate boardroom.',
        impactMetric: 'Mapped to NHRDN’s 8 Competency Pillars; benchmarks the journey from operational executor to board strategic advisor.',
        background:
          'Drawing from the career pathways of India’s most celebrated Chief Human Resources Officers across Tata, Hindustan Unilever, Infosys, and Larsen & Toubro, codified under the National HRD Network (NHRDN) HRBP Competency Standards.',
        problem:
          'Over 80% of HR professionals remain permanently trapped in mid-level transactional roles (payroll coordinator, recruiter, employee engagement specialist) because they fail to make the cognitive leap from internal "HR policy enforcer" to "commercial business architect." When business crises hit, line leaders bypass them, viewing them as administrative overhead rather than strategic counsel.',
        actions: [
          'Mastered Shopfloor & Frontline Realities (Foundation): spent formative years resolving real labor grievances, understanding shopfloor productivity, mastering the Industrial Disputes Act, and earning the trust of skeptical plant managers.',
          'Acquired Hard Financial & P&L Fluency: learned to read corporate balance sheets, master working capital cycles, and model human capital ROI using CFO metrics (cost per seat, EBITDA per FTE, DCF payback).',
          'Developed Technological & Algorithmic Literacy: transitioned teams from spreadsheets to integrated systems of intelligence, mastering predictive attrition modeling and ethical AI governance.',
          'Cultivated Uncompromising Ethical Courage: stood firm against powerful executive wrongdoing, ensuring POSH compliance, whistleblower protections, and fair compensation equity even when facing executive intimidation.',
          'Built Boardroom Presence & Strategic Storytelling: mastered executive brevity and data storytelling, framing every workforce initiative around enterprise risk mitigation, executive succession depth, and long-term shareholder value creation.',
        ],
        result:
          'Established the gold standard for executive HR leadership in India: HR leaders who transition from frontline HRBPs to Group CHROs command seats on corporate Boards, guide billion-dollar M&A integrations, and shape public policy on labor reform.',
        hrbpLens: {
          whatThisTeaches:
            'Becoming a world-class HRBP is a personal and professional transformation. Your ultimate authority does not come from your title or HR policy manuals; it comes from your business acumen, your courage to speak truth to power, and your empathy for the humans who power the enterprise.',
          whyRoleWasCritical:
            'Executive HR leaders bridge the sacred trust between capital and labor, proving that an enterprise creates maximum shareholder wealth when it treats its people with dignity, fairness, and strategic respect.',
          checklist: [
            'Develop dual fluency: speak the quantitative language of the CFO and the human language of the shopfloor.',
            'Never sacrifice personal integrity or statutory compliance for short-term executive approval.',
            'Commit to continuous mastery across technology, labor economics, and human behavior as an enduring craft.',
          ],
        },
      },
    ],
    stepByStepProcess: {
      title: 'The 100-Day Executive HRBP Transformation Roadmap',
      intro: 'Follow this exact 4-phase sequence during your first 100 days as Lead HRBP:',
      steps: [
        {
          stepNumber: 1,
          title: 'Days 1–30: Listen, Diagnose & Map',
          action:
            'Conduct 30 executive listening tours. Audit historical attrition, manager spans of control, compa-ratios, and vendor contract leakage. Produce the unvarnished Org Health Diagnostic.',
          proTip: 'Never propose a solution during Days 1–30; listen with radical humility and verify all claims against raw database records.',
        },
        {
          stepNumber: 2,
          title: 'Days 31–60: Align, Co-Design & Secure Quick Wins',
          action:
            'Partner with the CFO to establish baseline financial metrics. Eliminate 3 low-performing recruitment agencies (saving ₹40L) to prove immediate commercial value. Co-design calibrated talent review bands.',
        },
        {
          stepNumber: 3,
          title: 'Days 61–90: Scale, Embed & Digitize Systems',
          action:
            'Deploy modern Core HRIS / ATS workflows. Restructure CTC templates to 50% basic pay compliance under Code on Wages. Launch the Executive Coaching Circle for high-attrition business unit heads.',
        },
        {
          stepNumber: 4,
          title: 'Days 91–100: Measure, Report & Defend to Board',
          action:
            'Present the 100-day transformation results to the Board Nomination & Remuneration Committee. Benchmark audited BRSR metrics, present the succession slate, and lock the 3-year strategic people budget.',
        },
      ],
    },
    commonMistakes: [
      {
        mistake: 'Trying to change everything in the first 14 days without stakeholder buy-in',
        whyItFails: 'Line leaders perceive you as an arrogant outsider imposing theoretical HR models that ignore operational realities.',
        strategicFix: 'Spend the first 30 days listening to business challenges and shadow front-line engineers and sales reps before making recommendations.',
      },
      {
        mistake: 'Measuring transformation success solely through employee happiness surveys',
        whyItFails: 'If attrition remains at 28% and projects slip, high survey scores only prove that HR is disconnected from commercial reality.',
        strategicFix: 'Tie transformation success to hard business metrics: revenue per employee, time-to-productivity, and gross margin per FTE.',
      },
      {
        mistake: 'Failing to establish a permanent cadence with the Chief Financial Officer',
        whyItFails: 'Without CFO partnership, people initiatives are viewed as discretionary costs that get slashed during quarterly budget reviews.',
        strategicFix: 'Establish a bi-weekly 30-minute sync with the CFO to review headcount variance, labor costs, and hiring pipeline ROI.',
      },
    ],
  },
  keyTakeaways: [
    'The first 100 days establish your institutional reputation as either a transactional administrator or an indispensable strategic C-suite partner.',
    'Every HR initiative must be underpinned by a clear P&L financial model demonstrating cost avoidance, productivity lift, or regulatory risk mitigation.',
    'True organizational transformation requires harmonizing Org Design, Compensation Structure, Talent Systems, and Leadership Coaching into a single cohesive flywheel.',
    'Congratulations on completing the 30-Day Executive HRBP Capability Curriculum: you are now prepared to lead organizations at the highest levels of global business.',
  ],
  financialImpact: {
    title: 'The TechNova Solutions Enterprise Value Creation Model',
    metricExampleINR:
      'For TechNova Solutions (₹800 Cr revenue, 2,500 FTEs): Reducing voluntary attrition from 28% to 18% saves ₹12 Crores in turnover replacement costs; rightsizing managerial spans of control from 1:3.8 to 1:6.5 saves ₹3.5 Crores in redundant management overhead; modernizing ATS automation cuts agency spend by ₹1.2 Crores = Total Net Financial Benefit: ₹16.7 Crores per year against a ₹2.5 Crore investment (668% ROI; 4.5-month payback period).',
    metricExampleUSD:
      'Turnaround of a 2,500-FTE enterprise ($100M revenue) saving $2,000,000 in turnover replacement costs, $450,000 in management bloat reduction, and $250,000 in recruiting agency fees = Total Annual Value: $2,700,000 against a $320,000 strategic HR transformation program.',
    formula:
      'Net Transformation Value = (Turnover Reduction Savings) + (Managerial Span Right-sizing Savings) + (Agency Spend Slashed) - Total Program & Software Investment',
    cfoTip:
      'Present the complete 100-day capstone business case as a self-funding operational restructuring program where quick-win agency savings in Month 2 pay for the software licenses in Month 3.',
  },
  legalCompliance: {
    title: 'Integrated Multi-Statute Compliance Matrix for Transformation',
    overview:
      'Enterprise transformations touch every domain of labor and corporate jurisprudence. The HRBP must guarantee simultaneous compliance across the full spectrum of employment statutes.',
    countries: [
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'India 4 Labour Codes (2020) & POSH Act 2013',
        keyRule:
          'Restructure compensation to guarantee 50% Basic Pay under Section 2(y) of Code on Wages; comply with 300-worker threshold for Standing Orders under IR Code; maintain active IC with external expert.',
      },
      {
        jurisdiction: 'India',
        flag: '🇮🇳',
        statute: 'Companies Act 2013 Sec 178 & SEBI BRSR',
        keyRule:
          'Audit executive compensation against NRC guidelines; ensure independent third-party assurance for BRSR Principle 3 and 5 workforce filings.',
      },
      {
        jurisdiction: 'Global / Multi-Jurisdiction',
        flag: '🌐',
        statute: 'DPDP 2023, GDPR Article 88 & EU AI Act',
        keyRule:
          'Enforce strict employee PII residency, execute vendor data processing addendums, and conduct adverse-impact audits on all automated talent algorithms.',
      },
      {
        jurisdiction: 'United States',
        flag: '🇺🇸',
        statute: 'FLSA, Title VII, ADA & SEC Human Capital Rules',
        keyRule:
          'Ensure accurate exempt vs non-exempt overtime classification; audit promotion selections against the 4/5ths rule; ensure mandatory disclosure of human capital metrics.',
      },
    ],
    crossBorderPrivacy:
      'Verify that all employee personal files, grievance records, and medical leaves transitioned to new cloud HRIS instances are stored with end-to-end encryption and strict role-based access.',
    auditRiskAlert:
      'Executing managerial terminations during organizational redesign without documented objective criteria or statutory notice periods exposes the company to industrial dispute injunctions.',
  },
  scenario: {
    dilemma:
      'You are presenting the TechNova Solutions 100-Day Executive Playbook to the Board of Directors. The CFO speaks up: "We understand that our 28% attrition and spreadsheet payroll are painful. However, this ₹2.5 Crore investment across software, compensation adjustments, and coaching is too expensive while our EBITDA margins are under pressure from clients. I propose we cut the budget by 65%, postpone the HRIS migration, and just tell managers to conduct more team bonding dinners."',
    options: [
      {
        key: 'A',
        text: 'Agree immediately to cut 65% of the budget and abandon the software modernization to preserve good relations with the CFO.',
        isCorrect: false,
        feedback:
          'Incorrect. Retreating into cosmetic team-bonding dinners ignores root structural rot and guarantees continued attrition, financial loss, and compliance failure.',
      },
      {
        key: 'B',
        text: 'Argue emotionally that finance doesn’t understand the human heart and threaten to resign if the full ₹2.5 Crore is not immediately approved.',
        isCorrect: false,
        feedback:
          'Incorrect. Emotional petulance destroys your executive presence and demonstrates an inability to communicate in commercial terms.',
      },
      {
        key: 'C',
        text: 'Pivot to the financial business case: explain that doing nothing costs ₹12 Crores in continuing attrition and ₹6.8 Crores in impending statutory penalties under the Code on Wages. Present a phased milestone funding model where Phase 1 (₹60 Lakhs) is completely self-funded by immediate recruitment agency cancellations within 60 days.',
        isCorrect: true,
        feedback:
          'Correct! Master HRBPs never argue about money emotionally—they demonstrate that strategic HR is a profit-protecting investment with quantifiable cash self-funding.',
      },
    ],
  },
  quickCheck: [
    'Can you articulate the complete financial business case of your company’s people transformation in 3 minutes or less to a skeptical CFO?',
    'Does your current organizational design reflect healthy managerial spans of control (1:6 to 1:8), or is it bloated with micro-managers?',
    'Are you prepared to present an authoritative, audited Human Capital Governance briefing to a Board of Directors with absolute composure?',
  ],
  furtherReading: [
    {
      title: 'HR Champions & HR from the Outside-In: The Ulrich Collection',
      source: 'Dave Ulrich, Wayne Brockbank & Jon Younger',
      chapterOrNote: 'The definitive architectural guide to creating external value through strategic human capital alignment.',
    },
    {
      title: 'Talent Wins: The New Playbook for Putting People First',
      source: 'Ram Charan, Dominic Barton & Dennis Carey',
      chapterOrNote: 'How the CEO, CFO, and CHRO (the G3) govern enterprise capital and talent allocation as a unified triad.',
    },
    {
      title: 'The First 90 Days: Critical Success Strategies for New Leaders',
      source: 'Michael D. Watkins',
      chapterOrNote: 'Frameworks for securing early credibility, negotiating deliverables, and building coalitions.',
    },
  ],
  quizQuestions: [
    {
      id: 1,
      question: 'During Days 1–30 of the 100-Day Executive HRBP Transformation Roadmap ("Listen, Diagnose & Map"), what is the most critical operational guideline?',
      options: [
        { key: 'A', text: 'Immediately fire 20% of the HR department to show authority' },
        { key: 'B', text: 'Listen with radical humility, audit raw database telemetry, and avoid proposing premature solutions until the diagnostic baseline is complete' },
        { key: 'C', text: 'Change the company logo and office furniture' },
        { key: 'D', text: 'Cancel all company vacations for the remainder of the year' },
      ],
      correctAnswer: 'B',
      explanation:
        'Premature solutions before thorough data diagnosis alienate line leaders; the first 30 days must be devoted to deep listening and empirical fact discovery.',
    },
    {
      id: 2,
      question: 'In the TechNova Solutions case study, how does rightsizing managerial spans of control from 1:3.8 to 1:6.5 tangibly benefit the organization’s P&L?',
      options: [
        { key: 'A', text: 'It allows managers to have more private parking spots' },
        { key: 'B', text: 'It eliminates unnecessary intermediate management layers, accelerating decision velocity and saving ₹3.5 Crores in redundant manager compensation' },
        { key: 'C', text: 'It forces everyone to work on weekends' },
        { key: 'D', text: 'It doubles the price of software subscriptions' },
      ],
      correctAnswer: 'B',
      explanation:
        'Low spans of control create management bloat and slow decisions; expanding to healthy spans reduces redundant layers and saves significant overhead.',
    },
    {
      id: 3,
      question: 'What is the "Self-Funding Mechanism" in a phased HRBP transformation business case?',
      options: [
        { key: 'A', text: 'Employees pay for their own office supplies' },
        { key: 'B', text: 'Quick-win cost savings secured in Phase 1 (e.g., slashing redundant recruitment agency fees) generate cash that funds Phase 2 technology and training investments' },
        { key: 'C', text: 'Taking a bank loan under the HRBP’s personal credit card' },
        { key: 'D', text: 'Asking the government for emergency disaster relief grants' },
      ],
      correctAnswer: 'B',
      explanation:
        'Self-funding projects generate immediate early cash flow reductions (such as agency fee cuts) that pay for subsequent technology and development investments.',
    },
    {
      id: 4,
      question: 'What is the core philosophical premise of Dave Ulrich’s "HR from the Outside-In" framework?',
      options: [
        { key: 'A', text: 'HR staff should always work from outdoor patios' },
        { key: 'B', text: 'The ultimate criteria for HR effectiveness are defined not by internal activities, but by the value delivered to external customers, investors, and regulators' },
        { key: 'C', text: 'Only external consultants should make human resources decisions' },
        { key: 'D', text: 'Companies should outsource 100% of their workforce to overseas vendors' },
      ],
      correctAnswer: 'B',
      explanation:
        'Outside-in HR aligns internal talent capabilities directly with external market expectations, shareholder returns, and customer satisfaction.',
    },
    {
      id: 5,
      question: 'Why is the alignment triad of the CEO, CFO, and CHRO (the "G3") considered the definitive apex of modern enterprise governance?',
      options: [
        { key: 'A', text: 'Because they are the only three people with keys to the executive dining room' },
        { key: 'B', text: 'Because deploying financial capital (CFO) and deploying human capital (CHRO) are the two indispensable levers the CEO possesses to execute corporate strategy' },
        { key: 'C', text: 'Because having three people makes it easier to vote on lunch orders' },
        { key: 'D', text: 'It is a legal requirement under the United Nations Charter' },
      ],
      correctAnswer: 'B',
      explanation:
        'As articulated by Ram Charan, money (capital) and people (talent) are the two essential ingredients of enterprise execution; the G3 orchestrates them simultaneously.',
    },
  ],
};

// -------------------------------------------------------------
// TechNova Default Capstone Model Data (8 Sections)
// -------------------------------------------------------------
export const initialTechNovaCapstone: TechNovaCapstoneData = {
  diagnosticAssessment: `ORGANIZATIONAL DIAGNOSTIC & CURRENT STATE ASSESSMENT
Company: TechNova Solutions Pvt. Ltd. | Revenue: ₹800 Crores ($96M USD) | Headcount: 2,500 FTEs
Geographies: Bengaluru (HQ - 1,400), Hyderabad (750), Pune (350) | Industry: Enterprise Cloud & AI Engineering Services

1. Primary Pathologies Identified:
- High Voluntary Attrition: 28% annualized overall (Engineering: 34%, Enterprise Sales: 26%, Operations: 14%). Regrettable turnover represents 140 high-performing senior tech leads per year, creating an estimated ₹12 Crores in direct turnover replacement damage.
- Severe Management Bloat & Span of Control Distortion: Average span of control across engineering is 1:3.8 with 7 hierarchical management layers. This creates decision paralysis, micromanagement, and an estimated ₹3.5 Crores in redundant management wage premiums.
- Obsolete Administrative Technology: Core HR processes run on fragmented legacy spreadsheets and disconnected point solutions. Payroll reconciliation takes 8 full business days every month with a 2.4% error rate.
- Looming Statutory Non-Compliance: Current compensation structure allocates only 32% of CTC to Basic Pay (68% in allowances), creating an acute ₹6.8 Crores exposure under Section 2(y) of India's Code on Wages (50% Basic Pay rule).
- Recruitment Cost Bleed: 65% of all senior lateral hires are sourced through third-party staffing agencies at 12-16% fees, costing ₹3.5 Crores annually while referral rates sit at a meager 11%.`,

  strategicPriorities: `STRATEGIC HR PRIORITIES ALIGNED TO BUSINESS TARGETS (FY 2025-2027)
Business Vision: Scale revenue from ₹800 Cr to ₹1,200 Cr over 36 months, expand EBITDA margins from 14% to 19%, and prepare for a domestic IPO.

1. Strategic Human Capital Pillars:
- Pillar 1: Delivery Velocity & Architecture Retention: Reduce engineering flight risk to <16% within 12 months to protect client delivery SLAs and margin expansion.
- Pillar 2: Organizational Rightsizing: Restructure managerial spans of control from 1:3.8 to 1:6.5, flattening management from 7 layers to 4 layers, reallocating ₹3.5 Cr in redundant overhead into engineering bonuses.
- Pillar 3: Statutory & Labour Code Fortress: Restructure all 2,500 employee CTCs to 100% compliance with India's 4 Labour Codes (50% basic rule, gratuity provisioning, OSHWC health checks).
- Pillar 4: Digital HR Modernization: Deploy a unified regional Cloud HCM (Darwinbox) and modern ATS (Greenhouse) within 120 days, cutting recruitment cycle time by 45% and eliminating agency dependency.
- Pillar 5: Leadership Capability & Cultural Reset: Launch the Executive Coaching Circle for all 45 Directors/VPs to replace toxic micromanagement with servant leadership and high-trust accountability.`,

  workforcePlanning: `WORKFORCE PLANNING & SPAN-OF-CONTROL RESTRUCTURING MODEL
Target Headcount Growth: 2,500 FTEs to 2,850 FTEs over 18 months (+350 Net Hires in AI/Cloud)

1. Span of Control & Delayering Blueprint:
- Current State: 7 Management Layers (Associate -> Engineer -> Senior -> Lead -> Manager -> Director -> VP -> CXO). Average span = 3.8 direct reports. Total Managers = 480.
- Target State: 4 Management Bands (IC Track vs Leadership Track). Target span = 6.8 direct reports. Total People Managers = 290.
- Action: Transition 190 redundant "people managers" without direct report depth onto Senior Technical Specialist / Solution Architect tracks, protecting their salaries while eliminating management overhead.
- Annual Recurring Management Cost Savings: ₹3.5 Crores ($420,000).

2. Capacity Modeling by Critical Function:
- Cloud Architecture & AI Engineering: 1,600 FTEs (Target: 1,850) -> Sourcing focus on Golang, Distributed Systems, Python LLMOps.
- Enterprise Sales & Client Success: 300 FTEs (Target: 340) -> Sourcing focus on US Healthcare and Fintech verticals.
- Quality, Infrastructure & SecOps: 350 FTEs (Target: 380) -> Automation to cap headcount growth at 8%.
- Corporate G&A, HR, Finance: 250 FTEs (Target: 280) -> Digitize workflows to absorb growth without expanding back-office headcount.`,

  compRestructuring: `COMPENSATION & CTC RESTRUCTURING: 50% BASIC PAY COMPLIANCE
Statutory Mandate: Section 2(y) of India Code on Wages, 2019 (Allowances capped at 50% of total CTC)

1. Current vs Restructured CTC Architecture (Sample Senior Architect - ₹24 Lakhs CTC):
- CURRENT MODEL: Basic Pay = ₹7.2L (30%) | HRA = ₹3.6L (15%) | Special Allowances = ₹11.2L (47%) | Employer PF (12% of Basic) = ₹86,400 | Gratuity (4.81% of Basic) = ₹34,632 | Net Take-Home = ₹1,78,000/mo.
- RESTRUCTURED COMPLIANT MODEL: Basic Pay = ₹12.0L (50%) | HRA = ₹6.0L (25%) | Special Allowances = ₹2.88L (12%) | Employer PF (12% of Basic) = ₹1,44,000 | Gratuity (4.81% of Basic) = ₹57,720 | Net Take-Home = ₹1,64,000/mo.

2. Financial Impact & Mitigation Strategy for TechNova:
- Company Liability Delta: Employer PF and Gratuity contributions increase by ₹80,688 per employee annually. Across 2,500 employees, total annual employer cost increases by ₹4.8 Crores.
- Take-Home Pay Compression: Employees experience an average 7-9% reduction in monthly take-home cash due to increased PF and tax deductions.
- Mitigation Playbook: Implement a phased 2-year adjustment; educate employees on long-term tax-exempt wealth accumulation via enhanced EPF and Gratuity; introduce a flexible benefits basket (LTA, Books, Sodexo) to optimize tax deductions.`,

  talentAcquisition: `TALENT ACQUISITION & RETENTION ARCHITECTURE
Current Baseline: Time-to-Fill = 68 Days | Agency Dependency = 65% (₹3.5 Cr spend) | Offer Drop-off Rate = 22%

1. Strategic Talent Sourcing Overhaul:
- Revamped Sourcing Channel Mix: Internal Referrals (Target: 40%, up from 11%) | Direct Sourcing / Outbound (Target: 35%, up from 15%) | Campus / Early Career Pipeline (Target: 15%, up from 9%) | External Agencies (Cap at 10% for niche VP+ only, down from 65%).
- Referral Multiplier Program: Launch "TechNova Talent Bounty" offering ₹1.5 Lakhs for critical tech referrals hired, paid out in two 90-day tranches. (Cost: ₹60 Lakhs; Savings vs Agency: ₹2.2 Crores).
- Tech Bar-Raiser Program: Train 35 certified senior engineers as independent "Bar-Raisers" who hold veto authority on all technical hiring decisions, guaranteeing candidate quality.
- Offer-to-Joining Engagement (90-Day Runway): Pair accepted candidates with peer "Tech Buddies", invite them to bi-weekly engineering brown-bag webinars, and deliver welcome kits on Day 7 to drop offer reneges from 22% to <8%.`,

  erCultureReset: `EMPLOYEE RELATIONS, POSH STANDARDS & CULTURAL RESET
Current State: eNPS = -8 | Voluntary Attrition = 28% | 14 Open Employee Grievances | Distrust in HR impartiality

1. Comprehensive ER Transformation Plan:
- Internal Committee (IC) Restructuring: Appoint an independent High Court advocate specializing in gender justice as the External Member under Section 4 of POSH Act 2013; conduct mandatory bystander training for all 2,500 employees.
- Neutral Whistleblower & Anonymous Grievance Channel: Deploy an independent third-party confidential hotline with zero management logging access, guaranteeing complete anti-retaliation protection under Companies Act Sec 177.
- Executive Coaching on Psychological Safety: Institute mandatory 1:1 coaching for the top 15 highest-attrition managers using the GROW model and David Maister's Trust framework.
- Agile Performance Management Transition: Replace annual stack-ranking with quarterly continuous feedback check-ins, eliminating forced distribution curves and introducing peer kudos tied to company values.`,

  hrTechRoadmap: `DIGITAL HR TECH & ARTIFICIAL INTELLIGENCE ROADMAP (180 DAYS)
Current Stack: Disconnected Spreadsheets + Legacy On-Premise Payroll Engine (12 years old)

1. Architecture Migration Blueprint:
- Core HCM & Payroll: Deploy Darwinbox Enterprise Cloud Suite (India & APAC localized) replacing spreadsheets for master data, leave, attendance, and multi-state statutory payroll by Day 90.
- Modern ATS: Deploy Greenhouse / Lever with native LinkedIn Recruiter and Naukri API connectors by Day 60.
- Continuous Performance & OKRs: Deploy Lattice / Keka Performance for real-time goal tracking and quarterly review cycles by Day 120.
- Enterprise AI Enablement: Establish private, zero-retention LLM endpoints (Claude / OpenAI Enterprise) with automated prompt templates for JD optimization, boolean search generation, and anonymous policy inquiry assistants.
- Total 3-Year TCO: ₹1.4 Crores ($168,000) vs 3-Year Quantified Hours Saved & Error Avoidance of ₹4.2 Crores.`,

  boardBusinessCase: `BOARD-READY EXECUTIVE BUSINESS CASE & 3-YEAR FINANCIAL P&L PITCH
Proposal: ₹2.5 Crore Investment in "Project Phoenix" (Comprehensive 100-Day Human Capital Restructuring)

1. Financial Cost-Benefit Modeling:
- Capital Outlay Required: Cloud HCM & ATS Migration (₹85 Lakhs) + CTC Restructuring Buffer (₹80 Lakhs) + Referral Bounties & Employer Branding (₹45 Lakhs) + Leadership Coaching & Change Enablement (₹40 Lakhs) = TOTAL INVESTMENT: ₹2.50 Crores ($300,000).
- Annual Recurring Financial Savings Generated:
  * Attrition Reduction (from 28% to 18% = 100 fewer replacements @ ₹12L replacement cost): ₹12.0 Crores
  * Span of Control Optimization (Delayering 190 redundant manager premiums): ₹3.5 Crores
  * Recruitment Agency Spend Slashed (From 65% to 10%): ₹2.4 Crores
  * Statutory Penalty Avoidance (Code on Wages & POSH compliance): ₹1.2 Crores
  * GROSS ANNUAL BENEFIT: ₹19.10 Crores ($2.29M USD)
  * NET FIRST-YEAR BOTTOM-LINE BENEFIT: ₹16.60 Crores ($1.99M USD)

2. Investment Return Multipliers:
- Return on Investment (ROI): 664% Year 1 Net ROI
- Payback Period: 4.8 Months from live cutover
- Board Recommendation: Immediate unanimous approval of Project Phoenix funding to unlock ₹16.6 Cr in annual EBITDA and position TechNova for a high-multiple public market IPO.`,
};

export const week6Curriculum: Week6DayContent[] = [
  day26Content,
  day27Content,
  day28Content,
  day29Content,
  day30Content,
];
