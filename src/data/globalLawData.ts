export interface ComparisonRow {
  dimension: string;
  us: string;
  uk: string;
  eu: string;
}

export interface HiringAcrossBorders {
  jurisdictionId: 'us' | 'uk' | 'eu';
  jurisdictionName: string;
  flag: string;
  threePreOfferMustDos: [string, string, string];
  biggestLegalRisk: string;
}

export interface LifecycleGate {
  gate: string;
  citation: string;
  rule: string;
  hrbpAction: string;
}

export interface LifecycleStage {
  stageId: 'hiring' | 'onboarding' | 'managing' | 'exiting';
  title: string;
  gates: LifecycleGate[];
}

export interface StatuteRef {
  name: string;
  year: string;
  governs: string;
  covers: string;
  keyHrbpObligation: string;
  scope: 'Federal' | 'State' | 'National' | 'EU Directive';
}

export interface ComplianceLandmine {
  id: number;
  name: string;
  whatHrGetsWrong: string;
  legalExposure: string;
  penaltyLocal: string;
  penaltyEquivalent: string; // ₹ and $
  avoidanceRule: string;
}

export interface FinancialImpactModel {
  title: string;
  formula: string;
  workedExampleTitle: string;
  workedExampleCalculation: string;
  workedExampleTotal: string;
  cfoSentence: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  stage: 'Hiring' | 'Onboarding' | 'Managing' | 'Exiting';
  citation: string;
  severity: 'Critical' | 'High' | 'Medium';
  penaltyScore: number; // for ranking "fix these first"
  description: string;
  actionRequired: string;
  defaultStatus: 'green' | 'amber' | 'red';
}

