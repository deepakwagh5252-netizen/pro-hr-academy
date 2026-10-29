export interface SlideOutline {
  slideNumber: number;
  slideTitle: string;
  bullets: string[];
}

export interface ExecutiveDeck {
  id: string;
  title: string;
  slideCount: number;
  category: string;
  targetAudience: string;
  description: string;
  slides: SlideOutline[];
}

export const EXECUTIVE_DECKS: ExecutiveDeck[] = [
  {
    id: 'deck-1',
    title: 'Quarterly Talent Health Review',
    slideCount: 8,
    category: 'Executive Talent Review',
    targetAudience: 'CEO, CFO & Business Unit Presidents',
    description: 'Quarterly board-level scorecard covering workforce capacity, regretted attrition, sourcing ROI, and leadership bench strength.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Executive Summary: Q1 Talent Health Scorecard & Macro Indicators',
        bullets: [
          'Enterprise Headcount: 1,450 FTEs (+42 net additions in Q1, tracking 98% against AOP plan)',
          'Annualized Voluntary Attrition: 13.8% (down from 18.2% YoY; industry benchmark 16.5%)',
          'Employee Net Promoter Score (eNPS): +42 (up +6 points following hybrid policy revamp)',
          'Human Capital Productivity: Revenue per FTE expanded from ₹31.5L to ₹34.2L annualized',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Workforce Demographics & Capacity Growth by Business Line',
        bullets: [
          'Cloud & AI Engineering: 620 FTEs (+18% growth to support digital transformation pipeline)',
          'Product Management & Design: 110 FTEs (critical staff ratio maintained at 1 PM per 6 engineers)',
          'Enterprise Sales & Solutions: 280 FTEs (current sales quota coverage at 92% of target capacity)',
          'Corporate & Operations (HR, Finance, Legal): 440 FTEs (administrative ratio stabilized at 30%)',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Attrition Diagnostics & Regretted Loss Analysis',
        bullets: [
          'Regretted Attrition breakdown: 24 High-Performers exited in Q1 (chiefly in Bangalore & Hyderabad)',
          'Primary Exit Drivers: Compensation market parity in niche AI skills (52%), lack of visible managerial pathway (28%)',
          'Tenure vulnerability: 64% of voluntary departures occurred between 14 to 28 months tenure',
          'Immediate Remediation: Early retention adjustments deployed for top 15% rated technical architects',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Talent Acquisition Velocity & Quality of Hire (QoH)',
        bullets: [
          'Total Hires in Q1: 78 positions closed across Bengaluru, Pune, and NCR hubs',
          'Average Time to Fill: 41 days (improved from 54 days; benchmark 45 days)',
          'Blended Cost per Hire (CPH): ₹68,500 (slashed by 26% by elevating employee referral share to 44%)',
          '90-Day New Hire Retention: 94.2% (highest onboarding pass rate in 8 quarters)',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Performance Calibration & Annual Merit Pool Allocation',
        bullets: [
          'Performance Curve Distribution: 14% Exceeds Expectations, 71% Meets Expectations, 15% Needs Improvement',
          'Merit Budget Compliance: Consumed 8.8% of allocated 9.0% total payroll increment pool (saving ₹42L)',
          'Top Contributor Differentiation: High performers in Box 9 received average increment of 16.5%',
          'Low Performer Management: 38 individuals placed on structured 45-day performance counseling PIPs',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Critical Leadership Pipeline & Succession Health',
        bullets: [
          'Succession Coverage: 24 mission-critical VP & Director positions evaluated across business lines',
          'Ready-Now Ratio: 1.8 identified internal successors per critical seat (target 2.0)',
          'Vulnerability Alert: Flagged VP Cloud Solutions role as single-point-of-failure with no internal L+1 successor',
          'Intervention: Executive search partner retained on confidential backup pipeline mandate',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Employee Relations, POSH Compliance & Risk Snapshot',
        bullets: [
          'Statutory Inquiries: 2 POSH complaints investigated and concluded within 42 days by Internal Committee',
          'Zero regulatory non-compliance notices or pending industrial tribunal disputes across all factory & tech units',
          '100% completion of mandatory annual POSH and Code of Conduct e-learning modules across 1,450 staff',
          'Grievance Redressal: 14 confidential ombudsman inquiries closed with average turnaround of 11 days',
        ],
      },
      {
        slideNumber: 8,
        slideTitle: 'Next Quarter Strategic Human Capital Priorities',
        bullets: [
          'Priority 1: Campus hiring ingestion of 120 graduate engineer trainees from NITs and BITS (July intake)',
          'Priority 2: Rollout of Manager Enablement Coaching Lab for 45 newly promoted engineering managers',
          'Priority 3: Preliminary restructuring audit for India’s 50% Basic wage code provisioning with CFO team',
        ],
      },
    ],
  },
  {
    id: 'deck-2',
    title: 'Annual Workforce Plan Presentation',
    slideCount: 10,
    category: 'Workforce Planning',
    targetAudience: 'Board of Directors & Executive Committee',
    description: '10-slide operational capacity roadmap modeling headcount demand, internal mobility, talent gaps, and ₹ payroll budget impact.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'FY26 Strategic Workforce Plan: Commercial Context & Business Goals',
        bullets: [
          'Enterprise Mandate: Scaling corporate revenue from ₹520 Cr to ₹750 Cr (+44% YoY business expansion)',
          'Global Capability Center (GCC) expansion: Doubling digital product engineering capacity in India',
          'Workforce Planning Objective: Fulfill human capital capacity while expanding Revenue per FTE from ₹32L to ₹38L',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Headcount Demand Modeling by Business Unit & Geography',
        bullets: [
          'Total Gross Headcount Additions: 450 FTEs across Bengaluru (220), Pune (130), and Hyderabad (100)',
          'Business Unit Breakdown: Engineering 55%, Sales & Marketing 20%, Customer Success 15%, G&A 10%',
          'Productivity assumption: Factored in 8% operational efficiency gains via internal AI tool adoption',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Supply Analysis & Internal Talent Mobility Potential',
        bullets: [
          'Projected Voluntary Attrition: Budgeting 15% annualized attrition requiring 180 backfill requisitions',
          'Internal Mobility: 25% of open senior roles (65 positions) earmarked for internal promotions and transfers',
          'Net External Hiring Volume: 385 net new external hires required across 4 quarters',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Critical Capability & High-Scarcity Skill Gaps',
        bullets: [
          'Niche Skill Scarcity: Cloud Architect, GenAI MLOps, SAP S/4HANA Finance, Enterprise Solution Architects',
          'Competitive Benchmarking: Bangalore market wage inflation in GenAI roles running at +25% premium',
          'Strategy: Combination of lateral hiring (40%) and accelerated internal reskilling bootcamps (60%)',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Sourcing Channel Mix Strategy & Budget Allocation',
        bullets: [
          'Target Sourcing Mix: Employee Referral 42%, Direct Sourcing/LinkedIn 33%, External Agencies 25%',
          'Agency reduction roadmap: Limiting recruitment agency engagements strictly to L3+ leadership roles',
          'Total Recruitment Operating Budget: ₹4.2 Cr (representing blended CPH of ₹78,000 across 385 hires)',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Early-Career & Campus Ingestion Architecture',
        bullets: [
          'Campus Target: 150 Graduate Engineer Trainees (GETs) from premier engineering colleges across India',
          'Compensation tiering: Tier-1 NIT/BITS ₹9.5L CTC, Tier-2 regional campuses ₹6.5L CTC',
          '6-Month Foundation Academy: Structured curriculum slashing production readiness ramp from 90 to 45 days',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Phased Quarter-by-Quarter Hiring Phasing',
        bullets: [
          'Q1 (Apr-Jun): 110 hires (focus on sales quota reps and critical tech leads ahead of product release)',
          'Q2 (Jul-Sep): 140 hires (onboarding 150 campus engineers + mid-level managers)',
          'Q3 (Oct-Dec): 95 hires (scaling customer delivery squads for festive and Q3 client volume)',
          'Q4 (Jan-Mar): 40 hires (strategic niche backfills and specialized architects)',
        ],
      },
      {
        slideNumber: 8,
        slideTitle: 'Financial Payroll Impact & Corporate P&L Integration',
        bullets: [
          'Incremental Annual Payroll Run-Rate: ₹48.5 Cr (expanding total corporate payroll from ₹120 Cr to ₹168.5 Cr)',
          'Payroll as % of Total Revenue: Maintaining personnel costs strictly below 28.5% of projected revenue',
          'EBITDA Sensitivity: Plan engineered to preserve minimum 21.5% operating EBITDA margin throughout FY26',
        ],
      },
      {
        slideNumber: 9,
        slideTitle: 'Workforce Risk Mitigation & Contingency Levers',
        bullets: [
          'Scenario A (Revenue Slowdown): Freezing 85 Q3/Q4 requisitions to protect cash run-rate',
          'Scenario B (Attrition Spike): Pre-contracting with 3 specialized IT staffing agencies for temporary contractor surge',
          'Geographic Arbitrage: Shifting 60 non-client facing roles to Coimbatore tier-2 hub (22% payroll savings)',
        ],
      },
      {
        slideNumber: 10,
        slideTitle: 'Governance Cadence & Board Requisition Approval Request',
        bullets: [
          'Monthly Requisition Governance: Joint review chaired by HRBP Lead and Head of FP&A',
          'Quarterly Business Review: Formal headcount audit against ARR growth gates before opening next quarter batches',
          'Approval Action: Requesting formal Board approval for FY26 Headcount Cap of 1,900 FTEs and ₹4.2 Cr recruiting spend',
        ],
      },
    ],
  },
  {
    id: 'deck-3',
    title: 'Compensation & Benefits Benchmarking',
    slideCount: 7,
    category: 'Total Rewards & Compensation',
    targetAudience: 'CHRO, CFO & Board Nomination & Remuneration Committee (NRC)',
    description: 'Benchmarking salary structures against Indian industry percentiles, salary compression analysis, and proposed merit pool budget.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Annual Total Rewards Market Review: FY26 Strategy',
        bullets: [
          'Market Data Grounding: Benchmarked against Aon Hewitt and Radford 2025-26 Indian Tech Salary Survey (85 peer firms)',
          'Target Market Positioning: 50th percentile (P50) for operational roles; 75th percentile (P75) for high-scarcity tech leads',
          'Objective: Neutralize flight risk among senior engineers while ensuring sustainable EBITDA payroll ratios',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Grade-Wise Compa-Ratio Distribution & Market Positioning',
        bullets: [
          'Overall Organization Compa-Ratio: 0.94 (indicates company is paying 6% below market median on average)',
          'Junior ICs (L1-L2): Compa-Ratio 0.98 (healthy market alignment, low entry-level attrition)',
          'Mid-Senior Tech Leads (L3-L4): Compa-Ratio 0.84 (critical compression zone, primary driver of 19% attrition)',
          'Executive Leadership (L5+): Compa-Ratio 1.02 (fully aligned with P75 executive peer benchmarks)',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Salary Compression & Internal Equity Vulnerability Audit',
        bullets: [
          'Identified 48 tenured Senior Software Engineers paid less than newly joined lateral recruits in the same grade',
          'Average Compression Delta: New hires recruited at ₹24L CTC while 3-year tenured peers sit at ₹19.5L CTC',
          'Risk Exposure: Losing tenured engineers incurs ₹45L replacement cost and erodes enterprise institutional memory',
          'Recommendation: Targeted out-of-cycle market equity corrections for top 35 compressed high-performers',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'India Wage Code 2020 Compliance Restructuring',
        bullets: [
          'Section 2(y) 50% Basic Rule: Current basic salary accounts for only 36% of CTC in our existing compensation structure',
          'Proposed Structural Shift: Increase Basic to 50% CTC; absorb excess into PF and statutory Gratuity',
          'Financial Impact: Incremental employer PF & Gratuity liability of ₹3.8 Cr annually (+2.6% total payroll increase)',
          'Employee Communication: Proactively educating employees on long-term retirement wealth vs slight in-hand dip',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Proposed Merit Increment & Market Correction Pool',
        bullets: [
          'Total Proposed Increment Budget: 11.5% of annual base payroll (₹14.8 Cr investment)',
          'Merit Pool (8.0%): Performance-linked base raises (Exceeds: 14-16%, Meets: 7-9%, Underperforming: 0%)',
          'Promotion Pool (2.0%): Step-up raises (average 12-15%) for 85 individuals promoted across grade bands',
          'Market Parity Pool (1.5%): Dedicated equity correction fund to remediate senior engineering compression',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Long-Term Incentives & ESOP Pool Expansion',
        bullets: [
          'Current ESOP Utilization: 88% of existing employee stock option pool is fully granted or vested',
          'Recommendation: Expand ESOP pool by an additional 2.5% of company equity (₹18 Cr face value)',
          'Eligibility: Shifting from tenure grants to Performance-Linked Stock Grants for Box 9 and Box 8 talent',
          'Vesting Schedule: 4-Year graded vesting (25% per year) with 1-year cliff to maximize executive lock-in',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Benefits Modernization & Non-Cash Value Proposition',
        bullets: [
          'Parental Medical Insurance: Expanding coverage from ₹5L to ₹10L per family (top requested employee benefit)',
          'Maternity & Paternity Enhancements: Introducing 4 weeks paid secondary caregiver leave for new fathers',
          'Tax-Optimized Flexible Benefits: Introducing digital meal vouchers and gadget reimbursement allowances',
        ],
      },
    ],
  },
  {
    id: 'deck-4',
    title: 'Succession Planning & 9-Box Talent Review',
    slideCount: 8,
    category: 'Leadership & Succession',
    targetAudience: 'CEO, Board Nomination Committee & Department Heads',
    description: 'Succession depth analysis for Top 50 mission-critical enterprise roles, high-potential development slates, and retention strategy.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Enterprise Succession Health & Leadership Continuity',
        bullets: [
          'Scope: Rigorous evaluation of Top 50 strategic business positions across India and overseas client hubs',
          'Business Imperative: Mitigating single-point-of-failure vacancy risks and reducing reliance on external executive search',
          'Target Metric: Achieve 2 Ready-Now successors for 100% of executive committee seats within 18 months',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Enterprise 9-Box Calibration Grid Overview',
        bullets: [
          'Total Assessed Leaders: 185 Directors, Associate VPs, and Principal Architects evaluated across all units',
          'Box 9 (Top Talent - High Perf / High Pot): 18 leaders (9.7% of assessed pool; healthy benchmark 8-10%)',
          'Core Pillars (Boxes 5 & 6 - Solid Perf / Med-High Pot): 112 leaders (60.5% representing reliable execution core)',
          'Underperformance Quadrant (Boxes 1 & 2): 14 individuals (7.5% flagged for performance remediation or transition)',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'High-Potential (Box 9 & 8) Spotlight & Capability Profile',
        bullets: [
          'Identified 28 enterprise high-potentials demonstrating agility, strategic thinking, and emotional resilience',
          'Cross-Functional Diversity: 36% women leaders in high-potential pool (up from 22% last calibration cycle)',
          'Readiness Profile: 12 ready for VP promotion within 12 months; 16 targeted for 2-year leadership grooming',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Key Position Succession Slates & Vulnerability Analysis',
        bullets: [
          'Healthy Succession (Green): Chief Technology Officer, VP Finance, Head of Talent Acquisition (2+ Ready-Now)',
          'Moderate Vulnerability (Amber): VP Product Management (1 successor ready in 1-2 years, none Ready-Now)',
          'Critical Vulnerability (Red): VP Enterprise Sales & Chief Information Security Officer (Zero viable internal successors)',
          'Action: Immediate external succession mapping and interim coverage charters drafted',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Accelerated Development & Executive Coaching Interventions',
        bullets: [
          'Action Learning Projects: Assigning Box 9 leaders to sponsor enterprise GenAI and M&A integration workstreams',
          'Executive Coaching: Retaining external ICF-certified leadership coaches for top 15 prospective CXO successors',
          'Board Exposure: Inviting identified successors to attend and present quarterly business segments at Board meetings',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Retention & Golden Handcuff Strategies for Critical Successors',
        bullets: [
          'Competitive Poaching Risk: High vulnerability to global GCCs offering 40%+ base salary step-ups',
          'Retention Intervention: Targeted multi-year retention bonuses (₹15L-₹35L) structured with 24-month clawbacks',
          'Bespoke Equity Grants: Allocation of non-standard performance stock options vesting against multi-year ARR targets',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Addressing the Lower Quadrants (Performance Transitions)',
        bullets: [
          '14 leaders identified in Low Performance / Low Potential quadrants across sales and delivery teams',
          'Action: Structured 45-day performance counseling and milestone review led by HRBP and Functional VP',
          'Graceful Exit Protocols: Compassionate transition pathways and mutual separation agreements to protect dignity',
        ],
      },
      {
        slideNumber: 8,
        slideTitle: 'Succession Governance & Review Cadence',
        bullets: [
          'Bi-Annual Board Reporting: Progress updates to the Board Nomination & Remuneration Committee',
          'Quarterly 1:1 Successor Check-Ins: Dedicated career reviews between CEO and prospective top 10 successors',
          'Approval: Requesting executive endorsement for FY26 High-Potential development budget of ₹85 Lakhs',
        ],
      },
    ],
  },
  {
    id: 'deck-5',
    title: 'DEI Progress Report to Board',
    slideCount: 6,
    category: 'Diversity, Equity & Inclusion',
    targetAudience: 'Board of Directors & ESG Committee',
    description: 'Statutory compliance and executive metrics on gender representation, pay parity, maternity retention, and inclusive workplace policies.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Diversity, Equity & Inclusion: FY26 Board Accountability Report',
        bullets: [
          'Strategic Imperative: DEI as a commercial driver of innovation, talent attraction, and global ESG ratings (DJSI/MSCI)',
          'Governance Commitment: Achieving 40% overall female workforce participation and zero pay gap by FY27',
          'Statutory Compliance: Full adherence to POSH Act 2013, Maternity Benefit Act 2017, and Rights of Persons with Disabilities Act',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Gender Representation Across Organizational Tiers',
        bullets: [
          'Overall Female Representation: 34.2% across 1,450 employees (up from 29.5% in FY24)',
          'Entry-Level / Campus Intake: 46.5% gender parity achieved in FY25 graduate engineering recruitment',
          'Mid-Management (L3-L4): 26.8% representation (identifying transition bottleneck from IC to team lead)',
          'Executive Leadership (L5+): 21.0% (target 25% by end of FY26 through intentional succession sponsorship)',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Gender Pay Parity Audit & Equal Remuneration Compliance',
        bullets: [
          'Equal Remuneration Audit: Statistical analysis across 65 job families controlling for grade, tenure, and performance',
          'Unadjusted Gender Pay Gap: Reduced from 6.8% to 2.1% enterprise-wide',
          'Adjusted Like-for-Like Pay Gap: 0.8% (fully compliant with statutory Equal Remuneration requirements)',
          'Remediation: Earmarked ₹24 Lakhs during merit review cycle to close isolated historical anomalies for 18 women leads',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Maternity Returnee Retention & Caregiver Enablement',
        bullets: [
          'Maternity Leave Volume: 42 female employees utilized statutory 26-week paid maternity benefit in trailing 12 months',
          'Post-Maternity Retention Rate: 88.1% retained at 12 months post-return (up from 65% prior to policy overhaul)',
          'Driver of Success: Phased return-to-work program (50% workload for first 60 days with 100% pay protection)',
          'Secondary Caregiver Leave: 28 fathers availed 4 weeks paid paternity leave, reinforcing shared parenting culture',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Inclusive Infrastructure & Statutory Milestones',
        bullets: [
          'Crèche Facility Compliance: Partnered with premium daycare centers within 500m across Bengaluru, Pune, and NCR',
          'Night Shift Safety Audits: Certified 100% compliant under OSH Code 2020 for female engineers working 24/7 client shifts',
          'Accessibility Infrastructure: Conducted third-party accessibility audit across all 4 corporate facilities',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'FY27 Strategic DEI Commitments & Accountability Targets',
        bullets: [
          'Target 1: Elevate female representation in core software architecture and engineering to 38%',
          'Target 2: Launch "Second Careers" returnship program for women engineers returning after career breaks',
          'Target 3: Formal inclusion of DEI scorecards in Executive Committee annual variable compensation weighting (10%)',
        ],
      },
    ],
  },
  {
    id: 'deck-6',
    title: 'Employee Engagement Action Plan',
    slideCount: 7,
    category: 'Employee Engagement & Culture',
    targetAudience: 'Executive Committee & People Managers',
    description: 'Survey insights from annual Voice of Employee audit, hotspot department diagnostics, and prioritized cross-functional interventions.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Voice of Employee (VoE) Survey: Executive Summary',
        bullets: [
          'Participation Rate: 89.4% (1,296 employees across all locations; highest participation recorded to date)',
          'Overall Engagement Index: 76.5% favorable (up +4.2 points YoY; IT benchmark 72%)',
          'Employee Net Promoter Score (eNPS): +38 (indicating solid enterprise advocacy and culture health)',
          'Core Takeaway: Pride in company mission is exceptionally high, but delivery pace is stressing middle management',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Highest-Scoring Dimensions vs Operational Friction Points',
        bullets: [
          'Top 3 Organizational Strengths: Peer Camaraderie (88% favorable), Pride in Product Quality (85%), Direct Manager Support (82%)',
          'Top 3 Friction Hotspots: Career Path Visibility (54% favorable), Cross-Functional Collaboration (58%), Recognition Timeliness (61%)',
          'Insight: Employees love their immediate teams but feel blocked by bureaucratic cross-departmental approval silos',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Departmental Breakdown & Hotspot Team Diagnostics',
        bullets: [
          'High-Engagement Units: Cloud Solutions (eNPS +54), Corporate Marketing (eNPS +48), People Operations (eNPS +62)',
          'At-Risk Units: QA Engineering (eNPS +12), L1 Customer Support (eNPS +8)',
          'Root Cause in At-Risk Teams: Repetitive shift work, lack of automation tooling, and perceived lack of upward mobility',
          'Intervention: Dedicated HRBP task force assigned to restructure support shifts and automate manual QA tasks',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: '5 Root Causes Behind Burnout & Disengagement',
        bullets: [
          'Root Cause 1: Last-minute sprint scope changes from sales causing weekend deployment crunch',
          'Root Cause 2: Performance appraisal conversations happen only once a year with zero mid-year feedback check-ins',
          'Root Cause 3: First-time managers lack training in empathetic listening and non-financial recognition',
          'Root Cause 4: Meeting overload: Average engineer spends 18 hours/week in non-coding status alignment meetings',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'The 4-Pillar Employee Engagement Action Plan',
        bullets: [
          'Pillar 1 (Career Pathways): Publish transparent competency matrix and job progression criteria for all 45 engineering roles',
          'Pillar 2 (Culture of Recognition): Deploy peer-to-peer digital recognition tool with monetary points redeemable for Amazon vouchers',
          'Pillar 3 (Meeting Hygiene): Institute "No-Meeting Focus Wednesdays" across all technology and product teams',
          'Pillar 4 (Manager Capability): Mandatory 4-module "Empathetic Leadership" workshop for 75 people managers',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Ownership Matrix, Timelines & Measurable KPIs',
        bullets: [
          'Sprint 1 (Weeks 1-4): Launch No-Meeting Wednesdays and publish transparent engineering career bands',
          'Sprint 2 (Weeks 5-8): Roll out manager recognition tool and complete first manager capability cohort',
          'Success Targets: Increase eNPS in QA and Support from +10 to +30; reduce first-year voluntary attrition from 18% to 12%',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Ongoing Governance & Pulse Cadence',
        bullets: [
          'Monthly Micro-Pulse: 3-question mobile survey tracking manager support and workload sentiment',
          'Quarterly Townhall Accountability: Department heads must present action plan progress directly to their teams',
          'Executive Compensation Tie-In: 10% of VP annual bonus linked to maintaining departmental engagement >75%',
        ],
      },
    ],
  },
  {
    id: 'deck-7',
    title: 'HR Business Case for Investment',
    slideCount: 6,
    category: 'Business Case & Financial Pitch',
    targetAudience: 'Chief Executive Officer, Chief Financial Officer & Investment Committee',
    description: 'Financial pitch for enterprise HR software modernization, detailed NPV/ROI calculations, payback period, and risk mitigation.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Strategic Need: Modernizing HRIS with Unified Cloud HCM',
        bullets: [
          'The Strategic Objective: Replace fragmented legacy payroll, attendance, and ATS software with unified enterprise HCM (Darwinbox/Workday)',
          'Strategic Driver: Support company scale from 1,450 to 3,000 employees without linearly hiring administrative HR coordinators',
          'Executive Ask: Seeking capital expenditure approval of ₹38 Lakhs implementation cost + ₹18L annual SaaS licensing',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'The Operational Problem & Quantified Cost of Inaction',
        bullets: [
          'Current Architecture: 4 disconnected point solutions (manual biometric logs, separate payroll software, Excel sheets for appraisals)',
          'Payroll Error Rate: 3.2% monthly error rate requiring manual post-payroll adjustments and employee distress',
          'Compliance Exposure: High vulnerability to audit penalties under OSH and Wage Codes due to fragmented overtime logs',
          'Financial Bleed: ₹28 Lakhs lost annually in manual administrative reconciliation and delayed recruitment cycle time',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Proposed Solution, Vendor Due Diligence & Architecture',
        bullets: [
          'Vendor Selected: Darwinbox Enterprise Suite (shortlisted after rigorous 6-week RFP against Workday and Keka)',
          'Core Capabilities: Unified Employee Central, Mobile-First Geofenced Attendance, Automated Overtime Compliance, Integrated ATS',
          'Data Security & Localization: ISO 27001 certified, CERT-In audited, Indian data hosted locally on AWS Mumbai cloud',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Comprehensive 5-Year Financial Model & Cost-Benefit Analysis',
        bullets: [
          'Total Initial Investment (CapEx): ₹38,00,000 (system integration, data migration, change management and testing)',
          'Recurring Annual SaaS Subscription (OpEx): ₹18,00,000 per year (for 1,500 active employee licenses)',
          'Annual Quantified Cost Savings: ₹26,50,000 per year (retiring 3 legacy tools, eliminating 4 manual temp agency roles, zero payroll errors)',
          'Net Annual Operational Savings: ₹8,50,000 per year net cash benefit',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Net Present Value (NPV), ROI & Payback Period',
        bullets: [
          'Financial Metrics calculated over 5-year project horizon using 10% corporate cost of capital discount rate:',
          'Net Present Value (NPV): +₹24,80,000 (demonstrates project is strongly value-accretive to corporate balance sheet)',
          'Return on Investment (ROI): 118% net financial return over 5 years',
          'Cash Payback Period: 26.5 Months (full break-even achieved midway through Year 3)',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Implementation Roadmap, Risk Mitigation & Sign-Off Request',
        bullets: [
          '16-Week Phased Rollout: Core HR & Attendance (Weeks 1-8), Indian Payroll & Tax (Weeks 9-12), Performance & ATS (Weeks 13-16)',
          'Risk Safeguard: 2 consecutive months of parallel legacy and new payroll runs before formal decommissioning',
          'Executive Decision: Approval requested to execute vendor contract with Darwinbox and initiate sprint kickoff on May 1',
        ],
      },
    ],
  },
  {
    id: 'deck-8',
    title: 'Change Management Communication Plan',
    slideCount: 5,
    category: 'Transformation & Change Management',
    targetAudience: 'Company-Wide Leaders & Transition Steering Committee',
    description: 'Kotter-aligned communication strategy for enterprise restructuring, manager briefing kits, stakeholder messaging, and readiness tracking.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Enterprise Operating Model Transformation: Context & Imperative',
        bullets: [
          'Strategic Transition: Migrating from regional geographic operational silos to Global Vertical Business Units',
          'Market Driver: Global enterprise clients require end-to-end industry domain squads rather than fragmented regional handoffs',
          'Change Objective: Protect business velocity and talent retention during the 90-day organizational realignment',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Impact Assessment Across Employee Personas',
        bullets: [
          'Persona 1 (Frontline Engineers): Zero reporting change; new alignment with global vertical domain leads',
          'Persona 2 (Middle Managers): Shift from managing geographic territories to leading specialized industry delivery pods',
          'Persona 3 (Sales & Solutions): Transitioning from selling all products to dedicated vertical accounts (Banking vs Healthcare)',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Core Messaging Architecture (The "Why, What & How")',
        bullets: [
          'Why Change Now: "To scale from ₹500 Cr to ₹1,000 Cr, our customers need deep industry expertise, not generalist regional teams"',
          'What Changes For You: Transparent role mappings, clear career progression within global domains, zero compensation cuts',
          'How We Support You: 60-day role transition buffer, cross-skilling bootcamps, dedicated HRBP office hours daily',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Multi-Channel Stakeholder Communication Cadence',
        bullets: [
          'Day 0: CEO Townhall announcement broadcast to all 1,450 employees worldwide',
          'Day 1-2: Cascade sessions: People managers lead 1:1 briefing conversations using pre-drafted HRBP Manager Toolkits',
          'Day 3-14: Bi-weekly anonymous AMA (Ask Me Anything) live video sessions hosted by Executive Committee',
          'Continuous: Dedicated Slack/Teams channel (#org-transformation-faqs) updated daily with operational answers',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Change Champion Network & Readiness Pulse Metrics',
        bullets: [
          'Change Champions: 35 respected mid-level influencers deployed across teams as early-warning cultural listeners',
          'Weekly Transformation Sentiment Pulse: 2-question survey measuring role clarity and confidence',
          'Success Benchmark: 85%+ role clarity score and &lt;2% unregretted transformation attrition across the 90-day window',
        ],
      },
    ],
  },
  {
    id: 'deck-9',
    title: 'ER Risk & Compliance Dashboard',
    slideCount: 6,
    category: 'Employee Relations & Labor Compliance',
    targetAudience: 'Chief Legal Officer, Audit Committee & Head of ER',
    description: 'Quarterly statutory labor law audit, POSH case lifecycle, contractor vendor compliance, and litigation risk mitigation.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Quarterly ER Risk & Statutory Labor Governance Report',
        bullets: [
          'Governance Health: 100% on-time statutory remittances across EPF, ESIC, Professional Tax, and Labour Welfare Funds',
          'Zero active labor inspectorate show-cause notices or pending stop-work orders across all facilities in India',
          'Statutory Audit Rating: "Grade A - Clean Compliance" certified by independent third-party labor law audit partner (EY)',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'ER Case Volume, Typology & Resolution Lifecycle',
        bullets: [
          'Total ER Cases Handled in Quarter: 19 cases across 1,450 employees (healthy benchmark: &lt;1.5% incident rate)',
          'Case Typology: Insubordination & Performance (9), Code of Conduct & Asset Misuse (5), Interpersonal Workplace Conflict (5)',
          'Resolution Speed: Average time to resolve cases was 14.2 days (improved from 22 days; statutory standard &lt;30 days)',
          'Formal Inquiries: 2 formal domestic inquiries concluded with full natural justice procedural documentation',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'POSH Act Compliance & Internal Committee (IC) Report',
        bullets: [
          'Committee Constitution: IC fully constituted with senior female Presiding Officer, 60% female representation, and independent NGO advocate',
          'Cases Reported in Q1: 2 formal complaints received under Section 9 of the POSH Act 2013',
          'Inquiry Status: Both inquiries concluded within 44 days (well ahead of statutory 90-day limit); appropriate sanctions enforced',
          'Mandatory Filings: Annual POSH compliance report formally submitted to the District Officer and summarized in Board Report',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Contract Labour & Third-Party Vendor Compliance Audit',
        bullets: [
          'Contract Labour Strength: 320 facility, security, cafeteria, and logistics personnel engaged via 4 licensed vendor agencies',
          'Challan Verification: 100% physical audit of monthly EPF and ESI payment challans matching vendor muster rolls',
          'Statutory Core Activity Check: Verified that zero contract workers are deployed in core intellectual property or software coding tasks',
          'Corrective Action: Issued compliance rectification notice to 1 housekeeping vendor for delayed wage disbursement on the 8th',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Litigation Exposure & Legal Contingency Reserves',
        bullets: [
          'Pending Labor Court Cases: 2 legacy disputes dating from 2021 (1 wrongful termination in Chennai, 1 union dispute in Pune)',
          'Estimated Total Financial Exposure: ₹18.5 Lakhs (fully covered by existing legal contingency reserves on balance sheet)',
          'Legal Counsel Assessment: Counsel advises high probability of favorable settlement or dismissal at upcoming tribunal hearing',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Preventative ER Roadmap & Manager Sensitization',
        bullets: [
          'Priority 1: Conduct mandatory refresher on Principles of Natural Justice for all 65 operational People Managers',
          'Priority 2: Re-audit contractor compliance protocols ahead of state implementation of the OSH Code 2020',
          'Priority 3: Update employee disciplinary code to incorporate clear guidelines regarding generative AI code and data security leaks',
        ],
      },
    ],
  },
  {
    id: 'deck-10',
    title: 'HRBP 100-Day Plan Presentation',
    slideCount: 8,
    category: 'Strategic Business Partnering',
    targetAudience: 'Business Unit President, Functional VPs & CHRO',
    description: 'Executive roadmap for a newly appointed HRBP entering a business unit: 30-day discovery, 60-day alignment, and 90-day transformation delivery.',
    slides: [
      {
        slideNumber: 1,
        slideTitle: 'Executive 100-Day HRBP Transition Plan: Mission & Mandate',
        bullets: [
          'Mission: Transition from reactive administrative HR into an indispensable commercial advisor to the Business Unit President',
          'Business Unit Scope: Cloud Engineering & Enterprise Solutions (650 software engineers, ₹280 Cr revenue contribution)',
          'Strategic Approach: Phased 3-tier blueprint: Days 1-30 (Listen & Diagnose), Days 31-60 (Align & Co-Create), Days 61-100 (Architect & Deliver)',
        ],
      },
      {
        slideNumber: 2,
        slideTitle: 'Days 1-30: Listening Tour, P&L Audit & Baseline Diagnostics',
        bullets: [
          'Stakeholder Listening Tour: Conducted 32 deep-dive 1:1 interviews with Business Unit VP, Directors, Leads, and top performers',
          'P&L Commercial Deep-Dive: Analyzed billing rates, revenue per engineer, project bench margins, and attrition cost leakages',
          'Talent Architecture Audit: Mapped current spans of control, compa-ratio distributions, and 90-day onboarding attrition trends',
        ],
      },
      {
        slideNumber: 3,
        slideTitle: 'Diagnostic Findings: 3 Critical Business Friction Points',
        bullets: [
          'Finding 1 (Capacity Gap): 45 critical client project roles unfulfilled, creating billing delays and developer overtime burnout',
          'Finding 2 (Compression Risk): Mid-senior engineering compa-ratio sitting at 0.82, triggering 22% annual turnover',
          'Finding 3 (Manager Isolation): First-time squad leads lack delegation skills and rely on HR for routine performance conversations',
        ],
      },
      {
        slideNumber: 4,
        slideTitle: 'Days 31-60: Alignment, Co-Creation & Quick Wins',
        bullets: [
          'Quick Win 1: Streamlined recruitment requisition SLA with talent acquisition, cutting average interview cycles from 5 to 3 stages',
          'Quick Win 2: Deployed emergency out-of-cycle retention corrections for top 12 critical cloud architects at flight risk',
          'Co-Created Governance: Established bi-weekly 45-minute "Talent & Delivery" executive sync with the BU President',
          'Onboarding Redesign: Introduced "Buddy System" and Day-1 laptop provisioning to fix early employee friction',
        ],
      },
      {
        slideNumber: 5,
        slideTitle: 'Days 61-90: Scalable Program Architecture & Rollout',
        bullets: [
          'Workforce Capacity Model: Built live headcount capacity planning tool linking open sales pipeline directly to engineer hiring triggers',
          'Performance Calibration: Facilitated first rigorous bell-curve calibration session across 650 engineers, eliminating leniency bias',
          'Career Architecture: Published clear 5-grade technical career tracks, demonstrating dual growth paths (IC Specialist vs Manager)',
        ],
      },
      {
        slideNumber: 6,
        slideTitle: 'Days 91-100: Impact Measurement & Operating Model Handover',
        bullets: [
          'Quarterly Business Review: Delivered first comprehensive People Analytics dashboard directly to BU Executive Committee',
          'Process Institutionalization: Documented standard operating procedures for promotions, salary benchmarking, and PIP governance',
          'Handover: Transitioned transactional HR queries to centralized Shared Services desk to safeguard 80% strategic partner time',
        ],
      },
      {
        slideNumber: 7,
        slideTitle: 'Quantified 100-Day Performance Deliverables',
        bullets: [
          'Recruitment Velocity: Time-to-fill for critical cloud engineers compressed from 58 days down to 39 days',
          'Voluntary Attrition: Regretted engineer departures slowed from 6 exits/month to 2 exits/month',
          'Onboarding Ramp: Slashed time-to-first-code-commit from 38 days to 18 days for new hires',
          'Business Alignment: 100% of engineering team OKRs formally mapped to FY26 corporate revenue milestones',
        ],
      },
      {
        slideNumber: 8,
        slideTitle: 'Future Strategic Horizon (Days 101 to 365)',
        bullets: [
          'H2 Priority 1: Launch internal Technical Leadership Academy to build homegrown Director-level succession bench',
          'H2 Priority 2: Partner with FP&A to prepare workforce structure for the upcoming 50% Basic Indian Labour Code transition',
          'Long-Term Commitment: Elevate Business Unit Revenue per FTE from current ₹36L to ₹44L by end of fiscal year',
        ],
      },
    ],
  },
];
