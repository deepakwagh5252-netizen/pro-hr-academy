export interface CaseCompany {
  id: string;
  name: string;
  emoji: string;
  industry: string;
  headcount: number;
  attritionRate: number; // percentage
  revenuePerEmployee: string;
  challenge: string;
  annualRevenue: string;
  headcountCost: string;
  headcountCostPct: number;
  description: string;
  keyStats: { label: string; value: string }[];
}

export interface DayCaseExercise {
  dayNumber: number;
  weekNumber: 1 | 2;
  title: string;
  subtitle: string;
  concept: {
    highlight: string;
    description: string;
  };
  realBusinessData: {
    highlight: string;
    description: string;
  };
  task: {
    instruction: string;
    deliverable: string;
  };
  template: {
    id: string;
    buttonLabel: string;
    title: string;
    description?: string;
    columns: string[];
    defaultRows: Record<string, string>[];
    calcHint?: string;
  };
  selfCheck: string;
}

export const caseCompanies: CaseCompany[] = [
  {
    id: 'verve',
    name: 'Verve Tech Solutions',
    emoji: '💻',
    industry: 'IT / Enterprise Software',
    headcount: 450,
    attritionRate: 22,
    revenuePerEmployee: '₹28L',
    challenge: 'High attrition of 2-4 year mid-level software engineers to product firms',
    annualRevenue: '₹126 Cr',
    headcountCost: '₹73 Cr',
    headcountCostPct: 57.9,
    description: 'High-growth cloud engineering partner facing aggressive talent poaching. People costs represent nearly 58% of top-line revenue, making uncontrolled hiring costs fatal to EBITDA margins.',
    keyStats: [
      { label: 'Headcount', value: '450 FTEs' },
      { label: 'Attrition', value: '22% Regretted' },
      { label: 'Revenue / HC', value: '₹28 Lakhs' },
      { label: 'HC Cost %', value: '57.9% of Rev' },
      { label: 'Current Sourcing', value: '40% Ref / 30% Agency / 30% Portal' },
    ],
  },
  {
    id: 'prakash',
    name: 'Prakash Manufacturing',
    emoji: '🏭',
    industry: 'Precision Engineering & Auto Components',
    headcount: 1200,
    attritionRate: 11,
    revenuePerEmployee: '₹14L',
    challenge: 'Shop-floor safety incidents, aging supervisory tier, and union wage bargaining',
    annualRevenue: '₹168 Cr',
    headcountCost: '₹28 Cr',
    headcountCostPct: 16.7,
    description: 'Established tier-1 automotive supplier operating three round-the-clock casting plants. People costs are relatively lean at 16.7%, but severe rating inflation has blinded leadership to performance deficiencies.',
    keyStats: [
      { label: 'Headcount', value: '1,200 FTEs' },
      { label: 'Attrition', value: '11% Stable' },
      { label: 'Revenue / HC', value: '₹14 Lakhs' },
      { label: 'HC Cost %', value: '16.7% of Rev' },
      { label: 'Rating Inflation', value: '85% rated Exceeds' },
    ],
  },
  {
    id: 'loop',
    name: 'Loop Retail Co',
    emoji: '🛍️',
    industry: 'Omnichannel Retail & FMCG',
    headcount: 800,
    attritionRate: 35,
    revenuePerEmployee: '₹9L',
    challenge: 'Extreme festive hiring spikes, frontline churn, zero store manager bench',
    annualRevenue: '₹72 Cr',
    headcountCost: '₹9.5 Cr',
    headcountCostPct: 13.2,
    description: '60 retail outlets across Tier-1 and Tier-2 Indian hubs. Frontline turnover stands at a blistering 35%, with zero identified successors for store manager positions when sudden vacancies arise.',
    keyStats: [
      { label: 'Headcount', value: '800 FTEs (60 Stores)' },
      { label: 'Attrition', value: '35% Frontline' },
      { label: 'Revenue / HC', value: '₹9 Lakhs' },
      { label: 'HC Cost %', value: '13.2% of Rev' },
      { label: 'Store Mgr Bench', value: '0 Successors' },
    ],
  },
];

