export interface FinancialImpact {
  title: string;
  metricExample: string;
  formula: string;
  cfoTip: string;
}

export interface LegalCompliance {
  actTitle: string;
  sections: string;
  keyRule: string;
  complianceCheck: string;
}

export interface ScenarioOption {
  key: 'A' | 'B' | 'C';
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ScenarioSimulation {
  dilemma: string;
  options: ScenarioOption[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface DayAcademyData {
  dayNumber: number;
  financialImpact: FinancialImpact;
  legalCompliance: LegalCompliance;
  scenarioSimulation: ScenarioSimulation;
  quizQuestions: QuizQuestion[];
}

export const academyData: Record<number, DayAcademyData> = {
  // =========================================================================
  // DAY 1
  // =========================================================================
  1: {
    dayNumber: 1,
    financialImpact: {
      title: 'Financial Cost of Misaligned HR OKRs',
      metricExample:
        'Hiring 20 unneeded or misaligned roles at ₹15L CTC wastes ₹3.0 Crore in annual payroll and recruitment agency fees with zero impact on revenue.',
      formula: 'Revenue per Employee (RPE) = Total Company Revenue ÷ Total FTE Count',
      cfoTip:
        'Frame your HR OKRs as margin protectors: "Our headcount plan is designed to increase Revenue per Employee from ₹22L to ₹28L by cutting non-revenue hiring by 30%."',
    },
    legalCompliance: {
      actTitle: 'Companies Act, 2013 & SEBI LODR Regulations',
      sections: 'Section 134(3)(q) of Companies Act 2013 & Regulation 34(2)(f) of SEBI LODR',
      keyRule:
        'Mandates Board Reports to disclose company policies on director appointments, key managerial personnel (KMP) remuneration, human resource development, and Business Responsibility & Sustainability Reporting (BRSR).',
      complianceCheck:
        'Ensure that workforce strategic priorities and human capital risk assessments align with disclosures in the statutory Director’s Report and BRSR ESG filings.',
    },
    scenarioSimulation: {
      dilemma:
        'Your BU Head says: "I don\'t care about HR OKRs or Dave Ulrich theories. Just fill my 20 open engineering positions immediately." What do you do?',
      options: [
        {
          key: 'A',
          text: 'Agree immediately and focus entirely on posting requisitions and screening resumes.',
          isCorrect: false,
          feedback:
            'Incorrect. You demote yourself to an administrative recruiter. When those 20 engineers fail to deliver the expected feature roadmap, the BU Head will hold HR responsible for poor hiring.',
        },
        {
          key: 'B',
          text: 'Refuse to hire until the BU Head sits down for a mandatory 3-hour OKR alignment workshop.',
          isCorrect: false,
          feedback:
            'Incorrect. Bureaucratic defiance burns bridges and creates the perception that HR blocks business velocity.',
        },
        {
          key: 'C',
          text: 'Show how unfilled positions impact their P&L delivery targets, then co-create OKRs linking hiring priorities directly to product launch milestones.',
          isCorrect: true,
          feedback:
            'Correct! You demonstrate commercial empathy by speaking the language of delivery deadlines and P&L impact, winning trust while maintaining strategic partnership.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'In the Dave Ulrich Model, which role focuses on aligning HR strategy with enterprise business strategy?',
        options: [
          { key: 'A', text: 'Administrative Expert' },
          { key: 'B', text: 'Employee Champion' },
          { key: 'C', text: 'Strategic Partner' },
          { key: 'D', text: 'Change Agent' },
        ],
        correctAnswer: 'C',
        explanation: 'Dave Ulrich defined the Strategic Partner as the archetype responsible for aligning HR systems directly with business goals.',
      },
      {
        id: 2,
        question: 'In the OKR framework, a Key Result (KR) must always be:',
        options: [
          { key: 'A', text: 'A list of administrative activities conducted' },
          { key: 'B', text: 'A quantifiable, measurable outcome' },
          { key: 'C', text: 'A general job description' },
          { key: 'D', text: 'An aspirational competency statement' },
        ],
        correctAnswer: 'B',
        explanation: 'Key Results must be quantitatively measurable outcomes (e.g., "Reduce ramp time from 45 to 30 days"), not mere effort or activity.',
      },
      {
        id: 3,
        question: 'What is the primary commercial difference between a traditional HR Manager and an HRBP?',
        options: [
          { key: 'A', text: 'The HRBP reports directly to the Board of Directors' },
          { key: 'B', text: 'The HRBP focuses proactively on business outcomes and P&L drivers' },
          { key: 'C', text: 'The HRBP handles monthly payroll and PF processing' },
          { key: 'D', text: 'There is no functional distinction' },
        ],
        correctAnswer: 'B',
        explanation: 'While traditional HR focuses on policy execution and employee transactions, an HRBP acts as an internal consultant driving business performance.',
      },
      {
        id: 4,
        question: 'Under Section 134 of the Companies Act 2013 and SEBI LODR, listed companies must disclose:',
        options: [
          { key: 'A', text: 'The names of all employees who quit during the year' },
          { key: 'B', text: 'Human resource policies, KMP remuneration, and BRSR workforce metrics in the Board Report' },
          { key: 'C', text: 'Internal employee relations email communications' },
          { key: 'D', text: 'Every employee’s monthly salary slip' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 134(3)(q) and SEBI BRSR require statutory reporting of executive remuneration ratios, human capital policies, and workforce diversity metrics.',
      },
      {
        id: 5,
        question: 'Which of the following is considered a BAD HR OKR?',
        options: [
          { key: 'A', text: 'Reduce engineering time-to-fill from 45 to 30 days' },
          { key: 'B', text: 'Conduct 100 training sessions for staff' },
          { key: 'C', text: 'Improve new hire 90-day retention from 82% to 94%' },
          { key: 'D', text: 'Reduce voluntary regretted attrition by 15%' },
        ],
        correctAnswer: 'B',
        explanation: '"Conduct 100 training sessions" is an activity/effort metric that provides zero evidence of improved employee skill or business performance.',
      },
    ],
  },

  // =========================================================================
  // DAY 2
  // =========================================================================
  2: {
    dayNumber: 2,
    financialImpact: {
      title: 'Cost of Over-Hiring vs. Under-Hiring',
      metricExample:
        'Hiring 10 extra software engineers at ₹12L CTC during demand spikes results in ₹1.2 Crore in sunk annual payroll plus severance costs when growth cools.',
      formula: 'Headcount Variance Cost = (Actual Headcount - Planned Headcount) × Average Annual CTC',
      cfoTip:
        'Present workforce capacity mathematically: "By deploying a 70% FTE and 30% contract model, we protect ₹80 Lakhs in fixed payroll risk during seasonal client ramp cycles."',
    },
    legalCompliance: {
      actTitle: 'Industrial Employment (Standing Orders) Act, 1946 & Contract Labour (R&A) Act, 1970',
      sections: 'Standing Orders Act (Workmen Classification) & Section 10 of Contract Labour (R&A) Act',
      keyRule:
        'Mandates precise classification of workmen into Permanent, Probationary, Badlis, Temporary, and Casual. Under Section 10 of CLRA, enterprises cannot deploy contract labour in core, perennial operational activities.',
      complianceCheck:
        'Audit your contingent and contractor ratios to ensure contract staff are not performing permanent sovereign core duties, avoiding statutory absorption claims in labour courts.',
    },
    scenarioSimulation: {
      dilemma:
        'Finance announces a strict company-wide hiring freeze due to market headwinds. However, your Business Unit has signed a ₹10 Crore client project starting in 60 days that requires 15 critical developers.',
      options: [
        {
          key: 'A',
          text: 'Accept the blanket freeze passively and inform the client that delivery will be delayed by 4 months.',
          isCorrect: false,
          feedback:
            'Incorrect. Passive capitulation damages client relationships and forfeits commercial revenue.',
        },
        {
          key: 'B',
          text: 'Proceed with lateral recruitment quietly without Finance approval and ask for budget forgiveness later.',
          isCorrect: false,
          feedback:
            'Incorrect. Unauthorized recruitment violates corporate fiscal governance and is a career-limiting maneuver.',
        },
        {
          key: 'C',
          text: 'Build a capacity model showing the ₹10 Crore revenue loss versus ₹45 Lakhs hiring cost, presenting Finance with a phased contractor/internal-transfer solution.',
          isCorrect: true,
          feedback:
            'Correct! CFOs approve investments when you demonstrate that the revenue unlocked heavily exceeds the labor cost, coupled with flexible contract options.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'In strategic workforce planning, what does the "Build-Buy-Borrow-Bot" framework evaluate?',
        options: [
          { key: 'A', text: 'Real estate and office construction decisions' },
          { key: 'B', text: 'Four strategic levers to bridge human capital skill and capacity gaps' },
          { key: 'C', text: 'IT hardware and laptop procurement methods' },
          { key: 'D', text: 'Annual marketing advertising strategies' },
        ],
        correctAnswer: 'B',
        explanation: 'Build-Buy-Borrow-Bot analyzes internal upskilling (Build), lateral hiring (Buy), contingent contracting (Borrow), and automation (Bot).',
      },
      {
        id: 2,
        question: 'If workload demand requires 50 FTEs and internal workforce supply accounts for 30 FTEs, what is the net hiring gap?',
        options: [
          { key: 'A', text: '80 FTEs' },
          { key: 'B', text: '20 FTEs' },
          { key: 'C', text: '50 FTEs' },
          { key: 'D', text: 'Cannot be calculated' },
        ],
        correctAnswer: 'B',
        explanation: 'Net Gap = Gross Demand (50) minus Supply (30) = 20 FTEs needed.',
      },
      {
        id: 3,
        question: 'Under the Contract Labour (Regulation and Abolition) Act 1970, deploying contract workers in core perennial roles:',
        options: [
          { key: 'A', text: 'Is unconditionally permitted in all states' },
          { key: 'B', text: 'Can lead to government prohibition and legal claims for permanent absorption' },
          { key: 'C', text: 'Only requires an email notification to the labour office' },
          { key: 'D', text: 'Carries zero legal or financial liability' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 10 of CLRA empowers the government to prohibit contract labour in perennial operations, exposing firms to permanent absorption claims.',
      },
      {
        id: 4,
        question: 'In the talent framework, what does the "Borrow" lever signify?',
        options: [
          { key: 'A', text: 'Poaching competitors’ employees unlawfully' },
          { key: 'B', text: 'Engaging specialized external contractors, consultants, or gig specialists' },
          { key: 'C', text: 'Taking personal loans from team members' },
          { key: 'D', text: 'Hiring unpaid interns' },
        ],
        correctAnswer: 'B',
        explanation: '"Borrowing" refers to agile non-permanent capacity such as specialized gig workers, consultants, and staff augmentation agencies.',
      },
      {
        id: 5,
        question: 'What is the primary financial risk of chronic over-hiring without capacity modeling?',
        options: [
          { key: 'A', text: 'High employee productivity' },
          { key: 'B', text: 'Inflated fixed operating costs resulting in future painful retrenchments' },
          { key: 'C', text: 'Increased brand equity' },
          { key: 'D', text: 'Immediate tax deductions' },
        ],
        correctAnswer: 'B',
        explanation: 'Over-hiring creates unsustainable payroll run rates that destroy operating margins during business downturns, triggering costly layoffs.',
      },
    ],
  },

  // =========================================================================
  // DAY 3
  // =========================================================================
  3: {
    dayNumber: 3,
    financialImpact: {
      title: 'Cost of Management Bloat & Delayering',
      metricExample:
        'Retaining 5 redundant managerial layers with narrow 1:3 spans at a ₹25L average CTC wastes ₹1.25 Crore in unnecessary supervisory compensation.',
      formula: 'Manager Cost Premium = (Manager Average CTC - IC Average CTC) × Number of Excess Managers',
      cfoTip:
        'Show structural savings: "Consolidating 1:3 spans into 1:8 squads will delayer 4 redundant manager positions, returning ₹60 Lakhs directly to operating EBITDA."',
    },
    legalCompliance: {
      actTitle: 'State Shops and Commercial Establishments Acts',
      sections: 'Provisions on Hours of Work, Overtime, and Managerial Exemptions',
      keyRule:
        'State Shops & Establishments Acts (e.g., Karnataka, Maharashtra, Delhi) exempt employees in supervisory or managerial capacities from standard overtime provisions, provided their job duties are genuinely managerial rather than operational clerical work.',
      complianceCheck:
        'Ensure managerial titles are not assigned superficially without actual supervisory authority, as labour authorities classify nominal managers doing routine tasks as non-exempt staff.',
    },
    scenarioSimulation: {
      dilemma:
        'A Vice President insists on maintaining 22 direct reports without adding team leads, stating: "I like being hands-on with everyone." Meanwhile, voluntary attrition on his team has climbed to 35% and projects are delayed.',
      options: [
        {
          key: 'A',
          text: 'Force a departmental restructure without his buy-in, sending out a company-wide announcement.',
          isCorrect: false,
          feedback:
            'Incorrect. Unilateral executive restructuring without stakeholder alignment creates resentment and leadership revolt.',
        },
        {
          key: 'B',
          text: 'Do nothing because he is a high-ranking Vice President and senior leaders shouldn’t be challenged.',
          isCorrect: false,
          feedback:
            'Incorrect. A 35% attrition rate costs millions in replacement burn and damages company reputation.',
        },
        {
          key: 'C',
          text: 'Show him team 1:1 frequency data, external 1:8 span benchmarks, and the ₹40 Lakh attrition replacement cost, proposing 2 high-potential Team Leads from his team.',
          isCorrect: true,
          feedback:
            'Correct! You present objective data showing that his 1:22 span is choking his calendar, while positioning the restructure as leadership development for his top stars.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the recommended benchmark span of control for high-performance knowledge workers?',
        options: [
          { key: 'A', text: '1:1 to 1:2' },
          { key: 'B', text: '1:7 to 1:8' },
          { key: 'C', text: '1:20 to 1:25' },
          { key: 'D', text: '1:40 to 1:50' },
        ],
        correctAnswer: 'B',
        explanation: 'Research demonstrates that 1:7 to 1:8 provides optimal balance between managerial coaching and team member autonomy.',
      },
      {
        id: 2,
        question: 'A "tall" organization structure is characterized by:',
        options: [
          { key: 'A', text: 'Few hierarchical layers and wide spans of control' },
          { key: 'B', text: 'Many hierarchical layers and narrow spans of control' },
          { key: 'C', text: 'Zero people managers' },
          { key: 'D', text: 'Only freelance contractor teams' },
        ],
        correctAnswer: 'B',
        explanation: 'Tall organizations have multiple intermediate management layers with narrow spans (< 1:4), creating communication distortion and high payroll cost.',
      },
      {
        id: 3,
        question: 'In organization design, what does "delayering" accomplish?',
        options: [
          { key: 'A', text: 'Adding intermediate managerial levels to slow down decisions' },
          { key: 'B', text: 'Removing redundant management layers to flatten the hierarchy and accelerate decisions' },
          { key: 'C', text: 'Extending probationary periods' },
          { key: 'D', text: 'Freezing promotions indefinitely' },
        ],
        correctAnswer: 'B',
        explanation: 'Delayering eliminates bureaucratic middle layers, empowering frontline squads and reducing managerial payroll overhead.',
      },
      {
        id: 4,
        question: 'Under State Shops & Establishments Acts in India, exempting employees from statutory overtime rules requires:',
        options: [
          { key: 'A', text: 'Simply stamping "Manager" on their job offer letter' },
          { key: 'B', text: 'Genuinely exercising managerial, supervisory, or administrative decision-making powers' },
          { key: 'C', text: 'Paying a salary in foreign currency' },
          { key: 'D', text: 'No statutory conditions exist' },
        ],
        correctAnswer: 'B',
        explanation: 'Courts hold that managerial exemptions depend on actual job duties and supervisory authority, not hollow title inflation.',
      },
      {
        id: 5,
        question: 'How do "Dual Career Ladders" benefit high-growth technical organizations?',
        options: [
          { key: 'A', text: 'They allow employees to hold two simultaneous full-time jobs' },
          { key: 'B', text: 'They enable senior technical contributors to earn executive compensation without becoming people managers' },
          { key: 'C', text: 'They replace performance appraisals with lottery draws' },
          { key: 'D', text: 'They mandate factory night-shift duties' },
        ],
        correctAnswer: 'B',
        explanation: 'Dual ladders provide parallel Individual Contributor (IC) and managerial tracks, preventing the tragedy of turning brilliant engineers into mediocre managers.',
      },
    ],
  },

  // =========================================================================
  // DAY 4
  // =========================================================================
  4: {
    dayNumber: 4,
    financialImpact: {
      title: 'Financial Exposure of Employee Relations Litigation',
      metricExample:
        'A single mishandled wrongful termination lawsuit in an Indian industrial tribunal costs ₹15L to ₹50L in back-wages, legal retainers, and management distraction.',
      formula: 'Legal Risk Exposure = Potential Settlement + Legal Fees + Lost Management Hours + Reputational Brand Damage',
      cfoTip:
        'Advise executive leadership: "Following progressive discipline and 60-day PIP protocols incurs zero incremental cost while eliminating a potential ₹35 Lakh litigation exposure."',
    },
    legalCompliance: {
      actTitle: 'Industrial Disputes Act, 1947 & Standing Orders Act',
      sections: 'Section 2(oo), Section 25F, and Section 33 of the Industrial Disputes Act 1947',
      keyRule:
        'Defines retrenchment and mandates 1 month notice (or pay in lieu) plus retrenchment compensation equal to 15 days average pay for every completed year of continuous service. Punitive discharge without a formal domestic inquiry violates natural justice.',
      complianceCheck:
        'Verify that all terminations for cause have documented Show-Cause Notices, inquiry officer findings, and proof that the employee was given an opportunity of personal hearing.',
    },
    scenarioSimulation: {
      dilemma:
        'A Senior Director demands the immediate termination of a junior developer who posted a venting comment on LinkedIn about company work hours, insisting: "Fire him before lunch for gross insubordination!"',
      options: [
        {
          key: 'A',
          text: 'Issue an immediate termination letter without notice to demonstrate managerial authority.',
          isCorrect: false,
          feedback:
            'Incorrect. Immediate firing without due inquiry violates Section 25F and Principles of Natural Justice, exposing the company to labor court reinstatement orders.',
        },
        {
          key: 'B',
          text: 'Ignore the post entirely and tell the Director that employees have unlimited free speech on social media.',
          isCorrect: false,
          feedback:
            'Incorrect. Employees must abide by corporate social media and confidentiality policies; dismissing concerns outright damages manager trust.',
        },
        {
          key: 'C',
          text: 'Open a formal ER case, examine the social media code of conduct, issue a Show-Cause Notice seeking explanation, and apply proportional progressive discipline.',
          isCorrect: true,
          feedback:
            'Correct! You uphold corporate governance, protect the firm from wrongful termination liabilities, and ensure proportional disciplinary justice.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Under Section 25F of the Industrial Disputes Act 1947, statutory retrenchment compensation is calculated as:',
        options: [
          { key: 'A', text: '1 month basic salary total' },
          { key: 'B', text: '15 days average pay for every completed year of continuous service' },
          { key: 'C', text: '3 months full CTC regardless of tenure' },
          { key: 'D', text: 'No compensation is statutorily mandated' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 25F(b) mandates 15 days average pay for every completed year of service (or part thereof exceeding 6 months).',
      },
      {
        id: 2,
        question: 'The foundational Principle of Natural Justice "Audi Alteram Partem" translates to:',
        options: [
          { key: 'A', text: 'No person shall be a judge in their own cause' },
          { key: 'B', text: 'Hear the other side and provide fair opportunity of defense before taking adverse action' },
          { key: 'C', text: 'Terminations must be approved by the High Court' },
          { key: 'D', text: 'All employee grievances are legally binding' },
        ],
        correctAnswer: 'B',
        explanation: 'Audi Alteram Partem ensures that no person is condemned unheard; an employee must receive a fair hearing and chance to present their defense.',
      },
      {
        id: 3,
        question: 'Which of the following is NOT a legitimate legal ground for disciplinary action?',
        options: [
          { key: 'A', text: 'Willful insubordination or disobedience of lawful orders' },
          { key: 'B', text: 'Theft, fraud, or dishonesty in connection with company business' },
          { key: 'C', text: 'Politely discussing salary or requesting an appraisal review' },
          { key: 'D', text: 'Sexual harassment at the workplace' },
        ],
        correctAnswer: 'C',
        explanation: 'Requesting compensation reviews or discussing pay is protected employee dialogue, not misconduct.',
      },
      {
        id: 4,
        question: 'A legally valid Show-Cause Notice / Charge Sheet in domestic inquiries must include:',
        options: [
          { key: 'A', text: 'The predetermined final penalty decision' },
          { key: 'B', text: 'Specific allegations, dates, times, and clear policies breached, with time to reply' },
          { key: 'C', text: 'Personal opinions of the complainant’s colleagues' },
          { key: 'D', text: 'Only a verbal summary over a phone call' },
        ],
        correctAnswer: 'B',
        explanation: 'A charge sheet must state unambiguous facts, specific dates, and policies breached to give the respondent a realistic opportunity to defend themselves.',
      },
      {
        id: 5,
        question: 'Under the POSH Act 2013, an Internal Complaints Committee (ICC) must conclude inquiries within:',
        options: [
          { key: 'A', text: '30 days' },
          { key: 'B', text: '60 days' },
          { key: 'C', text: '90 days' },
          { key: 'D', text: '180 days' },
        ],
        correctAnswer: 'C',
        explanation: 'Section 11(4) of the POSH Act requires the inquiry to be completed within a statutory maximum period of 90 days.',
      },
    ],
  },

  // =========================================================================
  // DAY 5
  // =========================================================================
  5: {
    dayNumber: 5,
    financialImpact: {
      title: 'Financial Value of Analytics & Cost of Inaction',
      metricExample:
        'A company with 1,000 employees and a 16% voluntary attrition rate loses 160 people. Reducing attrition to 11% saves 50 exits — preserving ₹4.0 Crore in replacement costs at ₹8L per employee.',
      formula: 'Cost of Inaction (COI) = (Current Attrition % - Target Attrition %) × Headcount × Replacement Cost (1.5× to 3× CTC)',
      cfoTip:
        'Pitch predictive analytics to Finance: "Investing ₹15 Lakhs in flight-risk predictive modeling will save ₹2.4 Crore in avoided lateral hiring fees this year."',
    },
    legalCompliance: {
      actTitle: 'Digital Personal Data Protection (DPDP) Act, 2023 & IT Act, 2000',
      sections: 'Section 4, 6 & 7 of DPDP Act 2023 and Section 43A of IT Act 2000',
      keyRule:
        'Classifies employee personal records as digital personal data. Employers (Data Fiduciaries) must process employee data solely for lawful employment purposes, obtain clear consent or specify legitimate uses, and maintain reasonable security safeguards.',
      complianceCheck:
        'Audit your HRIS and people analytics dashboards to ensure employee survey data, health records, and performance metrics are anonymized and protected by role-based access.',
    },
    scenarioSimulation: {
      dilemma:
        'The CHRO asks you to present HR’s strategic value to the Board of Directors at next week’s meeting. You have 5 slides and 10 minutes.',
      options: [
        {
          key: 'A',
          text: 'Fill the slides with activity metrics: 1,200 resumes screened, 84 job requisitions filled, and 12 team engagement pizza parties held.',
          isCorrect: false,
          feedback:
            'Incorrect. Board directors do not care about HR activity. Reporting effort without commercial results reinforces the stereotype of HR as an administrative cost center.',
        },
        {
          key: 'B',
          text: 'Focus on commercial P&L impact: how reducing engineering ramp time by 22 days accelerated ₹4 Crore in Q3 revenue, and lowering attrition saved ₹1.8 Crore.',
          isCorrect: true,
          feedback:
            'Correct! Boards care about capital efficiency, revenue velocity, and risk mitigation. Demonstrating financial ROI cements HR’s seat at the strategic table.',
        },
        {
          key: 'C',
          text: 'Spend the entire presentation on slides showing colorful word-clouds from the latest employee happiness survey.',
          isCorrect: false,
          feedback:
            'Incorrect. While sentiment is valuable, presenting qualitative word clouds without financial outcomes will make the Board view HR as disconnected from business reality.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What are the 4 levels of analytics maturity in progressive order?',
        options: [
          { key: 'A', text: 'Predictive, Prescriptive, Descriptive, Diagnostic' },
          { key: 'B', text: 'Descriptive, Diagnostic, Predictive, Prescriptive' },
          { key: 'C', text: 'Basic, Intermediate, Advanced, Master' },
          { key: 'D', text: 'Raw, Synthesized, Strategic, Financial' },
        ],
        correctAnswer: 'B',
        explanation: 'Analytics matures from Descriptive (what happened) to Diagnostic (why), Predictive (what will happen), and Prescriptive (how to optimize).',
      },
      {
        id: 2,
        question: 'What is the standard formula for Annualized Voluntary Attrition Rate?',
        options: [
          { key: 'A', text: 'Total Exits ÷ Total Applications' },
          { key: 'B', text: '(Voluntary Exits during period ÷ Average Headcount) × 100 × (12 ÷ Months in Period)' },
          { key: 'C', text: 'Total Hires ÷ Total Exits' },
          { key: 'D', text: 'Total Payroll ÷ Total Exits' },
        ],
        correctAnswer: 'B',
        explanation: 'Annualized attrition normalizes exits against average headcount and scales by the fraction of the year evaluated.',
      },
      {
        id: 3,
        question: 'Under India’s Digital Personal Data Protection (DPDP) Act 2023, employers processing employee analytics must:',
        options: [
          { key: 'A', text: 'Publish all employee appraisal ratings on public company websites' },
          { key: 'B', text: 'Process data strictly for specified employment purposes and maintain technical security controls' },
          { key: 'C', text: 'Delete all employee records at the end of every week' },
          { key: 'D', text: 'Sell employee demographic data to recruitment agencies' },
        ],
        correctAnswer: 'B',
        explanation: 'The DPDP Act 2023 enforces data minimization, security controls, and processing strictly for lawful employment purposes.',
      },
      {
        id: 4,
        question: 'What does "Regretted Attrition" represent in people analytics?',
        options: [
          { key: 'A', text: 'All employees who retire at the age of 60' },
          { key: 'B', text: 'High performers, high potentials, or critical role holders whose departure damages business continuity' },
          { key: 'C', text: 'Employees terminated for gross misconduct' },
          { key: 'D', text: 'Contractors whose project terms ended' },
        ],
        correctAnswer: 'B',
        explanation: 'Regretted attrition isolates the loss of employees the company actively wished to retain, distinguishing quality loss from healthy turnover.',
      },
      {
        id: 5,
        question: 'According to industry benchmarks, the total replacement cost of a departing knowledge worker typically ranges from:',
        options: [
          { key: 'A', text: '5% of annual CTC' },
          { key: 'B', text: '50% to 200% (1.5× to 2×) of their annual CTC' },
          { key: 'C', text: 'Exactly ₹10,000' },
          { key: 'D', text: 'Zero if hiring via campus' },
        ],
        correctAnswer: 'B',
        explanation: 'Replacement costs encompass agency fees, advertising, interview time, vacancy downtime, and the 90-day learning curve ramp of the new hire.',
      },
    ],
  },

  // =========================================================================
  // DAY 6
  // =========================================================================
  6: {
    dayNumber: 6,
    financialImpact: {
      title: 'Talent Acquisition Channel ROI & Cost per Hire',
      metricExample:
        'Hiring 40 engineers via search agencies at ₹3.5L per hire costs ₹1.4 Crore. Shifting 60% of hires to an employee referral program at ₹50K saves ₹72 Lakhs annually.',
      formula: 'Cost per Hire (CPH) = (Internal Recruitment Costs + External Sourcing Spend) ÷ Total Hires',
      cfoTip:
        'Tell the CFO: "By incentivizing internal referrals with ₹25,000 bonuses, we reduce our external recruitment agency spend from ₹1.2 Crore to ₹40 Lakhs."',
    },
    legalCompliance: {
      actTitle: 'Code on Wages, 2019 & Employment Exchanges Act, 1959',
      sections: 'Section 3 of Code on Wages 2019 (Non-discrimination) & Employment Exchanges Act 1959',
      keyRule:
        'Section 3 prohibits gender discrimination in matters of recruitment, hiring, and conditions of employment. The Employment Exchanges Act mandates notification of certain vacancies to local employment exchanges for designated establishments.',
      complianceCheck:
        'Review job postings and agency recruitment briefs to ensure zero gender-biased language, discriminatory age barriers, or unlawful wage differentials.',
    },
    scenarioSimulation: {
      dilemma:
        'Your external search agency supplies 80% of your tech hires but charges ₹3.5 Lakhs per placement. Your CFO mandates an immediate 50% cut in external recruitment fees.',
      options: [
        {
          key: 'A',
          text: 'Fire the search agency immediately this morning without any backup sourcing engine in place.',
          isCorrect: false,
          feedback:
            'Incorrect. Abruptly terminating your primary recruitment channel will cause engineering pipelines to collapse, halting business delivery.',
        },
        {
          key: 'B',
          text: 'Tell the BU Heads that hiring targets must be slashed by 50% because the CFO cut the recruitment budget.',
          isCorrect: false,
          feedback:
            'Incorrect. Passing the buck damages your credibility. An HRBP builds creative capability solutions rather than complaining about budget constraints.',
        },
        {
          key: 'C',
          text: 'Conduct a sourcing mix ROI analysis, launch an aggressive employee referral program, build direct sourcing capability, and systematically phase agency usage down to 25% over 6 months.',
          isCorrect: true,
          feedback:
            'Correct! You achieve the CFO’s cost reduction target while actively safeguarding pipeline volume and improving 1-year retention through referrals.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the mathematical formula for Cost per Hire (CPH)?',
        options: [
          { key: 'A', text: 'Total Payroll ÷ Total New Hires' },
          { key: 'B', text: '(Internal Recruitment Costs + External Sourcing Spend) ÷ Total Hires' },
          { key: 'C', text: 'Average CTC of New Hires × 10%' },
          { key: 'D', text: 'Candidate Sourcing Days × Recruiter Hourly Rate' },
        ],
        correctAnswer: 'B',
        explanation: 'CPH sums direct external vendor costs and internal recruitment overhead, dividing by total successful hires in the period.',
      },
      {
        id: 2,
        question: 'Under the Code on Wages 2019 (incorporating the Equal Remuneration Act), employers must ensure:',
        options: [
          { key: 'A', text: 'All job applicants receive a guaranteed offer' },
          { key: 'B', text: 'Zero discrimination on grounds of sex in recruitment and compensation for work of equal value' },
          { key: 'C', text: 'Recruitment is conducted exclusively through government portals' },
          { key: 'D', text: 'Only candidates with post-graduate degrees are hired' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 3 strictly prohibits gender discrimination in recruitment conditions and mandates equal wages for work of similar nature.',
      },
      {
        id: 3,
        question: 'Why are Employee Referrals consistently ranked as the highest-ROI sourcing channel?',
        options: [
          { key: 'A', text: 'They require zero candidate screening interviews' },
          { key: 'B', text: 'They deliver faster time-to-fill, significantly lower cost per hire, and higher 1-year retention' },
          { key: 'C', text: 'Referrals are legally exempt from probation periods' },
          { key: 'D', text: 'They have a 100% offer acceptance rate without exception' },
        ],
        correctAnswer: 'B',
        explanation: 'Peers refer individuals whose competence they vouch for; candidates receive an authentic cultural preview, resulting in superior retention and lower cost.',
      },
      {
        id: 4,
        question: 'How is "Quality of Hire" (QoH) evaluated downstream after a candidate joins?',
        options: [
          { key: 'A', text: 'By measuring the font size on their resume' },
          { key: 'B', text: 'Combining 6-month performance appraisal ratings, manager satisfaction scores, and retention status' },
          { key: 'C', text: 'By how quickly they complete Day 1 administrative paperwork' },
          { key: 'D', text: 'By their undergraduate degree GPA' },
        ],
        correctAnswer: 'B',
        explanation: 'Quality of Hire is validated downstream by evaluating actual on-the-job output, performance ratings, and 6-to-12-month retention.',
      },
      {
        id: 5,
        question: 'In major Indian tech corridors, what is the most effective tactic to combat post-offer renege rates during 60-90 day notice periods?',
        options: [
          { key: 'A', text: 'Threaten legal action if they don’t join' },
          { key: 'B', text: 'Structured pre-boarding engagement: executive welcome calls, buddy pairings, and project previews' },
          { key: 'C', text: 'Demanding their original passport before Day 1' },
          { key: 'D', text: 'Ignoring the candidate until the morning of Day 1' },
        ],
        correctAnswer: 'B',
        explanation: 'Continuous high-touch pre-boarding builds psychological commitment, combating counter-offers from competitors.',
      },
    ],
  },

  // =========================================================================
  // DAY 7
  // =========================================================================
  7: {
    dayNumber: 7,
    financialImpact: {
      title: 'Cost of Rating Inflation & Merit Budget Leakage',
      metricExample:
        'A 20% unjustified rating inflation on a ₹50 Crore corporate payroll leaks ₹50 Lakhs to ₹1.0 Crore in unwarranted increments to average performers, leaving zero funds for top stars.',
      formula: 'Merit Budget Leakage = (Inflated Rating % - Objective Benchmark %) × Total Payroll × Average Increment Delta',
      cfoTip:
        'Frame calibration to Finance: "Executive calibration safeguards our ₹4 Crore annual merit pool, ensuring our top 15% value creators receive 18% hikes while underperformers receive 0%."',
    },
    legalCompliance: {
      actTitle: 'Industrial Disputes Act, 1947 — Unfair Labour Practices',
      sections: 'Section 2(ra) read with the Fifth Schedule of Industrial Disputes Act',
      keyRule:
        'Prohibits unfair labour practices, including victimizing or discriminating against employees by deliberately depressing performance appraisals or transferring employees under the guise of performance evaluation.',
      complianceCheck:
        'Ensure calibration committees document objective evidence (KPI deliverables, project metrics) for all rating adjustments to withstand unfair labor practice challenges.',
    },
    scenarioSimulation: {
      dilemma:
        'During year-end calibration, Manager A proposes that 8 out of his 10 engineers receive "Exceeds Expectations" (5/5). Manager B, managing an identical software pod, rates 2 as "Exceeds", 6 as "Meets", and 2 as "Needs Improvement".',
      options: [
        {
          key: 'A',
          text: 'Take the mathematical average of both managers’ ratings without facilitating any discussion.',
          isCorrect: false,
          feedback:
            'Incorrect. Mathematical averaging rewards leniency bias and punishes rigorous leadership, destroying organizational trust.',
        },
        {
          key: 'B',
          text: 'Force both managers to conform strictly to a rigid bell curve by arbitrarily downgrading Manager A’s team.',
          isCorrect: false,
          feedback:
            'Incorrect. Arbitrarily slashing ratings without examining evidence demoralizes staff and feels tyrannical.',
        },
        {
          key: 'C',
          text: 'Facilitate a structured calibration dialogue: review concrete deliverable evidence against common rubrics, examine peer code reviews, and normalize cross-team standards.',
          isCorrect: true,
          feedback:
            'Correct! Calibration is an objective alignment meeting. By comparing evidence against shared standards, you eliminate leniency and strictness biases collaboratively.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the primary operational objective of a Performance Calibration session?',
        options: [
          { key: 'A', text: 'To ensure every employee receives the exact same salary hike' },
          { key: 'B', text: 'To eliminate manager biases, apply consistent standards, and ensure rating equity across teams' },
          { key: 'C', text: 'To reduce the total number of company employees by 10%' },
          { key: 'D', text: 'To rank employees based on physical attendance hours' },
        ],
        correctAnswer: 'B',
        explanation: 'Calibration neutralizes individual managerial leniency/strictness bias and establishes uniform criteria across similar job functions.',
      },
      {
        id: 2,
        question: 'Under Section 2(ra) and the Fifth Schedule of the Industrial Disputes Act 1947, manipulating appraisals to victimize employees constitutes:',
        options: [
          { key: 'A', text: 'An ordinary management prerogative' },
          { key: 'B', text: 'An Unfair Labour Practice punishable under statutory law' },
          { key: 'C', text: 'A minor administrative irregularity' },
          { key: 'D', text: 'A tax compliance violation' },
        ],
        correctAnswer: 'B',
        explanation: 'Arbitrary or retaliatory rating degradation is legally recognized as an unfair labour practice.',
      },
      {
        id: 3,
        question: 'What does "Recency Bias" in annual performance appraisals mean?',
        options: [
          { key: 'A', text: 'Rating recently hired employees higher than tenured staff' },
          { key: 'B', text: 'Overweighting events from the last 3-4 weeks while forgetting the previous 11 months of output' },
          { key: 'C', text: 'Appraising employees only on their college grades' },
          { key: 'D', text: 'Rating employees based on their latest resume updates' },
        ],
        correctAnswer: 'B',
        explanation: 'Recency bias occurs when managers disproportionately evaluate recent memories rather than full-year sustained performance.',
      },
      {
        id: 4,
        question: 'Why did leading modern enterprises replace rigid forced bell curves with guided distribution models?',
        options: [
          { key: 'A', text: 'Forced bell curves destroy collaboration, incentivize internal sabotage, and punish high-performing teams' },
          { key: 'B', text: 'Forced bell curves are illegal under the Indian Constitution' },
          { key: 'C', text: 'Bell curves can only be calculated on supercomputers' },
          { key: 'D', text: 'All employees in knowledge firms perform identically' },
        ],
        correctAnswer: 'A',
        explanation: 'Forced ranking forces managers to label capable contributors as failing, destroying psychological safety and teamwork.',
      },
      {
        id: 5,
        question: 'What is the financial danger of "Merit Budget Leakage" driven by unchecked rating inflation?',
        options: [
          { key: 'A', text: 'Lower corporate tax deductions' },
          { key: 'B', text: 'Diluting the merit pool so top performers receive negligible differentiation, driving them to quit' },
          { key: 'C', text: 'Increasing company share prices artificially' },
          { key: 'D', text: 'Forcing managers to work overtime' },
        ],
        correctAnswer: 'B',
        explanation: 'When everyone gets an inflated rating, available merit funds are spread thin, leaving no budget to reward and retain true top value creators.',
      },
    ],
  },

  // =========================================================================
  // DAY 8
  // =========================================================================
  8: {
    dayNumber: 8,
    financialImpact: {
      title: 'Cost of Pay Compression & Compa-Ratio Distortion',
      metricExample:
        'Pay compression that leaves 5 senior tenured engineers earning ₹24L while new lateral hires enter at ₹30L leads to their inevitable exit — costing ₹1.5 Crore in replacement overhead and lost domain knowledge.',
      formula: 'Pay Compression Ratio = New Lateral Hire Average CTC ÷ Tenured Peer Average CTC in Identical Grade',
      cfoTip:
        'Propose proactive equity adjustments: "Allocating a ₹30 Lakh equity remediation pool today prevents ₹1.2 Crore in flight-risk replacement costs across our core tech leads."',
    },
    legalCompliance: {
      actTitle: 'Code on Wages, 2019 — Definition of Wages (50% Basic Rule)',
      sections: 'Section 2(y) and Section 6 of Code on Wages, 2019',
      keyRule:
        'Section 2(y) establishes that excluded allowances (HRA, conveyance, bonus) must not exceed 50% of total remuneration. If allowances exceed 50%, the excess amount is deemed part of "wages", inflating statutory liabilities for Provident Fund (EPFO) and Gratuity.',
      complianceCheck:
        'Audit all salary structures to ensure Basic Pay is at least 50% of Gross Remuneration to prevent retrospective PF and Gratuity statutory penalties.',
    },
    scenarioSimulation: {
      dilemma:
        'A star backend engineer with 3 years of stellar ratings discovers that a newly hired junior engineer was recruited at ₹28 Lakhs CTC, while she earns ₹23 Lakhs due to historical 8% increments. She enters your office and threatens immediate resignation.',
      options: [
        {
          key: 'A',
          text: 'Immediately offer a verbal counter-offer to match the new hire’s salary without checking grade band parameters.',
          isCorrect: false,
          feedback:
            'Incorrect. Knee-jerk isolated salary matches create further internal anomalies and invite every other engineer to threaten resignation.',
        },
        {
          key: 'B',
          text: 'Tell her that salaries are confidential, market rates change, and she must wait for the annual appraisal cycle in 8 months.',
          isCorrect: false,
          feedback:
            'Incorrect. Dismissing her legitimate grievance guarantees she will sign with a competitor within 14 days, taking core architecture knowledge with her.',
        },
        {
          key: 'C',
          text: 'Conduct an urgent Compa-Ratio audit across the engineering cohort, quantify the compression gap, and present an off-cycle market correction proposal to the Remuneration Committee.',
          isCorrect: true,
          feedback:
            'Correct! You address the root systemic problem, maintain organizational pay equity, and retain a vital corporate asset through governance.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What does a Compa-Ratio of 0.88 indicate about an employee’s compensation?',
        options: [
          { key: 'A', text: 'The employee is overpaid by 12% above market midpoint' },
          { key: 'B', text: 'The employee is paid 12% below the market midpoint (P50) for their salary grade' },
          { key: 'C', text: 'The employee has failed their probationary evaluation' },
          { key: 'D', text: 'The employee is entitled to 88 days of paid leave' },
        ],
        correctAnswer: 'B',
        explanation: 'Compa-Ratio = Base Salary ÷ Midpoint. A score of 0.88 means the employee receives 88% of the established market midpoint.',
      },
      {
        id: 2,
        question: 'Under Section 2(y) of the Code on Wages 2019, if allowances exceed 50% of total compensation:',
        options: [
          { key: 'A', text: 'The employee receives a tax-free bonus' },
          { key: 'B', text: 'The excess amount over 50% is added back to "wages", increasing PF and Gratuity liabilities' },
          { key: 'C', text: 'The employer is exempted from paying minimum wages' },
          { key: 'D', text: 'The salary structure is canceled automatically' },
        ],
        correctAnswer: 'B',
        explanation: 'The 50% wage cap ensures employers cannot suppress retirement benefits by artificially packing compensation into non-basic allowances.',
      },
      {
        id: 3,
        question: 'What is "Salary Compression" in compensation management?',
        options: [
          { key: 'A', text: 'Reducing salaries during an economic recession' },
          { key: 'B', text: 'When the pay delta between new lateral hires and experienced tenured staff narrows or reverses due to market inflation' },
          { key: 'C', text: 'Compressing work hours into a 4-day week' },
          { key: 'D', text: 'Deducting tax at source' },
        ],
        correctAnswer: 'B',
        explanation: 'Compression occurs when external hiring salaries rise faster than internal annual increments, causing new hires to earn as much or more than seasoned veterans.',
      },
      {
        id: 4,
        question: 'In a structured salary band, what does the "Midpoint" (P50) typically represent?',
        options: [
          { key: 'A', text: 'The absolute maximum ceiling for executive pay' },
          { key: 'B', text: 'The competitive market median rate for fully competent, experienced performance in the role' },
          { key: 'C', text: 'The minimum wage permitted by municipal law' },
          { key: 'D', text: 'The starting salary for fresh college graduates' },
        ],
        correctAnswer: 'B',
        explanation: 'The salary band midpoint represents the target market rate (P50) for an employee performing their full job scope competently.',
      },
      {
        id: 5,
        question: 'How should a merit increment grid be calibrated based on Compa-Ratio and Performance?',
        options: [
          { key: 'A', text: 'Give identical 8% increments to all employees across the board' },
          { key: 'B', text: 'Award the highest percentage increases to High Performers with Low Compa-Ratios (< 0.90) to accelerate parity' },
          { key: 'C', text: 'Give zero increments to high performers' },
          { key: 'D', text: 'Base increments solely on employee age and seniority' },
        ],
        correctAnswer: 'B',
        explanation: 'A merit matrix accelerates increases for top performers positioned below market midpoint to close equity gaps and prevent turnover.',
      },
    ],
  },

  // =========================================================================
  // DAY 9
  // =========================================================================
  9: {
    dayNumber: 9,
    financialImpact: {
      title: 'Financial Exposure of Vacant Critical Roles',
      metricExample:
        'Leaving a Vice President of Enterprise Sales role vacant for 90 days causes an estimated ₹45 Lakhs in lost pipeline deals and client churn.',
      formula: 'Vacancy Cost = (Revenue per Employee ÷ 220 Annual Business Days) × Days Role Remains Vacant × Multiplier (1.5× for Sales/Leadership)',
      cfoTip:
        'Justify succession investments: "Developing a \'Ready Now\' internal successor cuts executive vacancy downtime from 110 days to 14 days, safeguarding ₹60 Lakhs in pipeline continuity."',
    },
    legalCompliance: {
      actTitle: 'Companies Act, 2013 — Nomination and Remuneration Committee (NRC)',
      sections: 'Section 178 of the Companies Act 2013 & Regulation 19 of SEBI LODR',
      keyRule:
        'Listed companies must establish an NRC of the Board responsible for identifying persons qualified to become directors and key managerial personnel (KMP), and overseeing formal succession planning frameworks.',
      complianceCheck:
        'Ensure that 9-box talent assessments and succession slates for CXO and Director-level roles are reviewed and documented for Board NRC governance reviews.',
    },
    scenarioSimulation: {
      dilemma:
        'Your CEO suddenly requests: "I need a full succession slate for all Business Unit VPs on my desk by 5:00 PM Friday." You currently have no formal talent review data.',
      options: [
        {
          key: 'A',
          text: 'Quickly invent names and fill out a fake 9-box spreadsheet to satisfy the Friday deadline.',
          isCorrect: false,
          feedback:
            'Incorrect. Fabricating talent data is reckless and exposes the board to catastrophic leadership failure.',
        },
        {
          key: 'B',
          text: 'Push back aggressively and tell the CEO that proper succession planning takes at least 9 months and cannot be done.',
          isCorrect: false,
          feedback:
            'Incorrect. Pure obstructionism frustrates leadership. An HRBP provides pragmatic phased progress.',
        },
        {
          key: 'C',
          text: 'Deliver a preliminary 9-box assessment for the top 10 critical roles using available performance and tenure data, clearly highlighting data gaps and proposing a 60-day deep-dive talent review roadmap.',
          isCorrect: true,
          feedback:
            'Correct! You deliver immediate executive value with honest transparency while establishing the timeline for rigorous talent governance.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'In the classic 9-Box Grid, what two variables form the vertical and horizontal axes?',
        options: [
          { key: 'A', text: 'Tenure and Salary Grade' },
          { key: 'B', text: 'Performance (past execution) and Potential (future growth capacity)' },
          { key: 'C', text: 'Attendance and Technical Certification' },
          { key: 'D', text: 'Age and Number of Direct Reports' },
        ],
        correctAnswer: 'B',
        explanation: 'The 9-Box matrix evaluates sustained Past Performance on the X-axis and Future Leadership Potential on the Y-axis.',
      },
      {
        id: 2,
        question: 'Under Section 178 of the Companies Act 2013, which board committee is mandated to oversee succession planning for KMPs?',
        options: [
          { key: 'A', text: 'Corporate Social Responsibility (CSR) Committee' },
          { key: 'B', text: 'Nomination and Remuneration Committee (NRC)' },
          { key: 'C', text: 'Internal Complaints Committee (ICC)' },
          { key: 'D', text: 'Environmental Safety Committee' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 178 mandates the NRC to formulate criteria for evaluation and succession planning for Directors and Key Managerial Personnel.',
      },
      {
        id: 3,
        question: 'What distinguishes an individual with "High Potential" from someone who is simply a "High Performer"?',
        options: [
          { key: 'A', text: 'High potential individuals have higher graduate degrees' },
          { key: 'B', text: 'High potential individuals demonstrate learning agility, emotional maturity, and capacity to lead at expanded scope 2+ levels up' },
          { key: 'C', text: 'High potential individuals work 18 hours a day' },
          { key: 'D', text: 'There is no difference between the two terms' },
        ],
        correctAnswer: 'B',
        explanation: 'Performance measures success in the current role; Potential measures the cognitive capacity and emotional resilience to lead at higher complexity levels.',
      },
      {
        id: 4,
        question: 'What is the recommended health ratio for a critical leadership role’s succession bench?',
        options: [
          { key: 'A', text: 'Zero internal candidates (always rely 100% on external search agencies)' },
          { key: 'B', text: 'At least 1 "Ready Now" successor, 1-2 "Ready in 1-2 Years", and an emerging pipeline' },
          { key: 'C', text: 'Only relatives of the current incumbent' },
          { key: 'D', text: '10 candidates all designated as Ready Now' },
        ],
        correctAnswer: 'B',
        explanation: 'A resilient succession slate requires at least one Ready Now candidate backed by emerging successors requiring developmental rotations.',
      },
      {
        id: 5,
        question: 'What should be the immediate HRBP strategic action for employees mapped in Box 9 (High Performance / High Potential Stars)?',
        options: [
          { key: 'A', text: 'Place them on a 30-day Performance Improvement Plan' },
          { key: 'B', text: 'Provide executive sponsorship, stretch assignments, retention equity locks, and accelerated Individual Development Plans (IDPs)' },
          { key: 'C', text: 'Keep their status secret and ignore them until next year' },
          { key: 'D', text: 'Freeze their compensation to prevent arrogance' },
        ],
        correctAnswer: 'B',
        explanation: 'Box 9 stars are corporate treasures; without proactive executive development and retention locks, competitors will poach them.',
      },
    ],
  },

  // =========================================================================
  // DAY 10
  // =========================================================================
  10: {
    dayNumber: 10,
    financialImpact: {
      title: 'Financial Drain of Failed Onboarding',
      metricExample:
        'A 15% new-hire dropout rate across 100 annual hires at ₹8L CTC burns ₹1.8 Crore in recruitment fees, wasted training hours, and unrecovered salary.',
      formula: 'Failed Onboarding Cost = 90-Day New Hire Attrition % × Total Hires × Average CTC × 1.5 (Disruption Multiplier)',
      cfoTip:
        'Position onboarding ROI: "Structured 90-day onboarding reduced early attrition from 18% to 6%, protecting ₹72 Lakhs in lost hiring investments this fiscal year."',
    },
    legalCompliance: {
      actTitle: 'State Shops & Establishments Act & Maternity Benefit Act, 1961',
      sections: 'Statutory Appointment Letter Mandates & Section 5/11A of Maternity Benefit Act',
      keyRule:
        'Shops & Establishments Acts mandate issuing a formal written appointment letter within 30 days of joining. The Maternity Benefit Act mandates 26 weeks of paid maternity leave and mandatory crèche facilities for establishments with 50+ employees.',
      complianceCheck:
        'Verify that all new hires receive legally compliant appointment letters and statutory benefits notices on Day 1, ensuring EPFO/ESIC enrollment is activated immediately.',
    },
    scenarioSimulation: {
      dilemma:
        'A newly hired product designer quits abruptly on Day 42. The hiring manager tells you: "He just wasn’t a culture fit, let’s reopen the requisition." You suspect the manager neglected onboarding him.',
      options: [
        {
          key: 'A',
          text: 'Accept the manager’s explanation without question and immediately release a new agency requisition.',
          isCorrect: false,
          feedback:
            'Incorrect. Blindly re-hiring ignores the underlying cause, guaranteeing the next hire will also quit within 60 days.',
        },
        {
          key: 'B',
          text: 'Blame the recruitment team publicly for sending poor quality candidates.',
          isCorrect: false,
          feedback:
            'Incorrect. Shifting blame onto recruiters avoids diagnostic accountability.',
        },
        {
          key: 'C',
          text: 'Conduct a thorough exit interview, audit the 30-60-90 day milestone review execution, interview the onboarding buddy, and address manager coaching gaps before re-hiring.',
          isCorrect: true,
          feedback:
            'Correct! Diagnosing the onboarding failure uncovers whether the new hire received clear deliverables, system access, and peer support.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What are the "4 C’s" of an effective onboarding framework (Bauer Model)?',
        options: [
          { key: 'A', text: 'Cash, Compensation, Commission, Car' },
          { key: 'B', text: 'Compliance, Clarification, Culture, Connection' },
          { key: 'C', text: 'Code, Commit, Compile, Close' },
          { key: 'D', text: 'Contract, Clock-in, Coffee, Cafeteria' },
        ],
        correctAnswer: 'B',
        explanation: 'Dr. Talya Bauer defined the 4 C’s: Compliance (legal basics), Clarification (role expectations), Culture (values/norms), and Connection (peer networks).',
      },
      {
        id: 2,
        question: 'Under Indian State Shops & Establishments legislation, by when must a formal appointment letter be issued to a new hire?',
        options: [
          { key: 'A', text: 'Within 30 days of joining (many states mandate Day 1)' },
          { key: 'B', text: 'Only after 2 years of service' },
          { key: 'C', text: 'Only upon employee resignation' },
          { key: 'D', text: 'Appointment letters are optional under Indian law' },
        ],
        correctAnswer: 'A',
        explanation: 'State Shops & Establishments statutes mandate furnishing a written appointment letter on or within 30 days of employment commencement.',
      },
      {
        id: 3,
        question: 'Under the Maternity Benefit Act 1961 (as amended), establishments with 50+ employees must provide:',
        options: [
          { key: 'A', text: 'Company-paid luxury cars' },
          { key: 'B', text: '26 weeks paid maternity leave and mandatory crèche facilities within prescribed distance' },
          { key: 'C', text: 'Free housing for all staff' },
          { key: 'D', text: 'Exemption from income taxes' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 11A mandates crèche facilities within prescribed proximity for establishments employing 50 or more employees.',
      },
      {
        id: 4,
        question: 'In a 30-60-90 day onboarding framework, what is the primary focus of Days 1 to 30?',
        options: [
          { key: 'A', text: 'Delivering major enterprise restructuring proposals' },
          { key: 'B', text: 'Learning, absorbing domain context, understanding systems, and completing compliance requirements' },
          { key: 'C', text: 'Leading annual customer contract negotiations alone' },
          { key: 'D', text: 'Undergoing executive 360-degree performance evaluation' },
        ],
        correctAnswer: 'B',
        explanation: 'The first 30 days focus on absorption: internalizing tooling, team charters, customer workflows, and building buddy rapport.',
      },
      {
        id: 5,
        question: 'What is "Time to Full Productivity" (TTP) in talent acquisition metrics?',
        options: [
          { key: 'A', text: 'The time it takes to sign the offer letter' },
          { key: 'B', text: 'The number of days required for a new joiner to reach the output velocity of an established peer' },
          { key: 'C', text: 'The employee’s daily commute duration' },
          { key: 'D', text: 'The number of hours spent in the cafeteria' },
        ],
        correctAnswer: 'B',
        explanation: 'TTP tracks how rapidly a newcomer transitions from a cost center in training to an autonomous, fully productive contributor.',
      },
    ],
  },

  // =========================================================================
  // DAY 11
  // =========================================================================
  11: {
    dayNumber: 11,
    financialImpact: {
      title: 'Cost of Mismanaging Disciplinary & ER Cases',
      metricExample:
        'A single mishandled disciplinary dismissal overturned in an Industrial Tribunal or High Court results in mandatory back-wages of ₹25L+ plus ₹10L in external advocate retainers.',
      formula: 'Total ER Exposure Cost = (Investigation Hours × HR Hourly Rate) + External Legal Retainers + Settlement Compensation',
      cfoTip:
        'Advise executive management: "Strict adherence to our 4-stage progressive discipline framework guarantees full legal defensibility, eliminating ₹30 Lakhs in back-wage exposure."',
    },
    legalCompliance: {
      actTitle: 'Industrial Disputes Act, 1947 & Supreme Court Precedents',
      sections: 'Section 11A, Section 33 of IDA & Ranjit Singh vs. Union of India (1987)',
      keyRule:
        'Section 11A gives Labour Courts and Tribunals plenary powers to set aside wrongful dismissals and order reinstatement with full back-wages if the penalty is disproportionate. In Ranjit Singh vs. Union of India, the Supreme Court established the Doctrine of Proportionality.',
      complianceCheck:
        'Ensure disciplinary sanctions match the gravity of the infraction and that written warnings precede any termination for non-gross misconduct.',
    },
    scenarioSimulation: {
      dilemma:
        'An employee files a formal grievance alleging their manager publicly screamed at and humiliated them in a department town hall. The manager is the company’s top sales revenue generator.',
      options: [
        {
          key: 'A',
          text: 'Dismiss the grievance and tell the employee: "He generates 40% of company revenue, so you need thicker skin."',
          isCorrect: false,
          feedback:
            'Incorrect. Excusing abusive conduct because of revenue creates a toxic culture, damages morale, and invites workplace harassment litigation.',
        },
        {
          key: 'B',
          text: 'Immediately suspend the sales manager publicly before conducting any fact-finding inquiry.',
          isCorrect: false,
          feedback:
            'Incorrect. Precipitous disciplinary action without due process violates natural justice and damages business operations.',
        },
        {
          key: 'C',
          text: 'Acknowledge the grievance formally within 24 hours, initiate an objective fact-finding inquiry, interview witnesses, and apply progressive corrective counseling to the manager based on findings.',
          isCorrect: true,
          feedback:
            'Correct! Corporate values and code of conduct apply equally to all employees regardless of revenue generation.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Under Section 11A of the Industrial Disputes Act 1947, a Labour Court or Tribunal has the legal power to:',
        options: [
          { key: 'A', text: 'Impose criminal penalties on trade union members' },
          { key: 'B', text: 'Set aside an order of discharge or dismissal and direct reinstatement with full back-wages' },
          { key: 'C', text: 'Force the company into bankruptcy' },
          { key: 'D', text: 'Confiscate company intellectual property' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 11A empowers tribunals to evaluate whether misconduct was proven and award reinstatement if the penalty was arbitrary or disproportionate.',
      },
      {
        id: 2,
        question: 'What did the Supreme Court establish regarding disciplinary action in Ranjit Singh vs. Union of India (1987)?',
        options: [
          { key: 'A', text: 'Employers have absolute authority to fire anyone without explanation' },
          { key: 'B', text: 'The Doctrine of Proportionality: disciplinary penalties must be proportional to the gravity of the offense' },
          { key: 'C', text: 'All workplace misconduct must be reported to the police' },
          { key: 'D', text: 'Verbal warnings carry the same legal weight as High Court judgments' },
        ],
        correctAnswer: 'B',
        explanation: 'The Supreme Court held that administrative and disciplinary punishments must not be disproportionate or outrageous to a reasonable mind.',
      },
      {
        id: 3,
        question: 'What is the correct sequence in the Progressive Disciplinary Escalation Ladder?',
        options: [
          { key: 'A', text: 'Termination → Written Warning → Verbal Counseling' },
          { key: 'B', text: 'Informal Counseling → Written Warning → Final Written Warning / PIP → Separation' },
          { key: 'C', text: 'Police Complaint → Salary Deductions → Suspension' },
          { key: 'D', text: 'Annual Appraisal Downgrade → Immediate Exit' },
        ],
        correctAnswer: 'B',
        explanation: 'Progressive discipline ensures employees are given clear notice of deficiencies and genuine opportunity to reform before severance.',
      },
      {
        id: 4,
        question: 'Under Section 33 of the Industrial Disputes Act, an employer altering conditions of service during pending conciliation proceedings:',
        options: [
          { key: 'A', text: 'Is completely unrestricted' },
          { key: 'B', text: 'Requires express written permission or approval of the conciliation officer or tribunal' },
          { key: 'C', text: 'Only needs approval from the company CFO' },
          { key: 'D', text: 'Can only occur during national holidays' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 33 freezes service conditions during pending disputes to protect workers from employer retaliation.',
      },
      {
        id: 5,
        question: 'Why are contemporaneous (real-time) written logs essential in employee relations cases?',
        options: [
          { key: 'A', text: 'They take up storage space in filing cabinets' },
          { key: 'B', text: 'Retroactive or backdated warnings are routinely rejected as manufactured evidence in labour tribunals' },
          { key: 'C', text: 'They eliminate the need for manager 1:1 meetings' },
          { key: 'D', text: 'They are required for GST tax audits' },
        ],
        correctAnswer: 'B',
        explanation: 'Indian courts strictly reject documents created after the fact as fabricated afterthought; contemporary documentation is legally unassailable.',
      },
    ],
  },

  // =========================================================================
  // DAY 12
  // =========================================================================
  12: {
    dayNumber: 12,
    financialImpact: {
      title: 'Financial & Statutory Penalties of Delayed Investigations',
      metricExample:
        'Breaching the POSH 90-day inquiry mandate risks statutory corporate fines of ₹50,000 to ₹1,00,000, cancellation of business operating licenses, and multimillion-rupee civil liability.',
      formula: 'Delay Cost = (Days Beyond 90 × Daily Productivity Loss) + Legal Penalty Risk + Senior Executive Time',
      cfoTip:
        'Brief the executive committee: "Maintaining strict 45-day investigation turnaround protocols ensures 100% compliance with POSH statutory deadlines while protecting company reputation."',
    },
    legalCompliance: {
      actTitle: 'POSH Act, 2013 & Vishaka Guidelines (1997)',
      sections: 'Sections 4, 11, 12, 13 & 16 of the POSH Act 2013',
      keyRule:
        'Every establishment with 10+ employees must constitute an Internal Complaints Committee (ICC) presided over by a senior woman, with ≥50% women members and an independent external member. Inquiries must conclude within 90 days. Section 16 mandates strict confidentiality with statutory penalties for identity leaks.',
      complianceCheck:
        'Verify that your ICC external member is verified, all complaints are logged in the annual statutory report to the District Officer, and strict confidentiality is enforced.',
    },
    scenarioSimulation: {
      dilemma:
        'During a POSH sexual harassment inquiry, the accused Vice President threatens to "destroy the career" of the junior complainant if she doesn’t withdraw her complaint. The ICC members feel intimidated.',
      options: [
        {
          key: 'A',
          text: 'Advise the complainant to withdraw her complaint quietly to protect team harmony and peace.',
          isCorrect: false,
          feedback:
            'Incorrect. Pressuring a complainant to withdraw violates the POSH Act, is a statutory offense, and destroys institutional integrity.',
        },
        {
          key: 'B',
          text: 'Immediately transfer the complainant to another branch office in another city without her consent.',
          isCorrect: false,
          feedback:
            'Incorrect. Transferring the victim without her consent constitutes illegal retaliation under Section 12 of the POSH Act.',
        },
        {
          key: 'C',
          text: 'Document the intimidation as aggravated misconduct, grant immediate interim safety relief to the complainant (e.g. remote work), notify the Presiding Officer, and conclude the inquiry within the 90-day timeline.',
          isCorrect: true,
          feedback:
            'Correct! Retaliation and intimidation during statutory inquiries are severe independent offenses that warrant decisive disciplinary intervention.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Under Section 4 of the POSH Act 2013, what are the statutory composition requirements of an Internal Complaints Committee (ICC)?',
        options: [
          { key: 'A', text: 'All male directors from the board' },
          { key: 'B', text: 'Presiding Officer must be a senior woman employee; at least 50% women members; and 1 independent external member from an NGO or legal background' },
          { key: 'C', text: 'Any 3 employees appointed verbally by the CEO' },
          { key: 'D', text: 'Only external government police officers' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 4 mandates that ≥50% of the ICC must be women, presided over by a senior woman, with an accredited independent external member.',
      },
      {
        id: 2,
        question: 'What is the mandatory statutory timeframe to complete an ICC inquiry under Section 11 of the POSH Act?',
        options: [
          { key: 'A', text: '14 calendar days' },
          { key: 'B', text: 'Within a maximum period of 90 days from complaint receipt' },
          { key: 'C', text: '1 calendar year' },
          { key: 'D', text: 'There is no statutory timeline' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 11(4) dictates that the inquiry must be concluded within 90 days; the report must be submitted to the employer within 10 days thereafter.',
      },
      {
        id: 3,
        question: 'Section 16 of the POSH Act strictly prohibits:',
        options: [
          { key: 'A', text: 'Publishing or disclosing the contents of the complaint, identities of complainant, respondent, or witnesses to the public or media' },
          { key: 'B', text: 'Promoting female employees' },
          { key: 'C', text: 'Filing police reports' },
          { key: 'D', text: 'Conducting in-person meetings' },
        ],
        correctAnswer: 'A',
        explanation: 'Section 16 imposes strict statutory confidentiality; leaking names or inquiry details attracts financial penalties under Section 17.',
      },
      {
        id: 4,
        question: 'What standard of proof is required in internal corporate and POSH domestic inquiries?',
        options: [
          { key: 'A', text: 'Proof beyond all reasonable doubt (Criminal court standard)' },
          { key: 'B', text: 'Preponderance of Probabilities (whether the allegation is more likely true than not based on credible evidence)' },
          { key: 'C', text: 'Eyewitness video evidence is mandatory in every case' },
          { key: 'D', text: 'Polygraph lie-detector verification' },
        ],
        correctAnswer: 'B',
        explanation: 'Domestic workplace inquiries operate on the civil standard of Preponderance of Probabilities, not the stringent criminal standard.',
      },
      {
        id: 5,
        question: 'Under Section 12 of the POSH Act, interim relief during inquiry proceedings may include:',
        options: [
          { key: 'A', text: 'Transferring the complainant or respondent, or granting leave up to 3 months to the complainant' },
          { key: 'B', text: 'Immediately firing the respondent before hearing their defense' },
          { key: 'C', text: 'Deducting salary from all committee members' },
          { key: 'D', text: 'Publicly announcing the charges in a company all-hands meeting' },
        ],
        correctAnswer: 'A',
        explanation: 'Section 12 empowers the ICC to recommend interim separation, transfers, or up to 3 months paid leave to protect the complainant from intimidation.',
      },
    ],
  },

  // =========================================================================
  // DAY 13
  // =========================================================================
  13: {
    dayNumber: 13,
    financialImpact: {
      title: 'Commercial Value of Diversity & Pay Parity',
      metricExample:
        'McKinsey data demonstrates that executive teams in the top quartile for gender and cultural diversity deliver 19% higher operating margins. In India, companies with >30% women leaders outperform the Nifty 50 by 8%.',
      formula: 'Diversity Revenue Premium = Operating Margin of Diverse Cohorts - Operating Margin of Monolithic Cohorts',
      cfoTip:
        'Frame DEI as a talent capture strategy: "Closing our mid-level gender promotion gap unlocks a 22% broader talent bench, cutting lateral recruitment fees by ₹45 Lakhs."',
    },
    legalCompliance: {
      actTitle: 'Constitution of India, RPWD Act 2016 & Transgender Persons Act 2019',
      sections: 'Articles 14, 15, 16 of Constitution; Section 3 & 20 of RPWD Act 2016; Section 9 of Transgender Persons Act 2019',
      keyRule:
        'The Rights of Persons with Disabilities (RPWD) Act mandates accessible infrastructure and prohibits discrimination. The Transgender Persons Act prohibits discrimination in employment, recruitment, and promotion, mandating an Equal Opportunity Policy.',
      complianceCheck:
        'Audit your facility for physical and digital accessibility compliance and ensure that your corporate policy handbook has an explicit Equal Opportunity clause registered.',
    },
    scenarioSimulation: {
      dilemma:
        'Your CEO remarks: "We don’t need DEI initiatives; we hire purely on merit." However, company HRIS data reveals that while 45% of entry-level campus hires are women, female representation drops to only 8% at Director and VP levels.',
      options: [
        {
          key: 'A',
          text: 'Argue with the CEO using emotional slogans about moral fairness without sharing data.',
          isCorrect: false,
          feedback:
            'Incorrect. Emotional arguments without data will trigger executive skepticism and entrench resistance.',
        },
        {
          key: 'B',
          text: 'Agree with the CEO and cancel all women’s leadership and equity review initiatives.',
          isCorrect: false,
          feedback:
            'Incorrect. An HRBP’s role is to guide leadership with empirical truth, not be a passive echo chamber.',
        },
        {
          key: 'C',
          text: 'Present the "leaky pipeline" funnel chart, quantify the financial cost of losing experienced mid-career women, and propose objective promotion calibration audits and return-to-work programs.',
          isCorrect: true,
          feedback:
            'Correct! Presenting the data demonstrates that your current promotion and retention systems are failing to optimize high-caliber talent.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Under the Rights of Persons with Disabilities (RPWD) Act 2016, private establishments must:',
        options: [
          { key: 'A', text: 'Refuse to hire candidates with disabilities' },
          { key: 'B', text: 'Formulate an Equal Opportunity Policy, ensure non-discrimination, and provide reasonable accommodations and accessible infrastructure' },
          { key: 'C', text: 'Pay employees with disabilities lower salaries' },
          { key: 'D', text: 'Operate exclusively on ground floors' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 20 of RPWD Act mandates non-discrimination and provision of reasonable accommodations for persons with disabilities.',
      },
      {
        id: 2,
        question: 'What is the primary statutory objective of the Transgender Persons (Protection of Rights) Act 2019 in employment?',
        options: [
          { key: 'A', text: 'Prohibiting discrimination in recruitment, promotion, and employment conditions in both public and private sectors' },
          { key: 'B', text: 'Mandating early retirement for transgender staff' },
          { key: 'C', text: 'Exempting transgender staff from income tax' },
          { key: 'D', text: 'Restricting hiring to government jobs' },
        ],
        correctAnswer: 'A',
        explanation: 'Section 9 of the Act prohibits any establishment from discriminating against transgender persons in matters relating to employment.',
      },
      {
        id: 3,
        question: 'In statistical Pay Equity Audits (PEA), what is the difference between an Unadjusted and an Adjusted Pay Gap?',
        options: [
          { key: 'A', text: 'Adjusted pay gap accounts for tax deductions only' },
          { key: 'B', text: 'Unadjusted compares raw average wages; Adjusted controls for legitimate factors such as role, grade, tenure, and objective performance' },
          { key: 'C', text: 'There is no difference between the two terms' },
          { key: 'D', text: 'Unadjusted pay gap applies only to government employees' },
        ],
        correctAnswer: 'B',
        explanation: 'Adjusted pay gaps isolate unexplained pay disparities by controlling for tenure, grade level, and performance ratings.',
      },
      {
        id: 4,
        question: 'What does the term "Leaky Pipeline" describe in corporate diversity analytics?',
        options: [
          { key: 'A', text: 'Plumbing failures in corporate cafeterias' },
          { key: 'B', text: 'The phenomenon where diverse representation diminishes progressively at each successive management tier' },
          { key: 'C', text: 'Loss of customer data to hackers' },
          { key: 'D', text: 'Recruitment agency commission fee leaks' },
        ],
        correctAnswer: 'B',
        explanation: 'The leaky pipeline illustrates high female or minority representation at junior tiers that evaporates at director and CXO levels due to systemic barriers.',
      },
      {
        id: 5,
        question: 'According to empirical McKinsey global research, companies in the top quartile for executive team gender and cultural diversity:',
        options: [
          { key: 'A', text: 'Underperform peers by 15%' },
          { key: 'B', text: 'Deliver up to 19% higher operating margins and superior long-term shareholder value' },
          { key: 'C', text: 'Have 50% higher legal disputes' },
          { key: 'D', text: 'Are prohibited from listing on stock exchanges' },
        ],
        correctAnswer: 'B',
        explanation: 'Diverse leadership cohorts demonstrate superior cognitive problem-solving, customer empathy, and commercial performance.',
      },
    ],
  },

  // =========================================================================
  // DAY 14
  // =========================================================================
  14: {
    dayNumber: 14,
    financialImpact: {
      title: 'Financial Toll of Employee Disengagement',
      metricExample:
        'Gallup estimates that actively disengaged employees cost an organization 18% of their annual salary in lost productivity. In a firm with 200 disengaged employees at ₹10L CTC, that is a ₹3.6 Crore annual loss.',
      formula: 'Disengagement Loss = Disengaged Headcount × Average Annual CTC × 18% (Gallup Productivity Drag Factor)',
      cfoTip:
        'Present eNPS to Finance: "Improving team engagement scores from -5 to +35 cuts absenteeism by 41% and saves an estimated ₹80 Lakhs in lost engineering billable hours."',
    },
    legalCompliance: {
      actTitle: 'Factories Act, 1948 & State Welfare Provisions',
      sections: 'Section 49 of the Factories Act 1948 (Welfare Officers) & Health/Safety Provisions',
      keyRule:
        'Mandates appointment of certified Welfare Officers in every factory employing 500+ workers. Welfare Officers are legally tasked with maintaining worker-management harmony, eliminating friction, and overseeing workplace sanitation, health, and psychological wellbeing.',
      complianceCheck:
        'In industrial and manufacturing environments, ensure statutory Welfare Committee meetings are recorded with documented minutes and follow-up actions.',
    },
    scenarioSimulation: {
      dilemma:
        'Your recent pulse survey reveals a company eNPS of -8. Executive leadership reacts defensively: "Surveys are useless, people just complain anonymously. Let’s stop surveying and focus on work."',
      options: [
        {
          key: 'A',
          text: 'Agree with leadership and cancel future engagement surveys to avoid executive irritation.',
          isCorrect: false,
          feedback:
            'Incorrect. Halting surveys blinds leadership to brewing attrition crises and signals that leadership doesn’t care about staff.',
        },
        {
          key: 'B',
          text: 'Continue surveying in secret without sharing the negative reports with the executive committee.',
          isCorrect: false,
          feedback:
            'Incorrect. Collecting employee feedback without leadership transparency is pointless and breeds cynicism.',
        },
        {
          key: 'C',
          text: 'Present the statistical correlation between low eNPS and high regretted turnover, commit to acting on only the top 2 operational pain points, and show measurable progress in 60 days.',
          isCorrect: true,
          feedback:
            'Correct! Demonstrating the link between negative sentiment and financial attrition turns survey data into an operational roadmap.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the correct mathematical formula to calculate Employee Net Promoter Score (eNPS)?',
        options: [
          { key: 'A', text: 'Total Promoters ÷ Total Respondents' },
          { key: 'B', text: '% Promoters (Scores 9-10) minus % Detractors (Scores 0-6)' },
          { key: 'C', text: '% Passives multiplied by Average Salary' },
          { key: 'D', text: 'Sum of all survey ratings divided by 10' },
        ],
        correctAnswer: 'B',
        explanation: 'eNPS calculates the net percentage of passionate brand advocates (9-10) minus dissatisfied detractors (0-6).',
      },
      {
        id: 2,
        question: 'Under Section 49 of the Factories Act 1948, appointing a qualified Welfare Officer is mandatory for factories employing:',
        options: [
          { key: 'A', text: '10 workers' },
          { key: 'B', text: '500 or more workers' },
          { key: 'C', text: 'Only international software companies' },
          { key: 'D', text: '10,000 workers' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 49 mandates the appointment of Welfare Officers in factories employing 500 or more workers.',
      },
      {
        id: 3,
        question: 'What is the single biggest cause of "Survey Fatigue" among enterprise employees?',
        options: [
          { key: 'A', text: 'Surveys sent in morning hours' },
          { key: 'B', text: 'Leadership failing to communicate action plans or implement visible changes after collecting feedback' },
          { key: 'C', text: 'Surveys with multiple choice questions' },
          { key: 'D', text: 'Using mobile survey apps' },
        ],
        correctAnswer: 'B',
        explanation: 'When employees take time to share candid feedback and observe zero leadership action, they stop participating in future surveys.',
      },
      {
        id: 4,
        question: 'According to Gallup research, what is the estimated productivity loss caused by an actively disengaged employee?',
        options: [
          { key: 'A', text: 'Zero productivity loss' },
          { key: 'B', text: 'Approximately 18% of their annual salary in lost output and absenteeism' },
          { key: 'C', text: '95% of total company revenue' },
          { key: 'D', text: 'Only 1 hour per month' },
        ],
        correctAnswer: 'B',
        explanation: 'Gallup’s State of the Global Workplace reports that actively disengaged employees deliver ~18% lower productivity.',
      },
      {
        id: 5,
        question: 'Why are lightweight 6-question quarterly pulse surveys more effective than massive 80-question annual surveys?',
        options: [
          { key: 'A', text: 'They allow rapid sentiment tracking and immediate managerial action cycles throughout the year' },
          { key: 'B', text: 'They take less memory on corporate servers' },
          { key: 'C', text: 'They don’t require employee participation' },
          { key: 'D', text: 'They are legally required by the Companies Act' },
        ],
        correctAnswer: 'A',
        explanation: 'Frequent micro-pulses give leadership real-time operational feedback, enabling swift intervention before minor issues fester into resignations.',
      },
    ],
  },

  // =========================================================================
  // DAY 15
  // =========================================================================
  15: {
    dayNumber: 15,
    financialImpact: {
      title: 'Financial Value of a Differentiated EVP',
      metricExample:
        'LinkedIn data reveals that enterprises with strong, authentic employer brands reduce Cost per Hire by 43% and decrease 1-year employee turnover by 28%, saving ₹1.2 Crore annually for a 500-person tech firm.',
      formula: 'EVP Premium Savings = (Industry Average CPH - Your Company CPH) × Annual New Hires',
      cfoTip:
        'Tell the CFO: "Our authentic EVP initiative directly reduced recruitment agency dependency from 45% to 12%, saving ₹65 Lakhs in lateral placement fees."',
    },
    legalCompliance: {
      actTitle: 'Companies Act, 2013 — Section 135 (Corporate Social Responsibility)',
      sections: 'Section 135 and Schedule VII of the Companies Act 2013',
      keyRule:
        'Companies with Net Worth ≥ ₹500 Cr, Turnover ≥ ₹1,000 Cr, or Net Profit ≥ ₹5 Cr must allocate at least 2% of average net profits to qualifying CSR initiatives. Purpose-driven EVPs strongly align corporate brand values with impactful statutory CSR programs.',
      complianceCheck:
        'Ensure corporate volunteering and employee social responsibility initiatives are structured in compliance with Schedule VII eligible activities.',
    },
    scenarioSimulation: {
      dilemma:
        'Your company’s Glassdoor rating drops to 2.8 stars with reviews citing micromanagement. The founder states: "Glassdoor is full of fake bitter ex-employees, ignore it." However, your offer acceptance rate has dropped from 76% to 51%.',
      options: [
        {
          key: 'A',
          text: 'Agree with the founder and threaten employees who post on social review sites.',
          isCorrect: false,
          feedback:
            'Incorrect. Threatening employees is illegal, unethical, and provokes further anonymous whistleblower posts.',
        },
        {
          key: 'B',
          text: 'Order the HR team to create fake employee accounts to post dozens of 5-star reviews on Glassdoor.',
          isCorrect: false,
          feedback:
            'Incorrect. Posting fake reviews is easily detected by algorithmic filters and destroys genuine employer credibility.',
        },
        {
          key: 'C',
          text: 'Calculate the financial cost of the 25% drop in offer acceptances, analyze the recurring pain-point themes in reviews, and partner with the founder to fix top workplace friction drivers.',
          isCorrect: true,
          feedback:
            'Correct! Proving that the rating drop is directly costing the company valuable hires and revenue turns external feedback into internal operational improvement.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'According to Edgar Schein, what are the three distinct levels of organizational culture?',
        options: [
          { key: 'A', text: 'Junior, Middle, and Senior Management' },
          { key: 'B', text: 'Artifacts, Espoused Values, and Basic Underlying Assumptions' },
          { key: 'C', text: 'Salaries, Bonuses, and Stock Options' },
          { key: 'D', text: 'Hiring, Firing, and Retraining' },
        ],
        correctAnswer: 'B',
        explanation: 'Schein’s model differentiates between visible Artifacts, stated Espoused Values, and deep subconscious Underlying Assumptions.',
      },
      {
        id: 2,
        question: 'Under Section 135 of the Companies Act 2013, eligible Indian companies must spend what percentage of average net profits on CSR?',
        options: [
          { key: 'A', text: '0.5%' },
          { key: 'B', text: 'At least 2% of average net profits of the preceding 3 fiscal years' },
          { key: 'C', text: '10%' },
          { key: 'D', text: 'CSR spending is strictly voluntary under Indian law' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 135 mandates that eligible companies spend at least 2% of their average net profit on qualifying CSR projects.',
      },
      {
        id: 3,
        question: 'What is the primary function of an Employee Value Proposition (EVP)?',
        options: [
          { key: 'A', text: 'A promotional flyer for marketing products to consumers' },
          { key: 'B', text: 'The unique balance of rewards, culture, and growth an employer offers in exchange for employee capability and contribution' },
          { key: 'C', text: 'A formal letter of termination' },
          { key: 'D', text: 'An annual tax deduction certificate' },
        ],
        correctAnswer: 'B',
        explanation: 'An EVP articulates the reciprocal psychological contract: what the organization provides in exchange for an employee’s discretionary effort.',
      },
      {
        id: 4,
        question: 'Why do generic corporate EVPs ("We value integrity, passion, and innovation") fail to attract elite talent?',
        options: [
          { key: 'A', text: 'They are written in English rather than regional languages' },
          { key: 'B', text: 'They use interchangeable clichés that lack authentic differentiation and fail to state clear "give-and-get" operating trade-offs' },
          { key: 'C', text: 'They violate copyright laws' },
          { key: 'D', text: 'Job seekers only look at salary numbers' },
        ],
        correctAnswer: 'B',
        explanation: 'Elite talent is attracted to authentic, distinctive cultures that clearly state their operational rituals, expectations, and unique trade-offs.',
      },
      {
        id: 5,
        question: 'LinkedIn talent research shows that organizations with strong, authentic employer brand EVPs achieve:',
        options: [
          { key: 'A', text: 'Up to 43% lower Cost per Hire and a 28% reduction in voluntary turnover' },
          { key: 'B', text: 'Zero employee resignations forever' },
          { key: 'C', text: 'Exemption from statutory labor audits' },
          { key: 'D', text: 'Higher external search agency fees' },
        ],
        correctAnswer: 'A',
        explanation: 'A compelling employer brand attracts organic applicants and commands higher offer acceptance rates, slashing recruitment expenses.',
      },
    ],
  },

  // =========================================================================
  // DAY 16
  // =========================================================================
  16: {
    dayNumber: 16,
    financialImpact: {
      title: 'Revenue per Employee (RPE) & Productivity Economics',
      metricExample:
        'In Indian IT services, top-performing firms generate ₹32L Revenue per Employee. If an organization generates only ₹18L per FTE, a 500-person firm suffers a ₹70 Crore productivity efficiency gap compared to peers.',
      formula: 'Revenue per Employee (RPE) = Total Enterprise Revenue ÷ Average Full-Time Equivalent (FTE) Count',
      cfoTip:
        'Speak the CFO’s language: "Our talent upskilling initiatives aim to lift Revenue per Employee from ₹21L to ₹26L, unlocking ₹25 Crore in top-line output without increasing headcount."',
    },
    legalCompliance: {
      actTitle: 'DPDP Act, 2023 & IT Act, 2000 — Sensitive Personal Data',
      sections: 'Section 43A of IT Act 2000 and Section 4 to 9 of DPDP Act 2023',
      keyRule:
        'Mandates stringent security standards and confidentiality when managing employee records, financial compensation datasets, medical leaves, and performance evaluations. Unauthorized leaks of employee databases attract severe civil compensation claims.',
      complianceCheck:
        'Ensure people analytics dashboards anonymize individual employee identifiers and implement multi-factor authentication for HR database access.',
    },
    scenarioSimulation: {
      dilemma:
        'Your monthly workforce analytics report shows an annualized attrition rate of 28%. The CHRO asks you in an executive meeting: "Is 28% good or bad for our division?" You do not have industry benchmark data.',
      options: [
        {
          key: 'A',
          text: 'Say "I think it feels high based on my gut feeling, but we’re managing fine."',
          isCorrect: false,
          feedback:
            'Incorrect. Guessing based on "gut feeling" in an executive meeting destroys your analytical credibility.',
        },
        {
          key: 'B',
          text: 'Say "I don’t know" and immediately change the subject to upcoming office festival events.',
          isCorrect: false,
          feedback:
            'Incorrect. Evading core workforce metrics shows a lack of preparation for strategic partnership.',
        },
        {
          key: 'C',
          text: 'Pull validated industry benchmark data (e.g. IT services 18-22%), segment your 28% turnover by tenure and performance tier, and present the financial replacement cost with targeted retention proposals.',
          isCorrect: true,
          feedback:
            'Correct! Segmenting the data into regretted vs. non-regretted turnover alongside industry benchmarks gives leadership an actionable diagnosis.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the benchmark average Revenue per Employee (RPE) range for top Indian IT & digital consulting firms?',
        options: [
          { key: 'A', text: '₹2 Lakhs to ₹5 Lakhs' },
          { key: 'B', text: '₹25 Lakhs to ₹35 Lakhs per FTE' },
          { key: 'C', text: '₹5 Crore to ₹10 Crore per FTE' },
          { key: 'D', text: 'Zero revenue is generated per employee' },
        ],
        correctAnswer: 'B',
        explanation: 'In Indian IT services, billable utilization and productivity benchmarks typically range between ₹25 Lakhs to ₹35 Lakhs per FTE.',
      },
      {
        id: 2,
        question: 'Under Section 43A of the IT Act 2000 and the DPDP Act 2023, failing to protect sensitive employee HR data carries:',
        options: [
          { key: 'A', text: 'Zero statutory liability' },
          { key: 'B', text: 'Statutory financial penalties up to ₹250 Crore for significant data breaches' },
          { key: 'C', text: 'A mandatory warning letter only' },
          { key: 'D', text: 'Automatic cancellation of employee contracts' },
        ],
        correctAnswer: 'B',
        explanation: 'The DPDP Act 2023 establishes penalties up to ₹250 Crore for failure to take reasonable security safeguards to prevent personal data breaches.',
      },
      {
        id: 3,
        question: 'What does "Internal Mobility Rate" calculate in human capital analytics?',
        options: [
          { key: 'A', text: 'How often employees walk around the office' },
          { key: 'B', text: '(Internal Transfers + Internal Promotions) ÷ Total Headcount (or Total Hires) × 100' },
          { key: 'C', text: 'The percentage of staff working remotely' },
          { key: 'D', text: 'The average employee commute distance' },
        ],
        correctAnswer: 'B',
        explanation: 'Internal Mobility Rate measures the velocity of talent progression from within the organization versus external hiring reliance.',
      },
      {
        id: 4,
        question: 'What is the critical danger of confusing Correlation with Causation in people analytics?',
        options: [
          { key: 'A', text: 'It creates spelling mistakes on slide decks' },
          { key: 'B', text: 'Assuming two metrics moving together implies one causes the other, leading to expensive and ineffective interventions' },
          { key: 'C', text: 'It automatically corrupts HRIS database tables' },
          { key: 'D', text: 'It causes salary calculation delays' },
        ],
        correctAnswer: 'B',
        explanation: 'For example, remote employees might exhibit higher tenure, but tenure may be caused by seniority rather than remote work itself.',
      },
      {
        id: 5,
        question: 'How should an HRBP structure an executive presentation for a CEO/CFO to ensure data storytelling impact?',
        options: [
          { key: 'A', text: 'Present 50 raw data tables without any written commentary' },
          { key: 'B', text: 'Use the 3-step arc: Baseline Reality (Where we stand) → Commercial Risk (What happens if unaddressed) → Recommended Solution & ROI' },
          { key: 'C', text: 'Apologize for taking up management time and leave' },
          { key: 'D', text: 'Focus solely on employee satisfaction scores' },
        ],
        correctAnswer: 'B',
        explanation: 'Data storytelling frames numbers through business consequences and explicit return on investment.',
      },
    ],
  },

  // =========================================================================
  // DAY 17
  // =========================================================================
  17: {
    dayNumber: 17,
    financialImpact: {
      title: 'Financial Exposure of Failed Change Initiatives',
      metricExample:
        'Industry data shows 70% of organizational transformations fail to meet objectives. In a ₹5 Crore ERP/HRIS transformation, a botched change rollout results in ₹3.5 Crore in sunk capital and months of operational paralysis.',
      formula: 'Failed Change Cost = Direct Transformation Capital Invested × Failure Rate (70%) + Associated Productivity Drag',
      cfoTip:
        'Advise the steering committee: "Allocating 12% of project budget to formal change management and manager coaching protects 100% of our ₹4 Crore software investment from adoption failure."',
    },
    legalCompliance: {
      actTitle: 'Industrial Disputes Act, 1947 — Section 9A (Notice of Change)',
      sections: 'Section 9A and the Fourth Schedule of the Industrial Disputes Act 1947',
      keyRule:
        'Mandates that no employer shall effect any change in the conditions of service applicable to any workman in respect of any matter specified in the Fourth Schedule (wages, hours, shifts, leave rules, rationalization) without giving 21 days formal written notice.',
      complianceCheck:
        'Before rolling out operational shifts, restructured hours, or new performance quotas affecting workmen, ensure formal 21-day Section 9A notice compliance is satisfied.',
    },
    scenarioSimulation: {
      dilemma:
        'The executive committee announces an upcoming corporate merger. Anxious employees begin circulating rumors of imminent mass layoffs on internal WhatsApp groups, causing project velocity to plunge by 30%.',
      options: [
        {
          key: 'A',
          text: 'Send a cold broadcast email saying: "Everything is fine, ignore rumors, get back to work immediately."',
          isCorrect: false,
          feedback:
            'Incorrect. Cold corporate brush-offs validate panic and deepen employee cynicism and anxiety.',
        },
        {
          key: 'B',
          text: 'Remain completely silent until legal merger paperwork is finalized in 3 months.',
          isCorrect: false,
          feedback:
            'Incorrect. Communication vacuums are instantly filled with worst-case rumors, driving top performers to jump ship.',
        },
        {
          key: 'C',
          text: 'Activate a transparent change communication plan: host executive town halls, launch daily FAQs, brief people managers with talking points, and hold retention check-ins with critical talent.',
          isCorrect: true,
          feedback:
            'Correct! Proactive, bidirectional communication dispels panic, restores psychological safety, and locks down essential talent during transitions.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Under Section 9A of the Industrial Disputes Act 1947, how many days notice must an employer give before altering service conditions specified in the Fourth Schedule?',
        options: [
          { key: 'A', text: '24 hours' },
          { key: 'B', text: 'At least 21 days written notice' },
          { key: 'C', text: '6 months' },
          { key: 'D', text: 'Notice is optional under Indian labor law' },
        ],
        correctAnswer: 'B',
        explanation: 'Section 9A mandates a 21-day notice period before any change in shifts, wages, allowances, or rationalization takes effect.',
      },
      {
        id: 2,
        question: 'What are the 5 sequential stages in the Prosci ADKAR individual change management model?',
        options: [
          { key: 'A', text: 'Approve, Deploy, Keep, Adjust, Repeat' },
          { key: 'B', text: 'Awareness, Desire, Knowledge, Ability, Reinforcement' },
          { key: 'C', text: 'Attract, Develop, Kickoff, Audit, Reward' },
          { key: 'D', text: 'Action, Direction, Knowledge, Analysis, Review' },
        ],
        correctAnswer: 'B',
        explanation: 'ADKAR outlines the personal stages of transition: Awareness of the need, Desire to support, Knowledge of how, Ability to implement, and Reinforcement to sustain.',
      },
      {
        id: 3,
        question: 'Why do an estimated 70% of organizational change transformations fail to achieve their stated goals?',
        options: [
          { key: 'A', text: 'Computers fail to run the new software' },
          { key: 'B', text: 'Failure to manage human resistance, poor leadership alignment, and communication breakdowns' },
          { key: 'C', text: 'Government regulatory bodies cancel all change programs' },
          { key: 'D', text: 'Employees forget their passwords' },
        ],
        correctAnswer: 'B',
        explanation: 'Transformations fail primarily due to cultural resistance, managerial fatigue, and top-down communication vacuums.',
      },
      {
        id: 4,
        question: 'In Kotter’s 8-Step Change Framework, what is the critical first step?',
        options: [
          { key: 'A', text: 'Celebrating final victory' },
          { key: 'B', text: 'Establishing a sense of urgency around the business reality' },
          { key: 'C', text: 'Writing new employee contracts' },
          { key: 'D', text: 'Hiring external consultants' },
        ],
        correctAnswer: 'B',
        explanation: 'Without establishing genuine urgency, stakeholders remain complacent and comfortably wedded to the status quo.',
      },
      {
        id: 5,
        question: 'Why must people managers be briefed 48 hours prior to company-wide change announcements?',
        options: [
          { key: 'A', text: 'So they can go home early' },
          { key: 'B', text: 'To equip them with contextual talking points and FAQs, ensuring they answer team concerns with confidence' },
          { key: 'C', text: 'To allow them to delete company emails' },
          { key: 'D', text: 'To conduct performance appraisals' },
        ],
        correctAnswer: 'B',
        explanation: 'Employees turn to their direct managers first; if the manager is uninformed, team confidence collapses.',
      },
    ],
  },

  // =========================================================================
  // DAY 18
  // =========================================================================
  18: {
    dayNumber: 18,
    financialImpact: {
      title: 'Financial ROI Modeling & The Cost of Inaction',
      metricExample:
        'A proposed ₹50L investment in an automated HR tech platform yields ₹18L/yr in saved HR administrative hours plus ₹12L/yr in eliminated compliance penalties — delivering a net benefit of ₹35L in Year 2 and a 14-month payback period.',
      formula: 'ROI (%) = [(Total Net Financial Benefits in INR - Total Program Costs in INR) ÷ Total Program Costs] × 100',
      cfoTip:
        'Address the CFO in financial terms: "Our business case delivers a 180% ROI with a 14-month payback period; maintaining the manual status quo costs us ₹30 Lakhs per year in operational inefficiency."',
    },
    legalCompliance: {
      actTitle: 'Companies Act, 2013 — Corporate Governance & Audit Scrutiny',
      sections: 'Section 134(5) & Section 177 of the Companies Act 2013',
      keyRule:
        'Directors’ Responsibility Statements mandate that internal financial controls are adequate and operating effectively. Capital allocations for HR technology, vendor outsourcing, and consulting services must adhere to robust fiscal due diligence and risk governance.',
      complianceCheck:
        'Ensure that business case vendor selections follow competitive bidding processes and that data processing agreements comply with statutory data privacy standards.',
    },
    scenarioSimulation: {
      dilemma:
        'You request ₹50 Lakhs for an enterprise HR analytics and onboarding platform. The CFO scoffs: "HR is an administrative cost center, not a revenue generator. Keep using Excel spreadsheets."',
      options: [
        {
          key: 'A',
          text: 'Accept the rejection passively and continue managing 2,000 employee records manually across messy spreadsheets.',
          isCorrect: false,
          feedback:
            'Incorrect. Accepting operational inefficiency prevents organizational scaling and leaves the company vulnerable to severe data errors.',
        },
        {
          key: 'B',
          text: 'Go over the CFO’s head and complain directly to the CEO during a private coffee chat.',
          isCorrect: false,
          feedback:
            'Incorrect. Political end-runs alienate Finance leadership and make you look unprofessional.',
        },
        {
          key: 'C',
          text: 'Build a rigorous financial business case demonstrating the ₹18L/year cost of manual HR hours, the ₹8L risk of statutory payroll compliance errors, and a clear 14-month payback period.',
          isCorrect: true,
          feedback:
            'Correct! CFOs approve technology when you prove that the cost of inaction and manual labor exceeds the software subscription cost.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'What is the standard formula for calculating Return on Investment (ROI %)?',
        options: [
          { key: 'A', text: '(Total Costs ÷ Total Revenue) × 100' },
          { key: 'B', text: '[(Total Financial Benefits - Total Program Costs) ÷ Total Program Costs] × 100' },
          { key: 'C', text: 'Total Employees ÷ Program Cost' },
          { key: 'D', text: 'Program Cost × Interest Rate' },
        ],
        correctAnswer: 'B',
        explanation: 'ROI calculates the net return generated above the capital expended, expressed as a percentage of the total investment.',
      },
      {
        id: 2,
        question: 'In financial business case evaluations, what is the "Payback Period"?',
        options: [
          { key: 'A', text: 'The date employees receive their monthly salary' },
          { key: 'B', text: 'The time required for cumulative cash inflows or cost savings to equal the initial investment' },
          { key: 'C', text: 'The statutory notice period before resignation' },
          { key: 'D', text: 'The bank loan maturity date' },
        ],
        correctAnswer: 'B',
        explanation: 'Payback period measures how quickly an organization recoups its invested capital through savings or revenue gains.',
      },
      {
        id: 3,
        question: 'Why must every robust HR business case evaluate a "Do Nothing / Status Quo" baseline option?',
        options: [
          { key: 'A', text: 'To fill up white space on slide templates' },
          { key: 'B', text: 'To calculate the "Cost of Inaction" (COI) and demonstrate that doing nothing actively bleeds capital' },
          { key: 'C', text: 'Because corporate law requires at least 10 options' },
          { key: 'D', text: 'To allow the CFO to cancel all meetings' },
        ],
        correctAnswer: 'B',
        explanation: 'Highlighting the Cost of Inaction shows executives that the status quo is not free; it carries growing costs in attrition, errors, and lost velocity.',
      },
      {
        id: 4,
        question: 'What does "Net Present Value" (NPV) account for in multi-year capital business cases?',
        options: [
          { key: 'A', text: 'The time value of money: cash received in the future is worth less than cash today due to discount rates' },
          { key: 'B', text: 'Current employee headcount numbers' },
          { key: 'C', text: 'Only the initial purchase price of software' },
          { key: 'D', text: 'Income tax deductions' },
        ],
        correctAnswer: 'A',
        explanation: 'NPV discounts future cash flows back to present value using a hurdle rate, verifying whether long-term investments genuinely create wealth.',
      },
      {
        id: 5,
        question: 'Why should an HRBP partner with an FP&A financial analyst before pitching a major business case to the CFO?',
        options: [
          { key: 'A', text: 'So the finance analyst can deliver the presentation instead of the HRBP' },
          { key: 'B', text: 'To validate accounting assumptions, depreciation schedules, and metrics, ensuring unassailable credibility' },
          { key: 'C', text: 'To hide program costs from the board' },
          { key: 'D', text: 'Finance analysts are legally required to sign all HR emails' },
        ],
        correctAnswer: 'B',
        explanation: 'Having FP&A co-validate financial formulas ensures the CFO cannot dismiss your business case on technical financial grounds.',
      },
    ],
  },

  // =========================================================================
  // DAY 19
  // =========================================================================
  19: {
    dayNumber: 19,
    financialImpact: {
      title: 'Cost of Stakeholder Friction & Decision Latency',
      metricExample:
        'A 30-day delay in executive decision-making on key engineering leadership hiring costs ₹15 Lakhs in delayed project billing and lost team momentum.',
      formula: 'Decision Delay Cost = Days of Latency × Daily Revenue Impact of Stalled Delivery',
      cfoTip:
        'Frame executive cadences to Finance: "Structured bi-weekly stakeholder cadences compress our operational decision cycles from 35 days to 8 days, accelerating project margin realization."',
    },
    legalCompliance: {
      actTitle: 'Trade Unions Act, 1926 & Industrial Disputes Act, 1947',
      sections: 'Section 15, 18 of Trade Unions Act 1926 and Section 36 of Industrial Disputes Act',
      keyRule:
        'Governs collective bargaining rights and lawful union representation. Section 36 guarantees workmen the right to be represented by registered trade union officers in any proceedings under the Act. Dealing with trade union representatives requires formal bilateral protocols.',
      complianceCheck:
        'Ensure meetings with employee representatives and trade union executives maintain formal written agendas, agreed minutes, and bilateral sign-offs.',
    },
    scenarioSimulation: {
      dilemma:
        'A powerful Business Unit Head with 15 years tenure refuses to meet with you, declaring: "I’ve been running this business before you were born. I don’t need an HRBP." His division currently suffers the company’s highest voluntary turnover.',
      options: [
        {
          key: 'A',
          text: 'Complain immediately to the Group CHRO and demand that the CHRO order the BU Head to meet with you.',
          isCorrect: false,
          feedback:
            'Incorrect. Running to executive authority burns your relational bridge and cements the BU Head’s view of HR as an adversarial bureaucrat.',
        },
        {
          key: 'B',
          text: 'Keep sending calendar invites that he repeatedly declines, then give up entirely.',
          isCorrect: false,
          feedback:
            'Incorrect. Passive avoidance allows turnover to worsen while confirming to the leader that you have nothing valuable to contribute.',
        },
        {
          key: 'C',
          text: 'Deliver a quiet operational win first: unblock his toughest technical vacancy within 2 weeks, then request 15 minutes to review candidate pipeline data and listen to his commercial goals.',
          isCorrect: true,
          feedback:
            'Correct! Earning trust with skeptical operators requires demonstrating operational competence before attempting strategic coaching.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'In Mendelow’s Stakeholder Influence-Interest Matrix, how should you manage stakeholders with "High Influence and High Interest"?',
        options: [
          { key: 'A', text: 'Monitor with minimal contact' },
          { key: 'B', text: 'Manage closely: involve actively in co-design, hold frequent 1:1 strategic syncs' },
          { key: 'C', text: 'Send broadcast emails only' },
          { key: 'D', text: 'Exclude them from all decisions' },
        ],
        correctAnswer: 'B',
        explanation: 'High Influence / High Interest stakeholders are your primary business partners who must be managed closely through continuous alignment.',
      },
      {
        id: 2,
        question: 'Under Section 36 of the Industrial Disputes Act 1947, a workman in a dispute has the statutory right to:',
        options: [
          { key: 'A', text: 'Be represented by an officer of a registered trade union of which they are a member' },
          { key: 'B', text: 'Demand immediate payment of ₹1 Crore' },
          { key: 'C', text: 'Lock factory gates unlawfully' },
          { key: 'D', text: 'Refuse all court appearances' },
        ],
        correctAnswer: 'A',
        explanation: 'Section 36 provides that workmen may be represented in conciliation or tribunal proceedings by authorized union officers.',
      },
      {
        id: 3,
        question: 'According to David Maister’s Trust Equation, Trustworthiness equals:',
        options: [
          { key: 'A', text: 'Title + Salary + Office Size' },
          { key: 'B', text: '(Credibility + Reliability + Intimacy) ÷ Self-Orientation' },
          { key: 'C', text: 'Authority multiplied by Power' },
          { key: 'D', text: 'Total Years of Service' },
        ],
        correctAnswer: 'B',
        explanation: 'The Trust Equation proves that trust is destroyed by high Self-Orientation (putting your own ego/agenda above the partner’s needs).',
      },
      {
        id: 4,
        question: 'What is the primary danger of acting as an administrative "note-taker" during executive leadership meetings?',
        options: [
          { key: 'A', text: 'Your handwriting gets messy' },
          { key: 'B', text: 'Business executives will perceive you as subordinate clerical staff rather than an indispensable commercial peer' },
          { key: 'C', text: 'You miss your lunch break' },
          { key: 'D', text: 'It violates the Trade Unions Act' },
        ],
        correctAnswer: 'B',
        explanation: 'HRBPs must contribute strategic insights, challenge assumptions respectfully, and link human capital data to business strategy.',
      },
      {
        id: 5,
        question: 'What is the ideal purpose-driven cadence for strategic HRBP partnering with a Business Unit Head?',
        options: [
          { key: 'A', text: 'Meeting once every 3 years' },
          { key: 'B', text: 'Bi-weekly 30-minute strategic syncs + Monthly 45-minute talent health and metric reviews' },
          { key: 'C', text: 'Daily 3-hour policy compliance sessions' },
          { key: 'D', text: 'Communicating only during performance disciplinary emergencies' },
        ],
        correctAnswer: 'B',
        explanation: 'Predictable, focused bi-weekly syncs combined with monthly scorecard deep-dives build rhythm without consuming excessive executive bandwidth.',
      },
    ],
  },

  // =========================================================================
  // DAY 20
  // =========================================================================
  20: {
    dayNumber: 20,
    financialImpact: {
      title: 'Total HRBP Enterprise Value Creation',
      metricExample:
        'An elite strategic HRBP earning ₹20L CTC delivers ₹1.4 Crore in quantifiable financial return annually through reduced attrition, faster hiring ramp velocity, and averted litigation — an exceptional 7× return on investment.',
      formula: 'HRBP Value Creation ROI = (Annual Attrition Savings + Ramp Productivity Gains + Recruitment Savings) ÷ HRBP Annual CTC',
      cfoTip:
        'Summarize your value at year-end: "Our HRBP initiatives delivered ₹1.2 Crore in audited cost avoidance and revenue acceleration this fiscal year, representing a 6.2× return on investment."',
    },
    legalCompliance: {
      actTitle: 'India’s 4 New Labour Codes (2020) & Statutory Transition',
      sections: 'Code on Wages (2019), Industrial Relations Code (2020), Social Security Code (2020), OSH Code (2020)',
      keyRule:
        'Amalgamates 29 central labor laws into 4 unified codes: standardized 50% basic wage definition, enhanced fixed-term employment rules, gig-worker social security, and threshold changes for standing orders (300 workers).',
      complianceCheck:
        'Audit your organization’s readiness checklist: wage structure alignment, gig-worker contractor policies, and standing orders thresholds ahead of nationwide operationalization.',
    },
    scenarioSimulation: {
      dilemma:
        'You have completed the 20-Day HRBP Capability Program. Your Business Unit VP asks during a 5-minute coffee check-in: "So you completed that course. What did you learn, and what will you do differently for my team?"',
      options: [
        {
          key: 'A',
          text: 'Recite all 20 module titles from memory, listing every theoretical framework you studied.',
          isCorrect: false,
          feedback:
            'Incorrect. An executive does not want a syllabus recitation. They want to know what changes in their P&L delivery.',
        },
        {
          key: 'B',
          text: 'Say: "I learned a great deal about HR models, but I need a few months to think about how to apply it."',
          isCorrect: false,
          feedback:
            'Incorrect. Passive hesitation signals that the training did not translate into immediate workplace competence.',
        },
        {
          key: 'C',
          text: 'Present your 100-Day Executive Transition Roadmap: 3 quick operational wins in Month 1, 2 strategic capability projects by Month 2, and 1 transformational project with ₹40L impact targets by Day 100.',
          isCorrect: true,
          feedback:
            'Correct! Delivering a concrete 100-day execution plan with measurable financial targets cements your reputation as an elite Strategic Business Partner.',
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        question: 'Which four comprehensive Labour Codes were enacted by the Indian Parliament to replace 29 legacy labor laws?',
        options: [
          { key: 'A', text: 'IT Code, Banking Code, Tax Code, Company Code' },
          { key: 'B', text: 'Code on Wages, Industrial Relations Code, Code on Social Security, and Occupational Safety, Health & Working Conditions (OSH) Code' },
          { key: 'C', text: 'Central Civil Services Code, Railway Code, Military Code, Municipal Code' },
          { key: 'D', text: 'SEBI Code, RBI Code, IRDAI Code, PFRDA Code' },
        ],
        correctAnswer: 'B',
        explanation: 'The 4 Labour Codes consolidate 29 central statutes into Wages, Industrial Relations, Social Security, and Occupational Safety & Health.',
      },
      {
        id: 2,
        question: 'What is the benchmark Target Return on Investment (ROI) an elite strategic HRBP should aim to deliver relative to their CTC?',
        options: [
          { key: 'A', text: 'Zero return (HR is strictly an administrative cost center)' },
          { key: 'B', text: '5× to 8× their annual compensation in measurable cost avoidance and productivity acceleration' },
          { key: 'C', text: '100× weekly' },
          { key: 'D', text: 'Only positive feedback on office parties' },
        ],
        correctAnswer: 'B',
        explanation: 'Through reduced attrition, lower agency spend, faster onboarding ramps, and dispute avoidance, a strategic partner generates 5-8× their CTC in enterprise value.',
      },
      {
        id: 3,
        question: 'Under the Industrial Relations Code 2020, what is the revised threshold for mandatory Standing Orders and government layoff permission?',
        options: [
          { key: 'A', text: '20 workers' },
          { key: 'B', text: '300 workers (up from the legacy 100-worker threshold)' },
          { key: 'C', text: '10,000 workers' },
          { key: 'D', text: 'All thresholds were completely abolished' },
        ],
        correctAnswer: 'B',
        explanation: 'The IR Code 2020 increases the threshold for government layoff/retrenchment permission and standing orders from 100 to 300 workers.',
      },
      {
        id: 4,
        question: 'What are the three distinct phases of the Executive 100-Day HRBP Transition Blueprint?',
        options: [
          { key: 'A', text: 'Complain, Criticize, Conform' },
          { key: 'B', text: 'Days 1-30: Discover & Audit → Days 31-60: Align & Co-Create → Days 61-100: Architect & Deliver' },
          { key: 'C', text: 'Hiring, Firing, Retiring' },
          { key: 'D', text: 'Vacation, Onboarding, Exit' },
        ],
        correctAnswer: 'B',
        explanation: 'A 100-day plan balances early discovery and listening tours with pilot calibration and scalable long-term execution.',
      },
      {
        id: 5,
        question: 'What is the defining career differentiator that elevates an HRBP to Chief Human Resources Officer (CHRO)?',
        options: [
          { key: 'A', text: 'Knowing how to format Excel cells with colors' },
          { key: 'B', text: 'Deep commercial acumen, enterprise business literacy, and the courage to challenge executive groupthink' },
          { key: 'C', text: 'Never questioning senior leaders’ decisions' },
          { key: 'D', text: 'Spending 30 years in payroll processing' },
        ],
        correctAnswer: 'B',
        explanation: 'CHROs are enterprise board advisors who combine human capital science with fearless commercial truth-telling.',
      },
    ],
  },
};
