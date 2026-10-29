import React, { useState, useMemo, useEffect } from 'react';
import {
  Globe,
  Scale,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Download,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileText,
  DollarSign,
  TrendingUp,
  Check,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Award,
  Clock,
  Building,
  Users,
  Search,
  Filter,
} from 'lucide-react';
import jsPDF from 'jspdf';
import {
  masterComparisonMatrix,
  hiringAcrossBordersCards,
  jurisdictionsData,
  JurisdictionData,
  ChecklistItem,
} from '../data/globalLawData';
import { useCurrency } from '../lib/currency';

export const GlobalLawView: React.FC = () => {
  const { currency, formatCurrency } = useCurrency();
  const isUSD = currency === 'USD';

  // Active Jurisdiction Tab
  const [activeJurisdiction, setActiveJurisdiction] = useState<'us' | 'uk' | 'eu'>('us');

  // Master Comparison Matrix Collapsible State
  const [isMatrixOpen, setIsMatrixOpen] = useState<boolean>(true);

  // Section Expansion State
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    overview: true,
    lifecycle: true,
    statutes: true,
    landmines: true,
    financial: true,
    checklist: true,
    scenario: true,
    quiz: true,
  });

  const toggleSection = (sectionKey: string) => {
    setOpenSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  const expandAllSections = (expand: boolean) => {
    setOpenSections({
      overview: expand,
      lifecycle: expand,
      statutes: expand,
      landmines: expand,
      financial: expand,
      checklist: expand,
      scenario: expand,
      quiz: expand,
    });
  };

  const currentData: JurisdictionData = jurisdictionsData[activeJurisdiction];
  const currentBorderGuide = hiringAcrossBordersCards.find((c) => c.jurisdictionId === activeJurisdiction);

  // --------------------------------------------------------------------------
  // SECTION 3: STATUTES SEARCH & FILTER
  // --------------------------------------------------------------------------
  const [statuteSearch, setStatuteSearch] = useState('');
  const [statuteScopeFilter, setStatuteScopeFilter] = useState('All');

  const filteredStatutes = useMemo(() => {
    return currentData.statutes.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(statuteSearch.toLowerCase()) ||
        s.governs.toLowerCase().includes(statuteSearch.toLowerCase()) ||
        s.keyHrbpObligation.toLowerCase().includes(statuteSearch.toLowerCase());
      const matchScope = statuteScopeFilter === 'All' || s.scope === statuteScopeFilter;
      return matchSearch && matchScope;
    });
  }, [currentData.statutes, statuteSearch, statuteScopeFilter]);

  // --------------------------------------------------------------------------
  // SECTION 6: INTERACTIVE CHECKLIST STATE (PERSISTED)
  // --------------------------------------------------------------------------
  const CHECKLIST_STORAGE_KEY = `hrbp_global_law_checklist_${activeJurisdiction}`;

  const [checklistStatus, setChecklistStatus] = useState<Record<string, 'green' | 'amber' | 'red'>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    const initial: Record<string, 'green' | 'amber' | 'red'> = {};
    currentData.checklist.forEach((item) => {
      initial[item.id] = item.defaultStatus;
    });
    return initial;
  });

  // Re-load when activeJurisdiction changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`hrbp_global_law_checklist_${activeJurisdiction}`);
      if (saved) {
        setChecklistStatus(JSON.parse(saved));
        return;
      }
    } catch {}
    const initial: Record<string, 'green' | 'amber' | 'red'> = {};
    currentData.checklist.forEach((item) => {
      initial[item.id] = item.defaultStatus;
    });
    setChecklistStatus(initial);
  }, [activeJurisdiction]);

  // Save changes to localStorage
  const handleToggleChecklistStatus = (itemId: string, status: 'green' | 'amber' | 'red') => {
    const updated = { ...checklistStatus, [itemId]: status };
    setChecklistStatus(updated);
    try {
      localStorage.setItem(`hrbp_global_law_checklist_${activeJurisdiction}`, JSON.stringify(updated));
    } catch {}
  };

  const handleResetChecklist = () => {
    const initial: Record<string, 'green' | 'amber' | 'red'> = {};
    currentData.checklist.forEach((item) => {
      initial[item.id] = item.defaultStatus;
    });
    setChecklistStatus(initial);
    try {
      localStorage.setItem(`hrbp_global_law_checklist_${activeJurisdiction}`, JSON.stringify(initial));
    } catch {}
  };

  // Checklist Calculations
  const checklistStats = useMemo(() => {
    const total = currentData.checklist.length;
    let greenCount = 0;
    let amberCount = 0;
    let redCount = 0;

    currentData.checklist.forEach((item) => {
      const st = checklistStatus[item.id] || item.defaultStatus;
      if (st === 'green') greenCount++;
      else if (st === 'amber') amberCount++;
      else redCount++;
    });

    const scorePct = Math.round(((greenCount * 1.0 + amberCount * 0.5) / total) * 100);

    let riskBand: { label: string; color: string; badge: string; desc: string };
    if (scorePct >= 85) {
      riskBand = {
        label: 'Low Legal Risk (High Compliance)',
        color: 'text-emerald-600 dark:text-emerald-400',
        badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        desc: 'Core statutory gates, recordkeeping, and consultation structures are substantially aligned with local law.',
      };
    } else if (scorePct >= 65) {
      riskBand = {
        label: 'Moderate Legal Risk (Exposure Gaps)',
        color: 'text-amber-600 dark:text-amber-400',
        badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
        desc: 'Significant procedural or documentation gaps identified that could trigger statutory fines in a labor audit.',
      };
    } else {
      riskBand = {
        label: 'Critical Legal Risk (Litigation Vulnerability)',
        color: 'text-rose-600 dark:text-rose-400',
        badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
        desc: 'Severe compliance gaps in high-exposure areas (classification, termination procedures, works councils). Immediate remediation required.',
      };
    }

    // Prioritized "Fix These First" Top 3 Red Items
    const redItems = currentData.checklist
      .filter((item) => (checklistStatus[item.id] || item.defaultStatus) === 'red')
      .sort((a, b) => b.penaltyScore - a.penaltyScore)
      .slice(0, 3);

    return { total, greenCount, amberCount, redCount, scorePct, riskBand, redItems };
  }, [currentData.checklist, checklistStatus]);

  // Export Checklist PDF
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const handleExportPDF = () => {
    setIsExportingPDF(true);
    try {
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      let y = 18;

      // Header Banner
      doc.setFillColor(15, 23, 42); // slate-900
      doc.rect(0, 0, pageWidth, 28, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text(`${currentData.name.toUpperCase()} EMPLOYMENT COMPLIANCE AUDIT`, 14, 12);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(203, 213, 225);
      doc.text(`Jurisdiction: ${currentData.fullName}`, 14, 18);
      doc.text(`Generated: ${new Date().toLocaleDateString()} | Audit Compliance Score: ${checklistStats.scorePct}%`, 14, 23);

      y = 36;

      // Risk Summary Box
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, pageWidth - 28, 20, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(14, y, pageWidth - 28, 20, 'D');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('AUDIT COMPLIANCE SCORE', 20, y + 6);
      doc.text('RISK CLASSIFICATION', 80, y + 6);
      doc.text('GATE STATUS DISTRIBUTION', 145, y + 6);

      doc.setFontSize(13);
      doc.setTextColor(checklistStats.scorePct >= 70 ? 16 : 225, checklistStats.scorePct >= 70 ? 185 : 29, checklistStats.scorePct >= 70 ? 129 : 72);
      doc.text(`${checklistStats.scorePct}%`, 20, y + 15);

      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(checklistStats.riskBand.label, 80, y + 15);

      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(`Green: ${checklistStats.greenCount} | Amber: ${checklistStats.amberCount} | Red: ${checklistStats.redCount}`, 145, y + 15);

      y += 28;

      // Items Table
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text('ITEMIZED STATUTORY COMPLIANCE GATES', 14, y);
      y += 5;

      // Table Header
      doc.setFillColor(241, 245, 249);
      doc.rect(14, y, pageWidth - 28, 6.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      doc.text('GATE & STATUTE CITATION', 16, y + 4.5);
      doc.text('PHASE', 105, y + 4.5);
      doc.text('SEVERITY', 135, y + 4.5);
      doc.text('CURRENT STATUS', 165, y + 4.5);
      y += 8;

      currentData.checklist.forEach((item) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }

        const status = checklistStatus[item.id] || item.defaultStatus;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        const splitTitle = doc.splitTextToSize(item.title, 85);
        doc.text(splitTitle, 16, y);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.5);
        doc.setTextColor(100, 116, 139);
        doc.text(item.citation, 16, y + 3.8);

        doc.setTextColor(15, 23, 42);
        doc.text(item.stage, 105, y);

        doc.setFontSize(6.5);
        doc.setTextColor(item.severity === 'Critical' ? 225 : 71, item.severity === 'Critical' ? 29 : 85, 72);
        doc.text(item.severity, 135, y);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        if (status === 'green') {
          doc.setTextColor(16, 185, 129);
          doc.text('COMPLIANT', 165, y);
        } else if (status === 'amber') {
          doc.setTextColor(217, 119, 6);
          doc.text('ATTENTION NEEDED', 165, y);
        } else {
          doc.setTextColor(225, 29, 72);
          doc.text('NON-COMPLIANT', 165, y);
        }

        y += 9.5;
        doc.setDrawColor(241, 245, 249);
        doc.line(14, y - 2, pageWidth - 14, y - 2);
      });

      y += 4;
      if (y > 250) {
        doc.addPage();
        y = 20;
      }

      // Legal Disclaimer Box
      doc.setFillColor(254, 242, 242);
      doc.rect(14, y, pageWidth - 28, 22, 'F');
      doc.setDrawColor(254, 205, 205);
      doc.rect(14, y, pageWidth - 28, 22, 'D');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(153, 27, 27);
      doc.text('EDUCATIONAL & OPERATIONAL HR AUDIT DISCLAIMER', 18, y + 6);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(185, 28, 28);
      const splitDisc = doc.splitTextToSize(
        'This compliance checklist is designed as an internal operational capability audit for HR business partners and does not constitute formal legal advice. Employment law varies by province, state, and collective bargaining agreements. Consult qualified local counsel before executing terminations or workforce restructurings.',
        pageWidth - 36
      );
      doc.text(splitDisc, 18, y + 11);

      doc.save(`HRBP_${currentData.name.replace(/\s+/g, '_')}_Compliance_Audit.pdf`);
    } catch (e) {
      console.error('Failed to export PDF', e);
    } finally {
      setIsExportingPDF(false);
    }
  };

  // --------------------------------------------------------------------------
  // SECTION 7: SCENARIO SIMULATION STATE
  // --------------------------------------------------------------------------
  const [selectedOptionLetter, setSelectedOptionLetter] = useState<'A' | 'B' | 'C' | null>(null);

  // --------------------------------------------------------------------------
  // SECTION 8: KNOWLEDGE CHECK QUIZ STATE (PERSISTED)
  // --------------------------------------------------------------------------
  const QUIZ_STORAGE_KEY = `hrbp_global_law_quiz_${activeJurisdiction}`;

  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(`${QUIZ_STORAGE_KEY}_submitted`);
      if (saved) return JSON.parse(saved);
    } catch {}
    return false;
  });

  // Re-load quiz on jurisdiction change
  useEffect(() => {
    try {
      const savedAns = localStorage.getItem(`hrbp_global_law_quiz_${activeJurisdiction}`);
      const savedSub = localStorage.getItem(`hrbp_global_law_quiz_${activeJurisdiction}_submitted`);
      setQuizAnswers(savedAns ? JSON.parse(savedAns) : {});
      setQuizSubmitted(savedSub ? JSON.parse(savedSub) : false);
      setSelectedOptionLetter(null);
    } catch {}
  }, [activeJurisdiction]);

  const handleSelectQuizAnswer = (qId: number, optionIdx: number) => {
    if (quizSubmitted) return;
    const updated = { ...quizAnswers, [qId]: optionIdx };
    setQuizAnswers(updated);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem(`hrbp_global_law_quiz_${activeJurisdiction}`, JSON.stringify(quizAnswers));
      localStorage.setItem(`hrbp_global_law_quiz_${activeJurisdiction}_submitted`, 'true');
    } catch {}
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    try {
      localStorage.removeItem(`hrbp_global_law_quiz_${activeJurisdiction}`);
      localStorage.removeItem(`hrbp_global_law_quiz_${activeJurisdiction}_submitted`);
    } catch {}
  };

  const quizScore = useMemo(() => {
    let correct = 0;
    currentData.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    return {
      correct,
      total: currentData.quiz.length,
      passed: correct >= 4,
    };
  }, [currentData.quiz, quizAnswers]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* ========================================================= */}
      {/* 1. TOP HEADER & JURISDICTION SELECTOR */}
      {/* ========================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl border border-slate-800">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-96 h-96 bg-gradient-to-bl from-blue-500/15 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>Executive Global Legal Masterclass</span>
              </span>
              <span className="text-xs text-slate-400 font-medium">Batch 1: US, UK &amp; EU</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">
                Currency: <strong className="text-white">{currency}</strong>
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              <span>🌍</span> Global Employment Law
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1.5 leading-relaxed font-normal">
              Employment law by jurisdiction — hiring, managing, and exiting compliantly across the world's major markets. Master legal philosophies, statutory life-cycles, 10 fatal landmines, financial exposure formulas, and dispute simulations.
            </p>
          </div>

          {/* Jurisdiction Selector: Active Tabs + Roadmap Chips */}
          <div className="pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <span>Select Active Jurisdiction:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {/* Active 1: United States */}
              <button
                type="button"
                onClick={() => setActiveJurisdiction('us')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                  activeJurisdiction === 'us'
                    ? 'bg-blue-600 text-white shadow-blue-500/30 ring-2 ring-blue-400'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                }`}
              >
                <span className="text-base">🇺🇸</span>
                <span>United States</span>
                {activeJurisdiction === 'us' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </button>

              {/* Active 2: United Kingdom */}
              <button
                type="button"
                onClick={() => setActiveJurisdiction('uk')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                  activeJurisdiction === 'uk'
                    ? 'bg-blue-600 text-white shadow-blue-500/30 ring-2 ring-blue-400'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                }`}
              >
                <span className="text-base">🇬🇧</span>
                <span>United Kingdom</span>
                {activeJurisdiction === 'uk' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </button>

              {/* Active 3: European Union */}
              <button
                type="button"
                onClick={() => setActiveJurisdiction('eu')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                  activeJurisdiction === 'eu'
                    ? 'bg-blue-600 text-white shadow-blue-500/30 ring-2 ring-blue-400'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                }`}
              >
                <span className="text-base">🇪🇺</span>
                <span>European Union</span>
                {activeJurisdiction === 'eu' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </button>

              {/* Roadmap Disabled Chips: Batch 2 */}
              <div className="flex flex-wrap items-center gap-1.5 pl-2 border-l border-white/20">
                <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 text-slate-400 border border-white/10 flex items-center gap-1 opacity-75 cursor-not-allowed">
                  <span>🇦🇪</span> UAE <span className="text-[9px] uppercase px-1 py-0.2 bg-white/10 rounded">Coming Soon</span>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 text-slate-400 border border-white/10 flex items-center gap-1 opacity-75 cursor-not-allowed">
                  <span>🇸🇬</span> Singapore <span className="text-[9px] uppercase px-1 py-0.2 bg-white/10 rounded">Coming Soon</span>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 text-slate-400 border border-white/10 flex items-center gap-1 opacity-75 cursor-not-allowed">
                  <span>🇦🇺</span> Australia <span className="text-[9px] uppercase px-1 py-0.2 bg-white/10 rounded">Coming Soon</span>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 text-slate-400 border border-white/10 flex items-center gap-1 opacity-75 cursor-not-allowed">
                  <span>🇯🇵</span> Japan <span className="text-[9px] uppercase px-1 py-0.2 bg-white/10 rounded">Coming Soon</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. PERSISTENT DISCLAIMER BANNER */}
      {/* ========================================================= */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3.5 text-xs text-amber-900 dark:text-amber-200">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold uppercase tracking-wider text-[11px] text-amber-800 dark:text-amber-300">
            Professional Guidance Disclaimer
          </p>
          <p className="leading-relaxed">
            This module is educational guidance for HR professionals, not legal advice. Employment law changes frequently and varies by state, province, and case law. Always consult qualified local counsel before making termination, restructuring, or classification decisions.
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. MASTER COMPARISON MATRIX (12 DIMENSIONS) */}
      {/* ========================================================= */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div
          onClick={() => setIsMatrixOpen(!isMatrixOpen)}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
              ⚖️
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Master Comparison Matrix: US vs. UK vs. EU (12 Core Dimensions)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Side-by-side constitutional and statutory contrast across employment models, termination rights, working time, and works councils
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {isMatrixOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {isMatrixOpen && (
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[11px] uppercase tracking-wider">
                  <th className="p-3 sticky left-0 bg-slate-100 dark:bg-slate-800 z-10 w-44">
                    Legal Dimension
                  </th>
                  <th className="p-3 w-1/3 text-blue-700 dark:text-blue-300">
                    <span className="flex items-center gap-1.5">🇺🇸 United States</span>
                  </th>
                  <th className="p-3 w-1/3 text-indigo-700 dark:text-indigo-300">
                    <span className="flex items-center gap-1.5">🇬🇧 United Kingdom</span>
                  </th>
                  <th className="p-3 w-1/3 text-emerald-700 dark:text-emerald-300">
                    <span className="flex items-center gap-1.5">🇪🇺 European Union</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {masterComparisonMatrix.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="p-3 font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-900 z-10 border-r border-slate-100 dark:border-slate-800/60 align-top">
                      {row.dimension}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 leading-relaxed align-top border-r border-slate-100 dark:border-slate-800/60">
                      {row.us}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 leading-relaxed align-top border-r border-slate-100 dark:border-slate-800/60">
                      {row.uk}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 leading-relaxed align-top">
                      {row.eu}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 4. HIRING ACROSS BORDERS QUICK-REFERENCE CARD */}
      {/* ========================================================= */}
      {currentBorderGuide && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/20 via-slate-900/40 to-indigo-950/20 border border-blue-500/20 space-y-4 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
              <span>Hiring Across Borders Quick-Reference: {currentBorderGuide.flag} {currentBorderGuide.jurisdictionName}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              &ldquo;I want to hire my first employee here tomorrow&rdquo;
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>📋</span> The 3 Things You Must Do BEFORE the Offer Letter:
              </h4>
              <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentBorderGuide.threePreOfferMustDos.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-2 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>The Single Biggest Legal Risk You Are Taking:</span>
                </h4>
                <p className="text-xs text-rose-900 dark:text-rose-200 mt-2 leading-relaxed">
                  {currentBorderGuide.biggestLegalRisk}
                </p>
              </div>
              <div className="pt-2 text-[10px] text-rose-700 dark:text-rose-400 font-semibold border-t border-rose-500/20">
                Action: Execute formal pre-offer compliance verification before issuing contracts.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Toolbar */}
      <div className="flex items-center justify-between gap-4 bg-white dark:bg-slate-900 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs shadow-xs">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {currentData.name}: 8 Comprehensive Legal Modules
          </span>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-600">|</span>
          <span className="hidden sm:inline">Overview, Lifecycle, Statutes, Landmines, Financial Impact, Checklist, Dilemma &amp; Quiz</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => expandAllSections(true)}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={() => expandAllSections(false)}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 1: 📖 COUNTRY EMPLOYMENT LAW OVERVIEW */}
      {/* ========================================================= */}
      <section
        id="overview"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('overview')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm">
              1
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>📖</span> Section 1: {currentData.name} Employment Law Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Foundational legal philosophy, statutory hierarchies, regulatory machinery, and 3 benchmark corporate cases
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.overview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.overview && (
          <div className="p-6 sm:p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-2">
                <span>🏛️</span> {currentData.overview.title}
              </h3>
              <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentData.overview.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* 3 Real Company Cases */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Real Enterprise Case Studies ({currentData.name})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentData.overview.realCompanyCases.map((cs, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 flex flex-col justify-between space-y-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-blue-600 dark:text-blue-400 mb-1">
                        <span>{cs.company}</span>
                        <span className="font-mono text-slate-400">{cs.year}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 dark:text-white mb-1.5">
                        {cs.matter}
                      </h5>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                        <strong>Outcome:</strong> {cs.outcome}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-[10.5px] text-indigo-700 dark:text-indigo-300 font-medium">
                      <strong>HRBP Lesson:</strong> {cs.lessonForHrbp}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: 🗂️ THE EMPLOYMENT LIFECYCLE MAP */}
      {/* ========================================================= */}
      <section
        id="lifecycle"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('lifecycle')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm">
              2
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>🗂️</span> Section 2: The Employment Lifecycle Map
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                4-Stage statutory horizontal timeline: Hiring, Onboarding, Managing, and Exiting with legal gates &amp; citations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.lifecycle ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.lifecycle && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentData.lifecycleStages.map((stage, idx) => (
                <div
                  key={stage.stageId}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-200 dark:border-slate-700">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {stage.title}
                      </h4>
                    </div>

                    <div className="space-y-3">
                      {stage.gates.map((g, gIdx) => (
                        <div
                          key={gIdx}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 dark:text-white text-[11px]">
                              {g.gate}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
                            {g.citation}
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                            {g.rule}
                          </p>
                          <div className="text-[10px] text-emerald-700 dark:text-emerald-300 pt-1 font-medium">
                            ✓ {g.hrbpAction}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: ⚖️ KEY STATUTES REFERENCE TABLE */}
      {/* ========================================================= */}
      <section
        id="statutes"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('statutes')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm">
              3
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>⚖️</span> Section 3: Key Statutes Reference Table ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Statutory codification, year enacted, scope of coverage, and key operational HRBP obligations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.statutes ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.statutes && (
          <div className="p-6 sm:p-8 space-y-4">
            {/* Search & Filter Toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search statutes, obligations, or coverage..."
                  value={statuteSearch}
                  onChange={(e) => setStatuteSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={statuteScopeFilter}
                  onChange={(e) => setStatuteScopeFilter(e.target.value)}
                  className="px-2.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="All">All Scopes</option>
                  <option value="Federal">Federal</option>
                  <option value="State">State</option>
                  <option value="National">National</option>
                  <option value="EU Directive">EU Directive</option>
                </select>
              </div>
            </div>

            {/* Statutes Table */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3.5 pl-4 w-48">Statute Name &amp; Year</th>
                      <th className="p-3.5 w-24">Scope</th>
                      <th className="p-3.5">What It Governs</th>
                      <th className="p-3.5 w-48">Who It Covers</th>
                      <th className="p-3.5 pr-4">Key HRBP Obligation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredStatutes.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-400">
                          No matching statutes found. Clear filter to view all.
                        </td>
                      </tr>
                    ) : (
                      filteredStatutes.map((s, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="p-3.5 pl-4 align-top">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {s.name}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                              Enacted: {s.year}
                            </div>
                          </td>
                          <td className="p-3.5 align-top">
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                              {s.scope}
                            </span>
                          </td>
                          <td className="p-3.5 text-slate-700 dark:text-slate-300 leading-relaxed align-top">
                            {s.governs}
                          </td>
                          <td className="p-3.5 text-slate-600 dark:text-slate-400 leading-relaxed align-top text-[11px]">
                            {s.covers}
                          </td>
                          <td className="p-3.5 pr-4 text-emerald-800 dark:text-emerald-300 font-medium leading-relaxed align-top">
                            {s.keyHrbpObligation}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: 🔴 THE 10 COMPLIANCE LANDMINES */}
      {/* ========================================================= */}
      <section
        id="landmines"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('landmines')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 font-bold text-sm">
              4
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>🔴</span> Section 4: The 10 Compliance Landmines ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                The 10 costliest procedural mistakes HRBPs make, exact legal exposure, local penalties, and avoidance rules
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.landmines ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.landmines && (
          <div className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentData.landmines.map((lm) => (
                <div
                  key={lm.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-rose-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {lm.id}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20">
                        High Exposure
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                      {lm.name}
                    </h4>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                        <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">
                          What HRBPs Get Wrong:
                        </span>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[11.5px]">
                          {lm.whatHrGetsWrong}
                        </p>
                      </div>

                      <div className="text-[11.5px] text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-900 dark:text-white">Legal Exposure:</strong>{' '}
                        {lm.legalExposure}
                      </div>

                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-900 dark:text-rose-200 text-xs">
                        <div className="font-bold flex items-center gap-1 text-[11px] uppercase tracking-wider text-rose-800 dark:text-rose-300">
                          <DollarSign className="w-3.5 h-3.5" />
                          <span>Penalty Exposure:</span>
                        </div>
                        <div className="font-mono font-bold mt-0.5">{lm.penaltyLocal}</div>
                        <div className="text-[10.5px] text-rose-700 dark:text-rose-400 mt-0.5">
                          Equivalent: {lm.penaltyEquivalent}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>The One Thing to Do: {lm.avoidanceRule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: 💰 FINANCIAL IMPACT OF NON-COMPLIANCE */}
      {/* ========================================================= */}
      <section
        id="financial"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('financial')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
              5
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>💰</span> Section 5: Financial Impact of Non-Compliance ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Financial liability formulas, fully worked numerical enterprise examples, and executive CFO defense soundbites
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.financial ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.financial && (
          <div className="p-6 sm:p-8 space-y-6">
            {/* Formula Box */}
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 space-y-2 font-mono text-xs shadow-inner">
              <div className="flex items-center gap-2 text-emerald-400 text-[11px] uppercase tracking-wider font-bold">
                <Scale className="w-4 h-4" />
                <span>Statutory Financial Liability Model</span>
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-slate-800 text-xs sm:text-sm text-emerald-300">
                {currentData.financialImpact.formula}
              </div>
            </div>

            {/* Worked Numerical Example */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>📊</span> Worked Case: {currentData.financialImpact.workedExampleTitle}
                </h4>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                  Total Exposure: {currentData.financialImpact.workedExampleTotal}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-mono bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                {currentData.financialImpact.workedExampleCalculation}
              </p>
            </div>

            {/* "Talk to Your CFO" Quote Box */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Building className="w-4 h-4" />
                <span>What to Say in the Boardroom ("Talk to Your CFO"):</span>
              </div>
              <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 italic leading-relaxed font-serif">
                {currentData.financialImpact.cfoSentence}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: 🛠️ INTERACTIVE COMPLIANCE CHECKLIST (15 ITEMS) */}
      {/* ========================================================= */}
      <section
        id="checklist"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('checklist')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm">
              6
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>🛠️</span> Section 6: Interactive Compliance Checklist ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                15 statutory gates with RAG toggles, live compliance scoring, prioritized &ldquo;Fix These First&rdquo; list, and PDF export
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.checklist ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.checklist && (
          <div className="p-6 sm:p-8 space-y-6">
            {/* Compliance Score Hero Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Audit Compliance Score
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black font-mono text-slate-900 dark:text-white">
                    {checklistStats.scorePct}%
                  </span>
                  <span className="text-xs text-slate-400">/ 100%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      checklistStats.scorePct >= 80 ? 'bg-emerald-500' : checklistStats.scorePct >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${checklistStats.scorePct}%` }}
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Risk Band Classification
                </span>
                <div className="text-sm font-bold mt-1">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs border ${checklistStats.riskBand.badge}`}>
                    {checklistStats.riskBand.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {checklistStats.riskBand.desc}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Status Distribution
                </span>
                <div className="flex items-center gap-3 mt-2 text-xs font-bold font-mono">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    🟢 {checklistStats.greenCount} Good
                  </span>
                  <span className="text-amber-600 dark:text-amber-400">
                    🟡 {checklistStats.amberCount} Review
                  </span>
                  <span className="text-rose-600 dark:text-rose-400">
                    🔴 {checklistStats.redCount} Risk
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Total: {checklistStats.total} statutory checkpoints
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-2">
                <div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Audit Actions
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Export certified report or reset toggles
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportPDF}
                    disabled={isExportingPDF}
                    className="flex-1 px-3 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isExportingPDF ? 'Generating...' : 'Export PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetChecklist}
                    className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-200 dark:bg-slate-700 rounded-xl transition-colors"
                    title="Reset to default statuses"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Prioritized "Fix These First" Box */}
            {checklistStats.redItems.length > 0 && (
              <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Prioritized Action List (&ldquo;Fix These First&rdquo; — Top 3 Highest Penalty Gates)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {checklistStats.redItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-rose-500/20 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono text-rose-600 dark:text-rose-400 font-bold">
                          Risk: {item.penaltyScore}/100
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">{item.citation}</div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        <strong>Remediation:</strong> {item.actionRequired}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Checklist Items Table */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3.5 pl-4 w-72">Statutory Gate &amp; Citation</th>
                      <th className="p-3.5 w-24">Phase</th>
                      <th className="p-3.5 w-24">Severity</th>
                      <th className="p-3.5">Audit Requirement &amp; Action</th>
                      <th className="p-3.5 pr-4 w-48 text-right">RAG Status Toggle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {currentData.checklist.map((item) => {
                      const status = checklistStatus[item.id] || item.defaultStatus;
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="p-3.5 pl-4 align-top">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {item.title}
                            </div>
                            <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-0.5">
                              {item.citation}
                            </div>
                          </td>
                          <td className="p-3.5 align-top">
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {item.stage}
                            </span>
                          </td>
                          <td className="p-3.5 align-top">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                                item.severity === 'Critical'
                                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                                  : item.severity === 'High'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                                  : 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30'
                              }`}
                            >
                              {item.severity}
                            </span>
                          </td>
                          <td className="p-3.5 text-slate-700 dark:text-slate-300 leading-relaxed align-top">
                            <div className="text-[11.5px]">{item.description}</div>
                            <div className="text-[10.5px] text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                              <strong>Action:</strong> {item.actionRequired}
                            </div>
                          </td>
                          <td className="p-3.5 pr-4 text-right align-top">
                            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-800">
                              <button
                                type="button"
                                onClick={() => handleToggleChecklistStatus(item.id, 'green')}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  status === 'green'
                                    ? 'bg-emerald-600 text-white shadow-xs'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                🟢 Pass
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleChecklistStatus(item.id, 'amber')}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  status === 'amber'
                                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                🟡 Review
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleChecklistStatus(item.id, 'red')}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  status === 'red'
                                    ? 'bg-rose-600 text-white shadow-xs'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                🔴 Risk
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: 🎭 JURISDICTION SCENARIO SIMULATION */}
      {/* ========================================================= */}
      <section
        id="scenario"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('scenario')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 font-bold text-sm">
              7
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>🎭</span> Section 7: Jurisdiction Scenario Dilemma ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Real-world operational dilemma with 3 strategic pathways, detailed legal analyses, and consequence breakdowns
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.scenario ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.scenario && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Executive Case Dilemma: {currentData.scenario.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentData.scenario.context}
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                ❓ {currentData.scenario.question}
              </div>
            </div>

            {/* 3 Decision Options */}
            <div className="space-y-3">
              {currentData.scenario.options.map((opt) => {
                const isSelected = selectedOptionLetter === opt.letter;
                return (
                  <div
                    key={opt.letter}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-500 ring-2 ring-emerald-500/20'
                          : 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-500 ring-2 ring-rose-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                    onClick={() => setSelectedOptionLetter(opt.letter)}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                          isSelected
                            ? opt.isCorrect
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {opt.letter}
                      </span>
                      <div className="flex-1 space-y-1">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                          {opt.text}
                        </p>

                        {isSelected && (
                          <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 mt-2 space-y-2 text-xs animate-in fade-in">
                            <div className="flex items-center gap-1.5 font-bold">
                              {opt.isCorrect ? (
                                <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" /> Recommended Legal Path (Optimal Execution)
                                </span>
                              ) : (
                                <span className="text-rose-700 dark:text-rose-300 flex items-center gap-1">
                                  <AlertTriangle className="w-4 h-4" /> Fatal Legal Exposure (Severe Liability)
                                </span>
                              )}
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {opt.analysis}
                            </p>
                            <div className="p-2.5 rounded-lg bg-black/5 dark:bg-white/5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                              <strong>Business Consequence:</strong> {opt.consequence}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* SECTION 8: 📝 KNOWLEDGE CHECK QUIZ (5 MCQS) */}
      {/* ========================================================= */}
      <section
        id="quiz"
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
      >
        <div
          onClick={() => toggleSection('quiz')}
          className="flex items-center justify-between p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm">
              8
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>📝</span> Section 8: Knowledge Check Examination ({currentData.name})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                5 Multiple-choice questions testing core statutory doctrine, thresholds, and case law (Pass Mark: 4/5)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            {openSections.quiz ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        {openSections.quiz && (
          <div className="p-6 sm:p-8 space-y-8">
            {/* Quiz Banner & Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 dark:text-white block">
                  Jurisdiction Certification Gate: {currentData.name}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Select your answers to all 5 questions and click &ldquo;Submit Examination&rdquo;.
                </span>
              </div>

              {quizSubmitted && (
                <div className="flex items-center gap-3">
                  <div
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                      quizScore.passed
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {quizScore.passed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Passed ({quizScore.correct}/5)</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-rose-500" />
                        <span>Needs Improvement ({quizScore.correct}/5)</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200 dark:bg-slate-700 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake</span>
                  </button>
                </div>
              )}
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              {currentData.quiz.map((q, qIndex) => {
                const selectedIdx = quizAnswers[q.id];
                const isAnswered = selectedIdx !== undefined;

                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-xs flex items-center justify-center shrink-0">
                        {qIndex + 1}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {q.question}
                      </h4>
                    </div>

                    <div className="space-y-2 pl-8">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = selectedIdx === oIdx;
                        let optionStyle = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800';

                        if (quizSubmitted) {
                          if (oIdx === q.correctIndex) {
                            optionStyle = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isChosen && oIdx !== q.correctIndex) {
                            optionStyle = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                          }
                        } else if (isChosen) {
                          optionStyle = 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold';
                        }

                        return (
                          <div
                            key={oIdx}
                            onClick={() => handleSelectQuizAnswer(q.id, oIdx)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center gap-2.5 ${optionStyle}`}
                          >
                            <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center text-[10px] shrink-0">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {quizSubmitted && oIdx === q.correctIndex && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="pl-8 pt-2">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          <strong className="text-slate-900 dark:text-white">Legal Rationale:</strong>{' '}
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Submit Button */}
            {!quizSubmitted && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(quizAnswers).length < currentData.quiz.length}
                  className={`px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
                    Object.keys(quizAnswers).length === currentData.quiz.length
                      ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>Submit Examination ({Object.keys(quizAnswers).length}/5 Answered)</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
