// =========================================================================
// BUSINESS IMPACT LAB: SECTION 4 & 5 DATA REPOSITORY
// 25 Sales Acceleration Strategies & The Science of Hiring Masterclass
// =========================================================================

export interface SalesStrategy {
  id: number;
  title: string;
  category: 'Hiring & Ramp' | 'Enablement & Pipeline' | 'Comp & Performance' | 'Structure & Retention';
  revenueProblem: string;
  impactFormula: string;
  workedExampleINR: string;
  workedExampleUSD: string;
  annualRevenueImpactINR: number; // in Crores
  annualRevenueImpactUSD: number; // in Millions USD
  executionSteps: string[];
  realExample: {
    company: string;
    flag: string;
    badge: string;
    narrative: string;
  };
  boardroomSentence: string;
  measurement: {
    leading: string;
    lagging: string;
  };
}

export const salesAccelerationIntro = `Most HRBPs believe they cannot influence revenue. That belief costs them the CFO's respect. This section proves that HR controls 4 of the 5 variables that determine sales performance: WHO is hired, HOW FAST they reach productivity, HOW LONG they stay, and HOW WELL they are enabled. A CFO funds cost savings reluctantly — but funds revenue acceleration eagerly. This is the section that changes how the business sees you.`;

export const salesAccelerationStrategies: SalesStrategy[] = [
  {
    id: 1,
    title: 'Sales Hiring Quality Bar — Raising the Bottom of the Funnel',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Sales managers hire under desperation to fill territories, lowering the quality bar for anyone with a polished resume. The bottom 25% of hired reps consistently generate under 35% of quota, consuming pipeline leads and wasting management coaching time.',
    impactFormula:
      'Revenue Lift = Reps in Bottom Quartile × (Target Quota Attainment % − Baseline Attainment %) × Annual Quota per Rep.',
    workedExampleINR:
      'In a 200-rep sales team with ₹1.2 Cr annual quota per rep, the bottom quartile (50 reps) delivers only 35% of quota (₹21 Cr total vs ₹60 Cr full potential). Enforcing a rigorous sales simulation and discovery scorecard lifts bottom-quartile attainment from 35% to 65% (₹39 Cr). Net revenue acceleration = ₹18 Crores.',
    workedExampleUSD:
      'In a 200-rep org with $1.4M quota, lifting the bottom 50 reps from 35% to 65% attainment unlocks $2.16M USD in net new ARR.',
    annualRevenueImpactINR: 18.0,
    annualRevenueImpactUSD: 2.16,
    executionSteps: [
      'Analyze the historical attainment data of all 200 reps to establish the exact competencies distinguishing top-decile reps from chronic non-attainers.',
      'Establish a non-negotiable "Sales Quality Bar": candidates must pass a blind 30-minute discovery call simulation scored by an independent bar-raiser.',
      'Revoke sole hiring authority from individual hiring managers; require a two-person consensus sign-off from sales enablement and the HRBP.',
      'Track 90-day pipeline creation velocity as an early quality-of-hire leading indicator before quota periods commence.',
      'Review interviewer calibration quarterly and disqualify interviewers whose approved candidates fail to attain at least 60% of quota.',
    ],
    realExample: {
      company: 'Salesforce',
      flag: '🇺🇸',
      badge: 'Global SaaS Benchmark',
      narrative:
        'Salesforce instituted a standardized, multi-stage sales simulation where candidates are tested on live objection handling and business case defensibility. By disqualifying candidates with charismatic resumes who failed structured discovery, they lifted first-year quota attainment by 22% across enterprise commercial segments.',
    },
    boardroomSentence:
      '"Our bottom 50 reps are delivering just 35% of quota, costing us ₹39 Cr in unearned pipeline. Enforcing an objective discovery gate in hiring lifts bottom-quartile attainment to 65%, generating ₹18 Cr in net revenue."',
    measurement: {
      leading: 'Offer-to-hire ratio against quality rubric, simulation pass rate %, 60-day pipeline generation.',
      lagging: '12-month quota attainment distribution %, percentage of reps achieving >80% quota, revenue per sales FTE.',
    },
  },
  {
    id: 2,
    title: 'Ramp-Time Compression — Cutting Time-to-First-Deal',
    category: 'Hiring & Ramp',
    revenueProblem:
      'A new sales rep takes 7 months to reach full quota productivity. Every month of ramp is a month of quota not delivered — and the cost is invisible because it never appears in any report. The CRO feels it as "funnel coverage gaps," but nobody has quantified it.',
    impactFormula:
      'Ramp Revenue Loss = (Full Quota per Rep ÷ 12) × (Full Ramp Months − Target Ramp Months) × Number of Reps Hired per Year.',
    workedExampleINR:
      'For 200 reps, 60 hires/year, ₹1.2 Cr annual quota per rep, 7-month ramp vs 4.5-month target: (₹1.2 Cr ÷ 12) × 2.5 months × 60 hires = ₹15 Crores in unrealized revenue annually recovered by shortening ramp.',
    workedExampleUSD:
      'For 60 annual hires with $1.4M quota, cutting ramp from 7 to 4.5 months recovers $1.75M USD in annualized pipeline realization.',
    annualRevenueImpactINR: 15.0,
    annualRevenueImpactUSD: 1.75,
    executionSteps: [
      'Define "fully ramped" objectively as achieving ≥80% quota attainment for 3 consecutive months — most companies never define it, so nobody can optimize it.',
      'Interview the fastest-ramping 20% of reps and the slowest 20% to isolate the behavioral and enablement differences.',
      'Rebuild onboarding around those high-velocity behaviors: product certificate before first customer call, shadow 10 enterprise calls, 5 role-played pitches, and an assigned high-performing ramp buddy.',
      'Set ramp milestones at Day 30/60/90/120 with hard certification gates — no pass, no live pipeline assignment.',
      'Tie the frontline sales manager’s quarterly bonus to new-hire ramp velocity and milestone attainment, not just aggregate team quota.',
    ],
    realExample: {
      company: 'HubSpot',
      flag: '🇺🇸',
      badge: 'Sales Acceleration Academy',
      narrative:
        'HubSpot redesigned sales onboarding into a 30-day immersive "Inbound Sales Academy" where new reps must build their own website, generate inbound leads, and pass rigorous pitch certifications before receiving territory accounts. Average time-to-first-deal dropped from 110 days to 62 days, driving massive revenue acceleration.',
    },
    boardroomSentence:
      '"We are losing ₹15 Cr a year to ramp latency. I can cut ramp time by 2.5 months for an investment of ₹60 Lakhs in structured onboarding labs — delivering a 25× return in year one."',
    measurement: {
      leading: 'Time-to-first-meeting (days), time-to-first-closed-deal (target: <75 days), Day 60 certification pass rate %.',
      lagging: 'Average ramp months to 80% quota, 12-month new rep revenue output, new-rep first-year voluntary retention %.',
    },
  },
  {
    id: 3,
    title: 'Sales Capacity Modeling — Quota-Carrying Headcount vs. Pipeline Need',
    category: 'Hiring & Ramp',
    revenueProblem:
      'CROs set aggressive top-line revenue targets, but finance and HR hire reactively based on attrition instead of mathematical pipeline coverage. The sales team enters Q3 with 25 unassigned territories, creating an irrecoverable revenue deficit.',
    impactFormula:
      'Capacity Revenue Deficit = (Target ARR ÷ Quota per Rep ÷ Historical Attainment %) − Current Active Ramped Reps.',
    workedExampleINR:
      'Target new sales: ₹240 Cr. At ₹1.2 Cr quota per rep and 75% historical average attainment, each rep yields ₹90 Lakhs. The business requires 267 ramped reps (₹240 Cr ÷ ₹0.9 Cr). If current headcount is only 200 reps, the 67-rep structural capacity gap represents ₹60.3 Crores in lost top-line revenue. Phasing hiring 6 months ahead bridges this gap.',
    workedExampleUSD:
      'A 67-rep capacity deficit at $1M yield per rep represents a $6.7M USD hole in top-line budget commitment.',
    annualRevenueImpactINR: 60.3,
    annualRevenueImpactUSD: 7.22,
    executionSteps: [
      'Build a dynamic sales capacity model linking hiring lead times (60 days), ramp lag (120 days), and historical rep attrition (18%).',
      'Calculate the exact hiring start dates required in Q4 to ensure quota-bearing reps are fully productive on Day 1 of Q2.',
      'Establish "Always-On" talent pipelines for enterprise account executives with pre-screened silver-medalist candidate benches.',
      'Present monthly capacity utilization dashboards to the CEO, showing active pipeline coverage against quota territories.',
      'Enforce automated backfill approvals whenever an account executive resigns, eliminating the 4-week managerial requisition delay.',
    ],
    realExample: {
      company: 'Zomato',
      flag: '🇮🇳',
      badge: 'Merchant Sales Velocity',
      narrative:
        'Ahead of Tier-2/3 city restaurant onboarding expansions, Zomato built dynamic sales territory capacity algorithms mapping merchant density to required feet-on-street reps. By pre-hiring and onboarding reps 45 days prior to geographic launches, they achieved 92% territory saturation within 60 days of launch.',
    },
    boardroomSentence:
      '"Our revenue plan requires 267 effective reps, but we only have 200. Without predictive capacity hiring today, our Q3 revenue shortfall will be ₹60 Cr regardless of marketing spend."',
    measurement: {
      leading: 'Territory coverage ratio (target: >95%), recruitment pipeline velocity, ramped FTE deficit count.',
      lagging: 'Gross new sales ARR delivered, annual plan achievement %, percentage of total territories meeting quota.',
    },
  },
  {
    id: 4,
    title: 'Regretted Attrition Reduction in Revenue Roles',
    category: 'Structure & Retention',
    revenueProblem:
      'Losing a top-performing enterprise account executive does not just cost recruitment fees; it vaporizes active client trust, freezes in-flight negotiations, and diverts 6 months of client spend to competitors.',
    impactFormula:
      'Lost Revenue from Sales Attrition = Exiting Rep Annual Quota × (Vacancy Months ÷ 12 + Ramp Productivity Penalty % × Ramp Months ÷ 12).',
    workedExampleINR:
      'A top rep carrying a ₹2.5 Cr quota leaves. Territory remains vacant for 3 months (₹62.5L lost) and the successor ramps over 6 months at 50% productivity (₹62.5L lost). Total lost deal velocity = ₹1.25 Cr per exit. If 12 top reps leave voluntarily each year, the enterprise forfeits ₹15 Crores in lost revenue. Targeted retention cuts exits by 60%, recovering ₹9 Crores.',
    workedExampleUSD:
      'Preventing 7 top-performing enterprise AE exits protects $1.08M USD in active enterprise contract momentum.',
    annualRevenueImpactINR: 9.0,
    annualRevenueImpactUSD: 1.08,
    executionSteps: [
      'Isolate top-quartile quota performers (President’s Club qualifiers) into a high-touch retention cohort.',
      'Audit compensation competitiveness: check whether accelerators cap out early or commission clawbacks are creating perceived unfairness.',
      'Conduct bi-annual "Commercial Stay Conversations" led jointly by the CRO and HRBP to address territory quality and deal support blockers.',
      'Implement a "Golden Handcuffs" retention equity/LTI vesting schedule for reps maintaining >120% quota for 2 consecutive years.',
      'Create an elite "Principal Account Executive" individual contributor career path with executive compensation matching Sales Directors.',
    ],
    realExample: {
      company: 'Freshworks',
      flag: '🇮🇳',
      badge: 'Global SaaS Retention',
      narrative:
        'Freshworks introduced dual-track career ladders for enterprise AEs alongside restricted stock unit (RSU) refresher grants tied to multi-year customer net retention. Regretted sales attrition among US/EU enterprise reps dropped below 7%, preserving multi-million dollar expansion ARR.',
    },
    boardroomSentence:
      '"Every top AE who walks out the door takes ₹1.25 Cr of pipeline with them to our competitors. Spending ₹40 Lakhs on retention grants protects ₹9 Cr in high-margin enterprise revenue."',
    measurement: {
      leading: 'Top-quartile sales eNPS, stay interview action completion %, compa-ratio alignment for top 20% reps.',
      lagging: 'Top-quartile voluntary sales turnover % (target: <8%), retained pipeline revenue from high performers.',
    },
  },
  {
    id: 5,
    title: 'Frontline Sales Manager Quality Program',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'Companies routinely promote their #1 individual sales rep to manager. The former star micromanages, closes deals for their reps instead of coaching, or burns out the team — causing aggregate pod attainment to plummet by 20%.',
    impactFormula:
      'Manager Multiplier Value = Number of Sales Pods × Reps per Pod × Quota per Rep × Attainment Lift % from Systematic Coaching.',
    workedExampleINR:
      'For 200 reps across 25 frontline managers (8 reps/pod), with ₹1.2 Cr quota per rep: Systematic deal-inspection and objection coaching lifts average pod quota attainment by just 5% (from 72% to 77%). 200 reps × ₹1.2 Cr × 5% lift = ₹12 Crores in incremental revenue.',
    workedExampleUSD:
      'A 5% attainment lift across 200 reps carrying $1.4M quotas unlocks $1.44M USD in high-margin sales output.',
    annualRevenueImpactINR: 12.0,
    annualRevenueImpactUSD: 1.44,
    executionSteps: [
      'Stop automatic promotion of top billing reps; assess managerial candidates on coaching orientation, empathy, and pipeline forensics.',
      'Deploy a "Sales Manager Coaching Certification": train managers to execute weekly 1-on-1 deal inspections rather than interrogation sessions.',
      'Mandate that managers spend 40% of their weekly time on joint discovery calls and live pipeline coaching (recorded on Gong/Chorus).',
      'Evaluate managers on "Team Quota Distribution" (percentage of pod members hitting quota) rather than aggregate number carried by one star.',
      'Provide peer manager calibration forums where bottom-decile pods receive co-mentoring from top-performing sales leaders.',
    ],
    realExample: {
      company: 'Cisco Systems',
      flag: '🇺🇸',
      badge: 'Global Sales Leadership',
      narrative:
        'Cisco rolled out an extensive sales manager enablement curriculum shifting managers from tactical administrative supervisors to deal coaches. Pods whose managers logged >10 hours of weekly coaching delivered 14% higher average quota attainment compared to non-coached pods.',
    },
    boardroomSentence:
      '"Promoting our best seller into a bad manager destroys two assets: a great producer and an entire 8-person team. A structured manager coaching academy unlocks ₹12 Cr in pod productivity."',
    measurement: {
      leading: 'Manager joint call hours/week, 1-on-1 coaching cadence compliance %, rep-level eNPS for managers.',
      lagging: '% of reps hitting quota per pod (target: >70%), average pod attainment %, first-line manager retention.',
    },
  },
  {
    id: 6,
    title: 'Sales Compensation Plan Redesign (Pay Mix, Accelerators, OTE)',
    category: 'Comp & Performance',
    revenueProblem:
      'Your comp plan pays for the wrong behavior. Reps are closing small, easy deals because the accelerator structure rewards volume instead of margin — and the company’s revenue is growing while profit stays flat.',
    impactFormula:
      'Variable Pay Misalignment = (Variable Pay Spend × % Paid for Low-Margin Business) + Margin Left on Table from Discounting.',
    workedExampleINR:
      'For 200 reps at ₹8L average variable pay (₹16 Cr total variable pool), where 40% of commission is paid on below-target-margin deals: ₹6.4 Cr in variable pay is actively funding unprofitable revenue. Redesigning accelerators to reward >65% gross margin and multi-year renewals redirects incentives and unlocks ₹10.5 Crores in profitable margin.',
    workedExampleUSD:
      'Re-aligning commission accelerators toward multi-year gross margin recovers $1.26M USD in unearned variable compensation spend.',
    annualRevenueImpactINR: 10.5,
    annualRevenueImpactUSD: 1.26,
    executionSteps: [
      'Pull commission payout telemetry across all deals closed in the past 4 quarters, correlating payouts with gross margin and contract length.',
      'Model 3 alternative plan structures (what would have paid out vs actual EBITDA generated) to stress-test unintended loop-holes.',
      'Restructure commission tiers: offer 1.5× accelerators only on contracts exceeding 70% gross margin and 2+ year commitment terms.',
      'Introduce a "Quarterly Margin Gate": reps receive top-tier commission rates only if their quarterly blended discount is under 15%.',
      'Run the new plan as a shadow parallel model for one quarter before full rollout with an executive "no decrease in target OTE" guarantee.',
    ],
    realExample: {
      company: 'Tata Consultancy Services (TCS)',
      flag: '🇮🇳',
      badge: 'Enterprise Deal Architecture',
      narrative:
        'TCS restructured sales incentive plans for global client partners to reward multi-year cloud digital transformation deals with higher gross margins rather than traditional low-margin body-shopping. This materially boosted operating margins across major BFSI accounts.',
    },
    boardroomSentence:
      '"We are paying ₹6.4 Cr in commission to fund unprofitable revenue. This comp plan redesign costs nothing in new capital — it simply redirects our existing incentive budget to margin."',
    measurement: {
      leading: 'Average discount depth % (target: <12%), multi-year deal mix %, pipeline margin distribution.',
      lagging: 'Gross margin percentage per closed deal, revenue per rupee of variable compensation spend, quota attainment spread.',
    },
  },
  {
    id: 7,
    title: 'Territory Alignment & Workload Balancing',
    category: 'Structure & Retention',
    revenueProblem:
      'Sales territories are carved up based on historical politics rather than account potential. Star reps coast on legacy accounts with low prospecting effort, while hungry new reps starve in barren territories, driving 35% attrition and leaving ₹18 Cr in whitespace untouched.',
    impactFormula:
      'Whitespace Opportunity = Total Inactive Enterprise Accounts × Win Rate % × Average Deal Size.',
    workedExampleINR:
      'In a 200-rep sales org, 40 reps possess territories with 3× more qualified accounts than they can physically work (leaving 800 accounts neglected). Rebalancing territories by TAM (Total Addressable Market) and account density gives every rep 50 active tier-1 accounts. Converting just 5% of neglected accounts (40 deals) at ₹20L avg ARR generates ₹8 Crores in net revenue.',
    workedExampleUSD:
      'Rebalancing neglected accounts across balanced territories unlocks $960,000 USD in immediate expansion ARR.',
    annualRevenueImpactINR: 8.0,
    annualRevenueImpactUSD: 0.96,
    executionSteps: [
      'Conduct an empirical account territory audit: score every account on employee size, tech stack, and intent signals.',
      'Identify territory inequities where account load per rep deviates by more than 25% from the median.',
      'Redistribute uncontacted accounts (no touch in 90 days) into a shared pool for hungry ramped reps.',
      'Establish objective territory transition rules so reps holding enterprise accounts must hit activity milestones to maintain exclusive rights.',
      'Review territory saturation bi-annually during workforce planning with the VP of Sales.',
    ],
    realExample: {
      company: 'Microsoft',
      flag: '🇺🇸',
      badge: 'Enterprise Territory Rebalancing',
      narrative:
        'Microsoft reorganized commercial sales territories using predictive machine learning algorithms assessing cloud consumption capacity. By removing dormant accounts from overwhelmed reps and distributing them to specialized cloud solution architects, account coverage and Azure consumption grew dramatically.',
    },
    boardroomSentence:
      '"We have 800 high-potential accounts that haven’t received a single call in 90 days because our territory boundaries were drawn based on politics. Rebalancing releases ₹8 Cr in dormant revenue."',
    measurement: {
      leading: 'Account contact rate % within 30 days of assignment, territory TAM variance coefficient, prospecting calls per territory.',
      lagging: 'Whitespace conversion rate, revenue per territory, new logos acquired across rebalanced territories.',
    },
  },
  {
    id: 8,
    title: 'Sales Enablement Academy — Product and Pitch Certification',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'Product teams release weekly features, but sales reps continue pitching 2-year-old legacy capabilities because they do not understand modern competitive differentiators. Reps lose 40% of winnable competitive deals at the technical evaluation stage.',
    impactFormula:
      'Win-Rate Lift Revenue = Annual Pipeline Value × Win-Rate Improvement % (from Enhanced Pitch & Objection Handling).',
    workedExampleINR:
      'The sales team works ₹120 Crores in qualified competitive pipeline annually with a 22% win rate (₹26.4 Cr closed). Deploying a mandatory pitch academy and objection handling simulator lifts competitive win rates by 4 percentage points (to 26%). 4% of ₹120 Cr pipeline = ₹4.8 Crores in incremental closed revenue.',
    workedExampleUSD:
      'Lifting competitive win rates by 4% on a $15M qualified pipeline produces $600,000 USD in net new software bookings.',
    annualRevenueImpactINR: 4.8,
    annualRevenueImpactUSD: 0.58,
    executionSteps: [
      'Partner with Product Marketing to translate complex technical release notes into crisp commercial "Problem-Impact-Solution" battlecards.',
      'Build a monthly 90-minute "Pitch & Certify Lab" where reps must demonstrate fluent objection handling against competitor claims.',
      'Incorporate customer buyer personas into the training: simulate calls with skeptical CFOs, paranoid CISOs, and operational heads.',
      'Require recertification every 6 months to maintain enterprise deal eligibility.',
      'Correlate certification test scores with CRM win-loss reports to continuously refine the curriculum.',
    ],
    realExample: {
      company: 'Mindtree (LTIMindtree)',
      flag: '🇮🇳',
      badge: 'Deal Enablement Excellence',
      narrative:
        'Mindtree instituted structured "Solution Architects Academies" certifying sales and client-partner teams on emerging cloud and AI capabilities. Teams completing advanced certifications achieved 28% higher deal win-rates against global IT competitors.',
    },
    boardroomSentence:
      '"Our reps are losing 4 out of 5 competitive evaluations because they can’t articulate our product differentiation. A mandatory pitch academy lifts win rates by 4%, adding ₹4.8 Cr to the bottom line."',
    measurement: {
      leading: 'Certification completion rate %, pitch simulation rubric score, battlecard download and usage telemetry.',
      lagging: 'Competitive win rate % (target: >28%), average sales cycle length in days, average deal size.',
    },
  },
  {
    id: 9,
    title: 'Structured Sales Interviewing with Competency Scorecards',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Sales hiring is plagued by the "Charisma Bias." Interviewers fall in love with confident, articulate candidates who are charming in interviews but lack tenacity, disciplined pipeline hygiene, or consultative questioning skills.',
    impactFormula:
      'Avoided Failed Quota = Number of Sales Hires × Reduction in Mis-Hire Rate % × Annual Quota per Rep.',
    workedExampleINR:
      'On 60 sales hires/year with ₹1.2 Cr quota, replacing casual unstructured conversations with structured, anchored competency scorecards cuts early sales washouts from 30% (18 reps) to 15% (9 reps). Avoiding 9 failed hires prevents ₹10.8 Crores in lost territory revenue and ₹31.5L in recruitment fees.',
    workedExampleUSD:
      'Cutting sales mis-hires from 30% to 15% saves $1.3M USD in lost quota realization and territory repair costs.',
    annualRevenueImpactINR: 10.8,
    annualRevenueImpactUSD: 1.3,
    executionSteps: [
      'Define 5 core sales competencies with 1-5 behavioral rubrics: Consultative Discovery, Objection Resilience, Pipeline Rigor, Business Acumen, and Coachability.',
      'Design standardized behavioral questions with pre-defined "poor," "acceptable," and "world-class" candidate response indicators.',
      'Mandate that interviewers record written evidence during the interview and submit scorecards independently before conferring.',
      'Conduct a mandatory 15-minute debrief where interviewers calibrate scores against rubric benchmarks.',
      'Track the correlation between candidate interview scorecard ratings and subsequent 12-month quota attainment.',
    ],
    realExample: {
      company: 'Amazon Web Services (AWS)',
      flag: '🇺🇸',
      badge: 'Bar Raiser Sales Precision',
      narrative:
        'AWS mandates independent "Bar Raisers" for all commercial enterprise sales hires. Candidates must provide concrete STAR evidence of customer obsession and bias for action. This rigor prevents local manager bias and maintains one of the highest revenue-per-rep metrics in enterprise tech.',
    },
    boardroomSentence:
      '"Intuitive hiring gives us a 30% mis-hire rate that burns ₹10.8 Cr in lost quota. Anchored competency scorecards cost zero software licenses and cut our sales failure rate in half."',
    measurement: {
      leading: 'Interviewer scorecard completion compliance (target: 100%), rubric variance score among interviewers.',
      lagging: 'New-hire 1-year quota attainment %, 90-day regret rate %, new-rep voluntary attrition %.',
    },
  },
  {
    id: 10,
    title: 'Internal Sales Leadership Pipeline (AE → AM → Director)',
    category: 'Structure & Retention',
    revenueProblem:
      'Hiring external sales directors has a 50% failure rate; external leaders bring rolodexes from previous companies that rarely match your ICP, disrupt existing sales pod culture, and take 9 months to understand your product nuances.',
    impactFormula:
      'Leadership Velocity Gain = Number of Promoted Leaders × (External Failure Rate % − Internal Failure Rate %) × Pod Quota.',
    workedExampleINR:
      'Promoting 5 internal high-performing Sales Directors instead of hiring external executives. External directors fail 50% of the time (losing a ₹10 Cr pod quota for 6 months = ₹2.5 Cr loss per failed leader). Internal promotes fail only 15% of the time due to institutional knowledge. The risk reduction preserves ₹4.37 Crores in steady revenue and eliminates ₹75L in executive search headhunter fees. Total net value = ₹5.12 Crores.',
    workedExampleUSD:
      'Promoting proven internal sales managers avoids $610,000 USD in executive search fees and territory derailment.',
    annualRevenueImpactINR: 5.12,
    annualRevenueImpactUSD: 0.61,
    executionSteps: [
      'Identify top-performing senior account executives with natural leadership and mentoring aptitude 12 months ahead of vacancies.',
      'Enroll them into an "Aspiring Sales Leader Fellowship": teach P&L forensics, capacity modeling, coaching techniques, and pipeline forecasting.',
      'Assign emerging leaders as player-coaches for 2 junior reps to evaluate managerial capability before formal promotion.',
      'Establish a formal succession slate ensuring at least 2 "Ready-Now" internal candidates for every Sales Director seat.',
      'Provide 90 days of executive transition coaching for newly promoted first-time sales directors.',
    ],
    realExample: {
      company: 'ITC Limited',
      flag: '🇮🇳',
      badge: 'FMCG Sales Leadership Cadre',
      narrative:
        'ITC promotes over 80% of its regional trade sales heads from its internal management trainee and area manager cadre. This homegrown talent pipeline ensures deep distributor relationship continuity and consistently outperforms competitors relying on lateral hires.',
    },
    boardroomSentence:
      '"External sales directors fail half the time and cost ₹15 Lakhs in headhunter fees. An internal leadership pipeline guarantees leaders who already know our buyers, protecting ₹5.1 Cr in pod momentum."',
    measurement: {
      leading: 'Internal succession readiness depth (target: 2 ready-now per director), fellowship graduation rate %.',
      lagging: '% of sales leadership vacancies filled internally (target: >75%), first-year promoted manager team quota attainment.',
    },
  },
  {
    id: 11,
    title: 'Employer Branding for Hard-to-Fill Sales Roles',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Top enterprise sales talent with deep BFSI or Healthcare rolodexes ignore generic recruiter InMails. Your open enterprise requisitions sit vacant for 95 days, leaving ₹12 Cr in prime enterprise accounts unworked.',
    impactFormula:
      'Territory Vacancy Loss = Number of Open Strategic Roles × (Baseline Time-to-Fill − Target Time-to-Fill ÷ 30) × Monthly Quota.',
    workedExampleINR:
      'For 15 hard-to-fill strategic enterprise roles (₹2 Cr annual quota = ₹16.6L/month), reducing time-to-fill from 95 days down to 45 days (50 days / 1.67 months saved): 15 roles × 1.67 months × ₹16.6L = ₹4.17 Crores in recovered deal pipeline.',
    workedExampleUSD:
      'Compressing enterprise AE vacancy by 50 days across 15 roles protects $500,000 USD in active pipeline prospecting.',
    annualRevenueImpactINR: 4.17,
    annualRevenueImpactUSD: 0.5,
    executionSteps: [
      'Interview your top 5 earning sales reps to craft authentic, compelling "Day in the Life" seller narratives (highlighting quota fairness and uncapped commissions).',
      'Publish video profiles of President’s Club winners showcasing career growth, executive backing, and closing culture.',
      'Equip commercial leaders with standardized LinkedIn content kits to organically attract passive enterprise sellers.',
      'Launch an aggressive "Sales Rep Referral Bounty": pay ₹1.5L for validated President’s Club alumni referrals from peer companies.',
      'Track candidate response rates to executive outreach vs standard recruiter messages.',
    ],
    realExample: {
      company: 'LinkedIn',
      flag: '🇺🇸',
      badge: 'Social Selling & Talent Brand',
      narrative:
        'LinkedIn leveraged its own platform to spotlight its sales culture and "Transformation" ethos. By showcasing authentic rep earnings and internal promotion stories, they slashed enterprise sales vacancy rates by 40% and built an elite passive talent pipeline.',
    },
    boardroomSentence:
      '"Leaving 15 enterprise roles vacant for 3 months costs us ₹4.1 Cr in pipeline. An authentic seller talent brand cuts vacancy in half, putting reps in seats 50 days faster."',
    measurement: {
      leading: 'InMail acceptance rate % from target competitor reps (target: >35%), inbound enterprise applicant volume.',
      lagging: 'Average time-to-fill for enterprise roles (target: <45 days), percentage of hires sourced via referral.',
    },
  },
  {
    id: 12,
    title: 'Time-to-Fill Reduction for Revenue-Carrying Roles',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Recruitment teams treat sales openings with the same lethargic 60-day SLA as administrative back-office roles, ignoring the fact that every single day a sales desk sits empty represents ₹40,000 in lost revenue.',
    impactFormula:
      'Daily Revenue Bleed = Total Sales Hires per Year × Days Saved in Hiring × (Average Annual Quota ÷ 365).',
    workedExampleINR:
      'For 60 sales hires/year carrying ₹1.2 Cr average annual quota (₹32,876/day per rep): Compressing time-to-fill from 60 days to 35 days (25 days saved per role): 60 hires × 25 days × ₹32,876 = ₹4.93 Crores in recovered revenue velocity.',
    workedExampleUSD:
      'Slashing 25 days from sales recruitment across 60 hires captures $590,000 USD in early pipeline generation.',
    annualRevenueImpactINR: 4.93,
    annualRevenueImpactUSD: 0.59,
    executionSteps: [
      'Create a specialized "Fast-Track Commercial Hiring SLA": CV screen within 24h, manager interview within 48h, final loop within 5 days.',
      'Establish pre-allocated calendar blocks where hiring managers and bar-raisers are locked in for sales candidate interviews weekly.',
      'Deploy automated WhatsApp interview scheduling and asynchronous video screening to eliminate candidate scheduling delays.',
      'Generate offer letters within 12 hours of final debrief completion with digital e-signatures.',
      'Report daily vacancy cost figures directly to the CRO in weekly executive revenue meetings.',
    ],
    realExample: {
      company: 'Swiggy',
      flag: '🇮🇳',
      badge: 'High-Velocity Commercial Hiring',
      narrative:
        'During rapid dark-store and merchant expansions, Swiggy instituted a 7-day "Fast-Track Hiring SLA" for regional merchant acquisition reps. Compressing time-to-fill from 45 days to 14 days enabled rapid merchant onboarding weeks ahead of rival platforms.',
    },
    boardroomSentence:
      '"Every empty sales seat bleeds ₹33,000 a day. Compressing our hiring cycle by 25 days across 60 hires recovers ₹4.9 Cr in active quota coverage without spending a single rupee more."',
    measurement: {
      leading: 'Stage-by-stage hiring turnaround hours, interview-to-offer turnaround time (target: <7 days).',
      lagging: 'Average time-to-fill (target: <35 days), vacancy revenue recovery %, offer acceptance rate %.',
    },
  },
  {
    id: 13,
    title: 'Onboarding Certification Gate — No Quota Until Product Mastery',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'Companies rush uncertified reps into territories on Day 15 to "hit the ground running." The reps stumble on basic customer questions, make false product promises, and burn through prime enterprise prospects who refuse to take follow-up calls.',
    impactFormula:
      'Burned Pipeline Salvage = Number of New Reps × Average Prime Accounts Burned × Deal Size × Conversion Rate.',
    workedExampleINR:
      'In a 200-rep sales org hiring 60 reps/year: An uncertified rep burns an average of 4 tier-1 accounts in their first 60 days due to incompetent discovery (240 burned accounts/year). At ₹15L avg deal size and 20% conversion probability, burned accounts represent ₹7.2 Crores in permanently destroyed pipeline. A strict Day-30 certification gate preserves this revenue.',
    workedExampleUSD:
      'Preventing 240 enterprise accounts from being burned by unready reps protects $860,000 USD in winnable ARR.',
    annualRevenueImpactINR: 7.2,
    annualRevenueImpactUSD: 0.86,
    executionSteps: [
      'Establish a strict organizational policy: no live territory account assignment until passing the 3-part certification gate.',
      'Gate 1: Written product architecture and pricing rubric exam (minimum 85% passing score required).',
      'Gate 2: Recorded 20-minute live discovery call simulation with a senior solutions engineer acting as a skeptical buyer.',
      'Gate 3: CRM hygiene and forecasting compliance walkthrough.',
      'Provide structured remedial coaching for candidates failing on attempt 1; if attempt 2 fails, execute immediate probation exit.',
    ],
    realExample: {
      company: 'Databricks',
      flag: '🇺🇸',
      badge: 'Technical Sales Rigor',
      narrative:
        'Databricks enforces an intense technical sales bootcamp where enterprise account executives must pass rigorous data architecture certifications before meeting enterprise clients. This technical credibility enables reps to engage directly with CTOs and dramatically elevates average deal size.',
    },
    boardroomSentence:
      '"Sending uncertified reps into meetings burns 240 prime enterprise accounts a year, vaporizing ₹7.2 Cr in pipeline. A Day-30 certification gate ensures no rep touches a buyer until they are ready to win."',
    measurement: {
      leading: 'First-time certification pass rate %, average simulation evaluation score, remedial coaching turnaround days.',
      lagging: 'Early account churn rate %, second-meeting conversion rate for new reps (target: >55%), 90-day win rate.',
    },
  },
  {
    id: 14,
    title: 'Cross-Sell & Upsell Skills Training (Attach Rate Improvement)',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'Sales reps behave as single-product order takers. They close the core product and never pitch adjacent modules (analytics, security, support tiers), leaving enterprise accounts under-penetrated and wide open to competitor displacement.',
    impactFormula:
      'Cross-Sell Revenue Expansion = Total Annual Deals Closed × Baseline Attach Rate % Lift × Multi-Product Contract Premium.',
    workedExampleINR:
      'The company closes 500 enterprise deals/year at ₹25L avg deal size. Current multi-product attach rate is only 15% (75 deals). A consultative cross-sell curriculum lifts attach rate by 10 percentage points to 25% (125 deals = 50 additional multi-product deals). At ₹10L incremental ARR per attached module, net revenue expands by ₹5 Crores.',
    workedExampleUSD:
      'Lifting product attach rate from 15% to 25% across 500 deals captures $600,000 USD in high-margin expansion ARR.',
    annualRevenueImpactINR: 5.0,
    annualRevenueImpactUSD: 0.6,
    executionSteps: [
      'Analyze historical customer usage telemetry to identify the 3 highest-synergy product pairings with the shortest sales cycles.',
      'Create "Commercial Attach Playbooks" showing reps how to uncover secondary departmental needs during initial discovery.',
      'Restructure compensation incentives to pay an extra 2% commission bump on any deal that includes 2 or more products.',
      'Run bi-weekly cross-sell masterclasses breaking down real multi-product enterprise win stories.',
      'Track module attach percentage on sales leaderboards alongside raw ARR bookings.',
    ],
    realExample: {
      company: 'Microsoft India',
      flag: '🇮🇳',
      badge: 'Cloud Suite Attach Strategy',
      narrative:
        'Microsoft trained its commercial enterprise sales force to attach Azure security, compliance, and Power Platform licenses onto core Microsoft 365 renewals. The resulting multi-solution attach lift expanded average contract value across Indian corporate accounts by over 30%.',
    },
    boardroomSentence:
      '"Our reps close one product and walk away, leaving ₹5 Cr on the table for competitors. A consultative cross-sell academy lifts our attach rate from 15% to 25% with zero extra marketing spend."',
    measurement: {
      leading: 'Multi-product discovery questions logged per call, attach quote frequency in CPQ system.',
      lagging: 'Average deal size, multi-product attach rate % (target: >25%), Net Revenue Retention (NRR) %.',
    },
  },
  {
    id: 15,
    title: 'Salesforce Specialization — Hunter vs. Farmer Role Design',
    category: 'Structure & Retention',
    revenueProblem:
      'Account executives are forced to do both new business prospecting (hunting) and existing client relationship management (farming). Reps naturally hide in comfortable existing accounts to renew easy business, neglecting net-new logo acquisition.',
    impactFormula:
      'Specialization Revenue Acceleration = Incremental New Logos Acquired × Average Deal Size + Retained Expansion ARR.',
    workedExampleINR:
      'In a 200-rep generalist sales team, reps spend only 20% of their time prospecting, generating 100 new logos/year (₹20 Cr). Splitting the team into 120 dedicated Hunters (focused 100% on new logos) and 80 dedicated Farmers (focused on expansion/renewals) boosts new logo acquisition by 40% (40 extra logos at ₹20L = ₹8 Cr) while lifting renewal rates by 3% (₹3 Cr). Total revenue expansion = ₹11 Crores.',
    workedExampleUSD:
      'Separating Hunters from Farmers accelerates new customer acquisition and expansion by $1.32M USD annually.',
    annualRevenueImpactINR: 11.0,
    annualRevenueImpactUSD: 1.32,
    executionSteps: [
      'Audit how reps currently spend their weekly hours (prospecting vs client firefighting vs administrative renewals).',
      'Assess existing reps on behavioral psychometrics: assign competitive, resilient reps to Hunting (AEs) and relationship-oriented, analytical reps to Farming (AMs).',
      'Create distinct comp plans: Hunters get heavy commission accelerators on new ARR; Farmers get rewarded on Net Retention Rate (NRR) and upsell margin.',
      'Establish clean CRM account handoff protocols at the 90-day post-sale mark with explicit customer success alignment.',
      'Review pod performance quarterly to balance headcount between hunting and expansion needs.',
    ],
    realExample: {
      company: 'ServiceNow',
      flag: '🇺🇸',
      badge: 'Enterprise Sales Specialization',
      narrative:
        'ServiceNow structured its sales engine into dedicated New Logo Hunters, Customer Expansion Executives, and specialized Solution Architects. This extreme specialization allowed reps to master their specific stage of the customer lifecycle, driving consistent 25%+ ARR growth.',
    },
    boardroomSentence:
      '"Asking reps to hunt and farm at the same time guarantees they hide in comfortable renewals. Specializing our 200 reps unlocks 40 extra new logos and ₹11 Cr in incremental ARR."',
    measurement: {
      leading: 'Outbound prospecting meetings per hunter, account touch frequency per farmer, handoff SLA compliance.',
      lagging: 'New customer logo acquisition count, Net Revenue Retention (target: >115%), revenue per hunter rep.',
    },
  },
  {
    id: 16,
    title: 'Sales Contest & Recognition Architecture (Short-Cycle Incentives)',
    category: 'Comp & Performance',
    revenueProblem:
      'Annual and quarterly quota targets feel impossibly distant in Month 1 and Month 2 of the quarter. Reps take their foot off the gas early in the quarter and engage in a frantic, sloppy end-of-quarter rush that leads to desperate discounting.',
    impactFormula:
      'Mid-Quarter Revenue Pull-Forward = Monthly Deal Volume Shift × Avoided Discounting Depth % × Total Pipeline.',
    workedExampleINR:
      'Across 200 reps, 65% of quarterly revenue closes in the final 10 days of the quarter under heavy 25% discounting pressure. Deploying short-cycle 14-day "Sprint Contests" in Month 1 and Month 2 (rewarding pipeline creation and early closes with luxury travel experiences and spot cash) pulls 25% of deals forward, reducing average discount from 25% to 15%. A 10% discount reduction on ₹30 Cr of deals saves ₹3 Crores in direct revenue.',
    workedExampleUSD:
      'Pulling deal closures into Month 1 and 2 avoids desperate quarter-end discounting, saving $360,000 USD in preserved deal margin.',
    annualRevenueImpactINR: 3.0,
    annualRevenueImpactUSD: 0.36,
    executionSteps: [
      'Analyze historical closed-deal distributions by day-of-quarter to prove the end-of-quarter discounting panic to leadership.',
      'Design targeted 2-week mini-sprints for Month 1 (e.g., "Discovery Master Sprint") and Month 2 (e.g., "Early Bird Close Bonus").',
      'Use experiential and immediate rewards (gadgets, luxury weekend retreats, instant peer recognition) rather than deferred pay.',
      'Display real-time, gamified sales leaderboards on office screens and Slack/Teams channels to fuel healthy competitive drive.',
      'Audit deal win margins during contest periods to verify that volume did not compromise pricing integrity.',
    ],
    realExample: {
      company: 'MakeMyTrip',
      flag: '🇮🇳',
      badge: 'Corporate Travel Sales Gamification',
      narrative:
        'MakeMyTrip deployed weekly gamified sales sprints for its corporate travel acquisition teams. By rewarding mid-month deal closures with immediate spot incentives, they smoothed out lumpy revenue cycles and reduced month-end discounting concessions by 18%.',
    },
    boardroomSentence:
      '"65% of our deals close in the last 10 days under desperate 25% discounts. Short-cycle sprint incentives pull ₹30 Cr of pipeline into Months 1 and 2, protecting ₹3 Cr in margin."',
    measurement: {
      leading: 'Month 1 and Month 2 deal close percentage, weekly pipeline creation rate, sprint participation %.',
      lagging: 'Average discount depth % across the quarter (target: <15%), quarterly revenue linearity index.',
    },
  },
  {
    id: 17,
    title: 'Legally Compliant Exit of Chronic Underperformers (Faster, Fairer)',
    category: 'Comp & Performance',
    revenueProblem:
      'Managers tolerate chronic non-performers for 12 to 18 months because they fear labor disputes, legal claims, or difficult conversations. These reps occupy prime territories, generate near-zero revenue, and depress team morale.',
    impactFormula:
      'Territory Opportunity Recovery = Underperforming Reps Exited × (Replacement Rep Expected Attainment − Underperformer Attainment) × Quota.',
    workedExampleINR:
      'In a 200-rep team, 15 chronic underperformers deliver only 20% of their ₹1.2 Cr quota (₹3.6 Cr total) for over a year. A legally compliant, compassionate, but rigorous 60-day PIP separates 12 unrecoverable reps and backfills them with benchmark performers hitting 75% quota (₹10.8 Cr). Net revenue unlocked from reclaimed territory = ₹7.2 Crores.',
    workedExampleUSD:
      'Backfilling 12 chronic underperformers with benchmark performers recovers $860,000 USD in dormant territory ARR.',
    annualRevenueImpactINR: 7.2,
    annualRevenueImpactUSD: 0.86,
    executionSteps: [
      'Calibrate quarterly sales performance objectively: define chronic non-performance as <40% quota attainment across 2 consecutive quarters.',
      'Draft legally compliant, transparent 60-day Performance Improvement Plans with explicit, weekly pipeline and activity milestones.',
      'Provide dedicated coaching and qualified lead support during the PIP period to ensure complete legal defensibility and good-faith fairness.',
      'If milestones are not met, execute dignified separations with standard severance, outplacement support, and full legal waivers.',
      'Accelerate backfill hiring so replacement reps are already interviewing in Day 45 of the PIP period.',
    ],
    realExample: {
      company: 'HCL Technologies',
      flag: '🇮🇳',
      badge: 'Operational Performance Governance',
      narrative:
        'HCL Technologies formalized an objective, data-backed PIP framework for global client-facing sales accounts. Establishing clear weekly pipeline review checkpoints ensured full labor law compliance while enabling the company to separate chronic low performers 6 months faster than industry averages.',
    },
    boardroomSentence:
      '"15 chronic non-performers are occupying ₹18 Cr in territory potential and delivering almost nothing. A rigorous 60-day PIP reclaims those territories and adds ₹7.2 Cr in productive revenue."',
    measurement: {
      leading: 'Average months to initiate PIP for non-performers (target: <30 days from Q2 close), PIP completion rate.',
      lagging: 'Territory recovery revenue %, time-to-backfill for separated roles, zero wrongful termination lawsuits.',
    },
  },
  {
    id: 18,
    title: 'Predictive Sales Hiring Analytics — Quota Attainment Forecasting',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Sales hiring is the highest-cost, highest-failure hiring in any company. Roughly half of new sales hires fail to hit quota — but the failure is discovered 9 months in, after the guarantee period, after the ramp investment, after the territory damage.',
    impactFormula:
      'Cost of a Failed Sales Hire = (Recruitment Cost) + (Ramp Cost) + (Lost Quota) + (Territory Damage) + (Severance).',
    workedExampleINR:
      'For a ₹12L CTC enterprise sales role: recruiting ₹3.5L + ramp/salary ₹9L + lost quota ₹90L + pipeline disruption + severance = ₹1.05 Cr+ per failed hire. At 40% failure on 60 hires/year (24 failed hires): total organizational drag = ₹25.2 Crores annually. Predictive candidate testing cuts failures to 20%, saving ₹12.6 Crores.',
    workedExampleUSD:
      'Cutting sales mis-hires from 40% to 20% on 60 annual hires prevents $1.51M USD in aggregate commercial drag.',
    annualRevenueImpactINR: 12.6,
    annualRevenueImpactUSD: 1.51,
    executionSteps: [
      'Build a regression database: compile interview scores, psychometric attributes, previous company background, and actual 12-month quota results for 100 historical hires.',
      'Identify the top 3 statistically significant predictors of high sales attainment (e.g., resilience score, structured role-play discovery depth, cognitive adaptability).',
      'Deprecate non-predictive criteria: eliminate resume pedigree, prestige college degrees, and unstructured "culture fit" impressions.',
      'Implement a validated pre-hire sales assessment tool tailored to your enterprise deal complexity.',
      'Track predictive model accuracy annually and update scoring algorithms based on real sales attainment outcomes.',
    ],
    realExample: {
      company: 'Google',
      flag: '🇺🇸',
      badge: 'Predictive People Analytics',
      narrative:
        'Google’s People Analytics team proved through statistical analysis that years of experience and university prestige had zero correlation with sales quota attainment. They replaced traditional screening with structured cognitive assessments and work-sample simulations, dramatically elevating enterprise cloud sales productivity.',
    },
    boardroomSentence:
      '"Our sales mis-hire rate is 40%, costing ₹25 Cr a year in lost territory potential. Predictive role-plays and data-driven scoring cut that failure rate in half, saving ₹12.6 Cr."',
    measurement: {
      leading: 'Candidate predictive assessment score vs interview rating correlation, percentage of hires meeting pre-hire threshold.',
      lagging: 'First-year quota attainment % (target: >75%), 12-month sales failure rate %, cost per successful hire.',
    },
  },
  {
    id: 19,
    title: 'Presales / Deal-Desk Talent Alignment',
    category: 'Structure & Retention',
    revenueProblem:
      'Account executives do not close complex deals alone; they rely on Solution Architects and Presales Engineers. Presales teams are understaffed and misaligned, creating a 3-week bottleneck for RFP responses and technical demos that delays ₹20 Cr in deal pipeline.',
    impactFormula:
      'Deal Acceleration Value = Delayed Pipeline Value × (Shortened Sales Cycle Days ÷ 365) × Annual Cost of Capital.',
    workedExampleINR:
      'In a 200-rep sales org, ₹60 Crores in qualified enterprise deals stalls in technical evaluation because the presales ratio is 1:8 (industry benchmark is 1:3). Expanding presales headcount by 10 specialist architects compresses technical evaluation cycle time by 21 days across 120 deals. The accelerated deal velocity unlocks ₹5.4 Crores in earlier ARR recognition and prevents 15 competitor walkaways worth ₹4.5 Crores. Total net value = ₹9.9 Crores.',
    workedExampleUSD:
      'Optimizing presales ratios compresses enterprise technical proof cycles, capturing $1.19M USD in accelerated bookings.',
    annualRevenueImpactINR: 9.9,
    annualRevenueImpactUSD: 1.19,
    executionSteps: [
      'Measure the current Presales-to-AE ratio across all business segments against industry benchmarks (typically 1:3 for enterprise tech).',
      'Audit deal velocity telemetry to identify where enterprise proposals stall (e.g., RFP completion, custom proof-of-concept creation).',
      'Create a dedicated compensation incentive for presales engineers tied to deal win-rate and solution margin, not just technical activity.',
      'Institute a "Deal Desk Triage Protocol": fast-track tier-1 strategic opportunities with dedicated presales pods within 24 hours.',
      'Build reusable modular demo environments and RFP response repositories to cut repetitive presales engineering overhead.',
    ],
    realExample: {
      company: 'Infosys',
      flag: '🇮🇳',
      badge: 'Strategic Deal-Desk Engineering',
      narrative:
        'Infosys established dedicated "Mega-Deal Solution Hubs" pairing senior commercial AEs with elite technical solution architects and pricing analysts. This specialized deal architecture lifted large-deal ($50M+) win rates by 19% across US and European markets.',
    },
    boardroomSentence:
      '"Our deals are stalling for 3 weeks because our presales architects are outnumbered 8 to 1. Fixing the ratio accelerates ₹60 Cr in pipeline and prevents ₹4.5 Cr in competitor walkaways."',
    measurement: {
      leading: 'RFP response turnaround time (days), technical demo latency (target: <48 hours), Presales-to-AE ratio.',
      lagging: 'Technical evaluation stage win-rate % (target: >45%), sales cycle length (days), deal margin %.',
    },
  },
  {
    id: 20,
    title: 'Customer Success Hiring & Retention (Churn Reduction as Revenue)',
    category: 'Structure & Retention',
    revenueProblem:
      'Leadership treats Customer Success as low-cost support rather than commercial revenue protectors. CS managers are paid flat salaries with zero expansion incentives, resulting in 28% CS attrition and an 18% gross customer churn rate.',
    impactFormula:
      'Retained ARR = Total Annual Recurring Revenue × Churn Reduction % achieved by High-Caliber CS Talent.',
    workedExampleINR:
      'On a ₹100 Crores recurring ARR base, an 18% churn rate bleeds ₹18 Crores annually. Professionalizing the CS organization (hiring commercially savvy CSMs, instituting quarterly health-score metrics, and paying retention bonuses) reduces gross churn by 4 percentage points (to 14%). Retaining 4% of ARR protects ₹4 Crores in revenue every single year with near-100% gross margin.',
    workedExampleUSD:
      'Cutting customer churn from 18% to 14% on a $12M ARR base protects $480,000 USD in pure gross profit.',
    annualRevenueImpactINR: 4.0,
    annualRevenueImpactUSD: 0.48,
    executionSteps: [
      'Redesign the CSM job description: transition from passive ticketing agents to proactive, commercially fluent client partners.',
      'Hire CSMs with consultative account management backgrounds who can read customer product usage data and spot risk early.',
      'Restructure CS compensation: introduce quarterly bonuses directly tied to Gross Retention Rate (GRR) and Net Retention Rate (NRR).',
      'Implement an automated "Customer Churn Risk Diagnostic" flagging accounts with falling login frequencies or unworked tickets.',
      'Conduct monthly executive reviews of the top 20 at-risk enterprise accounts with the CEO and Head of Customer Success.',
    ],
    realExample: {
      company: 'Gainsight',
      flag: '🇺🇸',
      badge: 'Customer Success Standard',
      narrative:
        'Gainsight proved that positioning Customer Success as an offensive revenue function with variable compensation tied to NRR transforms enterprise retention. Companies adopting proactive CS methodologies consistently report 300 to 500 basis points higher net revenue retention.',
    },
    boardroomSentence:
      '"Churning 18% of our customers bleeds ₹18 Cr a year. Professionalizing our Customer Success team cuts churn by 4%, adding ₹4 Cr directly to EBITDA with zero customer acquisition cost."',
    measurement: {
      leading: 'Customer health score distribution %, 90-day onboarding completion rate %, proactive executive check-in cadence.',
      lagging: 'Gross Revenue Retention (GRR) % (target: >90%), Net Revenue Retention (NRR) % (target: >110%), CSM retention %.',
    },
  },
  {
    id: 21,
    title: 'Channel & Partner Enablement Training',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'Companies sign up 100 system integrators and reseller partners, but 90% of them never sell a single deal. The partners sell whatever is easiest because they lack the technical capability, collateral, or motivation to pitch your solution.',
    impactFormula:
      'Partner Revenue Lift = Number of Inactive Partners Activated × Average Partner Deal Volume × Average Commission Margin.',
    workedExampleINR:
      'Out of 120 registered partners, only 15 are active. Building a structured "Certified Partner Enablement Track" with online self-paced certification, deal registration protection, and joint co-selling activates 25 dormant partners. If each newly active partner closes just 2 deals/year at ₹10L ARR (50 deals): net revenue generated through indirect channel = ₹5 Crores.',
    workedExampleUSD:
      'Activating 25 dormant reseller partners generates $600,000 USD in indirect software ARR.',
    annualRevenueImpactINR: 5.0,
    annualRevenueImpactUSD: 0.6,
    executionSteps: [
      'Audit the entire channel partner directory to identify why dormant partners failed to register opportunities.',
      'Build a lightweight, gamified digital certification portal allowing partner reps to certify on your product in under 3 hours.',
      'Deploy a "Deal Registration Lock": guarantee partner margin protection for 6 months on any qualified lead they originate.',
      'Assign dedicated Partner Account Managers (PAMs) who co-pitch the first 3 enterprise deals with partner sales teams.',
      'Host an annual "Partner Excellence Summit" recognizing top-billing regional resellers with executive awards and co-marketing funds.',
    ],
    realExample: {
      company: 'Cisco India',
      flag: '🇮🇳',
      badge: 'Channel Ecosystem Supremacy',
      narrative:
        'Cisco generates over 85% of its global enterprise revenue through certified channel partners. Their multi-tiered partner certification architecture ensures that third-party resellers possess the exact same engineering and consultative sales capabilities as direct Cisco employees.',
    },
    boardroomSentence:
      '"We have 105 channel partners generating zero revenue because we never taught them how to sell our product. Activating just 25 partners brings in ₹5 Cr in high-margin indirect ARR."',
    measurement: {
      leading: 'Partner reps completed certification count, partner-originated deal registrations per month.',
      lagging: 'Total indirect partner revenue, partner win rate %, percentage of active partners in tier-1 network.',
    },
  },
  {
    id: 22,
    title: 'Regional & Multi-Lingual Sales Talent for New Market Entry',
    category: 'Hiring & Ramp',
    revenueProblem:
      'Companies expand into regional markets (e.g., Southeast Asia, Middle East, or Tier-2/3 Indian states) using centralized English-speaking reps from headquarters. Conversion rates stall at 8% because reps lack cultural nuances, regional dialect fluency, and local buyer empathy.',
    impactFormula:
      'Regional Conversion Lift = Regional Deal Pipeline × (Localized Win Rate % − Centralized Win Rate %) × Deal Value.',
    workedExampleINR:
      'In a ₹40 Crores new regional expansion pipeline, centralized headquarters reps convert only 8% (₹3.2 Cr). Hiring 10 localized native-speaking sales reps with regional market networks lifts conversion rate to 20% (₹8.0 Cr). Net revenue acceleration = ₹4.8 Crores.',
    workedExampleUSD:
      'Localizing commercial sales talent in new geographic markets lifts conversion to unlock $580,000 USD in international ARR.',
    annualRevenueImpactINR: 4.8,
    annualRevenueImpactUSD: 0.58,
    executionSteps: [
      'Map your target market’s buyer demographic: identify language, relationship, and compliance nuances.',
      'Source sales talent locally in-market rather than attempting remote centralized selling from headquarters.',
      'Structure local market compensation packages aligned to local purchasing power parity and competitive sales benchmarks.',
      'Provide headquarters product onboarding while preserving local commercial pitch autonomy.',
      'Evaluate regional customer satisfaction and account expansion velocity against centralized benchmark territories.',
    ],
    realExample: {
      company: 'Emirates Telecommunications (e&)',
      flag: '🇦🇪',
      badge: 'Multilingual Commercial Force',
      narrative:
        'e& restructured enterprise commercial sales into multi-lingual client pods speaking Arabic, Hindi, Tagalog, and English. Matching account executives to the native linguistic and cultural background of regional business owners lifted enterprise SMB contract closure rates by 34%.',
    },
    boardroomSentence:
      '"Attempting to close regional buyers with centralized headquarters reps gives us an 8% win rate. Hiring native commercial talent lifts conversion to 20%, generating an extra ₹4.8 Cr in expansion revenue."',
    measurement: {
      leading: 'Regional inbound lead contact rate, local language demo completion %, localized territory pipeline creation.',
      lagging: 'Regional market win rate % (target: >20%), regional revenue contribution to total ARR, time-to-first-deal in new markets.',
    },
  },
  {
    id: 23,
    title: 'Flexible / Gig Sales Capacity for Peak Seasons',
    category: 'Structure & Retention',
    revenueProblem:
      'Enterprise businesses experience severe seasonal demand spikes (e.g., Q4 fiscal year-end or Diwali festival retail rush). Maintaining full-time headcount year-round creates heavy fixed payroll drag, while failing to scale leaves millions in peak pipeline unharvested.',
    impactFormula:
      'Peak Seasonal Revenue Capture = Seasonal Surge Leads × Conversion Rate % × Average Order Value − Flexible Labor Cost.',
    workedExampleINR:
      'During a 90-day peak enterprise purchasing cycle, inbound leads surge by 300% (2,000 qualified seasonal leads). Core staff can only process 800 leads, abandoning 1,200 leads. Deploying a flexible on-demand sales squad of 20 pre-trained contractor BDRs captures and converts 10% of the surge leads (120 deals at ₹5L = ₹6.0 Cr). After paying ₹70 Lakhs in flexible contractor commissions, net revenue gain = ₹5.3 Crores.',
    workedExampleUSD:
      'Deploying seasonal on-demand sales capacity captures $640,000 USD in surge demand while keeping fixed payroll lean.',
    annualRevenueImpactINR: 5.3,
    annualRevenueImpactUSD: 0.64,
    executionSteps: [
      'Analyze historical sales seasonality curves across the past 3 years to forecast exact lead surge timing and volume.',
      'Establish a partnership with specialized BDR talent marketplaces to maintain a pre-vetted bench of on-demand sales contractors.',
      'Build a plug-and-play 5-day digital onboarding module enabling flexible reps to handle qualification and outbound scheduling rapidly.',
      'Structure pay purely on qualified meeting generation and closed deal commissions with minimal fixed retainer.',
      'Off-board contractor pods seamlessly post-season without severance, maintaining a lean permanent fixed cost structure.',
    ],
    realExample: {
      company: 'Flipkart',
      flag: '🇮🇳',
      badge: 'Big Billion Days Commercial Surge',
      narrative:
        'Ahead of its annual Big Billion Days festival, Flipkart deploys thousands of flexible commercial sales and merchant onboarding contractors. This flexible workforce onboards tens of thousands of regional sellers within 60 days, unlocking massive GMV without inflating permanent corporate overhead.',
    },
    boardroomSentence:
      '"We abandon 1,200 surge leads every Q4 because our fixed sales force is capped. Deploying a flexible 20-rep contractor squad captures ₹6 Cr in seasonal revenue for just ₹70 Lakhs in commission."',
    measurement: {
      leading: 'Seasonal lead contact rate % within 1 hour, contractor qualification pass rate %, flexible onboarding velocity.',
      lagging: 'Peak seasonal revenue captured, revenue per flexible sales rep, fixed-to-variable labor cost ratio.',
    },
  },
  {
    id: 24,
    title: 'Sales Leader Succession to Prevent Revenue Vacuum',
    category: 'Structure & Retention',
    revenueProblem:
      'When an executive Sales VP or Chief Commercial Officer resigns without an identified successor, sales operations freeze for 6 months. Territory reorganizations stall, strategic deals lose executive sponsorship, and competitor headhunters poach 20% of the team.',
    impactFormula:
      'Revenue Vacuum Cost = (Months of Executive Vacancy ÷ 12) × Total Sales Organization Revenue × Disruption Penalty %.',
    workedExampleINR:
      'In a ₹200 Crores sales organization, losing the VP of Sales with no ready successor leads to a 5-month leadership vacuum. Deal momentum drops by 10% due to frozen approvals and lost enterprise sponsorship (₹200 Cr × 5/12 × 10% = ₹8.33 Cr lost revenue). A formal succession slate with a ready-now internal successor eliminates the vacuum and protects ₹8.33 Crores.',
    workedExampleUSD:
      'Eliminating a 5-month commercial executive vacancy preserves $1.0M USD in enterprise deal momentum.',
    annualRevenueImpactINR: 8.33,
    annualRevenueImpactUSD: 1.0,
    executionSteps: [
      'Identify the top 2 internal Senior Sales Directors with high potential to step into the VP of Sales role within 12–18 months.',
      'Provide succession candidates with high-visibility board exposure and direct involvement in annual quota and territory planning.',
      'Pair succession candidates with external executive coaches to hone executive presence and investor relations acumen.',
      'Rotate succession candidates across international or diverse commercial verticals to round out operational blindspots.',
      'Maintain an updated Emergency Succession Plan reviewed bi-annually with the CEO and Board Nomination Committee.',
    ],
    realExample: {
      company: 'Maruti Suzuki',
      flag: '🇮🇳',
      badge: 'Institutional Succession Discipline',
      narrative:
        'Maruti Suzuki maintains deep succession pipelines across all regional commercial and dealer sales leadership positions. Executive transitions occur seamlessly from within the ranks, preventing dealer network disruptions and maintaining undisputed market share supremacy.',
    },
    boardroomSentence:
      '"Losing our Sales VP with no successor freezes our pipeline for 5 months, costing ₹8.3 Cr in stalled deals and team attrition. Our succession plan guarantees zero operational downtime on Day 1."',
    measurement: {
      leading: 'Succession readiness index (target: 2 ready candidates per tier-1 sales executive), development plan completion %.',
      lagging: 'Executive vacancy duration (days), revenue retention during leadership transitions %, team attrition post-transition.',
    },
  },
  {
    id: 25,
    title: 'Learning ROI Measurement on Sales Training (Win-Rate Lift Tied to ₹)',
    category: 'Enablement & Pipeline',
    revenueProblem:
      'HR runs generic "sales communication" training workshops that cost millions, but cannot prove a single rupee of commercial revenue return to the CFO. When budget cuts hit, sales training is the first item slashed.',
    impactFormula:
      'Training Financial ROI = (Win-Rate Lift % on Trained Cohort − Control Cohort) × Pipeline Closed − Total Training Investment.',
    workedExampleINR:
      'Deploying an advanced consultative enterprise negotiation program for 100 reps with a rigorous A/B control group (100 trained vs 100 untrained). The trained cohort increases competitive deal win rate from 24% to 29% (a 5% lift) over the following 6 months on ₹60 Cr of pipeline, generating ₹3 Crores in incremental revenue. Total training program cost was ₹30 Lakhs. Net profit return = ₹2.7 Crores (900% ROI).',
    workedExampleUSD:
      'A 5% win-rate lift on a $7M pipeline cohort delivers $350,000 USD in incremental bookings on a $36,000 training spend.',
    annualRevenueImpactINR: 3.0,
    annualRevenueImpactUSD: 0.36,
    executionSteps: [
      'Stop running generic attendance-based training; implement the Phillips ROI Methodology (measuring Level 4 Business Impact and Level 5 Financial ROI).',
      'Establish a randomized control group (Cohort A trained vs Cohort B untrained) across identical territory TAMs.',
      'Track concrete CRM behaviors: stage progression velocity, discount depth, and closed-won win rates.',
      'Calculate the exact incremental revenue generated by the trained cohort compared to the control baseline.',
      'Present the audited ROI financial model directly to the CFO to secure permanent, scaled enablement funding.',
    ],
    realExample: {
      company: 'IBM',
      flag: '🇺🇸',
      badge: 'Phillips ROI Framework Pioneer',
      narrative:
        'IBM evaluated its global enterprise consultative sales curriculum using statistical control groups. They demonstrated that for every $1 invested in consultative value-selling training, sales teams delivered $353 in incremental deal revenue, cementing L&D as a board-level profit center.',
    },
    boardroomSentence:
      '"Our negotiation academy delivered a 5% win-rate lift on ₹60 Cr of pipeline, generating ₹3 Cr in net new revenue on a ₹30 Lakh investment. That is an audited 900% ROI."',
    measurement: {
      leading: 'Knowledge retention test scores at 30/60 days, behavioral adherence telemetry in CRM sales stages.',
      lagging: 'Win-rate lift delta vs control group (target: >4%), average deal size expansion, audited training ROI %.',
    },
  },
];