export const dayCaseExercises: Record<number, DayCaseExercise> = {
  // =========================================================================
  // WEEK 1: BUSINESS ACUMEN
  // =========================================================================
  1: {
    dayNumber: 1,
    weekNumber: 1,
    title: 'Day 1: HR vs HRBP — The Mindset Shift',
    subtitle: 'Understanding your role beyond admin work',
    concept: {
      highlight: "Dave Ulrich's 4 HR Roles",
      description: 'Strategic Partner, Change Agent, Employee Champion, Admin Expert. An HRBP sits at the business table — influencing decisions — not just executing administrative requests.',
    },
    realBusinessData: {
      highlight: 'Strategic vs Operational Time Allocation',
      description: "Verve Tech's CHRO spends 70% of time on strategy & quarterly business reviews. Loop Retail's HR Manager spends 70% of time on compliance & payroll firefighting.",
    },
    task: {
      instruction: 'Audit your own last 2 weeks of work. Categorize every task into the 4 Ulrich buckets and calculate your time %.',
      deliverable: 'Complete the HR Role Time-Audit Grid and verify your Strategic Partner % exceeds 40%.',
    },
    template: {
      id: 't1',
      buttonLabel: 'Open: HR Role Time-Audit Grid',
      title: 'HR Role Time-Audit Grid (Dave Ulrich Model)',
      description: 'Map actual hours spent to measure your shift toward strategic value.',
      columns: ['Task Done', 'Hours Spent', 'Ulrich Category', 'Target Shift Action'],
      defaultRows: [
        { 'Task Done': 'Processed payroll query & attendance logs', 'Hours Spent': '6 hrs', 'Ulrich Category': 'Admin Expert', 'Target Shift Action': 'Automate via self-service portal' },
        { 'Task Done': 'Conducted exit interview for 3 senior engineers', 'Hours Spent': '4 hrs', 'Ulrich Category': 'Employee Champion', 'Target Shift Action': 'Synthesize root causes for VP Engg' },
        { 'Task Done': 'Presented Q3 talent capacity model to Business Unit Head', 'Hours Spent': '8 hrs', 'Ulrich Category': 'Strategic Partner', 'Target Shift Action': 'Protect weekly cadence' },
        { 'Task Done': 'Facilitated cross-functional sprint retrospective', 'Hours Spent': '5 hrs', 'Ulrich Category': 'Change Agent', 'Target Shift Action': 'Coach team leads on agility' },
      ],
    },
    selfCheck: 'Can you explain to a non-HR friend what makes an HRBP fundamentally different from traditional HR?',
  },

  2: {
    dayNumber: 2,
    weekNumber: 1,
    title: 'Day 2: Reading a Business — P&L and People Cost',
    subtitle: "Speak the CFO's language",
    concept: {
      highlight: 'P&L Financial Literacy',
      description: 'Key terms: Revenue, Cost of Goods Sold (COGS), EBITDA, Headcount Cost as % of Revenue. Benchmark norms — IT/Software: 50–60%, Manufacturing: 15–20%, Retail: 10–15%.',
    },
    realBusinessData: {
      highlight: 'Headcount Cost Ratio Across 3 Case Companies',
      description: 'Prakash Manufacturing: Revenue ₹168 Cr | HC Cost ₹28 Cr → 16.6%. Verve Tech: Revenue ₹126 Cr | HC Cost ₹73 Cr → 58.0%. Loop Retail: Revenue ₹72 Cr | HC Cost ₹9.5 Cr → 13.2%.',
    },
    task: {
      instruction: 'Calculate Headcount Cost % for all 3 companies and flag who has a potential burn rate or margin compression issue.',
      deliverable: 'Identify the company in danger of margin compression and propose an HR intervention.',
    },
    template: {
      id: 't2',
      buttonLabel: 'Open: P&L to People Cost Translator',
      title: 'P&L to People Cost Translator',
      description: 'Formula: Headcount Cost % = (Total HC Cost ÷ Total Revenue) × 100',
      columns: ['Company', 'Revenue (₹Cr)', 'HC Cost (₹Cr)', 'HC Cost %', 'Industry Benchmark', 'HRBP Margin Diagnosis'],
      defaultRows: [
        { 'Company': 'Verve Tech Solutions', 'Revenue (₹Cr)': '126', 'HC Cost (₹Cr)': '73', 'HC Cost %': '57.9%', 'Industry Benchmark': '50 - 60%', 'HRBP Margin Diagnosis': 'Near upper ceiling; urgent need to lift billability & cut agency fees' },
        { 'Company': 'Prakash Manufacturing', 'Revenue (₹Cr)': '168', 'HC Cost (₹Cr)': '28', 'HC Cost %': '16.7%', 'Industry Benchmark': '15 - 20%', 'HRBP Margin Diagnosis': 'Healthy lean baseline; risk is unmeasured productivity gaps' },
        { 'Company': 'Loop Retail Co', 'Revenue (₹Cr)': '72', 'HC Cost (₹Cr)': '9.5', 'HC Cost %': '13.2%', 'Industry Benchmark': '10 - 15%', 'HRBP Margin Diagnosis': 'Controlled cost; seasonal attrition causes hidden re-hiring drain' },
      ],
      calcHint: 'Headcount Cost % = (HC Cost ÷ Revenue) * 100',
    },
    selfCheck: 'Could you find the "Employee Benefit Expense" line in a real annual report or 10-K right now?',
  },

  3: {
    dayNumber: 3,
    weekNumber: 1,
    title: 'Day 3: KPIs That Matter to the CEO',
    subtitle: 'Metrics beyond HR — business health indicators',
    concept: {
      highlight: 'Executive Value Drivers',
      description: 'Key metrics that command executive attention: Revenue per Employee, Cost per Hire, Time to Productivity, Span of Control, Bench Strength %.',
    },
    realBusinessData: {
      highlight: 'Frontline vs High-Skill Tech Cost & Ramp',
      description: 'Loop Retail: Cost per hire ₹4,200, Time to productivity 7 days. Verve Tech: Cost per hire ₹85,000, Time to productivity 45 days.',
    },
    task: {
      instruction: 'Build a 1-page KPI scorecard for one case company with commercial interpretation under each number.',
      deliverable: 'Translate every talent metric into its direct financial and operational consequence.',
    },
    template: {
      id: 't3',
      buttonLabel: 'Open: CXO-Ready KPI Scorecard',
      title: 'CXO-Ready KPI Scorecard (Executive Lens)',
      description: 'Always pair each raw HR metric with its commercial impact statement.',
      columns: ['KPI Metric', 'Case Value (Verve Tech)', 'Target Benchmark', 'Commercial Interpretation for CEO'],
      defaultRows: [
        { 'KPI Metric': 'Revenue per Employee', 'Case Value (Verve Tech)': '₹28,00,000', 'Target Benchmark': '₹35,00,000', 'Commercial Interpretation for CEO': 'Lagging Tier-1 IT peers by 20%; 45-day ramp time creates unbillable bench drag.' },
        { 'KPI Metric': 'Cost per Hire', 'Case Value (Verve Tech)': '₹85,000', 'Target Benchmark': '₹45,000', 'Commercial Interpretation for CEO': 'Excessive agency reliance (₹1.2L per hire) drains ₹72L annually in unnecessary broker fees.' },
        { 'KPI Metric': 'Time to Productivity', 'Case Value (Verve Tech)': '45 Days', 'Target Benchmark': '25 Days', 'Commercial Interpretation for CEO': 'Each 10-day delay in engineer ramp costs ₹18L in delayed client delivery milestones.' },
        { 'KPI Metric': 'Bench Strength %', 'Case Value (Verve Tech)': '18%', 'Target Benchmark': '35%', 'Commercial Interpretation for CEO': 'Insufficient backup for tech leads creates single-point-of-failure risks on enterprise accounts.' },
      ],
    },
    selfCheck: 'Could you present this scorecard in a 5-minute business review without reading off the slides?',
  },

  4: {
    dayNumber: 4,
    weekNumber: 1,
    title: 'Day 4: Stakeholder Mapping & Power Dynamics',
    subtitle: 'Know who to influence and when',
    concept: {
      highlight: 'Mendelow Power-Interest Matrix',
      description: 'Classify stakeholders into Decision-makers, Influencers, and Blockers across High/Low Power and High/Low Interest quadrants to sequence change interventions.',
    },
    realBusinessData: {
      highlight: 'Navigating Competing Plant & Union Interests',
      description: 'Prakash Manufacturing shift policy change: Plant Head (Decision Maker / High Power, High Interest), Union Representative (Blocker Risk / High Power, Low Trust), Shop Supervisors (Key Influencers).',
    },
    task: {
      instruction: 'Map stakeholders for the "Return to Office" mandate at Verve Tech and determine the exact consultation sequence.',
      deliverable: 'Define the power, interest, potential objection, and persuasion strategy for each group.',
    },
    template: {
      id: 't4',
      buttonLabel: 'Open: Stakeholder Power-Interest Grid',
      title: 'Stakeholder Power-Interest & Influence Grid',
      description: 'Order of engagement is critical: align champions, consult influencers, neutralize blockers.',
      columns: ['Stakeholder Group', 'Power (H/M/L)', 'Interest (H/M/L)', 'Primary Concern / Objection', 'HRBP Influence Strategy'],
      defaultRows: [
        { 'Stakeholder Group': 'VP Engineering & Tech Leads', 'Power (H/M/L)': 'High', 'Interest (H/M/L)': 'High', 'Primary Concern / Objection': 'Attrition spike if team loses flexibility', 'HRBP Influence Strategy': 'Co-design hybrid 3-2 rhythm; demonstrate project co-location improves velocity' },
        { 'Stakeholder Group': 'Shop Supervisors / Team Leads', 'Power (H/M/L)': 'Medium', 'Interest (H/M/L)': 'High', 'Primary Concern / Objection': 'Bearing the brunt of employee pushback', 'HRBP Influence Strategy': 'Provide conversation toolkits and managerial exception discretion' },
        { 'Stakeholder Group': 'Employee Council / Union Rep', 'Power (H/M/L)': 'High', 'Interest (H/M/L)': 'Medium', 'Primary Concern / Objection': 'Unilateral policy shift without notice', 'HRBP Influence Strategy': 'Pre-brief 2 weeks prior; highlight transit subsidies and enhanced cafeteria' },
        { 'Stakeholder Group': 'CFO & Facilities Head', 'Power (H/M/L)': 'High', 'Interest (H/M/L)': 'Medium', 'Primary Concern / Objection': 'Desk utilization vs real estate cost', 'HRBP Influence Strategy': 'Present hot-desking capacity model saving ₹35L in expansion leases' },
      ],
    },
    selfCheck: 'Can you name who you would speak to FIRST and who you would speak to LAST, and justify why?',
  },

  5: {
    dayNumber: 5,
    weekNumber: 1,
    title: 'Day 5: Workforce Planning 101',
    subtitle: 'Build a hiring plan that matches business reality',
    concept: {
      highlight: 'Dynamic Capacity Modeling',
      description: 'Formula: Gross Hires Needed = Target Net Growth + Attrition Buffer + Lead-Time Drag. Strategic levers: Build (internal upskilling), Buy (lateral hires), Borrow (contractors).',
    },
    realBusinessData: {
      highlight: 'Seasonal Spike vs High Churn Reality',
      description: 'Loop Retail needs 25% more frontline staff for the Q3 festive season (Diwali/New Year), but historical seasonal attrition stands at 35%.',
    },
    task: {
      instruction: 'Current Headcount = 800. Calculate actual hires needed accounting for the 35% seasonal attrition buffer. Determine if 200 hires is enough or mathematically flawed.',
      deliverable: 'Calculate the true gross hiring requirement to maintain the target floor of 1,000 staff.',
    },
    template: {
      id: 't5',
      buttonLabel: 'Open: Workforce Planning Calculator',
      title: 'Workforce Planning & Attrition Buffer Calculator',
      description: 'Hiring only the net delta leads to severe understaffing during peak demand.',
      columns: ['Workforce Metric', 'Formula / Basis', 'Calculation (Loop Retail)', 'HRBP Actionable Insight'],
      defaultRows: [
        { 'Workforce Metric': 'Current Baseline Headcount', 'Formula / Basis': 'Starting Active Roster', 'Calculation (Loop Retail)': '800 FTEs', 'HRBP Actionable Insight': 'Current active store operational capacity' },
        { 'Workforce Metric': 'Target Net Headcount Growth (+25%)', 'Formula / Basis': '800 × 25%', 'Calculation (Loop Retail)': '+200 FTEs', 'HRBP Actionable Insight': 'Target required to man 60 stores at full holiday rush' },
        { 'Workforce Metric': 'Target Ending Roster', 'Formula / Basis': '800 + 200', 'Calculation (Loop Retail)': '1,000 FTEs', 'HRBP Actionable Insight': 'Floor capacity needed on the sales floor' },
        { 'Workforce Metric': 'Expected Attrition Churn (35%)', 'Formula / Basis': 'Avg HC (900) × 35%', 'Calculation (Loop Retail)': '315 Exits', 'HRBP Actionable Insight': 'Severe turnover risk during festive pressure' },
        { 'Workforce Metric': 'TOTAL GROSS HIRES NEEDED', 'Formula / Basis': 'Net Delta (200) + Churn (315)', 'Calculation (Loop Retail)': '515 Gross Hires', 'HRBP Actionable Insight': 'Hiring only 200 guarantees 315-person deficit; must pipeline 515 hires via temp agencies!' },
      ],
      calcHint: 'Gross Hires = Target Net Growth (200) + Expected Exits (315) = 515 total candidates to source and onboard.',
    },
    selfCheck: 'Did you account for attrition churn BEFORE announcing the hiring target to recruitment?',
  },

  // =========================================================================
  // WEEK 2: TALENT & PERFORMANCE
  // =========================================================================
  6: {
    dayNumber: 6,
    weekNumber: 2,
    title: 'Day 6: Talent Acquisition as a Business Strategy',
    subtitle: "Hiring that's cost-smart, not just fast",
    concept: {
      highlight: 'Strategic Sourcing Economics',
      description: 'Key TA metrics: Sourcing Mix %, Cost per Hire, Quality of Hire, 90-Day Regret Rate. Referrals provide higher tenure and lower cost compared to high-margin recruitment agencies.',
    },
    realBusinessData: {
      highlight: 'Verve Tech Sourcing Cost Discrepancy',
      description: 'Verve Tech: 40% hires via referral (cost ₹15K, 15% lower attrition), 30% via external agency (cost ₹1.2L, higher attrition), 30% via job portals (cost ₹45K). Current blended cost = ₹55,500/hire.',
    },
    task: {
      instruction: "Redesign Verve Tech's sourcing mix to cut overall cost-per-hire by 20% (target ≤ ₹44,400) while safeguarding hire quality. Provide your new % split and business justification.",
      deliverable: 'Present the updated channel allocation and annual cost savings across 100 annual hires.',
    },
    template: {
      id: 't6',
      buttonLabel: 'Open: Sourcing Mix ROI Calculator',
      title: 'Sourcing Mix ROI & Channel Optimization Model',
      description: 'Formula: Blended Cost/Hire = Σ(Channel Share % × Channel Cost).',
      columns: ['Sourcing Channel', 'Current %', 'Cost/Hire', 'Optimized % (Plan)', 'Weighted Cost (Plan)', 'Strategic Rationale'],
      defaultRows: [
        { 'Sourcing Channel': 'Employee Referrals', 'Current %': '40%', 'Cost/Hire': '₹15,000', 'Optimized % (Plan)': '60%', 'Weighted Cost (Plan)': '₹9,000', 'Strategic Rationale': 'Increase referral bonus to ₹30k; stickiest talent with 15% lower attrition' },
        { 'Sourcing Channel': 'Direct Job Portals & Inbound', 'Current %': '30%', 'Cost/Hire': '₹45,000', 'Optimized % (Plan)': '30%', 'Weighted Cost (Plan)': '₹13,500', 'Strategic Rationale': 'Optimize employer branding and campus alumni targeting' },
        { 'Sourcing Channel': 'External Search Agencies', 'Current %': '30%', 'Cost/Hire': '₹1,20,000', 'Optimized % (Plan)': '10%', 'Weighted Cost (Plan)': '₹12,000', 'Strategic Rationale': 'Restrict strictly to niche Principal Architect and VP roles' },
        { 'Sourcing Channel': 'TOTAL / BLENDED COST', 'Current %': '100%', 'Cost/Hire': '₹55,500', 'Optimized % (Plan)': '100%', 'Weighted Cost (Plan)': '₹34,500', 'Strategic Rationale': 'SAVINGS: ₹21,000/hire (-38% cost reduction) saving ₹21 Lakhs across 100 hires!' },
      ],
      calcHint: 'Current Blended: (0.4×15k) + (0.3×120k) + (0.3×45k) = ₹55,500. Optimized Plan cuts this to ₹34,500!',
    },
    selfCheck: 'Did your sourcing plan balance cost savings with quality and retention risk, rather than simply selecting the cheapest channel?',
  },

  7: {
    dayNumber: 7,
    weekNumber: 2,
    title: 'Day 7: Performance Management Design',
    subtitle: 'Fixing broken rating systems',
    concept: {
      highlight: 'Calibration & Rating Integrity',
      description: 'OKRs vs KRAs, rating distributions (forced ranking vs calibrated natural curves), and peer calibration — aligning manager ratings across departments to eliminate grade inflation and leniency bias.',
    },
    realBusinessData: {
      highlight: 'Severe Rating Inflation at Prakash Mfg',
      description: 'Prakash Manufacturing: 85% of shop-floor employees were rated "Exceeds Expectations" in the last appraisal cycle — statistically impossible and proof that managers avoid critical feedback.',
    },
    task: {
      instruction: "Design a structured 45-minute calibration session agenda for Prakash Manufacturing's department heads to fix this rating inflation problem.",
      deliverable: 'Establish objective benchmarks, bell-curve guardrails, and psychological safety for managers.',
    },
    template: {
      id: 't7',
      buttonLabel: 'Open: Performance Calibration Guide',
      title: 'Performance Calibration Session Agenda & Guide',
      description: 'A structured 45-minute facilitation template for executive calibration panels.',
      columns: ['Agenda Phase', 'Duration', 'Facilitator Action', 'Manager Deliverable / Guardrail'],
      defaultRows: [
        { 'Agenda Phase': '1. Ground Rules & Psychological Safety', 'Duration': '5 min', 'Facilitator Action': 'State that tough ratings reflect high standards, not punishment. Establish Vegas rule (confidentiality).', 'Manager Deliverable / Guardrail': 'Acknowledge that honest feedback protects the shop floor' },
        { 'Agenda Phase': '2. Review Aggregate Rating Curve', 'Duration': '10 min', 'Facilitator Action': 'Project the current 85% Exceeds skew vs commercial output (productivity was flat at +2%).', 'Manager Deliverable / Guardrail': 'Confront the gap between individual ratings and plant profitability' },
        { 'Agenda Phase': '3. Challenge Outlier Cases', 'Duration': '20 min', 'Facilitator Action': 'Cross-examine top 10% ratings with objective data (safety audits, scrap rate, machine uptime).', 'Manager Deliverable / Guardrail': 'Defend ratings with documented business deliverables or recalibrate to "Meets"' },
        { 'Agenda Phase': '4. Sign-Off & Distribution Realignment', 'Duration': '10 min', 'Facilitator Action': 'Confirm final curve: Top 15% Exceeds, 70% Strong Meets, 15% Needs Improvement / PIP.', 'Manager Deliverable / Guardrail': 'Department heads formally sign off on calibrated rankings' },
      ],
    },
    selfCheck: 'Does your calibration agenda tackle the psychological fear of conflict that causes managers to inflate ratings?',
  },

  8: {
    dayNumber: 8,
    weekNumber: 2,
    title: 'Day 8: Compensation Benchmarking Basics',
    subtitle: 'Understanding pay competitiveness',
    concept: {
      highlight: 'Compa-Ratio Mechanics',
      description: 'Formula: Compa-Ratio = Employee Annual Salary ÷ Market Midpoint Salary. A ratio below 0.90 flags severe flight risk; a ratio above 1.20 flags overpayment or salary ceiling stagnation.',
    },
    realBusinessData: {
      highlight: 'Verve Tech Software Engineer Underpayment',
      description: 'Verve Tech Software Engineer: Current salary ₹8.5L, Market midpoint ₹10.0L → Compa-ratio = 0.85. This 15% discount directly correlates with their 22% attrition rate.',
    },
    task: {
      instruction: 'Calculate compa-ratio for the key roles across the 3 case companies and flag which positions are at HIGH retention risk (compa-ratio < 0.90).',
      deliverable: 'Deliver a market pay equity audit and prioritize budget for critical retention corrections.',
    },
    template: {
      id: 't8',
      buttonLabel: 'Open: Compa-Ratio Tracker',
      title: 'Compa-Ratio & Flight Risk Tracker',
      description: 'Formula: Compa-Ratio = Current Base Salary ÷ Market Midpoint Benchmark.',
      columns: ['Job Role & Company', 'Current Salary', 'Market Midpoint', 'Compa-Ratio', 'Retention Risk Level', 'HRBP Correction Strategy'],
      defaultRows: [
        { 'Job Role & Company': 'Software Engineer (Verve Tech)', 'Current Salary': '₹8,50,000', 'Market Midpoint': '₹10,00,000', 'Compa-Ratio': '0.85', 'Retention Risk Level': '🔴 HIGH FLIGHT RISK', 'HRBP Correction Strategy': 'Allocate ₹1.5L off-cycle adjustment for top quartile performers' },
        { 'Job Role & Company': 'Plant Supervisor (Prakash Mfg)', 'Current Salary': '₹6,00,000', 'Market Midpoint': '₹6,20,000', 'Compa-Ratio': '0.97', 'Retention Risk Level': '🟢 LOW RISK / STABLE', 'HRBP Correction Strategy': 'Competitively positioned; focus on safety recognition bonuses' },
        { 'Job Role & Company': 'Store Manager (Loop Retail)', 'Current Salary': '₹4,50,000', 'Market Midpoint': '₹5,50,000', 'Compa-Ratio': '0.82', 'Retention Risk Level': '🔴 CRITICAL FLIGHT RISK', 'HRBP Correction Strategy': 'Introduce quarterly store revenue-share incentive to bridge pay gap' },
        { 'Job Role & Company': 'DevOps Specialist (Verve Tech)', 'Current Salary': '₹14,00,000', 'Market Midpoint': '₹15,00,000', 'Compa-Ratio': '0.93', 'Retention Risk Level': '🟡 MODERATE RISK', 'HRBP Correction Strategy': 'Provide cloud certification stipend and retention milestone bonus' },
      ],
      calcHint: 'Compa-Ratio = Salary ÷ Midpoint. Below 0.90 is red, 0.90 to 1.10 is green, above 1.15 is premium.',
    },
    selfCheck: 'Can you explain compa-ratio to an engineering manager in one crisp, non-jargon sentence?',
  },

  9: {
    dayNumber: 9,
    weekNumber: 2,
    title: 'Day 9: Succession Planning & 9-Box Grid',
    subtitle: 'Building your leadership bench',
    concept: {
      highlight: '9-Box Performance vs Potential Matrix',
      description: 'Plots talent on Performance (X-axis: Low, Medium, High) versus Potential (Y-axis: Low, Medium, High) to differentiate future leaders, core workhorses, and non-performers.',
    },
    realBusinessData: {
      highlight: 'Single-Point-of-Failure at Loop Retail',
      description: 'Loop Retail has ZERO identified successors for 60 Store Manager roles — meaning any resignation immediately triggers a store operational crisis and revenue plunge.',
    },
    task: {
      instruction: 'Plot the 5 sample employees on a 9-box grid and recommend ONE distinct commercial talent action for each (avoiding generic "give training" recommendations).',
      deliverable: 'Assign clear development paths: stretch projects, retention lock-ins, or targeted PIP timelines.',
    },
    template: {
      id: 't9',
      buttonLabel: 'Open: 9-Box Talent Grid',
      title: '9-Box Talent Grid & Successor Development Plan',
      description: 'Different boxes demand radically different investments: protect stars, develop workhorses, transition blockers.',
      columns: ['Employee & Role', 'Performance', 'Potential', 'Box Classification', 'Commercial Risk', 'HRBP Targeted Action'],
      defaultRows: [
        { 'Employee & Role': 'Rahul (Asst. Store Mgr - Loop)', 'Performance': 'High', 'Potential': 'High', 'Box Classification': 'Box 1: Future Leader (Star)', 'Commercial Risk': 'Poaching target by competitors', 'HRBP Targeted Action': 'Assign acting Store Manager role for high-volume store; fast-track promotion in 90 days' },
        { 'Employee & Role': 'Priya (Sr. Associate - Loop)', 'Performance': 'High', 'Potential': 'Medium', 'Box Classification': 'Box 2: Core Workhorse (High Performer)', 'Commercial Risk': 'Burnout from carrying shift load', 'HRBP Targeted Action': 'Award quarterly customer service bonus; appoint as store onboarding buddy' },
        { 'Employee & Role': 'Amit (Store Mgr, 10 yrs - Loop)', 'Performance': 'Medium', 'Potential': 'Low', 'Box Classification': 'Box 6: Effective Specialist', 'Commercial Risk': 'Resistant to inventory automation', 'HRBP Targeted Action': 'Pair with tech-savvy assistant; clarify compliance KPIs without further promotion' },
        { 'Employee & Role': 'Vikram (Plant Shift Lead - Prakash)', 'Performance': 'Low', 'Potential': 'Low', 'Box Classification': 'Box 9: Underperformer', 'Commercial Risk': 'Chronic safety incident record', 'HRBP Targeted Action': 'Initiate 30-day documented performance improvement plan; transition if uncorrected' },
        { 'Employee & Role': 'Sneha (Cloud Engr - Verve)', 'Performance': 'Medium', 'Potential': 'High', 'Box Classification': 'Box 4: High Potential (Diamond in Rough)', 'Commercial Risk': 'Disengagement due to lack of challenge', 'HRBP Targeted Action': 'Transfer from legacy maintenance to high-visibility generative AI client pilot' },
      ],
    },
    selfCheck: 'Did you recommend DIFFERENT, customized interventions for each box rather than generic training?',
  },

  10: {
    dayNumber: 10,
    weekNumber: 2,
    title: 'Day 10: Employee Lifecycle Ownership',
    subtitle: 'Fixing early attrition through onboarding',
    concept: {
      highlight: 'The 90-Day Experience Journey',
      description: 'Talent Lifecycle: Attract → Hire → Onboard → Develop → Retain → Exit. Over 60% of regrettable early turnover stems from onboarding disconnects, not market compensation.',
    },
    realBusinessData: {
      highlight: 'Early-Stage Churn at Verve Tech',
      description: '40% of Verve Tech\'s regretted exits occur within the FIRST 6 MONTHS — strongly pointing to broken team onboarding and unclear role milestones rather than pay issues.',
    },
    task: {
      instruction: "Redesign a 90-day onboarding journey for Verve Tech's new software engineers, establishing concrete milestones at Day 1, Day 30, Day 60, and Day 90.",
      deliverable: 'Ensure managers own operational deliverables rather than delegating onboarding entirely to HR.',
    },
    template: {
      id: 't10',
      buttonLabel: 'Open: 90-Day Onboarding Journey Map',
      title: '90-Day Onboarding & Early Retention Architecture',
      description: 'Structure milestones so new hires deliver early commercial wins and build manager trust.',
      columns: ['Onboarding Milestone', 'Core Experience Goal', 'Concrete Action / Deliverable', 'Primary Owner', 'HRBP Verification Check'],
      defaultRows: [
        { 'Onboarding Milestone': 'Day 1: Connection & Setup', 'Core Experience Goal': 'Zero friction, immediate welcome', 'Concrete Action / Deliverable': 'Laptop pre-configured, welcome lunch with buddy, intro to team', 'Primary Owner': 'HR + Peer Buddy', 'HRBP Verification Check': 'Confirm dev environment access functional within 4 hours' },
        { 'Onboarding Milestone': 'Day 30: Role Clarity & First Win', 'Core Experience Goal': 'Deliver first small feature push', 'Concrete Action / Deliverable': 'Review 30-day goals with manager; commit first production pull request', 'Primary Owner': 'Engineering Manager', 'HRBP Verification Check': 'Conduct 15-minute pulse check; flag onboarding blockers' },
        { 'Onboarding Milestone': 'Day 60: Capability Calibration', 'Core Experience Goal': 'Independent problem solving', 'Concrete Action / Deliverable': 'Take solo on-call shift or feature ownership; complete 60-day feedback rubric', 'Primary Owner': 'Manager + Employee', 'HRBP Verification Check': 'Review manager calibration score; confirm ramp trajectory' },
        { 'Onboarding Milestone': 'Day 90: Full Productivity & Confirmation', 'Core Experience Goal': 'Full billable utilization', 'Concrete Action / Deliverable': 'Formal probation review; define Q2 OKRs and career progression map', 'Primary Owner': 'VP Engineering + HRBP', 'HRBP Verification Check': 'Ensure confirmation is tied to objective OKR delivery' },
      ],
    },
    selfCheck: 'Does your onboarding plan hold the hiring manager directly accountable for milestone check-ins, rather than treating onboarding as an HR admin task?',
  },
};