export interface ScenarioSimulation {
  title: string;
  context: string;
  question: string;
  options: {
    letter: 'A' | 'B' | 'C';
    text: string;
    isCorrect: boolean;
    analysis: string;
    consequence: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface JurisdictionData {
  id: 'us' | 'uk' | 'eu';
  name: string;
  fullName: string;
  flag: string;
  currencyCode: 'USD' | 'GBP' | 'EUR';
  currencySymbol: string;
  overview: {
    title: string;
    paragraphs: string[];
    realCompanyCases: {
      company: string;
      year: string;
      matter: string;
      outcome: string;
      lessonForHrbp: string;
    }[];
  };
  lifecycleStages: LifecycleStage[];
  statutes: StatuteRef[];
  landmines: ComplianceLandmine[];
  financialImpact: FinancialImpactModel;
  checklist: ChecklistItem[];
  scenario: ScenarioSimulation;
  quiz: QuizQuestion[];
}

// ============================================================================
// MASTER COMPARISON MATRIX (12 Dimensions: US vs UK vs EU)
// ============================================================================
export const masterComparisonMatrix: ComparisonRow[] = [
  {
    dimension: '1. Employment Relationship Model',
    us: 'At-Will presumption in 49 states (Montana exception). Either party may terminate at any time for any reason or no reason, absent statutory discrimination, retaliation, or public policy breach.',
    uk: 'Contractual relationship governed by common law and statutory protections. Dismissal requires one of 5 statutory fair reasons once employee has 2 years of qualifying service.',
    eu: 'Constitutional worker-protection model. Dismissal is heavily regulated and restricted; requires documented objective operational/economic or personal grounds; collective dismissals trigger mandatory social plans.',
  },
  {
    dimension: '2. Probation Period Norms & Legal Limits',
    us: 'No statutory concept of probation. "Probationary" designations can inadvertently undermine at-will status if language implies permanent tenure thereafter.',
    uk: 'Customary 3–6 months. Contractual notice can be shorter (e.g. 1 week), but statutory protections against discrimination and whistleblowing apply from Day 1.',
    eu: 'Strict statutory maximums vary by member state (e.g. 6 months in Germany §622 BGB; 2–4 months in France depending on cadre status; 1–2 months in Netherlands). Extended probation is legally void.',
  },
  {
    dimension: '3. Written Contract Requirement',
    us: 'Not legally required for at-will employment; offer letters typically state at-will disclaimer. Employment contracts reserved for executives.',
    uk: 'Written Statement of Employment Particulars ("Section 1 Statement") is a mandatory Day-1 right under Employment Rights Act 1996 for both employees and workers.',
    eu: 'Mandatory written documentation under Directive (EU) 2019/1152 (Transparent and Predictable Working Conditions). Must detail pay, hours, leave, notice, and social security within 7 days to 1 month.',
  },
  {
    dimension: '4. Notice Period Norms (During & Post-Probation)',
    us: 'Statutorily 0 days (immediate exit). Customary courtesy is 2 weeks, but not legally enforceable absent executive contract or WARN Act trigger (60 days).',
    uk: 'Statutory minimum: 1 week after 1 month service, rising to 1 week per year of service up to 12 weeks. Contractual notice often 1–3 months (or garden leave).',
    eu: 'Statutory notice scales by service and age (e.g. Germany 4 weeks to 7 months §622 BGB; France 1 to 3 months for cadres). Cannot be unilaterally waived without full pay in lieu.',
  },
  {
    dimension: '5. Termination Grounds (Reason Required?)',
    us: 'No business or performance reason required legally under pure at-will. However, lack of documented business justification invites discrimination and pretext lawsuits.',
    uk: 'After 2 years service, employer must prove one of 5 fair reasons: Capability/Performance, Conduct, Redundancy, Statutory Illegality, or Some Other Substantial Reason (SOSR).',
    eu: 'Strict justification required from day 1 or end of probation. In Germany (KSchG applies if >10 staff), dismissal must be socially justified (operational, conduct, or personal reasons). High burden of proof.',
  },
  {
    dimension: '6. Severance Obligations',
    us: 'No federal or statutory severance entitlement. Severance is purely contractual or offered in exchange for a signed OWBPA/ADEA release of claims.',
    uk: 'Statutory Redundancy Pay (SRP) applies after 2 years service based on age, service, and statutory weekly cap (£700/week 2024-25 limit, max £21,000).',
    eu: 'Mandatory statutory severance in most countries (e.g. France indemnité de licenciement; Spain 20–33 days pay per year; Italy TFR accumulation fund). Often augmented by Works Council social plans.',
  },
  {
    dimension: '7. Statutory Minimum Paid Leave',
    us: '0 statutory paid vacation days under federal law (FLSA). Some states mandate earned sick leave, but vacation remains purely discretionary.',
    uk: '5.6 weeks (28 days for full-time employee, can include 8 UK bank holidays) under Working Time Regulations 1998. Cannot be paid out in lieu during employment.',
    eu: 'Statutory minimum 4 weeks (20 days) under Directive 2003/88/EC; member states mandate more (France: 25 days + RTT days; Germany: 20–24 days; Sweden: 25 days) plus public holidays.',
  },
  {
    dimension: '8. Working Time Limits & Overtime Rules',
    us: 'No maximum weekly hour cap. FLSA requires 1.5x overtime pay after 40 hours/week for non-exempt employees. Strict salary and duties tests for exempt status.',
    uk: 'Maximum 48-hour average working week over a 17-week reference period. Employees can sign an individual voluntary opt-out. Mandatory 11 consecutive hours daily rest.',
    eu: 'Strict 48-hour weekly maximum (including overtime) under Directive 2003/88/EC. CJEU CCOO ruling mandates employers install objective, reliable time-tracking systems.',
  },
  {
    dimension: '9. Minimum Wage Mechanism',
    us: 'Federal minimum wage ($7.25/hr unchanged since 2009), but state/city laws supersede (e.g. California $16.00/hr, Washington $16.28/hr, Fast Food CA $20.00/hr).',
    uk: 'National Living Wage (NLW) set annually by Low Pay Commission; legally binding across England, Scotland, Wales, and Northern Ireland (rates reviewed every April).',
    eu: 'Directive (EU) 2022/2041 on Adequate Minimum Wages. Some countries use statutory minimums (Germany, France SMIC), others rely exclusively on sectoral collective agreements (Nordics, Austria).',
  },
  {
    dimension: '10. Discrimination Protection Scope',
    us: 'Protected classes under Title VII, ADEA (age 40+), ADA, GINA. Individual disparate treatment and disparate impact doctrines. EEOC filing is prerequisite to federal lawsuit.',
    uk: 'Equality Act 2010 covers 9 Protected Characteristics (age, disability, gender reassignment, marriage, pregnancy, race, religion, sex, sexual orientation). Uncapped compensation for discrimination.',
    eu: 'EU Equal Treatment Directives (2000/78/EC & 2006/54/EC) enforced rigorously by national courts and CJEU. Shift of burden of proof once prima facie bias is demonstrated.',
  },
  {
    dimension: '11. Employee Data Privacy Regime',
    us: 'Sectoral / state-based (e.g. California CCPA/CPRA, Illinois BIPA for biometrics). Generally broad employer right to monitor company equipment with disclosure.',
    uk: 'UK GDPR and Data Protection Act 2018. Strict limits on employee monitoring, lawful basis required, right of access (DSARs commonly weaponized in employment disputes).',
    eu: 'EU GDPR (Regulation 2016/679) Article 88. Employee consent is generally invalid due to power imbalance; requires legitimate interest or legal obligation; severe fines up to €20M or 4% global turnover.',
  },
  {
    dimension: '12. Union & Works Council Rights',
    us: 'NLRA governs private sector unions. Secret-ballot NLRB elections; "Right-to-work" laws in 26 states. No mandatory works councils or board co-determination.',
    uk: 'Voluntary trade union recognition or statutory recognition via CAC if >50% support. Information and Consultation Regulations (ICE) apply if requested by 10% of staff.',
    eu: 'Mandatory Works Councils (e.g. Germany Betriebsrat if >5 employees; France CSE if >11 employees). Extensive co-determination rights over hiring, restructuring, software monitoring, and bonuses.',
  },
];

// ============================================================================
// HIRING ACROSS BORDERS QUICK-REFERENCE CARDS
// ============================================================================
export const hiringAcrossBordersCards: HiringAcrossBorders[] = [
  {
    jurisdictionId: 'us',
    jurisdictionName: 'United States',
    flag: '🇺🇸',
    threePreOfferMustDos: [
      '1. Classify the role precisely as Exempt vs. Non-Exempt under the FLSA duties test and applicable state salary threshold (e.g., California requires 2x state minimum wage).',
      '2. Audit the job posting for salary transparency compliance in mandatory jurisdictions (CA, NY, CO, WA) and eliminate salary history inquiries from application forms.',
      '3. Verify physical right to work (Form I-9) protocols and ensure any pre-employment background check complies with FCRA stand-alone disclosure rules and state "Ban the Box" gates.',
    ],
    biggestLegalRisk:
      'Worker Misclassification: Treating a worker as an independent contractor (1099) or misclassifying an employee as FLSA-exempt exposes the company to retroactive overtime claims, IRS back payroll taxes, state penalties, and crippling wage-and-hour class actions.',
  },
  {
    jurisdictionId: 'uk',
    jurisdictionName: 'United Kingdom',
    flag: '🇬🇧',
    threePreOfferMustDos: [
      '1. Conduct a compliant Right to Work check (using UK Home Office digital share codes or statutory document check) prior to employment day 1 to preserve statutory excuse.',
      '2. Issue the written Principal Statement of Terms (Section 1 Statement) on or before Day 1, explicitly detailing pay, working hours, holiday entitlement, and pension auto-enrolment.',
      '3. Determine employment status cleanly (Employee vs. Worker vs. Self-Employed Contractor) and issue an off-payroll Status Determination Statement (SDS) under IR35 if engaging via an intermediary.',
    ],
    biggestLegalRisk:
      'Uncapped Discrimination & Whistleblowing Claims: While ordinary unfair dismissal requires 2 years of qualifying service, claims under the Equality Act 2010 (discrimination, failure to make reasonable adjustments) and whistleblowing have Day-1 standing with no statutory cap on damages.',
  },
  {
    jurisdictionId: 'eu',
    jurisdictionName: 'European Union',
    flag: '🇪🇺',
    threePreOfferMustDos: [
      '1. Determine the exact applicable national law and mandatory collective bargaining agreement (CBA) classification (e.g. French Convention Collective Syntec, German Tarifvertrag).',
      '2. Notify or consult the local Works Council / CSE if required by national co-determination law prior to hiring or creating new role tiers.',
      '3. Draft an Article 88 GDPR-compliant employee privacy notice and execute a written employment contract adhering to Directive (EU) 2019/1152 transparent terms standards.',
    ],
    biggestLegalRisk:
      'Ignoring Works Council Co-Determination & Restructuring Invalidation: Attempting unilateral operational changes, software monitoring rollouts, or workforce exits without formal Works Council information and consultation can result in court injunctions halting company operations, nullified terminations, and severe civil penalties.',
  },
];

// ============================================================================
// JURISDICTIONS DATA (US, UK, EU)
// ============================================================================
export const jurisdictionsData: Record<'us' | 'uk' | 'eu', JurisdictionData> = {
  // ==========================================================================
  // 1. UNITED STATES
  // ==========================================================================
  us: {
    id: 'us',
    name: 'United States',
    fullName: 'United States of America (Federal & Key State Jurisdictions)',
    flag: '🇺🇸',
    currencyCode: 'USD',
    currencySymbol: '$',
    overview: {
      title: 'The Philosophy of Employment-at-Will & The Multi-Layered Regulatory Matrix',
      paragraphs: [
        'The foundational doctrine of United States employment law is Employment-at-Will, recognized in 49 of 50 states (with Montana as the sole statutory exception under its Wrongful Discharge from Employment Act). Under this common law doctrine, an employment relationship may be terminated by either the employer or the employee at any time, for any reason or for no reason at all, with or without prior notice. However, HRBPs must understand that pure at-will employment is heavily circumscribed by a dense tapestry of federal civil rights statutes, state constitutions, administrative agency rules, and public policy exceptions. Terminating an employee for an illegal reason—such as race, sex, age, disability, pregnancy, or in retaliation for exercising statutory rights—instantly nullifies the at-will shield and exposes the organization to jury trials and punitive damages.',
        'The sources of US employment law operate on a dual-sovereignty hierarchy: Federal law sets the baseline floor (such as Title VII, the FLSA, ADA, and FMLA), but states and municipalities possess the constitutional authority to grant greater protections. In contemporary practice, leading states such as California, New York, Washington, Colorado, and Illinois have diverged radically from federal baselines, introducing expansive paid family leave, mandatory salary range transparency on job postings, strict algorithmic hiring audits (e.g., NYC Local Law 144), and blanket prohibitions on non-compete agreements. An HRBP operating in the US cannot manage to a single federal standard; policies must be calibrated to the specific state and city where the employee physically performs work, regardless of where the company is headquartered.',
        'The institutional machinery of US labor law is adversarial and split between specialized administrative regulators and the judicial court system. Federal agencies such as the Equal Employment Opportunity Commission (EEOC), the Department of Labor (DoL), the National Labor Relations Board (NLRB), and the Occupational Safety and Health Administration (OSHA) investigate charges, issue binding guidance, and initiate enforcement actions. In discrimination claims, a complainant must first exhaust administrative remedies by filing a charge with the EEOC or state equivalent before obtaining a "Right-to-Sue" letter to enter federal district court. Because civil litigation in the US features broad pretrial discovery and jury trials that award emotional distress and punitive damages, non-compliance carries financial risk far exceeding statutory fines.',
      ],
      realCompanyCases: [
        {
          company: 'Uber Technologies',
          year: '2020–2022',
          matter: 'Worker Classification Under California AB 5 and Proposition 22',
          outcome: 'Settled multi-district class actions for over $100M+ and spent over $200M sponsoring ballot measures to maintain hybrid gig worker classification.',
          lessonForHrbp: 'Misclassifying core operational workers as independent contractors to circumvent benefits and overtime creates catastrophic class action exposure under economic reality and ABC tests.',
        },
        {
          company: 'Google / Alphabet',
          year: '2021',
          matter: 'DoL OFCCP Pay Equity and Systemic Hiring Disparity Audit',
          outcome: 'Paid $3.8M in back pay and restitution to female software engineers and Asian applicants following statistical wage audit findings.',
          lessonForHrbp: 'Federal contractors face mandatory annual affirmative action audits where statistical pay disparities between similarly situated job clusters create immediate back-pay liabilities.',
        },
        {
          company: 'Twitter / X Corp',
          year: '2022–2023',
          matter: 'Mass Layoffs and Federal & California WARN Act Triggers',
          outcome: 'Faced multiple federal lawsuits and arbitration demands for terminating over 50% of staff with severance packages that allegedly circumvented the mandatory 60-day advance notice requirement.',
          lessonForHrbp: 'Rapid corporate restructurings that cross the 50-person or 33% threshold trigger strict statutory notice periods that cannot be replaced with informal payments without legal releases.',
        },
      ],
    },
    lifecycleStages: [
      {
        stageId: 'hiring',
        title: 'Stage A: Hiring & Selection Gate',
        gates: [
          {
            gate: 'Job Postings & Pay Transparency',
            citation: 'CA SB 1162 / NY Labor Law § 194-b / CO Rev. Stat. § 8-5-201',
            rule: 'Mandatory inclusion of bona fide salary ranges and benefits summaries in all public job postings in covered states.',
            hrbpAction: 'Publish verified minimum and maximum base salary bands on all external and internal job descriptions before posting.',
          },
          {
            gate: 'Salary History Ban',
            citation: 'State statutes (e.g. CA Labor Code § 432.3, NY Lab. Law § 194-a)',
            rule: 'Prohibits asking an applicant about current or prior compensation, wages, or equity compensation.',
            hrbpAction: 'Train recruiters and remove all compensation history fields from ATS application forms and interview scorecards.',
          },
          {
            gate: 'Background Checks & Stand-Alone Disclosure',
            citation: 'Fair Credit Reporting Act (FCRA) 15 U.S.C. § 1681',
            rule: 'Employer must provide a clear, conspicuous written disclosure in a document consisting solely of the disclosure before procuring a consumer report.',
            hrbpAction: 'Ensure background consent forms contain zero liability release language and provide pre-adverse action notices with 5-day response windows.',
          },
          {
            gate: 'AI Hiring Tool Audits',
            citation: 'NYC Local Law 144 / EEOC Algorithmic Guidance',
            rule: 'Automated employment decision tools (AEDTs) must undergo an annual independent bias audit published publicly.',
            hrbpAction: 'Audit AI resume screeners and video interview tools for disparate impact across race, ethnicity, and sex prior to deployment.',
          },
        ],
      },
      {
        stageId: 'onboarding',
        title: 'Stage B: Onboarding & Classification Gate',
        gates: [
          {
            gate: 'Right to Work Verification',
            citation: 'Immigration Reform and Control Act (IRCA) 8 U.S.C. § 1324a / Form I-9',
            rule: 'Employer must complete Section 2 of Form I-9 within 3 business days of employee hire date via physical or authorized remote inspection.',
            hrbpAction: 'Verify original unexpired List A or List B+C identity and work authorization documents within 72 hours of Day 1.',
          },
          {
            gate: 'FLSA Exemption Designation',
            citation: 'Fair Labor Standards Act 29 U.S.C. § 213(a)(1)',
            rule: 'Employees must meet both the salary basis threshold ($844/wk federal, higher in CA/NY) AND the executive, administrative, or professional duties test.',
            hrbpAction: 'Maintain written job descriptions documenting exempt decision-making discretion; audit timecards for non-exempt staff.',
          },
          {
            gate: 'Mandatory Policy & Harassment Notices',
            citation: 'State mandates (CA DFEH-185, NY Labor Law § 201-g, IL WRA)',
            rule: 'Provide written anti-harassment policies, complaint procedures, and schedule mandatory interactive training within specified timeframes.',
            hrbpAction: 'Enroll new supervisors and individual contributors in state-compliant sexual harassment prevention modules during first 30 days.',
          },
        ],
      },
      {
        stageId: 'managing',
        title: 'Stage C: Managing, Leave & Accommodations',
        gates: [
          {
            gate: 'Protected Leave Administration',
            citation: 'Family and Medical Leave Act (FMLA) 29 U.S.C. § 2601 / State Paid Leave',
            rule: 'Eligible employees (>1 yr service, >1,250 hrs, 50+ staff in 75-mi radius) entitled to 12 weeks job-protected unpaid leave.',
            hrbpAction: 'Issue Notice of Eligibility within 5 business days of notice; track intermittent leave hours meticulously without retaliation.',
          },
          {
            gate: 'Interactive Disability Accommodation',
            citation: 'Americans with Disabilities Act (ADA) 42 U.S.C. § 12112',
            rule: 'Employer must engage in a good-faith, timely, interactive process with an employee requesting reasonable accommodation for a disability.',
            hrbpAction: 'Document all meetings, medical notes, and alternative accommodations explored before claiming "undue hardship".',
          },
          {
            gate: 'NLRA Protected Concerted Activity',
            citation: 'National Labor Relations Act Section 7 & 8(a)(1)',
            rule: 'Employees have the statutory right to discuss wages, benefits, and working conditions without employer interference or discipline.',
            hrbpAction: 'Review employee handbooks to eliminate overbroad confidentiality, non-disparagement, or social media restrictions on wage discussions.',
          },
        ],
      },
      {
        stageId: 'exiting',
        title: 'Stage D: Separation & Restructuring Gate',
        gates: [
          {
            gate: 'WARN Act Notice Triggers',
            citation: 'Worker Adjustment and Retraining Notification Act 29 U.S.C. § 2101 / "Mini-WARN"',
            rule: '60 days written notice required for plant closings (50+ workers) or mass layoffs (500+ workers, or 50–499 if 33% of active workforce).',
            hrbpAction: 'Model 90-day rolling termination numbers to prevent crossing aggregation thresholds without 60-day statutory notice.',
          },
          {
            gate: 'Final Paycheck Timelines',
            citation: 'State Labor Codes (e.g., CA Labor Code § 201, NY Labor Law § 191)',
            rule: 'In California, involuntary termination requires all earned wages and accrued PTO paid immediately at the time of firing.',
            hrbpAction: 'Have final check or direct deposit ready at the termination meeting; calculating waiting time penalties ($30/day up to 30 days pay in CA).',
          },
          {
            gate: 'OWBPA Severance Release Standards',
            citation: 'Older Workers Benefit Protection Act 29 U.S.C. § 626(f)',
            rule: 'Releases for employees age 40+ must provide 21 days to consider (45 days for group layoffs) and a 7-day post-signing revocation window.',
            hrbpAction: 'Include demographic decisional unit disclosure charts (ages and job titles selected/not selected) in all group separation packages.',
          },
        ],
      },
    ],
    statutes: [
      {
        name: 'Title VII of the Civil Rights Act',
        year: '1964',
        governs: 'Prohibits employment discrimination based on race, color, religion, sex (including sexual orientation and gender identity), and national origin.',
        covers: 'Employers with 15 or more employees.',
        keyHrbpObligation: 'Conduct objective investigations, eliminate disparate impact in hiring/promotion, and enforce strict anti-retaliation policies.',
        scope: 'Federal',
      },
      {
        name: 'Age Discrimination in Employment Act (ADEA)',
        year: '1967',
        governs: 'Protects individuals who are 40 years of age or older from employment discrimination.',
        covers: 'Employers with 20 or more employees.',
        keyHrbpObligation: 'Ensure performance reviews and layoff selections are strictly based on documented metrics, not age-correlated proxies.',
        scope: 'Federal',
      },
      {
        name: 'Americans with Disabilities Act (ADA)',
        year: '1990',
        governs: 'Prohibits discrimination against qualified individuals with disabilities; mandates reasonable accommodations.',
        covers: 'Employers with 15 or more employees.',
        keyHrbpObligation: 'Execute documented interactive dialogues with employees; refrain from medical inquiries prior to conditional offer.',
        scope: 'Federal',
      },
      {
        name: 'Fair Labor Standards Act (FLSA)',
        year: '1938',
        governs: 'Federal minimum wage, overtime pay (1.5x after 40 hrs), recordkeeping, and youth employment standards.',
        covers: 'Enterprise coverage (> $500k annual revenue) and individual workers engaged in interstate commerce.',
        keyHrbpObligation: 'Correctly classify roles as exempt vs. non-exempt using duties tests; maintain 3 years of precise payroll records.',
        scope: 'Federal',
      },
      {
        name: 'Family and Medical Leave Act (FMLA)',
        year: '1993',
        governs: 'Grants up to 12 weeks of unpaid, job-protected leave per year for qualifying family and medical reasons.',
        covers: 'Employers with 50+ employees within a 75-mile radius; employees with 12 months service and 1,250 hours.',
        keyHrbpObligation: 'Provide statutory eligibility notices within 5 business days; restore employee to identical or equivalent role upon return.',
        scope: 'Federal',
      },
      {
        name: 'WARN Act',
        year: '1988',
        governs: 'Requires 60 calendar days advance written notice of plant closings and mass layoffs.',
        covers: 'Employers with 100 or more full-time employees.',
        keyHrbpObligation: 'Issue notices to affected employees, union reps, state dislocated worker units, and local elected officials 60 days before exits.',
        scope: 'Federal',
      },
      {
        name: 'National Labor Relations Act (NLRA)',
        year: '1935',
        governs: 'Protects the rights of employees to engage in collective bargaining and concerted protected activities.',
        covers: 'Most private sector employers regardless of union presence.',
        keyHrbpObligation: 'Ensure employee handbooks do not restrict discussions of wages, working conditions, or union organizing.',
        scope: 'Federal',
      },
      {
        name: 'Fair Credit Reporting Act (FCRA)',
        year: '1970',
        governs: 'Regulates consumer reporting agencies and employers utilizing third-party background checks.',
        covers: 'All employers procuring consumer reports for employment purposes.',
        keyHrbpObligation: 'Provide stand-alone written disclosure, obtain written authorization, and execute pre-adverse and adverse action notices.',
        scope: 'Federal',
      },
      {
        name: 'Genetic Information Nondiscrimination Act (GINA)',
        year: '2008',
        governs: 'Prohibits the use of genetic information in employment decisions; restricts acquisition of genetic information.',
        covers: 'Employers with 15 or more employees.',
        keyHrbpObligation: 'Include statutory safe harbor language on all medical certification requests to prevent accidental receipt of genetic data.',
        scope: 'Federal',
      },
      {
        name: 'USERRA',
        year: '1994',
        governs: 'Protects civilian job rights and benefits for veterans and members of Reserve components.',
        covers: 'All employers regardless of size.',
        keyHrbpObligation: 'Guarantee reemployment in escalator position upon return from military service with accrued seniority.',
        scope: 'Federal',
      },
      {
        name: 'Older Workers Benefit Protection Act (OWBPA)',
        year: '1990',
        governs: 'Amends ADEA to regulate waivers of age claims in severance agreements.',
        covers: 'Employers offering severance to workers age 40+.',
        keyHrbpObligation: 'Provide 21/45 days consideration, 7-day revocation, advice to consult counsel, and demographic informational disclosures.',
        scope: 'Federal',
      },
      {
        name: 'PUMP for Nursing Mothers Act',
        year: '2022',
        governs: 'Expands FLSA protections for lactating employees to express breast milk during work hours.',
        covers: 'Virtually all employers covered by FLSA.',
        keyHrbpObligation: 'Provide reasonable break time and a private space (other than a bathroom) shielded from view and free from intrusion.',
        scope: 'Federal',
      },
      {
        name: 'California Fair Employment & Housing Act (FEHA)',
        year: '1959 / 1980',
        governs: 'California state civil rights law; broader protected classes and lower liability thresholds than Title VII.',
        covers: 'California employers with 5 or more employees.',
        keyHrbpObligation: 'Enforce strict supervisor liability for harassment; provide 2 hours of biennial supervisor training.',
        scope: 'State',
      },
      {
        name: 'NYC Local Law 144 (AI in Hiring)',
        year: '2021 / 2023',
        governs: 'Regulates automated employment decision tools (AEDTs) used to screen candidates residing in NYC.',
        covers: 'Employers hiring for positions physically located in New York City.',
        keyHrbpObligation: 'Commission annual independent bias audits and provide 10 business days advance notice to candidates before AI evaluation.',
        scope: 'State',
      },
      {
        name: 'Colorado Equal Pay for Equal Work Act',
        year: '2021 / 2024',
        governs: 'Mandatory salary transparency and promotional opportunity announcements.',
        covers: 'Employers with at least one employee in Colorado.',
        keyHrbpObligation: 'Notify all Colorado employees of all job openings and career progressions, along with wage ranges and benefits.',
        scope: 'State',
      },
      {
        name: 'Illinois Biometric Information Privacy Act (BIPA)',
        year: '2008',
        governs: 'Collection and storage of biometric identifiers (fingerprints, facial geometry used in timeclocks).',
        covers: 'Any employer collecting biometrics in Illinois.',
        keyHrbpObligation: 'Obtain informed written consent and publish retention schedules prior to deploying biometric time-clocks ($1k–$5k per violation).',
        scope: 'State',
      },
    ],
    landmines: [
      {
        id: 1,
        name: 'Worker Misclassification (Employee vs. 1099 Contractor)',
        whatHrGetsWrong:
          'Assuming that because a contractor signs an agreement agreeing to 1099 status, the classification is legally binding. Regulators look solely at operational behavioral control, financial control, and integration into core business.',
        legalExposure:
          'FLSA, IRS Internal Revenue Code § 3121, State Labor Codes (CA ABC Test / AB 5). Retroactive liability for unpaid overtime, meal breaks, workers comp premiums, and unpaid employment taxes.',
        penaltyLocal: '$5,000 to $25,000 per violation civil penalty + 100% back payroll taxes + liquidated damages.',
        penaltyEquivalent: '₹4.2L – ₹21L ($5k – $25k) per worker + back tax liability',
        avoidanceRule:
          'Execute formal economic reality audits; never allow 1099 contractors to perform core recurring business functions under direct manager supervision.',
      },
      {
        id: 2,
        name: 'Ignoring WARN Act Triggers in Multi-Site Layoffs',
        whatHrGetsWrong:
          'Counting layoffs only on a single termination date rather than analyzing the mandatory 90-day rolling look-back and look-forward aggregation windows. Staggering exits across 3 months still triggers WARN liability.',
        legalExposure:
          'Federal WARN Act 29 U.S.C. § 2104 and state Mini-WARN statutes (NY, CA, NJ). Direct civil liability to every affected employee.',
        penaltyLocal: '60 days full back pay and benefits per affected employee + $500/day civil penalty.',
        penaltyEquivalent: '₹12.5L ($15,000) average per employee in back wages + benefits',
        avoidanceRule:
          'Maintain a centralized corporate exit tracker that flags any headcount reduction approaching 50 full-time workers within any 90-day window.',
      },
      {
        id: 3,
        name: 'Mishandling FMLA Intermittent Leave & Performance Management',
        whatHrGetsWrong:
          'Disciplining an employee for poor output or missed deadlines without properly carving out days taken as approved FMLA intermittent leave. Managers view sporadic absences as attendance infractions.',
        legalExposure:
          'FMLA Interference and Retaliation 29 U.S.C. § 2615. Strict liability for employer interference with statutory leave rights.',
        penaltyLocal: 'Lost wages, benefits, interest, plus mandatory equal amount in liquidated damages and attorney fees.',
        penaltyEquivalent: '₹84L – ₹2.5 Cr ($100k – $300k) typical single-plaintiff jury award',
        avoidanceRule:
          'Isolate performance reviews to evaluate productivity solely during active working hours; explicitly prohibit consideration of FMLA days in ratings or PIPs.',
      },
      {
        id: 4,
        name: 'FCRA Background Check Disclosure Imperfections',
        whatHrGetsWrong:
          'Combining background check disclosure forms with job application materials, liability release waivers, or state notices. Federal courts mandate the disclosure be in a strict "stand-alone document".',
        legalExposure:
          'Fair Credit Reporting Act 15 U.S.C. § 1681n. Willful non-compliance subject to statutory class action damages without proving actual harm.',
        penaltyLocal: '$100 to $1,000 per applicant statutory damages in nationwide class actions.',
        penaltyEquivalent: '₹8.4 Cr – ₹42 Cr ($1M – $5M) class action settlement benchmarks',
        avoidanceRule:
          'Use a single, dedicated 1-page form titled solely "Disclosure Regarding Background Investigation" with zero indemnity clauses.',
      },
      {
        id: 5,
        name: 'Inquiring About Salary History During Hiring',
        whatHrGetsWrong:
          'Interviewers asking candidates "What is your current base salary?" to benchmark compensation offers. Over 22 states and major cities strictly prohibit any inquiry into past pay.',
        legalExposure:
          'State Equal Pay statutes (e.g. CA Labor Code § 432.3, NY Lab. Law § 194-a). Fines and legal presumption of gender or racial wage discrimination.',
        penaltyLocal: 'Civil penalties up to $10,000 per violation + compensatory damages.',
        penaltyEquivalent: '₹2.1L – ₹8.4L ($2.5k – $10k) statutory fine per violation',
        avoidanceRule:
          'Train all interviewers to ask only for candidate "compensation expectations" and delete historical compensation fields from ATS templates.',
      },
      {
        id: 6,
        name: 'Deploying AI Hiring Tools Without Annual Bias Audits',
        whatHrGetsWrong:
          'Assuming that off-the-shelf ATS resume parsers or video interview scoring tools purchased from vendors are legally compliant out of the box. Employers, not software vendors, bear legal liability.',
        legalExposure:
          'NYC Local Law 144 / EEOC Title VII disparate impact guidelines. Strict regulatory fines and class-action exposure for systemic bias.',
        penaltyLocal: '$500 for the first violation; up to $1,500 for each subsequent day of non-compliance.',
        penaltyEquivalent: '₹1.25L ($1,500) per day per tool deployed',
        avoidanceRule:
          'Obtain independent annual bias audit reports showing selection rate ratios across race/gender and post the audit summary publicly before using AEDTs.',
      },
      {
        id: 7,
        name: 'FLSA Exempt vs. Non-Exempt Misclassification',
        whatHrGetsWrong:
          'Classifying employees as "exempt" simply because they receive a fixed annual salary or hold a professional title like "Operations Coordinator". Exemption requires satisfying strict federal/state job duties tests.',
        legalExposure:
          'FLSA 29 U.S.C. § 207 / State Labor Codes. 2 to 3 years of retroactive overtime pay, unpaid meal break premiums, and liquidated damages.',
        penaltyLocal: '100% liquidated damages (double unpaid overtime) + mandatory attorney fees.',
        penaltyEquivalent: '₹21L – ₹84L ($25k – $100k) per employee over 3-year audit period',
        avoidanceRule:
          'Audit every role against the DOL duties test; verify that exempt staff regularly exercise independent judgment on matters of business significance.',
      },
      {
        id: 8,
        name: 'Violating State Final Paycheck Delivery Timelines',
        whatHrGetsWrong:
          'Processing terminated employee final paychecks on the regular bi-weekly payroll cycle. In California, discharge requires immediate payment of all wages and accrued PTO at the exit meeting.',
        legalExposure:
          'California Labor Code § 203 Waiting Time Penalties. Employee earns full daily wage for every day the check is delayed, up to 30 calendar days.',
        penaltyLocal: 'Up to 30 days of full employee daily pay as waiting time penalties.',
        penaltyEquivalent: '₹5.5L – ₹12.5L ($6,500 – $15,000) per terminated tech employee',
        avoidanceRule:
          'Pre-calculate final wages, expense reimbursements, and accrued vacation in advance and deliver a physical check or confirmed instant wire at the dismissal table.',
      },
      {
        id: 9,
        name: 'Enforcing Overbroad Non-Compete Agreements',
        whatHrGetsWrong:
          'Including blanket 12-month post-employment non-compete clauses in standard offer letters across the US. States like California, Minnesota, Oklahoma, and North Dakota treat non-competes as void and unlawful.',
        legalExposure:
          'California Business & Professions Code § 16600 (SB 699 & AB 1076). Employers face statutory damages of $2,500 per violation and lawsuits for unfair competition.',
        penaltyLocal: 'Unenforceability + $2,500 statutory penalty per employee + plaintiff legal fees.',
        penaltyEquivalent: '₹2.1L ($2,500) statutory penalty per agreement drafted',
        avoidanceRule:
          'Purge traditional non-competes from non-executive US contracts; protect intellectual property exclusively through robust confidentiality and trade secret agreements.',
      },
      {
        id: 10,
        name: 'Retaliating After an Internal Discrimination Complaint',
        whatHrGetsWrong:
          'Managers isolating, reassigning, or giving poor performance reviews to an employee shortly after they raise an internal grievance or HR complaint. Retaliation claims are significantly easier to win than the underlying discrimination claim.',
        legalExposure:
          'Title VII Section 704(a) / State Whistleblower Acts. Over 56% of all EEOC charges include a retaliation claim—the highest category in US law.',
        penaltyLocal: 'Compensatory emotional distress, punitive damages, and mandatory back pay.',
        penaltyEquivalent: '₹1.7 Cr – ₹8.4 Cr ($200k – $1M) average jury verdict',
        avoidanceRule:
          'Place reporting managers on a strict anti-retaliation monitoring protocol; require HRBP pre-approval for any adverse action affecting the complainant for 12 months.',
      },
    ],
    financialImpact: {
      title: 'US Employment Law Non-Compliance Financial Exposure Model',
      formula: 'Total Exposure = (Unpaid Back Wages × 2 [Liquidated Damages]) + Statutory Penalties + Front Pay + Emotional Distress/Punitive Damages + Opposing Counsel Fees',
      workedExampleTitle: '150-Person WARN-Triggered Tech Layoff Conducted Without 60 Days Notice',
      workedExampleCalculation:
        '150 employees × ($130,000 average annual salary / 365 days × 60 days back pay) = $1,282,192 in mandatory back wages. Plus $1,200/mo health insurance benefits per employee for 60 days = $360,000. Plus civil statutory fines ($500/day × 60 days) = $30,000. Plus class counsel legal fees (33% common fund) = $551,763.',
      workedExampleTotal: '$2,223,955 (~₹18.6 Cr)',
      cfoSentence:
        '"Executing this 150-person reduction without observing the 60-day WARN window will trigger an immediate, indefensible cash outflow of $2.22M (₹18.6 Cr) in statutory back pay and legal fees, converting anticipated cost savings into an immediate balance sheet impairment."',
    },
    checklist: [
      {
        id: 'us-chk-1',
        title: 'I-9 Form Right-to-Work Physical Verification',
        stage: 'Onboarding',
        citation: '8 U.S.C. § 1324a',
        severity: 'Critical',
        penaltyScore: 95,
        description: 'Section 2 verified with original unexpired documents within 3 business days of hire date.',
        actionRequired: 'Audit active I-9 files; correct technical errors using DHS reverification guidelines.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-2',
        title: 'FLSA Exemption & Salary Duties Audit',
        stage: 'Hiring',
        citation: '29 U.S.C. § 213(a)(1)',
        severity: 'Critical',
        penaltyScore: 92,
        description: 'All salaried staff satisfy both duties test and minimum state/federal salary threshold.',
        actionRequired: 'Reclassify borderline administrative roles to non-exempt and install overtime tracking.',
        defaultStatus: 'amber',
      },
      {
        id: 'us-chk-3',
        title: 'State Wage & Hour Meal/Rest Break Compliance',
        stage: 'Managing',
        citation: 'CA Labor Code § 226.7 / NY Labor Law',
        severity: 'Critical',
        penaltyScore: 90,
        description: 'Mandatory 30-min unpaid meal breaks and 10-min paid rest breaks accurately recorded for non-exempt.',
        actionRequired: 'Automate timeclock punch prompts for non-exempt staff; eliminate auto-deductions.',
        defaultStatus: 'red',
      },
      {
        id: 'us-chk-4',
        title: 'FMLA Policy & Intermittent Leave Tracking',
        stage: 'Managing',
        citation: '29 U.S.C. § 2601',
        severity: 'High',
        penaltyScore: 85,
        description: 'Written eligibility notice issued within 5 days; hours tracked without attendance penalties.',
        actionRequired: 'Integrate leave software with HRIS; train managers not to penalize intermittent absences.',
        defaultStatus: 'amber',
      },
      {
        id: 'us-chk-5',
        title: 'FCRA Stand-Alone Background Check Disclosure',
        stage: 'Hiring',
        citation: '15 U.S.C. § 1681b',
        severity: 'High',
        penaltyScore: 84,
        description: 'Disclosure document contains zero extraneous text, waivers, or state notices.',
        actionRequired: 'Review background check vendor packets; remove any liability release language.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-6',
        title: 'AI Hiring Tool Independent Bias Audit',
        stage: 'Hiring',
        citation: 'NYC Local Law 144 / EEOC',
        severity: 'High',
        penaltyScore: 82,
        description: 'Annual third-party audit completed and public summary published for candidate screening AI.',
        actionRequired: 'Demand disparate impact audit certificates from applicant tracking software vendors.',
        defaultStatus: 'red',
      },
      {
        id: 'us-chk-7',
        title: 'Mandatory State Harassment Prevention Training',
        stage: 'Onboarding',
        citation: 'CA Gov Code § 12950.1 / NY Exec Law § 296-d',
        severity: 'Medium',
        penaltyScore: 78,
        description: 'Supervisors receive 2 hours and staff receive 1 hour interactive training biennially.',
        actionRequired: 'Track completion LMS certificates; achieve 100% compliance within 6 months of hire.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-8',
        title: 'WARN Act 90-Day Rolling Reduction Tracker',
        stage: 'Exiting',
        citation: '29 U.S.C. § 2101',
        severity: 'Critical',
        penaltyScore: 94,
        description: 'Centralized rolling log monitors all multi-site layoffs to prevent trigger breaches.',
        actionRequired: 'Set executive review gate for any involuntary separations crossing 25 staff in 90 days.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-9',
        title: 'State Final Paycheck Immediate Delivery Protocol',
        stage: 'Exiting',
        citation: 'CA Labor Code § 201 / IL Wage Act',
        severity: 'Critical',
        penaltyScore: 91,
        description: 'Final pay including accrued PTO calculated and delivered on separation day in CA/CO.',
        actionRequired: 'Establish off-cycle payment run with payroll 48 hours prior to scheduled dismissal.',
        defaultStatus: 'amber',
      },
      {
        id: 'us-chk-10',
        title: 'Restrictive Covenant & Non-Compete Review',
        stage: 'Hiring',
        citation: 'CA Bus & Prof Code § 16600',
        severity: 'Medium',
        penaltyScore: 75,
        description: 'Standard employment agreements purge non-competes in California and ban-jurisdictions.',
        actionRequired: 'Issue formal notices to CA employees stating post-employment covenants are void.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-11',
        title: 'Job Posting Salary Transparency Compliance',
        stage: 'Hiring',
        citation: 'CA SB 1162 / NY Labor Law § 194-b',
        severity: 'Medium',
        penaltyScore: 72,
        description: 'Accurate salary ranges and benefits summaries included in all remote and local job ads.',
        actionRequired: 'Verify talent acquisition team verifies compensation band before job requisition opens.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-12',
        title: 'Leave Law Stacking & Protected Time Tracking',
        stage: 'Managing',
        citation: 'State CFRA, NY PFL, MA PFML',
        severity: 'High',
        penaltyScore: 80,
        description: 'State paid family leave coordinated with FMLA and short-term disability policies.',
        actionRequired: 'Update employee handbook to clearly delineate concurrent vs. consecutive leave running.',
        defaultStatus: 'amber',
      },
      {
        id: 'us-chk-13',
        title: 'OSHA Workplace Safety & Form 300 Recordkeeping',
        stage: 'Managing',
        citation: '29 U.S.C. § 657',
        severity: 'Medium',
        penaltyScore: 70,
        description: 'Work-related injuries and illnesses logged annually and posted Feb 1 to April 30.',
        actionRequired: 'Conduct quarterly facilities audits and confirm annual electronic submission to OSHA.',
        defaultStatus: 'green',
      },
      {
        id: 'us-chk-14',
        title: 'NLRA Concerted Activity Handbook Audit',
        stage: 'Managing',
        citation: '29 U.S.C. § 158(a)(1) (Stericycle standard)',
        severity: 'High',
        penaltyScore: 81,
        description: 'Policies do not chill employee rights to discuss pay, working conditions, or unionize.',
        actionRequired: 'Revise confidentiality clauses to explicitly state discussions of wages are protected.',
        defaultStatus: 'amber',
      },
      {
        id: 'us-chk-15',
        title: 'Whistleblower & Anti-Retaliation Investigation Policy',
        stage: 'Managing',
        citation: 'Sarbanes-Oxley § 806 / Title VII § 704',
        severity: 'Critical',
        penaltyScore: 93,
        description: 'Independent intake channel established; complainants shielded from adverse managerial actions.',
        actionRequired: 'Enforce HRBP clearance requirement for any disciplinary action against a reporting employee.',
        defaultStatus: 'green',
      },
    ],
    scenario: {
      title: 'California Non-Exempt Immediate Termination Dilemma',
      context:
        'A sales director in California wants to terminate a non-exempt account executive immediately this afternoon for missing quarterly pipeline quotas. The employee has been with the company for 14 months, has never received written performance counseling or a formal PIP, and is currently taking intermittent medical leave for an anxiety condition. The sales director argues: "California is an at-will state; I can let them go today and have payroll cut the check next Friday."',
      question: 'As the Strategic HRBP advising this business leader, what is your mandatory course of action?',
      options: [
        {
          letter: 'A',
          text: 'Agree with the director that at-will applies, terminate the employee today, and mail their final paycheck on the next scheduled bi-weekly payroll cycle to avoid immediate confrontation.',
          isCorrect: false,
          analysis:
            'Catastrophic legal error. Mailing the check on regular payroll violates California Labor Code § 201, incurring mandatory waiting time penalties equal to 30 days of full daily wages. Furthermore, firing an employee taking intermittent medical leave without prior documented performance history creates an open-and-shut FMLA/CFRA retaliation and disability discrimination claim.',
          consequence: 'Triggers immediate waiting time penalties ($10,000+) and an EEOC/DFEH retaliation lawsuit likely to settle in excess of $350,000.',
        },
        {
          letter: 'B',
          text: 'Refuse immediate termination. Mandate that final pay in CA must be delivered on the day of dismissal. Require a documented 30-day performance plan with objective metrics, ensuring that intermittent medical absences are explicitly excluded from quota calculations.',
          isCorrect: true,
          analysis:
            'Legally flawless execution. Under California Labor Code § 201, involuntary termination requires immediate payment of all wages and accrued PTO at the time of dismissal. Because the employee is on protected medical leave, the company must substantiate that the performance issue predated or is entirely independent of medical absences, supported by written documentation. Establishing an objective performance timeline removes the legal inference of disability retaliation.',
          consequence: 'Shields the company from statutory wage penalties, establishes a defensible evidentiary record, and aligns manager expectations with California law.',
        },
        {
          letter: 'C',
          text: 'Instruct the manager to immediately offer a severance agreement with 2 weeks pay in exchange for a standard general release of claims, and terminate today without explaining the reason.',
          isCorrect: false,
          analysis:
            'High liability approach. Offering an unvetted release immediately after an uncommunicated dismissal to an employee on medical leave signals panic. If the employee is over 40, OWBPA requires a 21-day review period, during which the employee will consult an employment attorney. Furthermore, standard severance cannot waive accrued statutory wage claims or pending workers comp claims in California.',
          consequence: 'Prompts the employee to retain counsel, resulting in a pre-litigation demand letter alleging disability discrimination and extortionate settlement demands.',
        },
      ],
    },
    quiz: [
      {
        id: 1,
        question: 'Under federal employment law, what is the core legal meaning of the "Employment-at-Will" doctrine?',
        options: [
          'Employers can terminate an employee only after giving two weeks written notice.',
          'Either party can terminate the relationship at any time for any reason or no reason, provided it is not an illegal reason.',
          'Employees can only be terminated for documented just cause after completing probation.',
          'Employers must pay mandatory statutory severance whenever a dismissal is without cause.',
        ],
        correctIndex: 1,
        explanation:
          'At-will employment allows dismissal for any lawful reason or no reason at all; however, statutory exceptions (discrimination, retaliation, whistleblower protection) and public policy supersede at-will.',
      },
      {
        id: 2,
        question: 'What is the primary statutory trigger for the federal WARN Act advance notice requirement?',
        options: [
          'Terminating any 10 employees within a 30-day period.',
          'Closing a facility or conducting a mass layoff of 500+ employees, or 50–499 employees if they constitute at least 33% of the active workforce.',
          'Terminating any employee who has completed more than 10 years of service.',
          'Restructuring a department that results in an annual payroll reduction of over $1M.',
        ],
        correctIndex: 1,
        explanation:
          'The federal WARN Act applies to employers with 100+ full-time employees and requires 60 days advance written notice for plant closings affecting 50+ workers, or mass layoffs of 500+ workers (or 50–499 if 33% of site).',
      },
      {
        id: 3,
        question: 'To be exempt from overtime under the FLSA Administrative Exemption, an employee must meet which of the following tests?',
        options: [
          'Earn at least minimum wage and have "Manager" in their official job title.',
          'Earn a salary meeting the statutory threshold AND have primary duties consisting of office/non-manual work directly related to management or business operations, including the exercise of discretion and independent judgment.',
          'Work remotely more than 50% of the working week with flexible working hours.',
          'Sign a written contractual agreement voluntarily opting out of overtime pay.',
        ],
        correctIndex: 1,
        explanation:
          'FLSA exemption requires satisfying both the salary basis test AND the duties test. Job titles alone are irrelevant; the employee must regularly exercise discretion on matters of business significance.',
      },
      {
        id: 4,
        question: 'What is the mandatory statutory rule under the FCRA regarding pre-employment background check disclosures?',
        options: [
          'The disclosure can be embedded in fine print inside the 10-page employee handbook.',
          'The disclosure must be provided orally over the phone during the initial recruiter screen.',
          'The disclosure must be in a clear, conspicuous written document consisting solely of the disclosure, without any liability release waivers.',
          'Background check disclosures are optional if the candidate has an active LinkedIn profile.',
        ],
        correctIndex: 2,
        explanation:
          '15 U.S.C. § 1681b(b)(2)(A) mandates a "stand-alone disclosure". Inserting liability waivers or other clauses violates the statute, exposing employers to statutory class action damages.',
      },
      {
        id: 5,
        question: 'Under New York City Local Law 144, what must an employer do before using an AI automated employment decision tool (AEDT) to evaluate a NYC resident?',
        options: [
          'Obtain verbal permission from the candidate during the video interview.',
          'Ensure the AI tool has undergone an independent annual bias audit published publicly and give candidates at least 10 business days advance notice.',
          'Pay an annual AI registration fee of $10,000 to the New York Department of Consumer and Worker Protection.',
          'Only use AI tools developed and hosted on government-approved cloud servers.',
        ],
        correctIndex: 1,
        explanation:
          'NYC LL144 mandates that AEDTs undergo an annual independent bias audit calculating selection rate impact ratios, publish a summary on the company website, and provide 10 business days advance notice to applicants.',
      },
    ],
  },

  // ==========================================================================
  // 2. UNITED KINGDOM
  // ==========================================================================
  uk: {
    id: 'uk',
    name: 'United Kingdom',
    fullName: 'United Kingdom (England, Wales, Scotland & Northern Ireland)',
    flag: '🇬🇧',
    currencyCode: 'GBP',
    currencySymbol: '£',
    overview: {
      title: 'The Contractual Paradigm, Statutory Fair Dismissal & The ACAS Code of Practice',
      paragraphs: [
        'United Kingdom employment law is built upon a contractual foundation overlaid with extensive statutory protections enacted by Parliament. Unlike the American at-will doctrine, every employment relationship in the UK is governed by a legally binding contract of employment, comprising express written terms, implied terms established by common law (such as the non-derogable duty of mutual trust and confidence), and mandatory statutory rights. The UK legal architecture establishes a crucial three-tier taxonomy of employment status: Employees (who receive full statutory protections including unfair dismissal and redundancy pay), Workers (who receive core protections like the National Minimum Wage, Working Time limits, and paid holiday, but not unfair dismissal), and Self-Employed Contractors (who operate business-to-business). Correct status determination is the primary gateway issue in UK human resources.',
        'The centerpiece of individual employment protection in the UK is the right not to be unfairly dismissed under Section 94 of the Employment Rights Act 1996. Once an employee achieves two continuous years of qualifying service (1 year in Northern Ireland), an employer cannot terminate the contract without establishing one of five statutory "Fair Reasons": Capability/Qualifications, Conduct, Redundancy, Statutory Restriction, or "Some Other Substantial Reason" (SOSR). Furthermore, establishing a fair reason is only half the battle; the employer must demonstrate that it followed a procedurally fair process that fell within the "range of reasonable responses" open to a reasonable employer. Crucially, claims for discrimination under the Equality Act 2010 and whistleblowing ("protected disclosures") carry zero service requirements—they are Day-1 rights with uncapped compensation.',
        'Disputes in the UK are adjudicated by Employment Tribunals, overseen by legally qualified Employment Judges sitting with lay members in complex cases. The Advisory, Conciliation and Arbitration Service (ACAS) plays a pivotal institutional role: before any employee can lodge a Tribunal claim, they must submit to mandatory ACAS Early Conciliation. Crucially, Employment Tribunals have the statutory power under Section 207A of the Trade Union and Labour Relations (Consolidation) Act 1992 to increase or decrease financial awards by up to 25% if either party has unreasonably failed to follow the ACAS Code of Practice on Disciplinary and Grievance Procedures. For an HRBP, adhering to the procedural rigor of the ACAS Code is non-negotiable.',
      ],
      realCompanyCases: [
        {
          company: 'Uber BV v Aslam (Supreme Court)',
          year: '2021',
          matter: 'Employment Status of Gig Economy Drivers',
          outcome: 'UK Supreme Court unanimously ruled drivers were "workers" entitled to National Minimum Wage and statutory paid annual leave, not independent contractors.',
          lessonForHrbp: 'Contractual labels written by company lawyers are subordinate to the economic and operational reality of control, surveillance, and rate-setting.',
        },
        {
          company: 'Forstater v CGD Europe & Others',
          year: '2021–2023',
          matter: 'Belief Discrimination Under Equality Act 2010',
          outcome: 'Employment Appeal Tribunal ruled gender-critical philosophical beliefs are protected under Section 10 of the Equality Act; claimant awarded £106,000 in damages.',
          lessonForHrbp: 'Employers cannot discipline or refuse to renew contracts based on employee expressions of protected philosophical beliefs unless they manifest in harassment or unlawful conduct.',
        },
        {
          company: 'P&O Ferries',
          year: '2022',
          matter: 'Mass Dismissal Without Collective Consultation or Notice',
          outcome: 'Company summarily fired 786 crew members via pre-recorded video without union consultation, resulting in massive parliamentary scrutiny, consumer boycotts, and £36.5M in settlement payouts.',
          lessonForHrbp: 'Intentionally bypassing statutory collective redundancy consultation under Section 188 of TULRCA creates mandatory 90-day protective awards per employee that cannot be contracted away.',
        },
      ],
    },
    lifecycleStages: [
      {
        stageId: 'hiring',
        title: 'Stage A: Hiring & Verification Gate',
        gates: [
          {
            gate: 'Right to Work Verification',
            citation: 'Immigration, Asylum and Nationality Act 2006 § 15',
            rule: 'Employer must conduct compliant physical check or use Home Office online share code service prior to Day 1.',
            hrbpAction: 'Obtain statutory excuse against civil penalties by verifying digital share code or inspecting original passport.',
          },
          {
            gate: 'Pre-Employment Health Inquiries Ban',
            citation: 'Equality Act 2010 Section 60',
            rule: 'Unlawful to ask health-related questions or request medical questionnaires before offering employment, subject to narrow exceptions.',
            hrbpAction: 'Remove all medical questionnaires from interview stages; defer occupational health checks until after unconditional offer.',
          },
          {
            gate: 'IR35 Off-Payroll Status Determination',
            citation: 'Finance Act 2017 / Chapter 10 ITEPA 2003',
            rule: 'Medium and large private sector employers must issue a formal Status Determination Statement (SDS) for contractor engagements.',
            hrbpAction: 'Assess substitution, mutuality of obligation (MOO), and control using HMRC CEST tool before signing contract.',
          },
        ],
      },
      {
        stageId: 'onboarding',
        title: 'Stage B: Day 1 Rights & Terms Gate',
        gates: [
          {
            gate: 'Section 1 Written Statement of Particulars',
            citation: 'Employment Rights Act 1996 § 1 (Good Work Plan reforms)',
            rule: 'Mandatory written statement detailing pay, hours, holiday, probation, and training provided on or before Day 1.',
            hrbpAction: 'Ensure contract of employment or Section 1 statement is signed and delivered prior to the first hour of work.',
          },
          {
            gate: 'Pensions Auto-Enrolment',
            citation: 'Pensions Act 2008 / The Occupational Pension Schemes Regs',
            rule: 'Must automatically enroll eligible jobholders (aged 22 to state pension age, earning >£10,000/yr) into qualifying workplace pension.',
            hrbpAction: 'Enroll employee and remit minimum 8% total contribution (min 3% employer, 5% employee) within statutory postponement window.',
          },
          {
            gate: 'Day 1 Flexible Working Right',
            citation: 'Employment Relations (Flexible Working) Act 2023 (in force April 2024)',
            rule: 'Employees have statutory right to request flexible working arrangements from Day 1 of employment.',
            hrbpAction: 'Update flexible working policy; process requests within 2 months, including mandatory consultation before any refusal.',
          },
        ],
      },
      {
        stageId: 'managing',
        title: 'Stage C: Managing, Discipline & Accommodations',
        gates: [
          {
            gate: 'ACAS Code Compliance in Discipline & Grievance',
            citation: 'Trade Union and Labour Relations (Consolidation) Act 1992 § 207A',
            rule: 'Employers must follow ACAS principles: written allegations, reasonable investigation, right to companion, and right of appeal.',
            hrbpAction: 'Audit every dismissal procedure; failure to follow ACAS allows tribunals to impose a 25% financial uplift on awards.',
          },
          {
            gate: 'Duty of Reasonable Adjustments',
            citation: 'Equality Act 2010 Section 20',
            rule: 'Mandatory duty to take reasonable steps to avoid substantial disadvantage to disabled employees caused by workplace provisions.',
            hrbpAction: 'Commission occupational health assessments and implement recommended ergonomic, hours, or software adjustments promptly.',
          },
          {
            gate: 'Working Time & 48-Hour Opt-Out',
            citation: 'Working Time Regulations 1998 (SI 1998/1833)',
            rule: 'Average working time capped at 48 hours per week unless employee executes voluntary, standalone written opt-out.',
            hrbpAction: 'Audit overtime records; ensure 48-hour opt-out is separate from employment contract and terminable on 7 days notice.',
          },
        ],
      },
      {
        stageId: 'exiting',
        title: 'Stage D: Separation, Redundancy & Settlement',
        gates: [
          {
            gate: 'Statutory Redundancy & Consultation',
            citation: 'Employment Rights Act 1996 § 135 / TULRCA § 188',
            rule: 'Redundancy requires objective selection matrix. Proposing 20+ redundancies in 90 days triggers mandatory 30-day (45-day for 100+) collective consultation.',
            hrbpAction: 'Notify BEIS via Form HR1; elect employee reps; score objectively; pay Statutory Redundancy Pay (SRP).',
          },
          {
            gate: 'TUPE Business Transfers & Service Provision Changes',
            citation: 'Transfer of Undertakings (Protection of Employment) Regs 2006',
            rule: 'Employees automatically transfer on existing terms and conditions upon change of contractor or business sale.',
            hrbpAction: 'Provide Employee Liability Information (ELI) at least 28 days before transfer; dismissals connected to transfer are automatically unfair.',
          },
          {
            gate: 'Statutory Settlement Agreements',
            citation: 'Employment Rights Act 1996 § 203',
            rule: 'To waive statutory claims, agreement must specify claims, and employee must receive independent advice from certified legal adviser.',
            hrbpAction: 'Include customary employer contribution (£500–£1,000+VAT) towards employee independent legal adviser fee.',
          },
        ],
      },
    ],
    statutes: [
      {
        name: 'Employment Rights Act (ERA)',
        year: '1996',
        governs: 'Comprehensive statutory code governing written particulars, protection of wages, unfair dismissal, redundancy, and family leave.',
        covers: 'Employees and workers across England, Wales, and Scotland.',
        keyHrbpObligation: 'Ensure valid fair reasons and robust procedural fairness for dismissals after 2 years qualifying service.',
        scope: 'National',
      },
      {
        name: 'Equality Act',
        year: '2010',
        governs: 'Harmonized anti-discrimination law covering 9 protected characteristics; direct/indirect discrimination, harassment, and victimization.',
        covers: 'All job applicants, workers, employees, and former staff.',
        keyHrbpObligation: 'Execute reasonable adjustments for disabilities; maintain documented, bias-free progression and pay structures.',
        scope: 'National',
      },
      {
        name: 'Working Time Regulations (WTR)',
        year: '1998',
        governs: '48-hour maximum weekly working time, 5.6 weeks paid annual leave, 11 hours daily rest, and 24 hours weekly rest.',
        covers: 'All workers under contract of employment or services.',
        keyHrbpObligation: 'Accurately calculate holiday pay including regular overtime and commission; maintain voluntary 48-hour opt-out records.',
        scope: 'National',
      },
      {
        name: 'National Minimum Wage Act',
        year: '1998',
        governs: 'Sets legally enforceable hourly wage floors across age brackets and apprenticeships (National Living Wage).',
        covers: 'Virtually all workers who have ceased compulsory schooling.',
        keyHrbpObligation: 'Prevent salary sacrifice schemes or uniform deductions from dragging effective hourly pay below statutory NLW.',
        scope: 'National',
      },
      {
        name: 'TUPE Regulations',
        year: '2006',
        governs: 'Protects employee rights upon the transfer of an undertaking or change of service provider (outsourcing/insourcing).',
        covers: 'Employees assigned to the organized grouping of resources transferred.',
        keyHrbpObligation: 'Consult employee representatives; provide ELI 28 days prior; preserve existing contractual terms and continuity.',
        scope: 'National',
      },
      {
        name: 'ACAS Code of Practice on Disciplinary & Grievance',
        year: '2015',
        governs: 'Statutory procedural framework for workplace investigations, formal hearings, right to companion, and appeals.',
        covers: 'All workplace disciplinary and grievance matters.',
        keyHrbpObligation: 'Strict procedural compliance; unreasonable failure to comply permits Tribunal to increase compensatory awards by up to 25%.',
        scope: 'National',
      },
      {
        name: 'Employment Relations (Flexible Working) Act',
        year: '2023',
        governs: 'Day-1 statutory right to request flexible working arrangements; permits 2 requests per 12 months; 2-month decision window.',
        covers: 'All employees from their first day of employment.',
        keyHrbpObligation: 'Consult with employee before refusing request on one of 8 statutory business grounds.',
        scope: 'National',
      },
      {
        name: 'Data Protection Act / UK GDPR',
        year: '2018',
        governs: 'Lawful processing of employee personal data, special category health data, monitoring, and Subject Access Requests (DSARs).',
        covers: 'All employers processing employee data in the UK.',
        keyHrbpObligation: 'Respond to DSARs within 1 calendar month; document legitimate interests for employee surveillance and email monitoring.',
        scope: 'National',
      },
      {
        name: 'Off-Payroll Working Rules (IR35)',
        year: '2017 / 2021',
        governs: 'Tax and national insurance liability for contractors operating through Personal Service Companies (PSCs).',
        covers: 'Medium and large private sector businesses and public authorities.',
        keyHrbpObligation: 'Issue compliant Status Determination Statements (SDS) using reasonable care; operate PAYE if deemed inside IR35.',
        scope: 'National',
      },
      {
        name: 'Neonatal Care (Leave and Pay) Act',
        year: '2023 / 2025',
        governs: 'Day-1 right to up to 12 weeks of paid leave for parents of babies admitted into neonatal care.',
        covers: 'Eligible working parents of newborns hospitalized within 28 days of birth.',
        keyHrbpObligation: 'Update parental leave policies and payroll mechanisms to administer statutory neonatal pay.',
        scope: 'National',
      },
    ],
    landmines: [
      {
        id: 1,
        name: 'Unfair Dismissal Without Procedural Fairness (Even with Good Reason)',
        whatHrGetsWrong:
          'Assuming that because an employee committed serious misconduct, they can be dismissed on the spot. In UK law, a substantively justified dismissal is automatically unfair if the employer bypassed an investigation, hearing, or appeal.',
        legalExposure:
          'Employment Rights Act 1996 § 98. Compensatory award up to £115,115 (or 52 weeks gross pay) + Basic Award up to £21,000 + 25% ACAS uplift.',
        penaltyLocal: 'Up to £115,115 compensatory award + £21,000 basic award + 25% ACAS uplift.',
        penaltyEquivalent: '£144,000 max (~$182,000 / ~₹1.52 Cr) per unfair dismissal claim',
        avoidanceRule:
          'Never dismiss without a formal written invitation, disclosure of evidence, right to be accompanied by a colleague or trade union rep, and right of appeal.',
      },
      {
        id: 2,
        name: 'Bypassing TUPE Regulations in Outsourcing or Vendor Switches',
        whatHrGetsWrong:
          'Terminating employees during an IT or facilities vendor transition because "the new vendor wants their own team." Under TUPE, contracts transfer automatically by law.',
        legalExposure:
          'TUPE Reg 7. Dismissals where the sole or principal reason is the transfer are automatically unfair, unless an Economic, Technical, or Organizational (ETO) reason entailing changes in the workforce applies.',
        penaltyLocal: '13 weeks uncapped gross pay per employee for failure to inform and consult + unfair dismissal awards.',
        penaltyEquivalent: '£7,000 – £15,000 (~₹7.5L – ₹16L) per employee in consultation penalties alone',
        avoidanceRule:
          'Identify organized groupings of employees assigned to services and execute statutory consultation with elected reps well in advance of contract switch.',
      },
      {
        id: 3,
        name: 'Blanket "Outside IR35" Determinations for Tech Contractors',
        whatHrGetsWrong:
          'Issuing blanket status determinations designating software developers as "Outside IR35" to attract talent, without analyzing actual day-to-day managerial control or substitution.',
        legalExposure:
          'Finance Act 2017 / Chapter 10 ITEPA. HMRC audits assess back PAYE tax, employee National Insurance, employer NI, interest, and penalties directly against fee-payer.',
        penaltyLocal: '100% back tax + employer NI (13.8%) + interest + penalties up to 70% for deliberate carelessness.',
        penaltyEquivalent: '£30,000 – £60,000 (~₹32L – ₹64L) back tax liability per contractor per year',
        avoidanceRule:
          'Execute individual HMRC CEST assessments; ensure actual genuine right of substitution and absence of direct day-to-day managerial supervision.',
      },
      {
        id: 4,
        name: 'Failure to Make Reasonable Adjustments for Hidden Disabilities',
        whatHrGetsWrong:
          'Disciplining an employee for poor attendance or missed deadlines when the underlying cause is an undisclosed mental health or neurodivergent condition the employer "ought reasonably to have known about."',
        legalExposure:
          'Equality Act 2010 § 20 & 21. Discrimination arising from disability (§ 15). Crucially, compensation for discrimination in the UK is uncapped.',
        penaltyLocal: 'Uncapped compensatory awards + Vento bands for injury to feelings (up to £58,700 for severe cases).',
        penaltyEquivalent: '£50,000 – £250,000+ (~₹53L – ₹2.7 Cr) typical tribunal judgment',
        avoidanceRule:
          'Refer employees with erratic performance or repeated absence to Occupational Health early to identify potential disabilities before starting formal capability procedures.',
      },
      {
        id: 5,
        name: 'Ignoring the ACAS Code of Practice (The 25% Penalty Multiplier)',
        whatHrGetsWrong:
          'Treating grievances informally or delaying investigation hearings for months. If the tribunal finds unreasonable procedural failure, it increases the award by up to 25%.',
        legalExposure:
          'Section 207A TULRCA 1992. Statutory uplift applies across both unfair dismissal and discrimination heads of loss.',
        penaltyLocal: 'Mandatory statutory uplift of up to 25% on the entire tribunal judgment.',
        penaltyEquivalent: 'Can add £30,000 – £75,000+ (~₹32L – ₹80L) in additional penalty onto a single award',
        avoidanceRule:
          'Acknowledge grievances in writing within 5 days, conduct impartial investigation interviews, provide minutes, and issue written findings promptly.',
      },
      {
        id: 6,
        name: 'Miscalculating Holiday Pay (Excluding Overtime & Commission)',
        whatHrGetsWrong:
          'Paying statutory annual leave based strictly on basic contractual salary, while excluding regular overtime, shift allowances, and commission payments. UK and European case law mandates holiday pay reflect "normal remuneration."',
        legalExposure:
          'Working Time Regulations 1998 / Bear Scotland v Fulton. Claims for unlawful deduction from wages under ERA 1996 § 13, subject to 2-year back-pay cap.',
        penaltyLocal: '2 years of retrospective back pay across the entire eligible workforce + interest.',
        penaltyEquivalent: '£500,000 – £2M+ (~₹5.3 Cr – ₹21 Cr) class-wide wage liabilities for large employers',
        avoidanceRule:
          'Calculate holiday pay using the statutory 52-week reference period that factors in all variable pay, shift premia, and regular overtime.',
      },
      {
        id: 7,
        name: 'Wrongful Dismissal on Notice Pay (Summary Dismissal Overreach)',
        whatHrGetsWrong:
          'Dismissing an employee immediately without notice or pay-in-lieu-of-notice (PILON) for conduct that does not legally meet the high bar of "gross misconduct."',
        legalExposure:
          'Common law breach of contract. Employee is entitled to all salary, benefits, pensions, and bonuses they would have earned during the contractual notice period.',
        penaltyLocal: 'Damages equal to full salary and benefits across 3 to 12 months contractual notice.',
        penaltyEquivalent: '£25,000 – £150,000 (~₹27L – ₹1.6 Cr) per executive wrongful dismissal',
        avoidanceRule:
          'Reserve gross misconduct summary dismissal strictly for extreme cases (theft, physical violence, fraud); pay contractual notice or exercise express PILON clauses in borderline cases.',
      },
      {
        id: 8,
        name: 'Improperly Refusing Day-1 Flexible Working Requests',
        whatHrGetsWrong:
          'Line managers issuing flat rejections to remote or hybrid working requests without holding a consultation meeting or without substantiating one of the 8 statutory business reasons.',
        legalExposure:
          'Employment Relations (Flexible Working) Act 2023. Claims for procedural breach, plus indirect sex or disability discrimination claims if refusal disproportionately impacts working mothers or disabled staff.',
        penaltyLocal: 'Up to 8 weeks statutory pay cap (£5,600) + uncapped indirect discrimination compensation.',
        penaltyEquivalent: '£5,600 statutory + £30,000 – £80,000 (~₹32L – ₹85L) discrimination damages',
        avoidanceRule:
          'Mandate that no manager can reject a flexible working request without HRBP review and a documented consultation meeting assessing role suitability.',
      },
      {
        id: 9,
        name: 'Discrimination by Perception or Association',
        whatHrGetsWrong:
          'Believing that anti-discrimination law only protects individuals who personally possess a protected characteristic. The Equality Act 2010 protects workers discriminated against because they associate with a disabled person or are perceived to have a characteristic.',
        legalExposure:
          'Equality Act 2010 § 13 (Coleman v Attridge Law). Fully uncapped compensation for direct discrimination.',
        penaltyLocal: 'Uncapped compensatory damages for financial loss + injury to feelings.',
        penaltyEquivalent: '£40,000 – £120,000 (~₹42L – ₹1.28 Cr) typical tribunal settlement',
        avoidanceRule:
          'Train managers that unfavorable treatment of primary carers of disabled relatives or assumptions regarding sexual orientation/religion constitute direct discrimination.',
      },
      {
        id: 10,
        name: 'Bungled "Protected Conversations" (ERA Section 111A)',
        whatHrGetsWrong:
          'Initiating a "without prejudice" or Section 111A settlement conversation by telling the employee: "Accept this settlement or we will terminate you for performance on Friday." This constitutes statutory "improper behavior."',
        legalExposure:
          'Employment Rights Act 1996 § 111A(4). Improper behavior strips the confidentiality shield, allowing the employee to use the conversation as prime evidence of constructive dismissal in a public tribunal.',
        penaltyLocal: 'Loss of confidentiality shield + constructive unfair dismissal liability.',
        penaltyEquivalent: 'Destroys defense; leads to £80,000+ (~₹85L) full compensatory settlement',
        avoidanceRule:
          'Follow ACAS guidance strictly: provide written letter, allow 10 calendar days to consider, and emphasize that if rejected, standard fair performance processes continue without predetermination.',
      },
    ],
    financialImpact: {
      title: 'UK Employment Law Non-Compliance Financial Exposure Model',
      formula: 'Total Exposure = Basic Award (up to £21,000) + Compensatory Award (up to £115,115 or 52 wks pay) + [Compensatory Award × up to 25% ACAS Uplift] + Uncapped Discrimination/Injury to Feelings + Legal Defence Fees',
      workedExampleTitle: 'Unfair Dismissal with Whistleblowing Element & Failure to Follow ACAS Code',
      workedExampleCalculation:
        'Senior Manager earning £95,000/yr dismissed without investigation after raising safety concerns. Basic Award (8 years service × 1.5 × £700 cap) = £8,400. Compensatory award (12 months loss of earnings) = £95,000. ACAS 25% failure uplift on compensatory award = £23,750. Whistleblowing injury to feelings (middle Vento band) = £22,000. Pension loss and benefits = £12,000. Employer external legal defence costs = £45,000.',
      workedExampleTotal: '£206,150 (~$260,000 / ~₹2.18 Cr)',
      cfoSentence:
        '"Bypassing the ACAS investigative procedure for this £95k manager creates an immediate financial exposure of £206,150 (₹2.18 Cr), because whistleblowing uncaps statutory compensation and triggers a mandatory 25% penalty surcharge directly against our P&L."',
    },
    checklist: [
      {
        id: 'uk-chk-1',
        title: 'Right to Work Statutory Check Verification',
        stage: 'Hiring',
        citation: 'Immigration Act 2006 § 15',
        severity: 'Critical',
        penaltyScore: 96,
        description: 'Home Office digital share code verified or physical passport inspected prior to Day 1.',
        actionRequired: 'Record check date and store timestamped copy securely to maintain statutory excuse against £45,000 civil penalty.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-2',
        title: 'Section 1 Written Statement of Particulars on Day 1',
        stage: 'Onboarding',
        citation: 'Employment Rights Act 1996 § 1',
        severity: 'High',
        penaltyScore: 88,
        description: 'Complete written principal statement delivered to all workers/employees on or before Day 1.',
        actionRequired: 'Ensure offer packet includes mandatory details on training, probationary terms, and leave.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-3',
        title: 'IR35 Status Determination Statements (SDS)',
        stage: 'Hiring',
        citation: 'Finance Act 2017 / ITEPA 2003',
        severity: 'Critical',
        penaltyScore: 92,
        description: 'Formal written SDS issued using reasonable care for every contractor engaging via a PSC.',
        actionRequired: 'Run HMRC CEST tool; verify right of substitution is genuine; maintain audit trail.',
        defaultStatus: 'amber',
      },
      {
        id: 'uk-chk-4',
        title: 'Equality Act Reasonable Adjustments Register',
        stage: 'Managing',
        citation: 'Equality Act 2010 § 20',
        severity: 'Critical',
        penaltyScore: 94,
        description: 'Occupational health reviews conducted and adjustments documented for all reported health conditions.',
        actionRequired: 'Review absence triggers to ensure disabled staff are not penalized by standard Bradford factor scores.',
        defaultStatus: 'amber',
      },
      {
        id: 'uk-chk-5',
        title: 'ACAS-Compliant Disciplinary & Grievance Procedures',
        stage: 'Managing',
        citation: 'TULRCA 1992 § 207A',
        severity: 'Critical',
        penaltyScore: 95,
        description: 'Written notification, investigation, companion right, and independent appeal provided in all cases.',
        actionRequired: 'Audit handbook policies; train all managers that failure to follow ACAS triggers 25% financial uplift.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-6',
        title: 'Working Time 48-Hour Voluntary Opt-Out Records',
        stage: 'Managing',
        citation: 'Working Time Regulations 1998 Reg 4',
        severity: 'Medium',
        penaltyScore: 74,
        description: 'Signed individual opt-out forms on file for all employees regularly averaging >48 hours.',
        actionRequired: 'Ensure opt-out is separate agreement terminable on 7 days notice without retaliation.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-7',
        title: '52-Week Holiday Pay Calculation Audit',
        stage: 'Managing',
        citation: 'WTR 1998 / Bear Scotland case law',
        severity: 'High',
        penaltyScore: 89,
        description: 'Statutory holiday pay incorporates variable commission, overtime, and shift allowances.',
        actionRequired: 'Confirm payroll software uses 52-week average reference period for variable remuneration.',
        defaultStatus: 'red',
      },
      {
        id: 'uk-chk-8',
        title: 'Pensions Auto-Enrolment & Re-enrolment',
        stage: 'Onboarding',
        citation: 'Pensions Act 2008 § 3',
        severity: 'High',
        penaltyScore: 85,
        description: 'Eligible jobholders enrolled into qualifying pension; triennial re-enrolment filed with Regulator.',
        actionRequired: 'Audit opt-out forms and confirm monthly employer contributions exceed 3% statutory minimum.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-9',
        title: 'Day-1 Flexible Working Request Protocol',
        stage: 'Managing',
        citation: 'Flexible Working Act 2023',
        severity: 'Medium',
        penaltyScore: 78,
        description: 'Requests decided within 2 months; mandatory consultation meeting prior to any refusal.',
        actionRequired: 'Train managers on the 8 statutory business refusal grounds; log all requests centrally.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-10',
        title: 'TUPE Due Diligence & Employee Liability Information',
        stage: 'Exiting',
        citation: 'TUPE Regulations 2006 Reg 11',
        severity: 'Critical',
        penaltyScore: 93,
        description: 'Statutory ELI delivered at least 28 days prior to transfer; elected representatives consulted.',
        actionRequired: 'Formulate measures letter; verify continuous service dates and collective agreements.',
        defaultStatus: 'amber',
      },
      {
        id: 'uk-chk-11',
        title: 'Section 203 Compliant Settlement Agreement Templates',
        stage: 'Exiting',
        citation: 'Employment Rights Act 1996 § 203',
        severity: 'High',
        penaltyScore: 86,
        description: 'Agreements reference specific claims; independent legal adviser certificate mandated.',
        actionRequired: 'Update standard separation template with statutory waiver clauses and £500+VAT legal fee contribution.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-12',
        title: 'Data Subject Access Request (DSAR) Response Readiness',
        stage: 'Managing',
        citation: 'Data Protection Act 2018 / UK GDPR',
        severity: 'High',
        penaltyScore: 84,
        description: 'Ability to collate, redact third-party data, and respond to employee DSARs within 30 days.',
        actionRequired: 'Establish protocol with IT to search Slack, emails, and WhatsApp for employee personal data upon request.',
        defaultStatus: 'amber',
      },
      {
        id: 'uk-chk-13',
        title: 'Whistleblowing Protected Disclosures Policy',
        stage: 'Managing',
        citation: 'Public Interest Disclosure Act 1998',
        severity: 'Critical',
        penaltyScore: 91,
        description: 'Anonymous intake channel active; explicit safeguards against detriment or dismissal for disclosures.',
        actionRequired: 'Appoint independent whistleblowing officer and establish board-level audit reporting.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-14',
        title: 'Objective Redundancy Selection Matrix',
        stage: 'Exiting',
        citation: 'Employment Rights Act 1996 § 139',
        severity: 'Critical',
        penaltyScore: 90,
        description: 'Selection pools identified; scoring based on verifiable, non-discriminatory criteria.',
        actionRequired: 'Ensure disability absence, maternity leave, and trade union activity are stripped from scoring criteria.',
        defaultStatus: 'green',
      },
      {
        id: 'uk-chk-15',
        title: 'Family Leave & Neonatal Entitlements Matrix',
        stage: 'Managing',
        citation: 'Children and Families Act 2014 / Neonatal Act 2023',
        severity: 'Medium',
        penaltyScore: 76,
        description: 'Maternity, paternity, shared parental, and neonatal care policies up to date with statutory pay rates.',
        actionRequired: 'Publish clear employee guidance on notification periods and statutory pay calculation.',
        defaultStatus: 'green',
      },
    ],
    scenario: {
      title: 'The 18-Month "Contractor" Managed Like an Employee',
      context:
        'A lead DevOps engineer in London has been engaged through their own Personal Service Company (PSC) via a recruitment agency for 18 continuous months. The VP of Engineering views them as essential, assigns them daily Jira sprint tickets, requires attendance at 9 AM standups, provides a corporate laptop, and has previously rejected their requested vacation dates. The contract expires in 3 weeks, and the VP wants to "just let them go with zero notice because the contract says they are an independent contractor."',
      question: 'As the UK HRBP, what is your assessment of the legal exposure and mandatory action plan?',
      options: [
        {
          letter: 'A',
          text: 'Support the VP: since the written contract signed with the agency explicitly states they are an independent contractor, you can end the assignment immediately without notice, redundancy pay, or status concerns.',
          isCorrect: false,
          analysis:
            'Critical legal mistake. Under Supreme Court precedent (Uber v Aslam, Autoclenz v Belcher), tribunals ignore contractual labels and examine actual operational reality. With daily supervision, mandatory standups, company tooling, and controlled working hours, this individual will easily be deemed an "employee" or "worker". Crucially, because they have 18 months service, terminating without notice breaches contractual notice rights and exposes the company to massive retroactive IR35 tax and national insurance assessments from HMRC.',
          consequence: 'Triggers HMRC audit for 18 months unpaid PAYE/NI plus penalties (£50k+), alongside a tribunal claim for unpaid holiday pay and notice pay.',
        },
        {
          letter: 'B',
          text: 'Inform the VP that this arrangement is functionally an employee relationship inside IR35. Verify whether the agency issued a valid Status Determination Statement (SDS). Review the contract for notice terms (customarily 2–4 weeks), ensure full payment of accrued agency holiday pay, and conduct a formal exit meeting to prevent a misclassification claim.',
          isCorrect: true,
          analysis:
            'Strategic commercial and legal execution. The worker does not yet have 2 years service to claim ordinary unfair dismissal (which requires 24 months), but they have immediate Day-1 rights to unpaid holiday pay (under the Working Time Regulations 1998) and contractual notice. Addressing the IR35 compliance status immediately protects the fee-payer from HMRC liability, while adhering to contractual notice prevents a wrongful dismissal claim.',
          consequence: 'Mitigates catastrophic HMRC back-tax penalties, safely terminates the engagement before the 2-year unfair dismissal protection threshold is crossed, and closes off legal exposure.',
        },
        {
          letter: 'C',
          text: 'Immediately offer the contractor an internal permanent employment contract at their current inflated contractor daily rate to avoid an employment tribunal claim.',
          isCorrect: false,
          analysis:
            'Commercially destructive approach. Converting a contractor who charges £600/day into an employee at equivalent salary explodes internal equity, triggers back-dated pension auto-enrolment inquiries, and does not absolve the company of prior historical IR35 non-compliance.',
          consequence: 'Permanently inflates engineering payroll by 40% and fails to cure the historical 18-month tax exposure.',
        },
      ],
    },
    quiz: [
      {
        id: 1,
        question: 'In the United Kingdom, what is the statutory continuous service requirement for an employee to claim ordinary Unfair Dismissal?',
        options: [
          'Day 1 from the start of employment.',
          '6 months of continuous service.',
          '1 year in England and Wales; 6 months in Scotland.',
          '2 continuous years of qualifying service (1 year in Northern Ireland).',
        ],
        correctIndex: 3,
        explanation:
          'Section 108 of the Employment Rights Act 1996 sets the qualifying period for ordinary unfair dismissal at 2 continuous years (except in Northern Ireland where it is 1 year). Discrimination and whistleblowing have no service requirement.',
      },
      {
        id: 2,
        question: 'What financial consequence can an Employment Tribunal impose if an employer unreasonably fails to follow the ACAS Code of Practice?',
        options: [
          'Mandatory imprisonment of the HR Director for contempt.',
          'An uplift of up to 25% on the compensatory financial award granted to the employee.',
          'A fixed statutory fine of £50,000 payable directly to HM Treasury.',
          'Automatic reinstatement of the employee with double back pay.',
        ],
        correctIndex: 1,
        explanation:
          'Under Section 207A of TULRCA 1992, tribunals have statutory discretion to increase (or decrease) compensatory awards by up to 25% for unreasonable failure to follow the ACAS Code of Practice.',
      },
      {
        id: 3,
        question: 'Under TUPE Regulations 2006, what happens to employees when an enterprise outsources a dedicated IT support service to an external provider?',
        options: [
          'Employees are automatically dismissed and must re-apply for their jobs at the new vendor.',
          'The employees assigned to that organized grouping automatically transfer to the new vendor on their existing terms, conditions, and accrued continuity.',
          'Employees must be paid statutory redundancy by the outgoing employer before starting with the new provider.',
          'TUPE only applies if both companies belong to the same corporate holding group.',
        ],
        correctIndex: 1,
        explanation:
          'Under TUPE Regulation 3(1)(b) (service provision change), employees assigned to the organized grouping of workers transfer automatically with their existing terms and continuous service intact.',
      },
      {
        id: 4,
        question: 'What is the core test used by HMRC and UK courts to determine whether a contractor falls "Inside IR35"?',
        options: [
          'Whether the contractor has a company business card and branded email signature.',
          'Whether there is a genuine right of substitution, mutuality of obligation, and significant degree of client control over how the work is performed.',
          'Whether the contractor invoices monthly rather than bi-weekly.',
          'Whether the contract contains the exact words "Independent Contractor".',
        ],
        correctIndex: 1,
        explanation:
          'IR35 determination hinges on the irreducible core of employment established in Ready Mixed Concrete: control, personal service / substitution, and mutuality of obligation (MOO).',
      },
      {
        id: 5,
        question: 'Under the Employment Relations (Flexible Working) Act 2023 in force from April 2024, what is the statutory service requirement to request flexible working?',
        options: [
          '26 continuous weeks of service.',
          'Day 1 of employment.',
          '1 continuous year of service.',
          'Only available after successfully passing probationary period.',
        ],
        correctIndex: 1,
        explanation:
          'The 2023 Act removed the previous 26-week qualification period, making the right to request flexible working a Day-1 statutory right for all UK employees.',
      },
    ],
  },

  // ==========================================================================
  // 3. EUROPEAN UNION
  // ==========================================================================
  eu: {
    id: 'eu',
    name: 'European Union',
    fullName: 'European Union (Directives & Key Member States: Germany, France, Netherlands)',
    flag: '🇪🇺',
    currencyCode: 'EUR',
    currencySymbol: '€',
    overview: {
      title: 'The Social Market Model, Directive Harmonization & Institutional Co-Determination',
      paragraphs: [
        'The employment law framework of the European Union is grounded in a social market economy model that treats workers not merely as contractual counterparties, but as core social partners possessing fundamental constitutional rights. The regulatory architecture operates on a supranational dual-layer system: The European Union enacts Directives (such as the Working Time Directive, GDPR, Collective Redundancies Directive, and the new Pay Transparency Directive), which set binding minimum social standards across all 27 Member States. However, Directives do not apply directly to employers; they must be transposed into national statutory legislation by each Member State (e.g., Germany’s KSchG and BetrVG, France’s Code du Travail, Netherlands’ WAB). Consequently, while fundamental principles are harmonized, local procedural execution varies significantly between Paris, Berlin, Amsterdam, and Madrid.',
        'The defining structural feature separating EU employment law from US and UK practice is Institutional Co-Determination through mandatory Works Councils (e.g., the German Betriebsrat, the French Comité Social et Économique - CSE, and the Dutch Ondernemingsraad - OR). In continental Europe, management does not hold an unfettered right to unilaterally implement operational workplace changes. Works councils possess statutory co-determination, information, and consultation rights over organizational restructuring, shift schedules, performance evaluation systems, and the rollout of software that monitors employee behavior (such as Microsoft Teams or Workday). Attempting to deploy software, restructure teams, or exit staff without observing formal works council consultation timelines is legally void and routinely enjoined by national labor courts.',
        'Termination in the European Union is strictly protective. Employment contracts are presumed to be for an indefinite duration (CDI in France, unbefristeter Arbeitsvertrag in Germany); fixed-term contracts (CDD) require strict statutory objective justifications and are capped by law. Dismissals require compelling, documented operational/economic, personal, or conduct justifications. In collective redundancies crossing statutory thresholds, employers must initiate formal consultation with employee representatives with a view to reaching agreement on a "Social Plan" (Sozialplan in Germany, Plan de Sauvegarde de l’Emploi - PSE in France) that provides substantial severance packages, redeployment pools, and outplacement funding. For an HRBP, restructuring in Europe is a structured, months-long stakeholder negotiation requiring alignment between business rationale, works councils, and labor authorities.',
      ],
      realCompanyCases: [
        {
          company: 'Amazon Europe (France & Germany)',
          year: '2020–2023',
          matter: 'Works Council Co-Determination & Employee Productivity Surveillance',
          outcome: 'CNIL (French Data Protection Authority) fined Amazon France Logistique €32M in 2024 for deploying scanner surveillance systems monitoring employee inactivity down to the second; German labor courts halted warehouse algorithmic tracking absent Betriebsrat co-determination agreement.',
          lessonForHrbp: 'Deploying productivity tracking software or AI monitoring without formal Works Council co-determination and Article 88 GDPR legal justification creates severe regulatory fines and operational court injunctions.',
        },
        {
          company: 'Meta Platforms / Facebook Ireland',
          year: '2022–2023',
          matter: 'Cross-Border Collective Redundancies & Consultation Deadlines',
          outcome: 'Global mass layoffs delayed across European subsidiaries as local works councils in Germany, France, and Ireland demanded mandatory 30-to-90 day information and consultation periods and customized social plans.',
          lessonForHrbp: 'US executive teams announcing global same-day layoffs discover that in continental Europe, terminations cannot take legal effect until local statutory consultation with employee reps has formally concluded.',
        },
        {
          company: 'Ryanair DAC',
          year: '2018–2022',
          matter: 'Posted Workers & Choice of Law Circumvention',
          outcome: 'European Court of Justice (CJEU) ruled that airline crew could not be forced under Irish employment law; flight personnel must be governed by the employment laws and social security regime of the country where their "home base" is located.',
          lessonForHrbp: 'Cross-border remote or posted workers cannot be stripped of mandatory local employment protections through choice-of-law clauses in employment contracts.',
        },
      ],
    },
    lifecycleStages: [
      {
        stageId: 'hiring',
        title: 'Stage A: Hiring & Directive Compliance Gate',
        gates: [
          {
            gate: 'Transparent Working Conditions Notice',
            citation: 'Directive (EU) 2019/1152',
            rule: 'Mandatory essential employment terms (working hours, pay, leave, probation, social security) provided in writing within 7 days to 1 month.',
            hrbpAction: 'Deliver compliant written employment contract prior to Day 1 adhering to national transposition standards.',
          },
          {
            gate: 'Fixed-Term Contract Objective Justification',
            citation: 'Directive 1999/70/EC / National Labor Codes',
            rule: 'Fixed-term contracts require objective justification (e.g. maternity cover, temporary peak) and are strictly capped in renewals (e.g. max 2 years in Germany/France).',
            hrbpAction: 'Audit contract registers; unjustified or chained fixed-term agreements automatically convert into permanent contracts by law.',
          },
          {
            gate: 'GDPR Candidate Privacy Notice & Consent Voidance',
            citation: 'Regulation (EU) 2016/679 Art. 6 & 13 / EDPB Guidelines',
            rule: 'Candidate consent is generally invalid due to structural power imbalance; data processing must be based on contract necessity (Art. 6(1)(b)) or legitimate interest.',
            hrbpAction: 'Provide transparent Article 13 privacy statement; delete applicant CVs within statutory retention windows (e.g. 6 months in Germany).',
          },
        ],
      },
      {
        stageId: 'onboarding',
        title: 'Stage B: Onboarding & Working Time Recording',
        gates: [
          {
            gate: 'Mandatory Time-Tracking System',
            citation: 'CJEU CCOO Ruling (C-55/18) / Working Time Directive 2003/88/EC',
            rule: 'Employers must set up an objective, reliable, and accessible system enabling the duration of daily working time to be measured.',
            hrbpAction: 'Implement daily start, break, and end time logging software for all staff, including salaried and remote employees.',
          },
          {
            gate: 'Works Council Notification of New Hires',
            citation: 'Germany BetrVG § 99 / France Code du Travail L2312-8',
            rule: 'In unionized or covered enterprises, Works Council must be informed and presented with hiring details and job grading before hire takes effect.',
            hrbpAction: 'Submit hiring dossiers to Works Council for approval within statutory notice period before candidate start date.',
          },
          {
            gate: 'Pay Transparency Readiness Audit',
            citation: 'EU Pay Transparency Directive 2023/970 (transposition June 2026)',
            rule: 'Mandates employers publish initial pay ranges in job vacancy notices and bans salary history inquiries; annual gender pay gap reporting.',
            hrbpAction: 'Conduct equal pay audit across job levels; eliminate any unexplained gender pay gaps exceeding 5% to avoid mandatory joint pay assessments.',
          },
        ],
      },
      {
        stageId: 'managing',
        title: 'Stage C: Managing, Co-Determination & Mobility',
        gates: [
          {
            gate: 'Works Council Co-Determination on Monitoring Tools',
            citation: 'BetrVG § 87(1) Nr. 6 / France CSE consultation',
            rule: 'Any introduction of technical devices intended to monitor employee performance or behavior requires prior binding co-determination agreement (Betriebsvereinbarung).',
            hrbpAction: 'Do not roll out HRIS modules, Teams presence tracking, or badge analytics without formal Works Council co-determination sign-off.',
          },
          {
            gate: 'Cross-Border Remote Work & Permanent Establishment',
            citation: 'EU Regulations 883/2004 & 987/2009 / OECD Tax Guidelines',
            rule: 'Employees working remotely from another EU Member State for >25% (or 50% under multilateral framework) trigger local social security and corporate tax liabilities.',
            hrbpAction: 'Establish formal cross-border remote work policies; obtain A1 certificates before authorizing cross-border telework.',
          },
          {
            gate: 'Whistleblower Directive Internal Channel',
            citation: 'Directive (EU) 2019/1937',
            rule: 'All entities with 50+ workers must operate secure, confidential internal reporting channels and acknowledge reports within 7 days.',
            hrbpAction: 'Deploy encrypted whistleblowing portal; strictly enforce prohibition on retaliation against whistleblowers.',
          },
        ],
      },
      {
        stageId: 'exiting',
        title: 'Stage D: Restructuring, Collective Redundancies & Social Plans',
        gates: [
          {
            gate: 'Collective Redundancy Consultation & Notice',
            citation: 'Directive 98/59/EC / German KSchG § 17 / French Code du Travail',
            rule: 'Proposing exits crossing national thresholds (e.g. 10% or 30+ workers) mandates consultation with employee reps with a view to reaching agreement.',
            hrbpAction: 'File formal notification with State Labor Agency; establish consultation timetable before issuing any individual termination letters.',
          },
          {
            gate: 'Mandatory Social Plan & Severance Negotiation',
            citation: 'BetrVG § 112 (Interessenausgleich & Sozialplan) / French PSE',
            rule: 'Restructuring requires negotiating an operational balance of interests and a binding Social Plan funding severance and outplacement.',
            hrbpAction: 'Model severance formulas and retention packages; engage with Works Council economic committees and mediation conciliation boards.',
          },
          {
            gate: 'Acquired Rights Directive (ARD) Business Transfers',
            citation: 'Directive 2001/23/EC (European ARD)',
            rule: 'Employees transfer automatically to transferee on existing terms; transfer itself cannot constitute grounds for dismissal.',
            hrbpAction: 'Harmonize terms only through compliant post-transfer collective bargaining; avoid pre-transfer dismissals.',
          },
        ],
      },
    ],
    statutes: [
      {
        name: 'Working Time Directive',
        year: '2003/88/EC',
        governs: 'Maximum 48-hour working week (including overtime), 4 weeks minimum paid annual leave, daily/weekly rest periods.',
        covers: 'All sectors of activity across all 27 EU Member States.',
        keyHrbpObligation: 'Install objective time-recording system (CJEU CCOO); ensure mandatory rest breaks are taken in full.',
        scope: 'EU Directive',
      },
      {
        name: 'General Data Protection Regulation (GDPR)',
        year: '2016/679',
        governs: 'Processing of employee personal data; Article 88 allows specific national employment data protection rules.',
        covers: 'All controllers and processors handling EU resident employee data.',
        keyHrbpObligation: 'Do not rely on employee consent; establish legitimate interests; conduct Data Protection Impact Assessments (DPIAs) on HR software.',
        scope: 'EU Directive',
      },
      {
        name: 'Collective Redundancies Directive',
        year: '98/59/EC',
        governs: 'Procedures for mass dismissals; mandates timely information, consultation to avoid or reduce exits, and state notification.',
        covers: 'Employers contemplating collective dismissals crossing national workforce percentage thresholds.',
        keyHrbpObligation: 'Consult employee representatives in good faith; observe statutory 30-day standstill period following labor authority filing.',
        scope: 'EU Directive',
      },
      {
        name: 'Acquired Rights Directive (ARD)',
        year: '2001/23/EC',
        governs: 'Safeguards employee rights in the event of transfers of undertakings, businesses, or parts of undertakings.',
        covers: 'All economic entities transferring activity retaining its identity.',
        keyHrbpObligation: 'Inform and consult works councils; maintain terms and conditions; recognize transfers cannot justify dismissal.',
        scope: 'EU Directive',
      },
      {
        name: 'Pay Transparency Directive',
        year: '2023/970',
        governs: 'Equal pay for equal work; bans salary history; mandates salary ranges in job ads; joint pay assessments if gender pay gap > 5%.',
        covers: 'All employers in EU Member States (transposition deadline: 7 June 2026).',
        keyHrbpObligation: 'Audit current gender pay discrepancies; prepare transparent salary band structures across all EU operating entities.',
        scope: 'EU Directive',
      },
      {
        name: 'Whistleblower Protection Directive',
        year: '2019/1937',
        governs: 'Establishes secure reporting channels and robust protections against retaliation for reporting breaches of EU law.',
        covers: 'All private entities with 50 or more workers.',
        keyHrbpObligation: 'Deploy compliant reporting channel; acknowledge receipt within 7 days; provide diligent follow-up within 3 months.',
        scope: 'EU Directive',
      },
      {
        name: 'Platform Work Directive',
        year: '2024 (Adopted)',
        governs: 'Legal presumption of employment for digital platform workers; regulates algorithmic management in the workplace.',
        covers: 'Digital labor platforms and gig workers operating within the EU.',
        keyHrbpObligation: 'Audit algorithmic decision-making systems; classify platform workers as employees if control criteria are met.',
        scope: 'EU Directive',
      },
      {
        name: 'Posted Workers Directive',
        year: '96/71/EC / 2018/957',
        governs: 'Guarantees core host-country working conditions and remuneration for workers temporarily sent to another EU Member State.',
        covers: 'Cross-border service providers sending employees within the EU.',
        keyHrbpObligation: 'Pay host-country statutory minimum rates and benefits; file prior posting declarations with host labor inspectorates.',
        scope: 'EU Directive',
      },
      {
        name: 'Germany: Works Constitution Act (BetrVG)',
        year: '1972 / 2021',
        governs: 'Establishes Betriebsrat (Works Council) rights in enterprises with 5+ staff; extensive co-determination over personnel policies.',
        covers: 'All private sector enterprises in Germany with 5 or more permanent employees.',
        keyHrbpObligation: 'Obtain formal Works Council co-determination agreement (Betriebsvereinbarung) on shifts, bonuses, and monitoring tools.',
        scope: 'National',
      },
      {
        name: 'Germany: Protection Against Dismissal Act (KSchG)',
        year: '1951 / 2004',
        governs: 'Restricts dismissal of employees with >6 months service in establishments with >10 staff; requires social justification.',
        covers: 'German employees with >6 months continuous service.',
        keyHrbpObligation: 'Execute social selection (Sozialauswahl) evaluating age, tenure, dependents, and disability in operational redundancies.',
        scope: 'National',
      },
      {
        name: 'France: Labor Code (Code du Travail / CSE)',
        year: 'Continuous',
        governs: 'Comprehensive statutory employment code; Comité Social et Économique (CSE); mandatory collective bargaining (NAO).',
        covers: 'All enterprises operating in France with 11+ employees.',
        keyHrbpObligation: 'Consult CSE on working conditions; observe strict statutory dismissal procedures (Entretien préalable) and PSE rules.',
        scope: 'National',
      },
      {
        name: 'Netherlands: Balanced Labor Market Act (WAB)',
        year: '2020',
        governs: 'Regulates permanent vs. flexible contracts, transitievergoeding (transition allowance/severance), and dismissal grounds.',
        covers: 'All Dutch employment contracts.',
        keyHrbpObligation: 'Submit dismissal applications to UWV (for economic/illness) or subdistrict court (for conduct/performance); pay transition allowance.',
        scope: 'National',
      },
    ],
    landmines: [
      {
        id: 1,
        name: 'Missing Collective Redundancy Consultation Thresholds',
        whatHrGetsWrong:
          'Calculating mass dismissal numbers on a single office branch or issuing termination letters before the mandatory 30-day state labor authority standstill period expires. In many EU states, prematurely issued notices are legally null and void.',
        legalExposure:
          'Directive 98/59/EC, German KSchG § 17, French PSE. Labor courts declare terminations null and void; order full retroactive reinstatement and back pay.',
        penaltyLocal: 'Nullity of dismissals + mandatory back wages across entire litigation duration (often 12–24 months).',
        penaltyEquivalent: '€50,000 – €150,000 (~₹45L – ₹1.35 Cr) per employee in nullified terminations',
        avoidanceRule:
          'Never issue individual termination letters until formal works council consultation and state labor agency notifications are legally complete.',
      },
      {
        id: 2,
        name: 'Deploying HR Software Without Works Council Co-Determination (Germany)',
        whatHrGetsWrong:
          'Rolling out a global HRIS, performance management tool, or Microsoft Teams analytics from US/UK headquarters without negotiating a Betriebsvereinbarung (Works Agreement) with the German Works Council.',
        legalExposure:
          'BetrVG § 87(1) Nr. 6. German labor courts will issue an immediate preliminary injunction prohibiting the company from using the software in Germany.',
        penaltyLocal: 'Court injunction halting HRIS + civil administrative fines up to €10,000 per violation day.',
        penaltyEquivalent: '€10,000/day (~₹9L/day) plus complete freeze of European HR performance reviews',
        avoidanceRule:
          'Involve local German labor counsel and the Works Council IT Committee at the pilot stage to draft an IT Framework Agreement before enterprise deployment.',
      },
      {
        id: 3,
        name: 'Processing Employee Data Under "Consent" (GDPR Article 88 Failure)',
        whatHrGetsWrong:
          'Including a generic "I consent to the processing of my personal data" checkbox in employee contracts. European data authorities hold that employee consent is inherently invalid due to the unequal power dynamic.',
        legalExposure:
          'GDPR Art. 6, 9 & 88. Unlawful processing of sensitive employee data subject to severe administrative fines from authorities like CNIL, DSK, or AP.',
        penaltyLocal: 'Administrative fines up to €20M or 4% of total worldwide annual turnover, whichever is higher.',
        penaltyEquivalent: 'Up to €20M (~₹180 Cr) or 4% of global enterprise revenue',
        avoidanceRule:
          'Base all employee data processing strictly on GDPR Article 6(1)(b) (contract necessity) or Article 6(1)(f) (legitimate interest backed by a written LIA).',
      },
      {
        id: 4,
        name: 'Circumventing the Acquired Rights Directive (ARD) in Business Transfers',
        whatHrGetsWrong:
          'Acquiring a European business unit and attempting to "harmonize" employee benefits down to standard corporate levels immediately after closing. Under the ARD, modifying terms by reason of the transfer is legally void.',
        legalExposure:
          'Directive 2001/23/EC. Unilateral changes to contractual terms are void; employees can claim constructive dismissal with substantial statutory damages.',
        penaltyLocal: 'Unilateral changes declared void + statutory constructive dismissal compensation.',
        penaltyEquivalent: '€30,000 – €100,000 (~₹27L – ₹90L) per transferred employee',
        avoidanceRule:
          'Maintain all transferred contractual terms; negotiate any harmonization exclusively through post-transfer collective bargaining with employee representatives.',
      },
      {
        id: 5,
        name: 'Violating Mandatory Working Time Maximums & Rest Breaks',
        whatHrGetsWrong:
          'Expecting European software developers or consultants to work 60+ hour weeks on tech releases without compensating rest. The CJEU CCOO ruling mandates companies enforce maximum 48-hour weeks and 11-hour consecutive rest.',
        legalExposure:
          'Working Time Directive 2003/88/EC / National Labor Inspectorate audits. Criminal and administrative sanctions against corporate directors in France and Germany.',
        penaltyLocal: 'Fines up to €7,500 per employee per infraction + criminal director liability in France.',
        penaltyEquivalent: '€7,500 (~₹6.8L) fine per employee infraction + labor inspectorate sanctions',
        avoidanceRule:
          'Deploy automated time-tracking systems that flag and alert when employees log >10 hours in a day or fail to take 11 consecutive hours of rest.',
      },
      {
        id: 6,
        name: 'Chaining Fixed-Term Contracts Without Objective Justification',
        whatHrGetsWrong:
          'Renewing a fixed-term contract (CDD in France, befristeter Vertrag in Germany) multiple times beyond statutory caps (e.g. 2 years). Without objective statutory justification, the contract converts into an indefinite permanent contract by operation of law.',
        legalExposure:
          'Directive 1999/70/EC / French Code du Travail L1245-1. Automatic reclassification to permanent (CDI), plus statutory penalty of 1 month pay + damages for wrongful dismissal.',
        penaltyLocal: 'Mandatory reclassification to permanent + minimum 1 month salary indemnity + unfair dismissal awards.',
        penaltyEquivalent: '€15,000 – €50,000 (~₹13.5L – ₹45L) per reclassified worker',
        avoidanceRule:
          'Maintain a centralized contract dashboard that alerts HR 60 days before any fixed-term contract reaches its statutory maximum renewal threshold.',
      },
      {
        id: 7,
        name: 'Ignoring the EU Pay Transparency Directive (Deadline: June 2026)',
        whatHrGetsWrong:
          'Failing to prepare for the June 2026 transposition of Directive (EU) 2023/970. Employers will be legally banned from asking salary history, must publish pay bands, and if gender pay gaps exceed 5%, must conduct mandatory joint pay assessments.',
        legalExposure:
          'Directive 2023/970. Reversal of burden of proof in equal pay claims; mandatory disclosure of company pay progression criteria; heavy administrative fines.',
        penaltyLocal: 'Full retroactive compensation for lost pay + uncapped equal pay damages + mandatory public disclosure.',
        penaltyEquivalent: '€500,000 – €5M+ (~₹4.5 Cr – ₹45 Cr) enterprise-wide pay remediation',
        avoidanceRule:
          'Conduct comprehensive gender pay equity gap analysis across all European job architectures now to remediate gaps before mandatory reporting in 2026.',
      },
      {
        id: 8,
        name: 'Unregulated Cross-Border Remote Work (Tax & Social Security Exposure)',
        whatHrGetsWrong:
          'Permitting an employee hired in France to move and work remotely from Spain or Portugal without analyzing bilateral tax treaties. Working cross-border for >25% of working time shifts social security liabilities and risks creating a "Permanent Establishment" for corporate tax.',
        legalExposure:
          'EU Regulation 883/2004 / Corporate Tax Permanent Establishment rules. Employer is liable for retroactive host-country social security contributions and corporate tax penalties.',
        penaltyLocal: 'Retroactive employer social security contributions (up to 45% of gross salary) + corporate tax audits.',
        penaltyEquivalent: '€20,000 – €80,000 (~₹18L – ₹72L) per remote employee in back social taxes',
        avoidanceRule:
          'Cap unauthorized cross-border telework; require HRBP approval and execute bilateral A1 social security exemption certificates before authorizing international remote work.',
      },
      {
        id: 9,
        name: 'Failing to Provide Whistleblower Protection Channels',
        whatHrGetsWrong:
          'Operating an EU business with over 50 employees without a dedicated, confidential internal whistleblowing intake channel complying with Directive 2019/1937, or retaliating against a reporting employee.',
        legalExposure:
          'Directive (EU) 2019/1937 / German HinSchG / French Waserman Law. Substantial administrative fines and reversal of burden of proof in any subsequent termination.',
        penaltyLocal: 'Fines up to €50,000 (Germany) or €60,000 + criminal sanctions (France) + nullity of dismissal.',
        penaltyEquivalent: '€50,000 (~₹45L) direct statutory fine per missing channel',
        avoidanceRule:
          'Implement an ISO 37002-compliant encrypted whistleblowing portal that guarantees anonymity and ensures reports are formally acknowledged within 7 days.',
      },
      {
        id: 10,
        name: 'Misclassifying Platform & Gig Workers under the 2024 Directive',
        whatHrGetsWrong:
          'Relying on contractor agreements for gig workers whose work is allocated, supervised, or evaluated by algorithms. The EU Platform Work Directive establishes a legal presumption of employment.',
        legalExposure:
          'EU Platform Work Directive 2024 / National labor inspections. Full retroactive employee reclassification with back social security, overtime, and mandatory paid leave.',
        penaltyLocal: 'Complete back-payment of social charges + statutory fines + class employee benefits.',
        penaltyEquivalent: '€10,000 – €40,000 (~₹9L – ₹36L) per platform worker per year of operation',
        avoidanceRule:
          'Conduct algorithmic management transparency audits; treat workers as employees if digital platforms control performance metrics, working conditions, or pay.',
      },
    ],
    financialImpact: {
      title: 'EU Employment Law Non-Compliance Financial Exposure Model',
      formula: 'Total Exposure = Collective Redundancy Nullity Awards (6–24 mos salary per staff) + Social Plan Restructuring Costs + Works Council Injunction Delays + GDPR Fines (up to 4% global turnover) + Legal Fees',
      workedExampleTitle: 'German Factory Restructuring (180 Employees) Bypassing Betriebsrat Social Plan',
      workedExampleCalculation:
        '180 employees × (€65,000 average salary / 12 × 12 months average back pay following nullified dismissal) = €11,700,000. Plus required negotiated Social Plan severance (average 1.0 month pay per year of service × 12 yrs avg tenure) = €11,700,000. Plus Works Council conciliation board fees and legal costs = €650,000. Plus operational delays cost from court injunction (3 months delayed shutdown) = €1,800,000.',
      workedExampleTotal: '€25,850,000 (~$28.2M / ~₹232 Cr)',
      cfoSentence:
        '"Attempting to bypass the German Works Council and issue immediate unilateral notices to these 180 employees will result in an immediate labor court injunction, rendering all dismissals null and void and inflating our corporate restructuring liability to €25.85M (₹232 Cr) in mandatory back pay and Social Plan costs."',
    },
    checklist: [
      {
        id: 'eu-chk-1',
        title: 'Works Council Constitution & Information Cadence',
        stage: 'Managing',
        citation: 'German BetrVG § 1 / French CSE L2311-1',
        severity: 'Critical',
        penaltyScore: 98,
        description: 'Statutory works council consulted in good faith on all personnel, software, and organizational changes.',
        actionRequired: 'Establish monthly management-works council cadence; draft formal information dossiers prior to announcements.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-2',
        title: 'GDPR Article 88 Employee Data Processing Basis',
        stage: 'Onboarding',
        citation: 'Regulation (EU) 2016/679 Art. 6 & 88',
        severity: 'Critical',
        penaltyScore: 95,
        description: 'All employee personal data processing grounded in contract necessity or legitimate interest (not consent).',
        actionRequired: 'Purge consent clauses from employment contracts; issue comprehensive Article 13 transparent privacy notices.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-3',
        title: 'Collective Redundancy Threshold Mapping by Country',
        stage: 'Exiting',
        citation: 'Directive 98/59/EC',
        severity: 'Critical',
        penaltyScore: 97,
        description: 'Statutory headcount thresholds and labor agency notification timelines mapped per operating subsidiary.',
        actionRequired: 'Model restructuring timelines allowing 3 to 6 months for mandatory works council and state consultations.',
        defaultStatus: 'amber',
      },
      {
        id: 'eu-chk-4',
        title: 'Acquired Rights Directive (ARD) Transfer Readiness',
        stage: 'Exiting',
        citation: 'Directive 2001/23/EC',
        severity: 'High',
        penaltyScore: 89,
        description: 'Employees transfer on existing contractual terms; no dismissals or detrimental changes connected to transfer.',
        actionRequired: 'Audit transferred staff terms; avoid unilateral harmonization until compliant collective bargaining occurs.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-5',
        title: 'Objective Working Time Recording System (CJEU CCOO)',
        stage: 'Onboarding',
        citation: 'Directive 2003/88/EC / Case C-55/18',
        severity: 'Critical',
        penaltyScore: 93,
        description: 'Accessible daily time recording software measuring start, end, and breaks deployed for all workers.',
        actionRequired: 'Deploy digital time tracking; eliminate untracked overtime expectations for remote knowledge workers.',
        defaultStatus: 'red',
      },
      {
        id: 'eu-chk-6',
        title: 'Fixed-Term Contract Objective Justification Register',
        stage: 'Hiring',
        citation: 'Directive 1999/70/EC / French CDD laws',
        severity: 'High',
        penaltyScore: 86,
        description: 'All temporary contracts have written objective business justifications and comply with national duration caps.',
        actionRequired: 'Track fixed-term end dates; convert to permanent or terminate before crossing statutory renewal limits.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-7',
        title: 'Posted Worker Notifications & Minimum Pay',
        stage: 'Managing',
        citation: 'Directive 96/71/EC & 2018/957',
        severity: 'Medium',
        penaltyScore: 78,
        description: 'Prior declarations filed with host-country labor inspectorate; host-country minimum rates observed.',
        actionRequired: 'Verify travel itineraries; submit SIPSI declarations in France or Meldeportal in Germany before staff travel.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-8',
        title: 'EU Pay Transparency Gap-Analysis Readiness (2026)',
        stage: 'Onboarding',
        citation: 'Directive (EU) 2023/970',
        severity: 'High',
        penaltyScore: 88,
        description: 'Internal audit of gender pay gaps underway; transparent salary ranges established for upcoming hiring.',
        actionRequired: 'Remediate unexplained gender pay gaps exceeding 5% to avoid mandatory joint pay assessments in 2026.',
        defaultStatus: 'amber',
      },
      {
        id: 'eu-chk-9',
        title: 'Whistleblower Directive Reporting Channel Deployment',
        stage: 'Managing',
        citation: 'Directive (EU) 2019/1937',
        severity: 'Critical',
        penaltyScore: 91,
        description: 'Secure, encrypted internal whistleblowing channel operational for all entities with 50+ workers.',
        actionRequired: 'Appoint impartial reporting officer; guarantee 7-day acknowledgment and strict anti-retaliation protection.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-10',
        title: 'Cross-Border Remote Work Social Security & Tax Mapping',
        stage: 'Managing',
        citation: 'EU Regulation 883/2004 / Multilateral Framework',
        severity: 'High',
        penaltyScore: 87,
        description: 'Cross-border telework authorized only with valid A1 certificates and strict compliance with the 50% threshold.',
        actionRequired: 'Issue formal telework policy restricting unauthorized international remote working beyond 30 days/yr.',
        defaultStatus: 'amber',
      },
      {
        id: 'eu-chk-11',
        title: 'Platform Worker Algorithmic Transparency Review',
        stage: 'Managing',
        citation: 'EU Platform Work Directive 2024',
        severity: 'High',
        penaltyScore: 83,
        description: 'Automated monitoring and decision-making systems evaluated to prevent unlawful employee misclassification.',
        actionRequired: 'Document human oversight in all automated performance evaluation or task allocation systems.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-12',
        title: 'Temporary Agency Worker Equal Treatment Monitoring',
        stage: 'Hiring',
        citation: 'Directive 2008/104/EC',
        severity: 'Medium',
        penaltyScore: 75,
        description: 'Agency workers receive identical basic working conditions and pay as permanent direct hires from Day 1.',
        actionRequired: 'Audit agency vendor charge rates to verify parity with internal collective agreement pay scales.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-13',
        title: 'Non-Waivable Annual Leave Compliance',
        stage: 'Managing',
        citation: 'Directive 2003/88/EC Art. 7',
        severity: 'High',
        penaltyScore: 82,
        description: 'Statutory minimum 4 weeks leave taken during reference year; financial payout in lieu strictly prohibited.',
        actionRequired: 'Send mandatory leave utilization reminders in Q3; prohibit buy-backs of statutory annual leave.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-14',
        title: 'Occupational Health & Ergonomic Risk Assessment',
        stage: 'Managing',
        citation: 'Framework Directive 89/391/EEC',
        severity: 'Medium',
        penaltyScore: 72,
        description: 'Annual workplace risk evaluation (Gefährdungsbeurteilung in Germany, Document Unique in France) updated.',
        actionRequired: 'Include psychological and remote-work screen fatigue risks in the mandatory annual workplace safety report.',
        defaultStatus: 'green',
      },
      {
        id: 'eu-chk-15',
        title: 'Cross-Border HR Data Transfer Mechanism for Non-EU HRIS',
        stage: 'Managing',
        citation: 'GDPR Chapter V / EU-US Data Privacy Framework',
        severity: 'Critical',
        penaltyScore: 94,
        description: 'Transfers of employee data to US headquarters backed by EU-US DPF certification or Standard Contractual Clauses (SCCs).',
        actionRequired: 'Execute Transfer Impact Assessments (TIAs) and SCCs with all US cloud HR software vendors.',
        defaultStatus: 'amber',
      },
    ],
    scenario: {
      title: 'Closing Factories in Germany (180 Staff) and France (45 Staff)',
      context:
        'A global manufacturing tech firm decides to streamline operations by shutting down a plant in Stuttgart, Germany (affecting 180 employees) and a customer service hub in Lyon, France (affecting 45 employees). The US-based Chief Operating Officer instructs the HRBP: "Draft standard termination letters offering 2 months severance, schedule simultaneous all-hands calls next Tuesday, and disconnect IT access immediately after the call to prevent IP theft."',
      question: 'As the Strategic HRBP responsible for European operations, how do you respond to the COO?',
      options: [
        {
          letter: 'A',
          text: 'Comply with the COO’s directive and issue termination notices on Tuesday, but add an extra 2 weeks of severance pay to minimize employee anger and prevent lawsuits.',
          isCorrect: false,
          analysis:
            'Catastrophic legal disaster. Under German law (KSchG § 17 and BetrVG § 111) and French law (L1233-1 Code du Travail), issuing individual termination notices prior to completing formal consultation with the Works Council (Betriebsrat) and French CSE, and prior to filing with state labor authorities (Agentur für Arbeit / DREETS), renders all dismissals null and void. Injunctions will immediately halt the closure, and the company will be ordered to pay full salaries for months while litigation drags on.',
          consequence: 'Labor court injunctions halt the restructuring, notices are declared void, and the company faces €25M+ in back-pay liabilities and intense public union escalation.',
        },
        {
          letter: 'B',
          text: 'Halt immediate termination notices. Explain to the COO that both Germany and France trigger mandatory Collective Redundancy and Works Council co-determination procedures. Map out a structured 4-to-6 month restructuring timeline: (1) Prepare economic rationale dossiers, (2) Initiate formal Information & Consultation with the German Betriebsrat and French CSE, (3) Negotiate a binding Social Plan (Sozialplan / PSE) detailing severance formulas and outplacement, and (4) File statutory notifications with national labor agencies before issuing notices.',
          isCorrect: true,
          analysis:
            'Authoritative executive execution. Respecting European statutory co-determination is the only legal pathway to closing operations. In Germany, a plant closure affecting 180 employees constitutes an operational alteration (Betriebsänderung) requiring an agreement on the reconciliation of interests (Interessenausgleich) and a Social Plan. In France, 45 redundancies in an enterprise of this size requires a formal Plan de Sauvegarde de l’Emploi (PSE) validated by the DREETS labor inspectorate. Setting a realistic 4–6 month negotiation timeline protects the enterprise from massive nullity liabilities.',
          consequence: 'Executes the restructuring legally, avoids court injunctions, secures labor agency approval, and negotiates a predictable, budgeted Social Plan severance outcome.',
        },
        {
          letter: 'C',
          text: 'Advise the COO to quietly terminate employees one by one in batches of 4 each week over the next 12 months to stay under the statutory collective redundancy thresholds.',
          isCorrect: false,
          analysis:
            'Unlawful circumvention. European labor courts apply anti-abuse doctrines that aggregate piecemeal dismissals stemming from a single underlying economic plan. Staggering dismissals to deliberately evade collective redundancy thresholds constitutes an abuse of rights (Rechtsmissbrauch in Germany, détournement de pouvoir in France), triggering punitive damages and criminal investigation.',
          consequence: 'Triggers criminal labor inspectorate charges against directors, nullifies dismissals, and damages corporate reputation across Europe.',
        },
      ],
    },
    quiz: [
      {
        id: 1,
        question: 'In Germany, what is the legal power of a Works Council (Betriebsrat) regarding the introduction of software that can monitor employee performance (e.g., Microsoft Teams analytics)?',
        options: [
          'The Works Council has no say; management has an absolute prerogative over business tools.',
          'The Works Council must only be informed in writing 24 hours after the software is deployed.',
          'The Works Council holds mandatory co-determination rights under BetrVG § 87(1) Nr. 6; the software cannot be lawfully deployed without a binding Works Agreement (Betriebsvereinbarung).',
          'The Works Council can only object if the software costs more than €100,000.',
        ],
        correctIndex: 2,
        explanation:
          'Under Section 87(1) Nr. 6 of the German Works Constitution Act (BetrVG), any technical device capable of monitoring employee conduct or performance is subject to mandatory co-determination. Without an agreement, courts will enjoin its use.',
      },
      {
        id: 2,
        question: 'Under GDPR Article 88 and European Data Protection Board (EDPB) guidance, why is employee "consent" generally invalid as a lawful basis for HR data processing?',
        options: [
          'Because employees in Europe do not have legal capacity to sign contracts.',
          'Due to the inherent structural power imbalance between employer and employee, consent cannot be considered freely given.',
          'Consent is valid only if signed in the presence of a certified notary public.',
          'Because GDPR only applies to consumer e-commerce data, not employment relationships.',
        ],
        correctIndex: 1,
        explanation:
          'The EDPB consistently holds that given the imbalance of power in an employment relationship, employees can seldom provide free consent without fear of detriment. Employers must rely on contract necessity (Art. 6(1)(b)) or legitimate interests.',
      },
      {
        id: 3,
        question: 'What is the core requirement of the European Collective Redundancies Directive (98/59/EC) when an employer contemplates mass layoffs?',
        options: [
          'The employer must pay every employee exactly 5 years of salary as severance.',
          'The employer must consult employee representatives in good time with a view to reaching an agreement on ways to avoid or reduce dismissals, and notify the competent public authority.',
          'The employer must hold a public referendum in the municipality where the factory is located.',
          'The employer can issue termination letters immediately as long as an email is sent to the European Commission.',
        ],
        correctIndex: 1,
        explanation:
          'Directive 98/59/EC mandates timely consultation with employee representatives with a view to reaching an agreement, accompanied by formal notification to the national labor authority, followed by a mandatory standstill period.',
      },
      {
        id: 4,
        question: 'In the landmark 2019 CCOO ruling (C-55/18), what did the European Court of Justice (CJEU) mandate regarding the Working Time Directive?',
        options: [
          'All overtime must be completely outlawed across all 27 Member States.',
          'Member States must require employers to establish an objective, reliable, and accessible system enabling the duration of daily working time to be measured.',
          'Employees are allowed to work an unlimited number of hours if paid double time.',
          'Working time limits apply only to manufacturing and factory workers, not salaried or remote staff.',
        ],
        correctIndex: 1,
        explanation:
          'In C-55/18 (CCOO v Deutsche Bank), the CJEU ruled that to ensure the effectiveness of the Working Time Directive, employers must establish an objective, reliable, and accessible system recording actual daily working hours.',
      },
      {
        id: 5,
        question: 'Under the EU Pay Transparency Directive (Directive 2023/970, transposition deadline June 2026), what happens if an employer has a gender pay gap exceeding 5% in any category of workers?',
        options: [
          'The employer’s business license is permanently revoked by the European Union.',
          'The employer must conduct a mandatory joint pay assessment in cooperation with employee representatives if the gap cannot be justified by objective, gender-neutral criteria.',
          'The employer must immediately double the salaries of all male employees.',
          'No action is required; the 5% threshold is merely voluntary guidance.',
        ],
        correctIndex: 1,
        explanation:
          'Under Article 10 of Directive (EU) 2023/970, if an employer’s gender pay gap is at least 5% in any category of workers, cannot be justified by objective gender-neutral factors, and has not been remedied within 6 months, they must execute a mandatory Joint Pay Assessment with worker reps.',
      },
    ],
  },
};