// -------------------------------------------------------------
// SECTION 5: THE SCIENCE OF HIRING DATA & BENCHMARKS
// -------------------------------------------------------------

export interface SelectionValidityStudy {
  method: string;
  validityCoefficient: number; // 0.0 to 1.0 (Schmidt & Hunter 1998)
  description: string;
  practicalInsight: string;
  badge: 'Highest Validity' | 'High Validity' | 'Moderate' | 'Weak' | 'Very Weak';
}

export const schmidtHunterResearch: SelectionValidityStudy[] = [
  {
    method: 'Work Sample Tests (Live Simulations / Role-Plays)',
    validityCoefficient: 0.54,
    description: 'Hands-on demonstration of actual job deliverables scored against standardized behavioral rubrics.',
    practicalInsight: 'The gold standard. Having a sales rep do a live 20-min discovery call or an engineer refactor code is the single strongest predictor of workplace performance.',
    badge: 'Highest Validity',
  },
  {
    method: 'Structured Interviews (Anchored Rubrics)',
    validityCoefficient: 0.51,
    description: 'Standardized questions derived from job analysis, identical scoring rubrics, and independent panel calibration.',
    practicalInsight: 'Triples the predictive power of casual chats by stripping away interviewer biases and evaluating concrete STAR evidence.',
    badge: 'High Validity',
  },
  {
    method: 'General Mental Ability (GMA / Cognitive Tests)',
    validityCoefficient: 0.51,
    description: 'Assessment of problem-solving speed, logic, and abstract reasoning.',
    practicalInsight: 'Exceptionally high predictor across medium and high-complexity knowledge roles; measures how fast someone masters new technical domains.',
    badge: 'High Validity',
  },
  {
    method: 'Unstructured Interviews (Casual "Chat")',
    validityCoefficient: 0.38,
    description: 'Free-form conversations driven by gut feel, shared interests, and conversational rapport.',
    practicalInsight: 'Measures charisma and sociability rather than job competence. Vulnerable to confirmation bias in the first 90 seconds.',
    badge: 'Weak',
  },
  {
    method: 'Years of Job Experience (Resume Screening)',
    validityCoefficient: 0.18,
    description: 'Filtering candidates by years on resume or pedigree of previous employers.',
    practicalInsight: 'Shockingly low validity. 10 years of experience often simply means 1 year of bad habits repeated 10 times.',
    badge: 'Very Weak',
  },
  {
    method: 'Reference Checks & Pedigree',
    validityCoefficient: 0.26,
    description: 'Superficial phone calls with candidate-provided references and college brand prestige.',
    practicalInsight: 'References are curated to only say positive things. Pedigree correlates with socioeconomic advantage, not daily grit.',
    badge: 'Weak',
  },
];

