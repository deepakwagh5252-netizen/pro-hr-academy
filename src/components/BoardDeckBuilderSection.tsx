import React, { useState, useMemo, useEffect } from 'react';
import {
  FileText,
  ChevronDown,
  ChevronUp,
  Download,
  Copy,
  Check,
  Plus,
  Trash2,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Save,
  Lightbulb,
  Building,
  Calendar,
  Users,
  Target,
  Award,
} from 'lucide-react';
import jsPDF from 'jspdf';
import { useCurrency } from '../lib/currency';

interface AchievedRow {
  id: string;
  initiative: string;
  metric: string;
  baseline: string;
  current: string;
  direction: 'improved' | 'reduced';
  valueCreatedINR: number; // in Crores
  confidence: 'High' | 'Medium';
}

interface SavedRow {
  id: string;
  category: string;
  strategy: string;
  savedINR: number; // in Crores
  evidence: string;
}

interface WillImproveRow {
  id: string;
  initiative: string;
  metric: string;
  current: string;
  target: string;
  byWhen: string;
  committedImpactINR: number; // in Crores
  investmentINR: number; // in Crores
  expectedRoi: number; // e.g. 15.5
}

interface BoardDeckBuilderSectionProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const BoardDeckBuilderSection: React.FC<BoardDeckBuilderSectionProps> = ({
  isOpen,
  onToggle,
}) => {
  const { currency, formatCurrency } = useCurrency();

  // Step 1: Context State (persisted to localStorage)
  const [context, setContext] = useState(() => {
    try {
      const saved = localStorage.getItem('hrbp_board_deck_context');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      companyName: 'Enterprise Cloud & Digital Solutions',
      period: 'H1 FY26',
      headcount: 2450,
      annualPayrollINR: 280, // in Crores
      presenterName: 'Deepak Wagh',
      presenterTitle: 'Lead Strategic HRBP',
      leaderName: 'Sanjay Mehta',
      leaderTitle: 'President & Chief Commercial Officer',
    };
  });

  // Step 2: Achieved Rows
  const [achievedRows, setAchievedRows] = useState<AchievedRow[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_board_deck_achieved');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'ach-1',
        initiative: 'Engineering regretted attrition program',
        metric: 'Regretted attrition %',
        baseline: '22%',
        current: '14%',
        direction: 'reduced',
        valueCreatedINR: 8.4,
        confidence: 'High',
      },
      {
        id: 'ach-2',
        initiative: 'Sales time-to-productivity academy',
        metric: 'Ramp months',
        baseline: '7.2',
        current: '4.5',
        direction: 'reduced',
        valueCreatedINR: 15.2,
        confidence: 'High',
      },
      {
        id: 'ach-3',
        initiative: 'Internal mobility talent marketplace',
        metric: '% senior roles filled internally',
        baseline: '18%',
        current: '34%',
        direction: 'improved',
        valueCreatedINR: 3.1,
        confidence: 'Medium',
      },
    ];
  });

  // Step 3: Saved Rows
  const [savedRows, setSavedRows] = useState<SavedRow[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_board_deck_saved');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'sav-1',
        category: 'Agency recruitment spend',
        strategy: 'Referral + direct sourcing program',
        savedINR: 2.8,
        evidence: 'Agency share of tech hires fell 68% → 29%',
      },
      {
        id: 'sav-2',
        category: 'External training vendors',
        strategy: 'Internal academy build',
        savedINR: 1.4,
        evidence: '41% of courses now internally delivered',
      },
      {
        id: 'sav-3',
        category: 'Benefits vendor consolidation',
        strategy: 'Single-vendor renegotiation',
        savedINR: 0.9,
        evidence: '3 vendors consolidated, 22% rate reduction',
      },
    ];
  });

  // Step 4: Will Improve Rows
  const [willImproveRows, setWillImproveRows] = useState<WillImproveRow[]>(() => {
    try {
      const saved = localStorage.getItem('hrbp_board_deck_will_improve');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'imp-1',
        initiative: 'Frontline sales manager quality program',
        metric: 'Team engagement (bottom-quartile managers)',
        current: '42%',
        target: '65%',
        byWhen: 'Q3 FY26',
        committedImpactINR: 6.2,
        investmentINR: 0.4,
        expectedRoi: 15.5,
      },
      {
        id: 'imp-2',
        initiative: 'Sales enablement pitch academy',
        metric: 'Win rate on competitive deals',
        current: '31%',
        target: '38%',
        byWhen: 'Q4 FY26',
        committedImpactINR: 11.5,
        investmentINR: 0.7,
        expectedRoi: 16.4,
      },
      {
        id: 'imp-3',
        initiative: 'HRIS workflow automation',
        metric: 'HR ops manual hours/week',
        current: '620',
        target: '180',
        byWhen: 'Q4 FY26',
        committedImpactINR: 2.1,
        investmentINR: 0.5,
        expectedRoi: 4.2,
      },
    ];
  });

  const [activeStepTab, setActiveStepTab] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [copiedOutline, setCopiedOutline] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Persistence to localStorage
  const saveAllToLocalStorage = () => {
    try {
      localStorage.setItem('hrbp_board_deck_context', JSON.stringify(context));
      localStorage.setItem('hrbp_board_deck_achieved', JSON.stringify(achievedRows));
      localStorage.setItem('hrbp_board_deck_saved', JSON.stringify(savedRows));
      localStorage.setItem('hrbp_board_deck_will_improve', JSON.stringify(willImproveRows));
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch {}
  };

  useEffect(() => {
    saveAllToLocalStorage();
  }, [context, achievedRows, savedRows, willImproveRows]);

  // Totals calculations
  const totalAchievedINR = useMemo(() => {
    return achievedRows.reduce((acc, r) => acc + (Number(r.valueCreatedINR) || 0), 0);
  }, [achievedRows]);

  const totalSavedINR = useMemo(() => {
    return savedRows.reduce((acc, r) => acc + (Number(r.savedINR) || 0), 0);
  }, [savedRows]);

  const totalCommittedImpactINR = useMemo(() => {
    return willImproveRows.reduce((acc, r) => acc + (Number(r.committedImpactINR) || 0), 0);
  }, [willImproveRows]);

  const totalInvestmentINR = useMemo(() => {
    return willImproveRows.reduce((acc, r) => acc + (Number(r.investmentINR) || 0), 0);
  }, [willImproveRows]);

  const blendedRoi = useMemo(() => {
    if (totalInvestmentINR === 0) return 0;
    return Math.round((totalCommittedImpactINR / totalInvestmentINR) * 10) / 10;
  }, [totalCommittedImpactINR, totalInvestmentINR]);

  // Helper currency formatter
  const formatCrores = (valInCrores: number) => {
    if (currency === 'USD') {
      const millions = (valInCrores * 10) / 83.5;
      return `$${millions.toFixed(2)}M`;
    }
    return `₹${valInCrores.toFixed(1)} Cr`;
  };

  // Add / Delete Handlers
  const addAchievedRow = () => {
    const newRow: AchievedRow = {
      id: `ach-${Date.now()}`,
      initiative: 'New Strategic Talent Initiative',
      metric: 'Key Business KPI',
      baseline: 'Baseline %',
      current: 'Target %',
      direction: 'improved',
      valueCreatedINR: 1.0,
      confidence: 'High',
    };
    setAchievedRows([...achievedRows, newRow]);
  };

  const deleteAchievedRow = (id: string) => {
    setAchievedRows(achievedRows.filter((r) => r.id !== id));
  };

  const addSavedRow = () => {
    const newRow: SavedRow = {
      id: `sav-${Date.now()}`,
      category: 'New Operational Category',
      strategy: 'Optimization Strategy',
      savedINR: 0.5,
      evidence: 'Audited monthly vendor invoice variance',
    };
    setSavedRows([...savedRows, newRow]);
  };

  const deleteSavedRow = (id: string) => {
    setSavedRows(savedRows.filter((r) => r.id !== id));
  };

  const addWillImproveRow = () => {
    const newRow: WillImproveRow = {
      id: `imp-${Date.now()}`,
      initiative: 'Forward Capability Building',
      metric: 'Outcome Target',
      current: '0%',
      target: '100%',
      byWhen: 'Q4 FY26',
      committedImpactINR: 2.0,
      investmentINR: 0.2,
      expectedRoi: 10.0,
    };
    setWillImproveRows([...willImproveRows, newRow]);
  };

  const deleteWillImproveRow = (id: string) => {
    setWillImproveRows(willImproveRows.filter((r) => r.id !== id));
  };

  // Copy Outline
  const handleCopyOutline = () => {
    const text = `
=== HRBP EXECUTIVE BOARD DECK ===
Company: ${context.companyName} | Period: ${context.period}
Presenter: ${context.presenterName} (${context.presenterTitle})
Prepared For: ${context.leaderName} (${context.leaderTitle})
Headcount Covered: ${context.headcount.toLocaleString()} | Annual Payroll: ₹${context.annualPayrollINR} Cr

1. WHAT I ACHIEVED (Total Value Delivered: ${formatCrores(totalAchievedINR)})
${achievedRows.map((r, i) => `  ${i + 1}. ${r.initiative}: ${r.metric} ${r.baseline} -> ${r.current} (${r.direction}) | Value: ${formatCrores(r.valueCreatedINR)} [Confidence: ${r.confidence}]`).join('\n')}

2. WHAT I SAVED (Total Cost Protected: ${formatCrores(totalSavedINR)})
${savedRows.map((r, i) => `  ${i + 1}. ${r.category}: ${r.strategy} | Saved: ${formatCrores(r.savedINR)} | Evidence: ${r.evidence}`).join('\n')}

3. WHAT I WILL IMPROVE (Committed Forward Impact: ${formatCrores(totalCommittedImpactINR)})
${willImproveRows.map((r, i) => `  ${i + 1}. ${r.initiative}: ${r.metric} (${r.current} -> ${r.target} by ${r.byWhen}) | Impact: ${formatCrores(r.committedImpactINR)} | Investment: ${formatCrores(r.investmentINR)} | ROI: ${r.expectedRoi}x`).join('\n')}

THE STRATEGIC ASK:
Total Investment Requested: ${formatCrores(totalInvestmentINR)} for Blended ROI of ${blendedRoi}x.
`.trim();

    navigator.clipboard.writeText(text);
    setCopiedOutline(true);
    setTimeout(() => setCopiedOutline(false), 2500);
  };

  // Generate Professional 5-Page Board Deck PDF using jsPDF
  const handleExportPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const primaryColor = [30, 41, 59]; // slate-800
    const accentColor = [217, 119, 6]; // amber-600
    const successColor = [16, 185, 129]; // emerald-500
    const lightBg = [248, 250, 252];

    const addHeaderFooter = (pageNum: number, title: string) => {
      // Header Bar
      doc.setFillColor(30, 41, 59);
      doc.rect(0, 0, 210, 18, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('HRBP EXECUTIVE BOARD DECK', 15, 11);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(`${context.companyName} | ${context.period}`, 210 - 15, 11, { align: 'right' });

      // Title
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text(title, 15, 30);

      // Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(
        `Confidential • Prepared by ${context.presenterName} (${context.presenterTitle}) for ${context.leaderName}`,
        15,
        287
      );
      doc.text(`Page ${pageNum} of 5`, 210 - 15, 287, { align: 'right' });
      doc.setDrawColor(226, 232, 240);
      doc.line(15, 282, 195, 282);
    };

    // ==========================================
    // PAGE 1: EXECUTIVE SUMMARY ONE-PAGER
    // ==========================================
    addHeaderFooter(1, 'Executive Human Capital Value Summary');

    // Context Card
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(15, 36, 180, 24, 3, 3, 'F');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('ORGANIZATION & SCOPE', 20, 43);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(`Business Unit: ${context.companyName}`, 20, 50);
    doc.text(`Reporting Period: ${context.period}`, 20, 55);
    doc.text(`Headcount: ${context.headcount.toLocaleString()} FTEs`, 110, 50);
    doc.text(`Annual Payroll Base: ₹${context.annualPayrollINR} Cr`, 110, 55);

    // 3 Big Hero Metrics
    // Card 1: Value Delivered
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(16, 185, 129);
    doc.roundedRect(15, 66, 56, 26, 2, 2, 'FD');
    doc.setFontSize(8);
    doc.setTextColor(4, 120, 87);
    doc.text('1. VALUE DELIVERED', 20, 74);
    doc.setFontSize(14);
    doc.text(formatCrores(totalAchievedINR), 20, 84);

    // Card 2: Cost Protected
    doc.setFillColor(238, 242, 255);
    doc.setDrawColor(99, 102, 241);
    doc.roundedRect(77, 66, 56, 26, 2, 2, 'FD');
    doc.setFontSize(8);
    doc.setTextColor(67, 56, 202);
    doc.text('2. COST PROTECTED', 82, 74);
    doc.setFontSize(14);
    doc.text(formatCrores(totalSavedINR), 82, 84);

    // Card 3: Forward Commitment
    doc.setFillColor(254, 243, 199);
    doc.setDrawColor(217, 119, 6);
    doc.roundedRect(139, 66, 56, 26, 2, 2, 'FD');
    doc.setFontSize(8);
    doc.setTextColor(180, 83, 9);
    doc.text('3. FORWARD IMPACT', 144, 74);
    doc.setFontSize(14);
    doc.text(formatCrores(totalCommittedImpactINR), 144, 84);

    // Three Tables Summary on One-Pager
    let currentY = 100;

    // Achieved Summary
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('WHAT I ACHIEVED (Top Deliverables)', 15, currentY);
    currentY += 4;
    achievedRows.slice(0, 3).forEach((r) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${r.initiative}: ${r.baseline} → ${r.current} (${r.metric})`, 18, currentY + 4);
      doc.setFont('helvetica', 'bold');
      doc.text(formatCrores(r.valueCreatedINR), 185, currentY + 4, { align: 'right' });
      currentY += 8;
    });

    currentY += 4;
    // Saved Summary
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('WHAT I SAVED (Protected Bottom-Line)', 15, currentY);
    currentY += 4;
    savedRows.slice(0, 3).forEach((r) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${r.category}: ${r.strategy}`, 18, currentY + 4);
      doc.setFont('helvetica', 'bold');
      doc.text(formatCrores(r.savedINR), 185, currentY + 4, { align: 'right' });
      currentY += 8;
    });

    currentY += 4;
    // Will Improve Summary
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('WHAT I WILL IMPROVE (Next Period Commitments)', 15, currentY);
    currentY += 4;
    willImproveRows.slice(0, 3).forEach((r) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${r.initiative}: Target ${r.target} by ${r.byWhen}`, 18, currentY + 4);
      doc.setFont('helvetica', 'bold');
      doc.text(`+${formatCrores(r.committedImpactINR)} (${r.expectedRoi}× ROI)`, 185, currentY + 4, { align: 'right' });
      currentY += 8;
    });

    // The Ask Box
    currentY += 6;
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(217, 119, 6);
    doc.roundedRect(15, currentY, 180, 22, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(180, 83, 9);
    doc.text('THE STRATEGIC CAPITAL ASK FOR THE BOARD:', 20, currentY + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(
      `Funding of ${formatCrores(totalInvestmentINR)} to unlock ${formatCrores(totalCommittedImpactINR)} in forward profit (Blended ROI: ${blendedRoi}×).`,
      20,
      currentY + 15
    );

    // ==========================================
    // PAGE 2: WHAT I ACHIEVED (FULL DETAIL)
    // ==========================================
    doc.addPage();
    addHeaderFooter(2, 'Slide 1: What I Achieved (Delivered P&L Impact)');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Verified performance outcomes delivered across commercial and technical operations last period.',
      15,
      38
    );

    // Table Header
    doc.setFillColor(30, 41, 59);
    doc.rect(15, 45, 180, 9, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('INITIATIVE & METRIC', 18, 51);
    doc.text('BASELINE', 90, 51);
    doc.text('CURRENT', 115, 51);
    doc.text('VALUE DELIVERED', 145, 51);
    doc.text('CONFIDENCE', 175, 51);

    let rowY = 56;
    achievedRows.forEach((r, idx) => {
      doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
      doc.rect(15, rowY, 180, 14, 'F');
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(r.initiative, 18, rowY + 5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(r.metric, 18, rowY + 10);

      doc.setFontSize(8);
      doc.setTextColor(30, 41, 59);
      doc.text(r.baseline, 90, rowY + 7);
      doc.text(`${r.current} (${r.direction})`, 115, rowY + 7);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(16, 185, 129);
      doc.text(formatCrores(r.valueCreatedINR), 145, rowY + 7);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(r.confidence, 175, rowY + 7);
      rowY += 16;
    });

    // ==========================================
    // PAGE 3: WHAT I SAVED (FULL DETAIL)
    // ==========================================
    doc.addPage();
    addHeaderFooter(3, 'Slide 2: What I Saved (Protected Bottom-Line)');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('Audited reductions in operating expenditure, vendor waste, and labor leakage.', 15, 38);

    doc.setFillColor(30, 41, 59);
    doc.rect(15, 45, 180, 9, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('COST CATEGORY & STRATEGY', 18, 51);
    doc.text('AUDITED EVIDENCE', 95, 51);
    doc.text('ANNUAL SAVINGS', 165, 51);

    rowY = 56;
    savedRows.forEach((r, idx) => {
      doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
      doc.rect(15, rowY, 180, 14, 'F');
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(r.category, 18, rowY + 5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(r.strategy, 18, rowY + 10);

      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(r.evidence, 95, rowY + 7);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(99, 102, 241);
      doc.text(formatCrores(r.savedINR), 165, rowY + 7);
      rowY += 16;
    });

    // ==========================================
    // PAGE 4: WHAT I WILL IMPROVE (COMMITMENTS)
    // ==========================================
    doc.addPage();
    addHeaderFooter(4, 'Slide 3: What I Will Improve (Forward ROI)');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('Targeted forward initiatives with concrete capital requests and projected ROI.', 15, 38);

    doc.setFillColor(30, 41, 59);
    doc.rect(15, 45, 180, 9, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('INITIATIVE & TARGET', 18, 51);
    doc.text('TIMELINE', 85, 51);
    doc.text('PROJECTED IMPACT', 110, 51);
    doc.text('INVESTMENT', 150, 51);
    doc.text('ROI', 180, 51);

    rowY = 56;
    willImproveRows.forEach((r, idx) => {
      doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
      doc.rect(15, rowY, 180, 14, 'F');
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(r.initiative, 18, rowY + 5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(`${r.metric} (${r.current} → ${r.target})`, 18, rowY + 10);

      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(r.byWhen, 85, rowY + 7);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(16, 185, 129);
      doc.text(`+${formatCrores(r.committedImpactINR)}`, 110, rowY + 7);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(formatCrores(r.investmentINR), 150, rowY + 7);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(217, 119, 6);
      doc.text(`${r.expectedRoi}×`, 180, rowY + 7);
      rowY += 16;
    });

    // ==========================================
    // PAGE 5: METHODOLOGY & APPENDIX
    // ==========================================
    doc.addPage();
    addHeaderFooter(5, 'Methodology & Measurement Appendix');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('Financial valuation models, labor economics formulas, and verification sources.', 15, 38);

    const methodologyItems = [
      {
        title: 'Regretted Attrition Valuation Model',
        formula: 'Avoided Exits × Average CTC × 1.5× Replacement Factor (Direct search + 90-day ramp lag).',
      },
      {
        title: 'Sales Ramp Velocity Acceleration',
        formula: '(Standard Ramp Months − Accelerated Ramp Months) × Monthly Rep Quota × New Rep Count.',
      },
      {
        title: 'Internal Mobility Agency Sunk Savings',
        formula: 'Internal Fills × External Headhunter Fee Percentage (typically 16-20% of base CTC).',
      },
      {
        title: 'Vendor Rationalization & Rate Audits',
        formula: 'Historical Invoiced Run-Rate − Negotiated Master Service Agreement (MSA) Run-Rate.',
      },
      {
        title: 'Return on Human Capital Investment (ROHCI)',
        formula: '(Incremental Gross Margin Delivered − Program Implementation Cost) ÷ Program Investment.',
      },
    ];

    let methY = 48;
    methodologyItems.forEach((item, idx) => {
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(15, methY, 180, 18, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`${idx + 1}. ${item.title}`, 20, methY + 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      doc.text(`Formula: ${item.formula}`, 20, methY + 12);
      methY += 22;
    });

    // Save File
    const sanitizedCompany = context.companyName.replace(/[^a-zA-Z0-9]/g, '_');
    const sanitizedPeriod = context.period.replace(/[^a-zA-Z0-9]/g, '_');
    doc.save(`HRBP_Board_Deck_${sanitizedCompany}_${sanitizedPeriod}.pdf`);
  };

  return (
    <section
      id="board-deck"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
    >
      {/* Section Header Toggle */}
      <div
        onClick={onToggle}
        className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 font-bold text-sm">
            6
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              🏛️ THE HRBP BOARD DECK BUILDER — Achieved / Saved / Will Improve
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live executive presentation generator with multi-page board PDF export, PowerPoint outline, and P&amp;L framing
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-6 sm:p-8 space-y-8">
          {/* Section 250-Word Intro Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>The Executive Communication Divide: From Activity to Finance</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              The single highest-leverage skill separating a ₹15L HRBP from a ₹60L HRBP is the ability to walk into a boardroom and present HR as a financial function. Most HRBPs present activity ("we ran 12 programs, 400 trainings, 85 hires"). Value creators present three things, in three slides: WHAT I ACHIEVED (results delivered last period), WHAT I SAVED (₹ protected), and WHAT I WILL IMPROVE (forward commitments with ₹ targets). This section builds that deck for the learner, live, in the browser, and exports it as a board-ready PDF.
            </p>
          </div>

          {/* Stepper Tabs Bar */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto gap-2">
            {[
              { step: 1, label: '1. Context & Scope' },
              { step: 2, label: `2. Achieved (${formatCrores(totalAchievedINR)})` },
              { step: 3, label: `3. Saved (${formatCrores(totalSavedINR)})` },
              { step: 4, label: `4. Will Improve (${formatCrores(totalCommittedImpactINR)})` },
              { step: 5, label: '5. Executive One-Pager & PDF' },
            ].map((tab) => (
              <button
                key={tab.step}
                type="button"
                onClick={() => setActiveStepTab(tab.step as any)}
                className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeStepTab === tab.step
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ========================================================= */}
          {/* STEP 1: CONTEXT CAPTURE */}
          {/* ========================================================= */}
          {activeStepTab === 1 && (
            <div className="space-y-4 text-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Building className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Step 1: Board Context &amp; Organization Parameters
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                Enter your executive audience details. This data automatically populates the deck header and PDF watermark.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Company / Business Unit Name
                  </label>
                  <input
                    type="text"
                    value={context.companyName}
                    onChange={(e) => setContext({ ...context, companyName: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Reporting Period
                  </label>
                  <select
                    value={context.period}
                    onChange={(e) => setContext({ ...context, period: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Q1 FY26">Q1 FY26</option>
                    <option value="Q2 FY26">Q2 FY26</option>
                    <option value="H1 FY26">H1 FY26</option>
                    <option value="Full Year FY26">Full Year FY26</option>
                    <option value="Annual Board Review">Annual Board Review</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Headcount Covered (FTEs)
                  </label>
                  <input
                    type="number"
                    value={context.headcount}
                    onChange={(e) => setContext({ ...context, headcount: parseInt(e.target.value, 10) || 0 })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Annual Covered Payroll (₹ Crores)
                  </label>
                  <input
                    type="number"
                    value={context.annualPayrollINR}
                    onChange={(e) => setContext({ ...context, annualPayrollINR: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Presenter Name &amp; Title
                  </label>
                  <input
                    type="text"
                    value={`${context.presenterName} | ${context.presenterTitle}`}
                    onChange={(e) => {
                      const parts = e.target.value.split('|');
                      setContext({
                        ...context,
                        presenterName: parts[0]?.trim() || '',
                        presenterTitle: parts[1]?.trim() || '',
                      });
                    }}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Primary Business Leader (Name &amp; Title)
                  </label>
                  <input
                    type="text"
                    value={`${context.leaderName} | ${context.leaderTitle}`}
                    onChange={(e) => {
                      const parts = e.target.value.split('|');
                      setContext({
                        ...context,
                        leaderName: parts[0]?.trim() || '',
                        leaderTitle: parts[1]?.trim() || '',
                      });
                    }}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStepTab(2)}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
                >
                  <span>Continue to Step 2: Achieved</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* STEP 2: WHAT I ACHIEVED */}
          {/* ========================================================= */}
          {activeStepTab === 2 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    Step 2: What I Achieved (Delivered Results)
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Document every verified business outcome delivered last period.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Total Value Delivered</span>
                    <div className="text-sm font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                      {formatCrores(totalAchievedINR)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={addAchievedRow}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Row</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {achievedRows.map((row, idx) => (
                  <div
                    key={row.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                  >
                    <div className="sm:col-span-3">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Initiative Name</label>
                      <input
                        type="text"
                        value={row.initiative}
                        onChange={(e) => {
                          const updated = [...achievedRows];
                          updated[idx].initiative = e.target.value;
                          setAchievedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Metric Tracked</label>
                      <input
                        type="text"
                        value={row.metric}
                        onChange={(e) => {
                          const updated = [...achievedRows];
                          updated[idx].metric = e.target.value;
                          setAchievedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Baseline → Current</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={row.baseline}
                          onChange={(e) => {
                            const updated = [...achievedRows];
                            updated[idx].baseline = e.target.value;
                            setAchievedRows(updated);
                          }}
                          placeholder="Base"
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-xs"
                        />
                        <span className="text-slate-400">→</span>
                        <input
                          type="text"
                          value={row.current}
                          onChange={(e) => {
                            const updated = [...achievedRows];
                            updated[idx].current = e.target.value;
                            setAchievedRows(updated);
                          }}
                          placeholder="Curr"
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-xs"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">₹ Value (Cr)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={row.valueCreatedINR}
                        onChange={(e) => {
                          const updated = [...achievedRows];
                          updated[idx].valueCreatedINR = parseFloat(e.target.value) || 0;
                          setAchievedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold text-emerald-600 dark:text-emerald-400 text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Confidence</label>
                      <select
                        value={row.confidence}
                        onChange={(e) => {
                          const updated = [...achievedRows];
                          updated[idx].confidence = e.target.value as any;
                          setAchievedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        <option value="High">High Confidence</option>
                        <option value="Medium">Medium Confidence</option>
                      </select>
                    </div>

                    <div className="sm:col-span-1 text-right pt-4 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => deleteAchievedRow(row.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStepTab(1)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStepTab(3)}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
                >
                  <span>Continue to Step 3: Saved</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* STEP 3: WHAT I SAVED */}
          {/* ========================================================= */}
          {activeStepTab === 3 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    Step 3: What I Saved (Protected Operating Cost)
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Track hard cost reductions, vendor consolidations, and avoided operational leakage.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Total Cost Protected</span>
                    <div className="text-sm font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                      {formatCrores(totalSavedINR)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={addSavedRow}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Row</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {savedRows.map((row, idx) => (
                  <div
                    key={row.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                  >
                    <div className="sm:col-span-3">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Cost Category</label>
                      <input
                        type="text"
                        value={row.category}
                        onChange={(e) => {
                          const updated = [...savedRows];
                          updated[idx].category = e.target.value;
                          setSavedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Strategy Applied</label>
                      <input
                        type="text"
                        value={row.strategy}
                        onChange={(e) => {
                          const updated = [...savedRows];
                          updated[idx].strategy = e.target.value;
                          setSavedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Annual ₹ Saved (Cr)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={row.savedINR}
                        onChange={(e) => {
                          const updated = [...savedRows];
                          updated[idx].savedINR = parseFloat(e.target.value) || 0;
                          setSavedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold text-indigo-600 dark:text-indigo-400 text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">One-Line Evidence</label>
                      <input
                        type="text"
                        value={row.evidence}
                        onChange={(e) => {
                          const updated = [...savedRows];
                          updated[idx].evidence = e.target.value;
                          setSavedRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-1 text-right pt-4 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => deleteSavedRow(row.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStepTab(2)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStepTab(4)}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
                >
                  <span>Continue to Step 4: Will Improve</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* STEP 4: WHAT I WILL IMPROVE */}
          {/* ========================================================= */}
          {activeStepTab === 4 && (
            <div className="space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    Step 4: What I Will Improve (Forward Commitments &amp; Ask)
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Forward promises tied to specific metrics, capital investment requests, and expected ROI.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Committed Impact</span>
                    <div className="text-sm font-mono font-extrabold text-amber-600 dark:text-amber-400">
                      {formatCrores(totalCommittedImpactINR)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={addWillImproveRow}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Row</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {willImproveRows.map((row, idx) => (
                  <div
                    key={row.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                  >
                    <div className="sm:col-span-3">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Initiative</label>
                      <input
                        type="text"
                        value={row.initiative}
                        onChange={(e) => {
                          const updated = [...willImproveRows];
                          updated[idx].initiative = e.target.value;
                          setWillImproveRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Target Metric</label>
                      <input
                        type="text"
                        value={row.metric}
                        onChange={(e) => {
                          const updated = [...willImproveRows];
                          updated[idx].metric = e.target.value;
                          setWillImproveRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Current → Target</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={row.current}
                          onChange={(e) => {
                            const updated = [...willImproveRows];
                            updated[idx].current = e.target.value;
                            setWillImproveRows(updated);
                          }}
                          placeholder="Curr"
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-xs"
                        />
                        <span className="text-slate-400">→</span>
                        <input
                          type="text"
                          value={row.target}
                          onChange={(e) => {
                            const updated = [...willImproveRows];
                            updated[idx].target = e.target.value;
                            setWillImproveRows(updated);
                          }}
                          placeholder="Tgt"
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-xs"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-1">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Timeline</label>
                      <input
                        type="text"
                        value={row.byWhen}
                        onChange={(e) => {
                          const updated = [...willImproveRows];
                          updated[idx].byWhen = e.target.value;
                          setWillImproveRows(updated);
                        }}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-center"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Impact / Ask (Cr)</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          step="0.1"
                          value={row.committedImpactINR}
                          onChange={(e) => {
                            const updated = [...willImproveRows];
                            updated[idx].committedImpactINR = parseFloat(e.target.value) || 0;
                            if (updated[idx].investmentINR > 0) {
                              updated[idx].expectedRoi =
                                Math.round((updated[idx].committedImpactINR / updated[idx].investmentINR) * 10) / 10;
                            }
                            setWillImproveRows(updated);
                          }}
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-emerald-600 dark:text-emerald-400 text-xs"
                        />
                        <span className="text-slate-400">/</span>
                        <input
                          type="number"
                          step="0.1"
                          value={row.investmentINR}
                          onChange={(e) => {
                            const updated = [...willImproveRows];
                            updated[idx].investmentINR = parseFloat(e.target.value) || 0;
                            if (updated[idx].investmentINR > 0) {
                              updated[idx].expectedRoi =
                                Math.round((updated[idx].committedImpactINR / updated[idx].investmentINR) * 10) / 10;
                            }
                            setWillImproveRows(updated);
                          }}
                          className="w-1/2 p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-amber-600 dark:text-amber-400 text-xs"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-1 text-center font-mono font-bold text-amber-600 dark:text-amber-400 pt-3 sm:pt-0">
                      {row.expectedRoi}× ROI
                    </div>

                    <div className="sm:col-span-1 text-right pt-4 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => deleteWillImproveRow(row.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Running Total Ask Banner */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-300 dark:border-amber-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">
                      Total Forward Impact:
                    </span>{' '}
                    <span className="font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                      {formatCrores(totalCommittedImpactINR)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">
                      Total Capital Ask:
                    </span>{' '}
                    <span className="font-mono font-extrabold text-amber-600 dark:text-amber-400">
                      {formatCrores(totalInvestmentINR)}
                    </span>
                  </div>
                </div>
                <div className="font-bold text-slate-900 dark:text-white">
                  Blended Portfolio ROI: <span className="text-amber-600 font-mono text-sm">{blendedRoi}×</span>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveStepTab(3)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStepTab(5)}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
                >
                  <span>Preview One-Pager &amp; Export</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* STEP 5: THE ONE-PAGE EXECUTIVE SUMMARY & PDF EXPORT */}
          {/* ========================================================= */}
          {activeStepTab === 5 && (
            <div className="space-y-6">
              {/* Toolbar Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportPDF}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>📄 Export Board Deck (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyOutline}
                    className="px-3.5 py-2 text-xs font-bold rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedOutline ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied PowerPoint Outline</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>📋 Copy Deck Outline</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={saveAllToLocalStorage}
                    className="px-3.5 py-2 text-xs font-bold rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {savedSuccess ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Deck Saved</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>💾 Save Deck Data</span>
                      </>
                    )}
                  </button>
                </div>

                <span className="text-[11px] text-slate-500 font-mono">
                  Generates 5-Page Board-Ready PDF
                </span>
              </div>

              {/* Live Preview Paper Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-lg space-y-6 text-xs text-slate-800 dark:text-slate-200">
                {/* Paper Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">
                      CONFIDENTIAL • EXECUTIVE BOARD BRIEFING
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {context.companyName} — Human Capital Value Statement
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      Period: {context.period} • Scope: {context.headcount.toLocaleString()} FTEs • Base Payroll: ₹
                      {context.annualPayrollINR} Cr
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">{context.presenterName}</span>
                    <div className="text-slate-500">{context.presenterTitle}</div>
                    <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold">
                      For: {context.leaderName}
                    </div>
                  </div>
                </div>

                {/* 3 Hero Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                      1. What I Achieved (Delivered)
                    </span>
                    <div className="text-2xl font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
                      {formatCrores(totalAchievedINR)}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      Audited commercial and productivity value generated across {achievedRows.length} programs.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1">
                    <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider">
                      2. What I Saved (Protected)
                    </span>
                    <div className="text-2xl font-mono font-extrabold text-indigo-700 dark:text-indigo-300">
                      {formatCrores(totalSavedINR)}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      Operating expenditure avoided through vendor renegotiation and direct sourcing.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                      3. What I Will Improve (Forward)
                    </span>
                    <div className="text-2xl font-mono font-extrabold text-amber-700 dark:text-amber-300">
                      +{formatCrores(totalCommittedImpactINR)}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      Committed margin expansion at an expected {blendedRoi}× blended portfolio return.
                    </p>
                  </div>
                </div>

                {/* Mini Tables Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {/* Achieved Table */}
                  <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white text-xs border-b border-slate-200 dark:border-slate-700 pb-1.5 flex justify-between">
                      <span>Achieved Highlights</span>
                      <span className="text-emerald-600 font-mono">{formatCrores(totalAchievedINR)}</span>
                    </div>
                    {achievedRows.slice(0, 3).map((r) => (
                      <div key={r.id} className="text-[11px] space-y-0.5">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{r.initiative}</div>
                        <div className="text-slate-500 text-[10px] flex justify-between">
                          <span>
                            {r.baseline} → {r.current}
                          </span>
                          <span className="font-mono font-bold text-emerald-600">{formatCrores(r.valueCreatedINR)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Saved Table */}
                  <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white text-xs border-b border-slate-200 dark:border-slate-700 pb-1.5 flex justify-between">
                      <span>Saved Highlights</span>
                      <span className="text-indigo-600 font-mono">{formatCrores(totalSavedINR)}</span>
                    </div>
                    {savedRows.slice(0, 3).map((r) => (
                      <div key={r.id} className="text-[11px] space-y-0.5">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{r.category}</div>
                        <div className="text-slate-500 text-[10px] flex justify-between">
                          <span className="truncate max-w-[130px]">{r.evidence}</span>
                          <span className="font-mono font-bold text-indigo-600">{formatCrores(r.savedINR)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Will Improve Table */}
                  <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white text-xs border-b border-slate-200 dark:border-slate-700 pb-1.5 flex justify-between">
                      <span>Forward Commitments</span>
                      <span className="text-amber-600 font-mono">+{formatCrores(totalCommittedImpactINR)}</span>
                    </div>
                    {willImproveRows.slice(0, 3).map((r) => (
                      <div key={r.id} className="text-[11px] space-y-0.5">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{r.initiative}</div>
                        <div className="text-slate-500 text-[10px] flex justify-between">
                          <span>By {r.byWhen}</span>
                          <span className="font-mono font-bold text-amber-600">{r.expectedRoi}× ROI</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* The Ask Banner */}
                <div className="p-4 rounded-xl bg-linear-to-r from-amber-500/10 via-slate-900 to-indigo-950 text-white border-2 border-amber-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                      The Boardroom Strategic Ask
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      Requesting capital allocation of{' '}
                      <span className="text-amber-300 font-mono font-extrabold">{formatCrores(totalInvestmentINR)}</span> to
                      unlock{' '}
                      <span className="text-emerald-300 font-mono font-extrabold">
                        +{formatCrores(totalCommittedImpactINR)}
                      </span>{' '}
                      in bottom-line value.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-slate-300 block">Blended ROI Target</span>
                    <span className="text-xl font-mono font-extrabold text-amber-400">{blendedRoi}× Return</span>
                  </div>
                </div>

                {/* Paper Footer */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
                  <span>Prepared by {context.presenterName} | HRBP Capability Platform</span>
                  <span>{new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              {/* 5 Boardroom Framing Tips Panel */}
              <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200 font-bold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>💡 5 Boardroom Framing Rules for Strategic HRBPs</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50">
                    <span className="font-bold text-indigo-600 block mb-1">Rule 1</span>
                    <p className="text-slate-700 dark:text-slate-300 leading-snug">
                      Lead with the ₹ number, never the program name. CFOs listen to currency first.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50">
                    <span className="font-bold text-indigo-600 block mb-1">Rule 2</span>
                    <p className="text-slate-700 dark:text-slate-300 leading-snug">
                      Never present a metric without its baseline. "14% attrition" is meaningless without "down from 22%".
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50">
                    <span className="font-bold text-indigo-600 block mb-1">Rule 3</span>
                    <p className="text-slate-700 dark:text-slate-300 leading-snug">
                      Always pair every "Achieved" with a named business sponsor (e.g., VP of Eng or CRO).
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50">
                    <span className="font-bold text-indigo-600 block mb-1">Rule 4</span>
                    <p className="text-slate-700 dark:text-slate-300 leading-snug">
                      Bring exactly one ask. Multiple disparate budget asks dilute leadership attention.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50">
                    <span className="font-bold text-indigo-600 block mb-1">Rule 5</span>
                    <p className="text-slate-700 dark:text-slate-300 leading-snug">
                      Close with what you need, not with what you did. Finish on forward commitments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
