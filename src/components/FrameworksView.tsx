import React, { useState } from 'react';
import {
  Brain,
  Compass,
  Star,
  GitBranch,
  Grid,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  RotateCcw,
  Building2,
  Layers,
  HelpCircle,
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export const FrameworksView: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<number | null>(1);

  // SECTION 1: McKinsey 7S Assessment State
  const [sevenSData, setSevenSData] = useState<Record<string, number>>({
    Strategy: 8,
    Structure: 6,
    Systems: 5,
    'Shared Values': 7,
    Style: 6,
    Staff: 5,
    Skills: 7,
  });

  const radarChartData = Object.keys(sevenSData).map((element) => ({
    subject: element,
    score: sevenSData[element],
    fullMark: 10,
  }));

  // Identify weakest 7S areas
  const weakestElements = Object.entries(sevenSData)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2);

  // SECTION 2: Galbraith STAR Model Diagnostic State
  const [starRatings, setStarRatings] = useState<Record<string, number>>({
    Strategy: 8,
    Structure: 7,
    Processes: 5,
    Rewards: 4,
    People: 6,
  });

  // SECTION 3: 5-Whys Root Cause Analysis State
  const [fiveWhysProblem, setFiveWhysProblem] = useState<string>(
    'Voluntary engineering attrition spiked from 12% to 28% in 6 months'
  );
  const [whys, setWhys] = useState<string[]>([
    'Why #1: Senior backend engineers feel burned out from unpredictable production releases.',
    'Why #2: Engineering managers bypass sprint capacity planning to meet unvetted commercial sales promises.',
    'Why #3: The sales incentive plan rewards deal closure date without technical delivery viability sign-off.',
    'Why #4: Product and Sales operate in separate silos with zero cross-functional KPIs or governance.',
    'Why #5 (Root Cause): Executive leadership evaluated sales purely on top-line bookings while treating engineering as a cost center, creating a structural misalignment between revenue incentives and delivery capacity.',
  ]);

  // SECTION 4: Interactive SWOT Grid State
  const [swotData, setSwotData] = useState<{
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  }>({
    strengths: [
      'Strong employer brand in tier-2 engineering campuses (NITs/VIT)',
      'Competitive base CTC at entry level (₹6.5L - ₹9L)',
      'Highly engaged founder-led executive mentorship culture',
    ],
    weaknesses: [
      'Lacking structured performance calibration matrix in mid-management',
      'High first-year attrition (22%) due to informal onboarding',
      'Legacy payroll & HRIS tooling creating spreadsheet dependencies',
    ],
    opportunities: [
      'Setup Global Capability Center (GCC) talent delivery hub in Pune/Hyderabad',
      'Introduce ESOP liquidity buyback window to retain key tech architects',
      'Leverage AI sourcing tools to cut agency dependence by 40%',
    ],
    threats: [
      'Aggressive poaching of cloud engineers by hyperscalers (AWS, Google)',
      'Upcoming 50% Basic wage code restructuring increasing statutory PF liability',
      'Wage inflation compressing margins in fixed-bid client engagements',
    ],
  });

  const [newNote, setNewNote] = useState<string>('');
  const [selectedQuadrant, setSelectedQuadrant] = useState<'strengths' | 'weaknesses' | 'opportunities' | 'threats'>('strengths');

  const addSwotNote = () => {
    if (!newNote.trim()) return;
    setSwotData((prev) => ({
      ...prev,
      [selectedQuadrant]: [...prev[selectedQuadrant], newNote.trim()],
    }));
    setNewNote('');
  };

  const removeSwotNote = (quadrant: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', index: number) => {
    setSwotData((prev) => ({
      ...prev,
      [quadrant]: prev[quadrant].filter((_, i) => i !== index),
    }));
  };

  const toggleSection = (id: number) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-purple-500/10 transform skew-x-12 pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-400/20 text-purple-300 border border-purple-400/30 text-xs font-bold uppercase tracking-wider">
            <Brain className="w-3.5 h-3.5 text-purple-400" />
            <span>Executive Problem Solving &amp; Organization Design</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Strategic Consulting Frameworks
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Move beyond transactional HR. Apply tier-1 management consulting frameworks (McKinsey, Galbraith, BCG)
            to diagnose organizational dysfunctions, design operating models, drill down to root causes, and conduct strategic SWOT audits.
          </p>
        </div>
      </div>

      {/* 4 Expandable Framework Sections */}
      <div className="space-y-6">
        {/* ========================================================================= */}
        {/* SECTION 1: MCKINSEY 7S MODEL */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(1)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-purple-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                1
              </span>
              <div>
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block">
                  Holistic Organizational Alignment · Section 1 of 4
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  McKinsey 7S Model: Hard &amp; Soft Organizational Diagnosis
                </h2>
              </div>
            </div>
            {expandedSection === 1 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 1 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  Pioneered by McKinsey consultants Tom Peters and Robert Waterman, the <strong>7S Framework</strong> posits
                  that an organization is not merely its structure, but an interconnected web of 7 essential dimensions.
                  Crucially, a change in any single 'S' triggers reverberations across all other six.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300">
                      The "Hard" S's (Tangible &amp; Direct)
                    </h4>
                    <ul className="text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
                      <li>• <strong>Strategy:</strong> The plan to build sustainable competitive advantage.</li>
                      <li>• <strong>Structure:</strong> Hierarchy, reporting lines, and division of responsibilities.</li>
                      <li>• <strong>Systems:</strong> Formal processes, IT tools, payroll, and workflow infrastructure.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300">
                      The "Soft" S's (Cultural &amp; Human)
                    </h4>
                    <ul className="text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
                      <li>• <strong>Shared Values:</strong> The core beliefs, mission, and guiding cultural principles.</li>
                      <li>• <strong>Style:</strong> The leadership behavior and management culture in practice.</li>
                      <li>• <strong>Staff:</strong> The people, talent pipeline, demographics, and motivation.</li>
                      <li>• <strong>Skills:</strong> Distinctive corporate competencies and talent capabilities.</li>
                    </ul>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-purple-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-purple-200 dark:border-purple-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Bengaluru Scaleup Case: Culture Breakdown from 100 to 500 Employees
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A Koramangala fintech grew from 100 to 500 staff in 14 months after Series B funding.
                    Founders complained that "ownership culture had evaporated." The HRBP conducted a 7S diagnostic:
                    while <em>Strategy</em> was clear, <em>Systems</em> (still tracking code deployments manually) and{' '}
                    <em>Style</em> (founders micromanaging mid-level directors) were severely misaligned.
                    By overhauling delegation structures and introducing transparent OKR tooling, retention stabilized from 68% back to 89%.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: 7S Diagnostic & Recharts Radar Chart */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-purple-200 dark:border-purple-900/60 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Interactive 7S Organization Health Audit &amp; Radar Visualization
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Rate each dimension 1 (Severely Broken) to 10 (World-Class)
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Sliders */}
                  <div className="space-y-3.5">
                    {Object.keys(sevenSData).map((element) => (
                      <div key={element} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-700 dark:text-slate-300">{element}:</span>
                          <span className="font-mono text-purple-700 dark:text-purple-400 font-bold">
                            {sevenSData[element]} / 10
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={sevenSData[element]}
                          onChange={(e) =>
                            setSevenSData((prev) => ({
                              ...prev,
                              [element]: Number(e.target.value),
                            }))
                          }
                          className="w-full accent-purple-600 cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Recharts Radar Chart */}
                  <div className="h-64 sm:h-72 w-full flex items-center justify-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarChartData}>
                        <PolarGrid stroke="#cbd5e1" strokeDasharray="3 3" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 'bold' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#94a3b8" />
                        <Radar
                          name="Org Health"
                          dataKey="score"
                          stroke="#9333ea"
                          fill="#c084fc"
                          fillOpacity={0.5}
                        />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Audit Weakest Link Diagnosis */}
                <div className="p-4 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs sm:text-sm text-purple-950 dark:text-purple-200 space-y-1.5">
                  <strong className="block font-bold">
                    🎯 Priority Diagnostic: Weakest Organizational Links Identified
                  </strong>
                  <p>
                    Your diagnostic indicates severe organizational friction in{' '}
                    <strong>{weakestElements[0]?.[0]} ({weakestElements[0]?.[1]}/10)</strong> and{' '}
                    <strong>{weakestElements[1]?.[0]} ({weakestElements[1]?.[1]}/10)</strong>.
                    Consulting Rule: Do not attempt cultural transformation (Shared Values/Style) until foundational
                    <strong> Systems and Structure</strong> are streamlined to support the strategic workload.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 2: GALBRAITH STAR MODEL */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(2)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-blue-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                2
              </span>
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                  Actionable Org Design · Section 2 of 4
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Galbraith STAR Model: Designing Agile Operating Models
                </h2>
              </div>
            </div>
            {expandedSection === 2 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 2 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  Created by Jay Galbraith, the <strong>STAR Model</strong> is the foundation of modern Organization Design.
                  Unlike descriptive models, STAR is prescriptive and sequential: <em>Strategy drives Structure, which dictates Processes,
                  which must be reinforced by Reward systems, which attract and develop the right People.</em>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                    <strong className="text-blue-600 dark:text-blue-400 block mb-1">1. Strategy:</strong>
                    Defines competitive positioning, target segments, and enterprise value proposition.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                    <strong className="text-blue-600 dark:text-blue-400 block mb-1">2. Structure:</strong>
                    Determines placement of power, centralization vs decentralization, and departmental boundaries.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                    <strong className="text-blue-600 dark:text-blue-400 block mb-1">3. Processes:</strong>
                    Information flows, cross-functional agile handoffs, and resource allocation.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                    <strong className="text-blue-600 dark:text-blue-400 block mb-1">4. Rewards:</strong>
                    Incentives, salary scales, bonuses, and non-financial recognition aligning behaviors to strategy.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border">
                    <strong className="text-blue-600 dark:text-blue-400 block mb-1">5. People:</strong>
                    Talent acquisition, leadership pipeline, competency architecture, and retention.
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-blue-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-blue-200 dark:border-blue-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Manufacturing Case: Shopfloor Incentive &amp; Cell Redesign in Pune
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A tier-1 auto-ancillary plant in Chakan-Pune restructured from linear assembly lines into cellular manufacturing teams (Structure).
                    However, quality defects rose because workers were still compensated on individual piece-rate quotas (Rewards).
                    The HRBP used the STAR Model to re-align rewards: shifting to a <strong>team-based quality bonus pool</strong>,
                    cutting scrap rates by 34% within 90 days.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: STAR Diagnostic */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-blue-200 dark:border-blue-900/60 space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <Star className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive STAR Model Diagnostic &amp; Misalignment Spotter
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {Object.keys(starRatings).map((elem) => (
                    <div key={elem} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{elem}</span>
                        <span className="text-xs font-mono font-bold text-blue-600">{starRatings[elem]}/10</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={starRatings[elem]}
                        onChange={(e) =>
                          setStarRatings((prev) => ({
                            ...prev,
                            [elem]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm space-y-1.5">
                  <strong className="block text-slate-900 dark:text-white font-bold">
                    Strategic Org Design Recommendation:
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    If <strong>Strategy</strong> is rated high but <strong>Processes</strong> and <strong>Rewards</strong> are lagging,
                    your organization suffers from "Strategic Cynicism"—leaders broadcast ambitious market targets,
                    but cross-functional friction and misaligned bonus incentives prevent frontline execution.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 3: ROOT CAUSE ANALYSIS (FISHBONE & 5-WHYS) */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(3)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-emerald-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                3
              </span>
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  Problem Solving · Section 3 of 4
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  Root Cause Analysis: Fishbone (Ishikawa) &amp; 5-Whys Method
                </h2>
              </div>
            </div>
            {expandedSection === 3 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 3 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  Most HR programs fail because HR teams treat symptoms rather than root causes.
                  The <strong>5-Whys</strong> technique (developed by Sakichi Toyoda) and the{' '}
                  <strong>Fishbone (Ishikawa) Diagram</strong> provide systematic diagnostic rigor to pierce through superficial complaints.
                </p>

                {/* 6 Fishbone Categories */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 text-xs font-semibold">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">1. People</span>
                    <span className="text-[10px] text-slate-500 font-normal">Skills, hiring, fatigue</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">2. Process</span>
                    <span className="text-[10px] text-slate-500 font-normal">Workflows, handoffs</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">3. Policy</span>
                    <span className="text-[10px] text-slate-500 font-normal">Leaves, WFH, approvals</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">4. Technology</span>
                    <span className="text-[10px] text-slate-500 font-normal">Software, tools, bugs</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">5. Culture</span>
                    <span className="text-[10px] text-slate-500 font-normal">Psych safety, trust</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border text-center">
                    <span className="text-emerald-600 dark:text-emerald-400 block font-bold">6. External</span>
                    <span className="text-[10px] text-slate-500 font-normal">Market rates, inflation</span>
                  </div>
                </div>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-emerald-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Hyderabad Tech Firm Case: Female Attrition 2× Male Attrition
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A Hyderabad product engineering lab saw women software engineers exiting at 32% (compared to 15% for men).
                    Exit interviews cited "personal reasons". The HRBP initiated a 5-Whys investigation:
                    <em>Why are women leaving?</em> → Post-maternity returnees resigned within 6 months.
                    <em>Why?</em> → Mandatory 5-day on-site requirement caused severe commute stress.
                    <em>Why?</em> → Middle managers lacked policy latitude to grant phased hybrid schedules.
                    <em>Root Cause:</em> Inflexible return-to-work guidelines and lack of manager enablement.
                    Introducing a structured 12-month hybrid return program dropped female post-maternity exits by 75%.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: 5-Whys Drilldown Chain Builder */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-emerald-200 dark:border-emerald-900/60 space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <GitBranch className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Interactive 5-Whys Problem Solving Chain
                  </h3>
                </div>

                {/* Problem Statement Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Core Business Symptom / Problem:
                  </label>
                  <input
                    type="text"
                    value={fiveWhysProblem}
                    onChange={(e) => setFiveWhysProblem(e.target.value)}
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 font-medium"
                  />
                </div>

                {/* 5 Levels of Why */}
                <div className="space-y-3 pt-2">
                  {whys.map((w, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                        idx === 4
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        idx === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        {idx + 1}
                      </span>
                      <textarea
                        rows={2}
                        value={w}
                        onChange={(e) => {
                          const updated = [...whys];
                          updated[idx] = e.target.value;
                          setWhys(updated);
                        }}
                        className="w-full text-xs sm:text-sm bg-transparent border-0 focus:outline-hidden resize-none font-medium text-slate-800 dark:text-slate-200"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SECTION 4: SWOT ANALYSIS FOR HR */}
        {/* ========================================================================= */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => toggleSection(4)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-gradient-to-r from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-900 dark:to-slate-850 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="w-10 h-10 rounded-xl bg-amber-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-lg">
                4
              </span>
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Strategic Positioning · Section 4 of 4
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  SWOT Analysis for the Strategic Human Resources Function
                </h2>
              </div>
            </div>
            {expandedSection === 4 ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {expandedSection === 4 && (
            <div className="p-5 sm:p-8 space-y-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                <p>
                  A <strong>Strategic SWOT Analysis</strong> evaluates the internal capabilities (Strengths &amp; Weaknesses)
                  and external market dynamics (Opportunities &amp; Threats) facing the HR organization.
                  Top HR leaders use this to align departmental investments with annual corporate strategy.
                </p>

                {/* 🇮🇳 Indian Case Study */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-50/70 via-white to-slate-50 dark:from-slate-850 dark:via-slate-800 dark:to-slate-850 border border-amber-200 dark:border-amber-900/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇮🇳</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Indian IT Firm Case: Competing with TCS &amp; Infosys for Talent
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    A 2,500-person mid-tier Indian IT exporter struggled to hire against tier-1 giants offering brand prestige.
                    Their SWOT revealed a unique Strength: <strong>direct client exposure for engineers with &lt;3 years tenure</strong>{' '}
                    (versus being hidden behind 5 management tiers at mega-IT firms).
                    By branding themselves as the "Fast-Track Client Accelerator," they tripled offer acceptance rates among senior developers.
                  </p>
                </div>
              </div>

              {/* Interactive Tool: 4-Quadrant SWOT Builder */}
              <div className="bg-slate-50 dark:bg-slate-950 p-5 sm:p-7 rounded-xl border border-amber-200 dark:border-amber-900/60 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Grid className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Interactive 4-Quadrant HR SWOT Matrix
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Customizable Strategy Board
                  </span>
                </div>

                {/* Add Note Bar */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    value={selectedQuadrant}
                    onChange={(e) => setSelectedQuadrant(e.target.value as any)}
                    className="px-3 py-2 text-xs font-bold border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 shrink-0"
                  >
                    <option value="strengths">Strengths (Internal)</option>
                    <option value="weaknesses">Weaknesses (Internal)</option>
                    <option value="opportunities">Opportunities (External)</option>
                    <option value="threats">Threats (External)</option>
                  </select>

                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Enter strategic observation or point..."
                    className="flex-1 px-3 py-2 text-xs border rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') addSwotNote();
                    }}
                  />

                  <button
                    type="button"
                    onClick={addSwotNote}
                    className="px-4 py-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Note</span>
                  </button>
                </div>

                {/* 4 Quadrants Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Strengths */}
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                      <span>🟢 Strengths (Internal)</span>
                      <span className="text-[10px] font-mono">{swotData.strengths.length} items</span>
                    </h4>
                    <div className="space-y-2">
                      {swotData.strengths.map((s, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900 text-xs flex justify-between items-start gap-2">
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{s}</span>
                          <button
                            type="button"
                            onClick={() => removeSwotNote('strengths', idx)}
                            className="text-slate-400 hover:text-rose-500 shrink-0 mt-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Weaknesses */}
                  <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 flex items-center justify-between">
                      <span>🔴 Weaknesses (Internal)</span>
                      <span className="text-[10px] font-mono">{swotData.weaknesses.length} items</span>
                    </h4>
                    <div className="space-y-2">
                      {swotData.weaknesses.map((w, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 text-xs flex justify-between items-start gap-2">
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{w}</span>
                          <button
                            type="button"
                            onClick={() => removeSwotNote('weaknesses', idx)}
                            className="text-slate-400 hover:text-rose-500 shrink-0 mt-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Opportunities */}
                  <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-300 dark:border-blue-800 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 flex items-center justify-between">
                      <span>🔵 Opportunities (External)</span>
                      <span className="text-[10px] font-mono">{swotData.opportunities.length} items</span>
                    </h4>
                    <div className="space-y-2">
                      {swotData.opportunities.map((o, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900 text-xs flex justify-between items-start gap-2">
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{o}</span>
                          <button
                            type="button"
                            onClick={() => removeSwotNote('opportunities', idx)}
                            className="text-slate-400 hover:text-rose-500 shrink-0 mt-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Threats */}
                  <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center justify-between">
                      <span>🟠 Threats (External)</span>
                      <span className="text-[10px] font-mono">{swotData.threats.length} items</span>
                    </h4>
                    <div className="space-y-2">
                      {swotData.threats.map((t, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900 text-xs flex justify-between items-start gap-2">
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{t}</span>
                          <button
                            type="button"
                            onClick={() => removeSwotNote('threats', idx)}
                            className="text-slate-400 hover:text-rose-500 shrink-0 mt-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