export interface RoleCompetencyPreset {
  id: string;
  roleTitle: string;
  targetCTCINR: number; // in Lakhs
  complexity: 'Low' | 'Medium' | 'High';
  dimensions: {
    name: string;
    weight: number; // percentage
    description: string;
    rubric1: string;
    rubric3: string;
    rubric5: string;
  }[];
  illustrativeCandidate: {
    candidateName: string;
    ratings: Record<number, number>; // dimension index -> rating (1-5)
    sixMonthActualOutcome: {
      performanceScore: number; // 1-5
      retentionStatus: 'Retained - High Performer' | 'Retained - Core' | 'Underperforming' | 'Exited / Washout';
      actualBusinessImpact: string;
    };
  };
}

export const qualityOfHirePresets: RoleCompetencyPreset[] = [
  {
    id: 'rsm',
    roleTitle: 'Regional Sales Manager (RSM) — Enterprise Tech',
    targetCTCINR: 35,
    complexity: 'High',
    dimensions: [
      {
        name: 'Consultative Discovery & Business Acumen',
        weight: 25,
        description: 'Ability to dissect client P&L, understand executive priorities, and quantify ROI.',
        rubric1: 'Pitches product features immediately; ignores customer business context.',
        rubric3: 'Asks standard qualification questions; understands basic customer pain points.',
        rubric5: 'Executes masterful CFO-level discovery; maps technical features directly to customer balance sheet EBITDA.',
      },
      {
        name: 'Pipeline Discipline & Forecasting Rigor',
        weight: 20,
        description: 'Meticulous CRM hygiene, objective stage gate qualification, and accurate predictability.',
        rubric1: 'Maintains zero CRM notes; relies on hope and end-of-quarter guesses.',
        rubric3: 'Updates CRM regularly; forecasts deal closures with ~65% accuracy.',
        rubric5: 'Ruthless pipeline hygiene; disqualifies bad deals early; forecasts within 5% accuracy every quarter.',
      },
      {
        name: 'Objection Handling & Commercial Resilience',
        weight: 20,
        description: 'Navigates procurement roadblocks, competitive FUD, and intense pricing negotiations.',
        rubric1: 'Discounts price immediately upon receiving pushback; crumbles under procurement pressure.',
        rubric3: 'Defends pricing with standard battlecards; escalates complex discounts to management.',
        rubric5: 'Re-anchors negotiations on business value and ROI; concessions are always traded for contract length.',
      },
      {
        name: 'Sales Coaching & Pod Leadership',
        weight: 15,
        description: 'Develops junior account executives into consistent quota-hitters.',
        rubric1: 'Takes over deals from reps instead of teaching; creates dependency and team turnover.',
        rubric3: 'Holds weekly 1-on-1s and provides constructive pipeline advice.',
        rubric5: 'Master coach; spends 40% of time in live joint discovery; runs structured deal autopsy sessions.',
      },
      {
        name: 'Executive Presence & Stakeholder Influence',
        weight: 10,
        description: 'Builds trusted advisor relationships with C-level client executives.',
        rubric1: 'Intimidated by C-suite executives; remains stuck speaking to middle management.',
        rubric3: 'Presents confidently to directors; comfortable leading steering committees.',
        rubric5: 'Operates as an executive peer to CEOs/CFOs; commands room attention and builds long-term board trust.',
      },
      {
        name: 'Culture & Ethical Non-Negotiables',
        weight: 10,
        description: 'Operates with absolute integrity, transparency, and team accountability.',
        rubric1: 'Makes unauthorized promises to close deals; blames market conditions for shortfalls.',
        rubric3: 'Adheres to company governance; acts transparently with teammates.',
        rubric5: 'Role model for organizational values; actively protects company reputation even at deal cost.',
      },
    ],
    illustrativeCandidate: {
      candidateName: 'Vikram Malhotra',
      ratings: { 0: 5, 1: 4, 2: 4, 3: 5, 4: 5, 5: 4 },
      sixMonthActualOutcome: {
        performanceScore: 4.8,
        retentionStatus: 'Retained - High Performer',
        actualBusinessImpact: 'Delivered 142% of H1 quota; rebuilt regional pipeline to ₹28 Cr; zero regretted rep departures.',
      },
    },
  },
  {
    id: 'lead_eng',
    roleTitle: 'Principal Software Architect — Cloud Platforms',
    targetCTCINR: 45,
    complexity: 'High',
    dimensions: [
      {
        name: 'System Architecture & Scalability',
        weight: 30,
        description: 'Designs distributed, fault-tolerant microservices handling millions of concurrent events.',
        rubric1: 'Builds tightly coupled monoliths; unaware of modern cloud design patterns.',
        rubric3: 'Designs scalable REST APIs and containerized cloud services with standard patterns.',
        rubric5: 'Master architect; designs self-healing, multi-region distributed systems with near-zero latency.',
      },
      {
        name: 'Technical Problem Solving (Work Sample)',
        weight: 25,
        description: 'Live coding and architecture refactoring scored on clean code and algorithmic depth.',
        rubric1: 'Fails to solve algorithmic bottlenecks; produces fragile, unmaintainable code.',
        rubric3: 'Writes clean, modular code with solid automated test coverage.',
        rubric5: 'Produces elegant, highly optimized code; instantly spots edge cases and concurrency locks.',
      },
      {
        name: 'Engineering Mentorship & Code Standards',
        weight: 15,
        description: 'Elevates engineering velocity across multiple scrum pods through rigorous code reviews.',
        rubric1: 'Writes condescending code reviews; hoards technical knowledge.',
        rubric3: 'Provides thorough PR feedback; mentors 1-2 junior engineers.',
        rubric5: 'Transforms team culture; authors company-wide RFCs; accelerates overall engineering velocity by 30%.',
      },
      {
        name: 'Commercial & Product Empathy',
        weight: 15,
        description: 'Connects technical architectural choices to customer user experience and AWS bill costs.',
        rubric1: 'Over-engineers theoretical solutions with zero regard for business deadlines or infrastructure cost.',
        rubric3: 'Balances technical purity with release roadmaps; keeps AWS spend within budget.',
        rubric5: 'Cuts infrastructure burn by 40% through intelligent caching; ships MVP prototypes in record speed.',
      },
      {
        name: 'Cross-Functional Collaboration',
        weight: 10,
        description: 'Communicates complex technical trade-offs clearly to non-technical Product & Sales leaders.',
        rubric1: 'Dismissive of non-technical stakeholders; creates siloed friction.',
        rubric3: 'Explains technical trade-offs effectively in product grooming sessions.',
        rubric5: 'Exceptional communicator; builds shared technical vision across Product, Design, and Sales.',
      },
      {
        name: 'Adaptability to Emerging Tech (AI/ML)',
        weight: 5,
        description: 'Proactively experiments with generative AI agents, LLM orchestration, and modern tooling.',
        rubric1: 'Resistant to new tooling; insists on legacy development frameworks.',
        rubric3: 'Learns new frameworks when assigned to projects.',
        rubric5: 'Pioneer; prototypes autonomous AI workflows that eliminate weeks of manual boilerplate coding.',
      },
    ],
    illustrativeCandidate: {
      candidateName: 'Priya Sundaram',
      ratings: { 0: 5, 1: 5, 2: 4, 3: 5, 4: 4, 5: 5 },
      sixMonthActualOutcome: {
        performanceScore: 4.9,
        retentionStatus: 'Retained - High Performer',
        actualBusinessImpact: 'Refactored core payment gateway reducing latency by 65%; shaved ₹42 Lakhs off monthly cloud hosting bill.',
      },
    },
  },
  {
    id: 'hrbp_lead',
    roleTitle: 'Strategic Human Resources Business Partner (HRBP)',
    targetCTCINR: 28,
    complexity: 'High',
    dimensions: [
      {
        name: 'Commercial & P&L Acumen',
        weight: 25,
        description: 'Fluency in unit economics, revenue levers, margin pressures, and workforce financial models.',
        rubric1: 'Speaks purely in HR jargon; unaware of business unit revenue or EBITDA metrics.',
        rubric3: 'Tracks labor budget variance and headcount targets comfortably.',
        rubric5: 'Acts as commercial co-pilot to VP; translates every people decision into ROI and EBITDA expansion.',
      },
      {
        name: 'Organizational Diagnosis & Talent Moats',
        weight: 20,
        description: 'Applies VRIO framework, Galbraith Star, and diagnostic analytics to solve root operational bottlenecks.',
        rubric1: 'Applies generic cookie-cutter templates to all team problems.',
        rubric3: 'Diagnoses retention trends and conducts standard exit analytics.',
        rubric5: 'Identifies organizational moats; restructures team spans and layers to unlock 20% productivity.',
      },
      {
        name: 'Executive Candor & Pushback',
        weight: 20,
        description: 'Courage to challenge high-billing executives when decisions destroy culture or create legal risk.',
        rubric1: 'Passive order-taker; bows to executive pressure immediately.',
        rubric3: 'Flags policy violations diplomatically to business leaders.',
        rubric5: 'Fearless and trusted; speaks truth to power with concrete financial models that change executive minds.',
      },
      {
        name: 'Change Architecture & Employee Relations',
        weight: 15,
        description: 'Orchestrates large-scale restructuring, M&A transitions, and complex compliance cases with zero leaks.',
        rubric1: 'Poor emotional regulation; mishandles confidential investigations.',
        rubric3: 'Executes standard change playbooks and closes ER grievances cleanly.',
        rubric5: 'Flawless execution of high-stakes restructurings; builds deep trust across union and executive ranks.',
      },
      {
        name: 'Data Storytelling & People Analytics',
        weight: 10,
        description: 'Converts raw HRIS data into compelling visual narratives that drive executive decisions.',
        rubric1: 'Dumps raw spreadsheets on leaders without synthesis.',
        rubric3: 'Presents clean charts and identifies high-level turnover trends.',
        rubric5: 'Commands boardroom with predictive retention regressions and talent density scorecards.',
      },
      {
        name: 'Talent Calibration & Succession Governance',
        weight: 10,
        description: 'Challenging managerial grade inflation and building robust, diverse succession slates.',
        rubric1: 'Accepts manager performance ratings without challenge.',
        rubric3: 'Facilitates 9-box calibration sessions effectively.',
        rubric5: 'Toughest calibrator in the room; defends organizational high-performance standards with objectivity.',
      },
    ],
    illustrativeCandidate: {
      candidateName: 'Aditya Sen',
      ratings: { 0: 4, 1: 5, 2: 5, 3: 4, 4: 4, 5: 4 },
      sixMonthActualOutcome: {
        performanceScore: 4.7,
        retentionStatus: 'Retained - High Performer',
        actualBusinessImpact: 'Diagnosed engineering burnout, restructured delivery pods, and saved ₹2.1 Cr in regretted developer attrition.',
      },
    },
  },
];

// Interactive Fit Diagnostic Presets
export interface FitDiagnosticScenario {
  id: string;
  employeeName: string;
  role: string;
  scores: {
    capability: number; // 1-5
    capacity: number; // 1-5
    values: number; // 1-5
    aspiration: number; // 1-5
  };
  context: string;
}

export const fitDiagnosticPresets: FitDiagnosticScenario[] = [
  {
    id: 'case1',
    employeeName: 'Rahul Verma',
    role: 'Staff Systems Engineer → Promoted to Engineering Manager',
    scores: { capability: 4, capacity: 2, values: 5, aspiration: 2 },
    context:
      'Rahul was an undisputed 10x backend coder. Promoted to manager 6 months ago, he spends his weekends coding because his team is falling behind, and his 1-on-1s feel like interrogations. He dreads performance reviews and misses architecture.',
  },
  {
    id: 'case2',
    employeeName: 'Sneha Kapur',
    role: 'Senior Enterprise Account Executive',
    scores: { capability: 5, capacity: 4, values: 2, aspiration: 5 },
    context:
      'Sneha is at 145% of quota and the top billing rep in the company. However, she belittles presales engineers on Slack, refuses to log CRM notes, and badmouths company product limitations to clients to protect her own personal reputation.',
  },
  {
    id: 'case3',
    employeeName: 'Arjun Nambiar',
    role: 'Operations Team Lead — Regional Hub',
    scores: { capability: 2, capacity: 5, values: 5, aspiration: 5 },
    context:
      'Arjun embodies company culture, works 12-hour days, and is beloved by his warehouse team. However, the company recently deployed automated automated robotic sortation; Arjun struggles with data diagnostics and inventory error rates have doubled under his watch.',
  },
];
