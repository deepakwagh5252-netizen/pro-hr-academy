import React, { useState, useMemo, useEffect } from 'react';
import {
  Briefcase,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Award,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Edit2,
  Download,
  Copy,
  Check,
  RotateCcw,
  Search,
  Filter,
  Sparkles,
  FileSpreadsheet,
  FileText,
  AlertCircle,
  HelpCircle,
  Building,
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldAlert,
  Save,
  X,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from 'recharts';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import { useCurrency } from '../lib/currency';

export type ImpactCategory =
  | 'Cost Savings'
  | 'Revenue Acceleration'
  | 'Risk Avoidance'
  | 'Capability Building'
  | 'Culture & Retention';

export type ImpactStatus = 'Delivered' | 'In Progress' | 'Pipeline';
export type VerificationLevel = 'Finance Verified' | 'BU Leader Verified' | 'Self-Verified';

export interface ImpactEntry {
  id: string;
  initiative: string;
  businessUnit: string;
  category: ImpactCategory;
  metricDelta: string;
  valueINR: number; // in Crores
  year: string;
  status: ImpactStatus;
  verification: VerificationLevel;
  notes: string;
}

const INITIAL_ENTRIES: ImpactEntry[] = [
  {
    id: 'entry-1',
    initiative: 'Engineering Regrettable Attrition Reduction Program',
    businessUnit: 'Engineering',
    category: 'Cost Savings',
    metricDelta: 'Regretted attrition 22% → 14% across 850 engineers',
    valueINR: 8.4,
    year: 'FY25',
    status: 'Delivered',
    verification: 'Finance Verified',
    notes: 'Saved replacement recruiting fees and 4-month productivity downtime for 68 senior architects. Calculated at 1.5x CTC.',
  },
  {
    id: 'entry-2',
    initiative: 'Enterprise Sales Ramp Compression Academy',
    businessUnit: 'Enterprise Sales',
    category: 'Revenue Acceleration',
    metricDelta: 'Ramp-to-first-quota compressed from 7.2 → 4.5 months for 45 reps',
    valueINR: 15.2,
    year: 'FY26',
    status: 'Delivered',
    verification: 'BU Leader Verified',
    notes: 'Accelerated 2.7 months of quota-carrying productivity per rep, unlocking ₹15.2 Cr incremental closed-won pipeline signed off by CRO.',
  },
  {
    id: 'entry-3',
    initiative: 'Frontline Manager Capability & Engagement Intervention',
    businessUnit: 'Operations & Support',
    category: 'Cost Savings',
    metricDelta: 'Bottom-quartile manager team engagement shifted from 42% → 65%',
    valueINR: 6.2,
    year: 'FY26',
    status: 'In Progress',
    verification: 'Self-Verified',
    notes: 'Eliminated 120 unplanned frontline departures and lowered overtime burnout costs across 6 fulfillment distribution hubs.',
  },
  {
    id: 'entry-4',
    initiative: 'Statutory Labour Code Compliance & Contingent Workforce Restructuring',
    businessUnit: 'Supply Chain & Manufacturing',
    category: 'Risk Avoidance',
    metricDelta: 'Standardized 450 gig & third-party agency contracts under new wage codes',
    valueINR: 4.8,
    year: 'FY25',
    status: 'Delivered',
    verification: 'Finance Verified',
    notes: 'Prevented retroactive PF liability notices and potential statutory stop-work sanctions across 3 key manufacturing clusters.',
  },
  {
    id: 'entry-5',
    initiative: 'Executive & Principal Architect Succession Pipeline',
    businessUnit: 'Product & Architecture',
    category: 'Capability Building',
    metricDelta: 'Critical role vacancy coverage increased from 25% → 78%',
    valueINR: 5.5,
    year: 'FY24',
    status: 'Delivered',
    verification: 'BU Leader Verified',
    notes: 'Avoided external search retainers (₹1.8 Cr) and prevented two 6-month product roadmap delays valued at ₹3.7 Cr.',
  },
];

const CATEGORY_COLORS: Record<ImpactCategory, string> = {
  'Cost Savings': '#10b981', // emerald
  'Revenue Acceleration': '#f59e0b', // amber
  'Risk Avoidance': '#ef4444', // rose
  'Capability Building': '#6366f1', // indigo
  'Culture & Retention': '#8b5cf6', // purple
};

const CATEGORY_BADGES: Record<ImpactCategory, string> = {
  'Cost Savings': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'Revenue Acceleration': 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
  'Risk Avoidance': 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
  'Capability Building': 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  'Culture & Retention': 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30',
};

const VERIFICATION_BADGES: Record<VerificationLevel, { badge: string; label: string; icon: string }> = {
  'Finance Verified': {
    badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40 font-semibold',
    label: 'Finance Verified (Gold Standard)',
    icon: '🏆',
  },
  'BU Leader Verified': {
    badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/40 font-semibold',
    label: 'BU Leader Verified',
    icon: '🎖️',
  },
  'Self-Verified': {
    badge: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30',
    label: 'Self-Verified (Documented)',
    icon: '📝',
  },
};

interface ImpactLedgerSectionProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const ImpactLedgerSection: React.FC<ImpactLedgerSectionProps> = ({ isOpen, onToggle }) => {
  const { currency } = useCurrency();
  const isUSD = currency === 'USD';

  // Persistence Key
  const STORAGE_KEY = 'hrbp_impact_ledger_entries';

  // State
  const [entries, setEntries] = useState<ImpactEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return INITIAL_ENTRIES;
  });

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to persist ledger entries', e);
    }
  }, [entries]);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [verificationFilter, setVerificationFilter] = useState<string>('All');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ImpactEntry | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<ImpactEntry, 'id'>>({
    initiative: '',
    businessUnit: 'Engineering',
    category: 'Cost Savings',
    metricDelta: '',
    valueINR: 1.0,
    year: 'FY26',
    status: 'Delivered',
    verification: 'Finance Verified',
    notes: '',
  });

  // Copy Feedback State
  const [copiedStatement, setCopiedStatement] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Active Explainer Accordion
  const [openExplainer, setOpenExplainer] = useState<number | null>(0);

  // Currency Converter Formatter
  const formatValue = (inrCrores: number): string => {
    if (isUSD) {
      const usdMillions = (inrCrores * 10000000) / 84 / 1000000;
      return `$${usdMillions.toFixed(2)}M`;
    }
    return `₹${inrCrores.toFixed(1)} Cr`;
  };

  // Calculations
  const deliveredEntries = useMemo(() => entries.filter((e) => e.status === 'Delivered'), [entries]);
  const totalDeliveredValue = useMemo(
    () => deliveredEntries.reduce((sum, e) => sum + e.valueINR, 0),
    [deliveredEntries]
  );

  const thisYearEntries = useMemo(
    () => entries.filter((e) => e.year === 'FY26' && e.status === 'Delivered'),
    [entries]
  );
  const thisYearValue = useMemo(
    () => thisYearEntries.reduce((sum, e) => sum + e.valueINR, 0),
    [thisYearEntries]
  );

  const verifiedEntries = useMemo(
    () => entries.filter((e) => e.verification === 'Finance Verified' || e.verification === 'BU Leader Verified'),
    [entries]
  );
  const verifiedValue = useMemo(
    () => verifiedEntries.reduce((sum, e) => sum + e.valueINR, 0),
    [verifiedEntries]
  );

  const avgValuePerProject = useMemo(() => {
    if (deliveredEntries.length === 0) return 0;
    return totalDeliveredValue / deliveredEntries.length;
  }, [deliveredEntries, totalDeliveredValue]);

  // Chart Data: By Category
  const categoryChartData = useMemo(() => {
    const categories: ImpactCategory[] = [
      'Cost Savings',
      'Revenue Acceleration',
      'Risk Avoidance',
      'Capability Building',
      'Culture & Retention',
    ];

    return categories.map((cat) => {
      const total = entries
        .filter((e) => e.category === cat)
        .reduce((sum, e) => sum + e.valueINR, 0);

      const displayVal = isUSD
        ? Number(((total * 10000000) / 84 / 1000000).toFixed(2))
        : Number(total.toFixed(1));

      return {
        name: cat,
        value: displayVal,
        rawINR: total,
        color: CATEGORY_COLORS[cat],
      };
    });
  }, [entries, isUSD]);

  // Chart Data: By Business Unit
  const buBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    entries.forEach((e) => {
      map[e.businessUnit] = (map[e.businessUnit] || 0) + e.valueINR;
    });
    return Object.entries(map).map(([bu, val]) => ({
      bu,
      valINR: val,
      display: formatValue(val),
    }));
  }, [entries, isUSD]);

  // Chart Data: By Year Compounding
  const yearTrajectory = useMemo(() => {
    const years = ['FY24', 'FY25', 'FY26'];
    let running = 0;
    return years.map((y) => {
      const yearSum = entries
        .filter((e) => e.year === y && e.status === 'Delivered')
        .reduce((sum, e) => sum + e.valueINR, 0);
      running += yearSum;
      return {
        year: y,
        yearSum: isUSD ? (yearSum * 10) / 84 : yearSum,
        cumulative: isUSD ? (running * 10) / 84 : running,
      };
    });
  }, [entries, isUSD]);

  // Filtered Entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        entry.initiative.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.businessUnit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.metricDelta.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.notes.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = categoryFilter === 'All' || entry.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || entry.status === statusFilter;
      const matchesVerif =
        verificationFilter === 'All' ||
        (verificationFilter === 'Verified Only'
          ? entry.verification !== 'Self-Verified'
          : entry.verification === verificationFilter);

      return matchesSearch && matchesCat && matchesStatus && matchesVerif;
    });
  }, [entries, searchQuery, categoryFilter, statusFilter, verificationFilter]);

  // Handle Open Create Modal
  const openCreateModal = () => {
    setEditingEntry(null);
    setFormData({
      initiative: '',
      businessUnit: 'Engineering',
      category: 'Cost Savings',
      metricDelta: '',
      valueINR: 1.0,
      year: 'FY26',
      status: 'Delivered',
      verification: 'Finance Verified',
      notes: '',
    });
    setIsModalOpen(true);
  };

  // Handle Open Edit Modal
  const openEditModal = (entry: ImpactEntry) => {
    setEditingEntry(entry);
    setFormData({
      initiative: entry.initiative,
      businessUnit: entry.businessUnit,
      category: entry.category,
      metricDelta: entry.metricDelta,
      valueINR: entry.valueINR,
      year: entry.year,
      status: entry.status,
      verification: entry.verification,
      notes: entry.notes,
    });
    setIsModalOpen(true);
  };

  // Save Form (Create or Edit)
  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.initiative.trim()) return;

    if (editingEntry) {
      setEntries((prev) =>
        prev.map((item) => (item.id === editingEntry.id ? { ...formData, id: editingEntry.id } : item))
      );
    } else {
      const newEntry: ImpactEntry = {
        ...formData,
        id: `entry-${Date.now()}`,
      };
      setEntries((prev) => [newEntry, ...prev]);
    }
    setIsModalOpen(false);
  };

  // Delete Entry
  const handleDeleteEntry = (id: string) => {
    if (window.confirm('Are you sure you want to delete this career impact ledger entry?')) {
      setEntries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Reset to Sample
  const handleResetSample = () => {
    if (window.confirm('Reset ledger to the original 5 Indian enterprise benchmark entries?')) {
      setEntries(INITIAL_ENTRIES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ENTRIES));
    }
  };

  // Auto-Generated Impact Statement (3 Paragraphs)
  const generatedImpactStatement = useMemo(() => {
    const formattedTotal = formatValue(totalDeliveredValue);
    const topBu = buBreakdown.length > 0 ? buBreakdown.sort((a, b) => b.valINR - a.valINR)[0].bu : 'Core Business Units';
    const totalCount = deliveredEntries.length;

    return `EXECUTIVE TALENT P&L STATEMENT (CAREER-TO-DATE)

Paragraph 1: Financial & Commercial Footprint
Over my career as a senior strategic Human Resources Business Partner, I have directly orchestrated and verified ${formattedTotal} in cumulative bottom-line cost protection and top-line revenue acceleration across high-scale business environments, with primary concentration across ${topBu} and associated operating divisions. By treating human capital not as an administrative cost center but as a capital allocation portfolio, I have partnered as a commercial co-pilot with P&L owners to translate talent strategy into measurable EBITDA expansion and gross margin velocity across ${totalCount} high-impact enterprise interventions.

Paragraph 2: Methodological Rigor & Delivered Levers
My delivered initiatives span three core financial levers: (1) Revenue Acceleration through systematic sales ramp compression and competency certification (e.g., accelerating AE productivity curves to unlock incremental pipeline); (2) Hard Cost Optimization by curbing regretted voluntary attrition in scarce tech and product talent clusters (delivering multi-crore savings in replacement fees and project downtime); and (3) Risk Avoidance through structured statutory governance and labor code harmonization. Crucially, over ${formatValue(verifiedValue)} of this cumulative portfolio is independently co-signed and audited by Finance and Business Unit Heads, ensuring zero reliance on vanity HR metrics.

Paragraph 3: Executive Readiness & Forward Trajectory
As an executive ready for enterprise Chief People Officer and Chief Human Resources Officer stewardship, I operate at the intersection of boardroom governance, organizational architecture, and financial fluency. I enter every business review equipped with unit economics, talent capacity models, and defensible ROI projections, ensuring that human capital investments withstand rigorous CFO scrutiny and drive sustainable shareholder value.`;
  }, [totalDeliveredValue, verifiedValue, buBreakdown, deliveredEntries, isUSD]);

  // Copy Impact Statement
  const handleCopyStatement = async () => {
    try {
      await navigator.clipboard.writeText(generatedImpactStatement);
      setCopiedStatement(true);
      setTimeout(() => setCopiedStatement(false), 2500);
    } catch {
      // Fallback
    }
  };

  // Export CSV via file-saver
  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Initiative Name',
      'Business Unit',
      'Category',
      'Metric Delta',
      'Financial Value (INR Crores)',
      'Reporting Year',
      'Status',
      'Verification Level',
      'CFO Defense Notes',
    ];

    const rows = entries.map((e) => [
      `"${e.id}"`,
      `"${e.initiative.replace(/"/g, '""')}"`,
      `"${e.businessUnit.replace(/"/g, '""')}"`,
      `"${e.category}"`,
      `"${e.metricDelta.replace(/"/g, '""')}"`,
      e.valueINR,
      `"${e.year}"`,
      `"${e.status}"`,
      `"${e.verification}"`,
      `"${e.notes.replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `HRBP_Personal_Career_Impact_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);

    setExportNotice('CSV exported successfully!');
    setTimeout(() => setExportNotice(null), 3000);
  };

  // Export PDF via jsPDF
  const handleExportPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 18;

    // Header Band
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, pageWidth, 28, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('HRBP PERSONAL CAREER IMPACT LEDGER', 14, 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(203, 213, 225); // slate-300
    doc.text('Verified Human Capital Balance Sheet & P&L Attribution Portfolio', 14, 18);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')} | Currency: ${currency}`, 14, 23);

    y = 38;

    // Summary Metric Cards Band
    doc.setFillColor(248, 250, 252);
    doc.rect(14, y, pageWidth - 28, 24, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(14, y, pageWidth - 28, 24, 'D');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('TOTAL VALUE DELIVERED', 20, y + 7);
    doc.text('CURRENT YEAR (FY26)', 70, y + 7);
    doc.text('FINANCE/BU VERIFIED', 120, y + 7);
    doc.text('PORTFOLIO COUNT', 165, y + 7);

    doc.setFontSize(13);
    doc.setTextColor(16, 185, 129); // emerald
    doc.text(formatValue(totalDeliveredValue), 20, y + 17);

    doc.setTextColor(15, 23, 42); // dark slate
    doc.text(formatValue(thisYearValue), 70, y + 17);

    doc.setTextColor(217, 119, 6); // amber
    doc.text(formatValue(verifiedValue), 120, y + 17);

    doc.setTextColor(79, 70, 229); // indigo
    doc.text(`${deliveredEntries.length} Delivered`, 165, y + 17);

    y += 34;

    // Section Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('ITEMIZED CAREER INTERVENTIONS & FINANCIAL ATTRIBUTION', 14, y);
    y += 6;

    // Table Header
    doc.setFillColor(241, 245, 249);
    doc.rect(14, y, pageWidth - 28, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text('INITIATIVE & METRIC DELTA', 16, y + 4.8);
    doc.text('BU', 90, y + 4.8);
    doc.text('CATEGORY', 114, y + 4.8);
    doc.text('VALUE', 145, y + 4.8);
    doc.text('YEAR', 164, y + 4.8);
    doc.text('VERIFICATION', 176, y + 4.8);
    y += 8;

    // Table Rows
    entries.forEach((e) => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      const splitTitle = doc.splitTextToSize(e.initiative, 70);
      doc.text(splitTitle, 16, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(e.metricDelta.substring(0, 48), 16, y + 4);

      doc.setTextColor(15, 23, 42);
      doc.text(e.businessUnit.substring(0, 14), 90, y);

      doc.setFontSize(6.5);
      doc.text(e.category, 114, y);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(16, 185, 129);
      doc.text(formatValue(e.valueINR), 145, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(e.year, 164, y);

      doc.setFontSize(6.5);
      doc.setTextColor(e.verification.includes('Finance') ? 217 : 71, e.verification.includes('Finance') ? 119 : 85, 6);
      doc.text(e.verification, 176, y);

      y += 11;
      doc.setDrawColor(241, 245, 249);
      doc.line(14, y - 2, pageWidth - 14, y - 2);
    });

    y += 6;
    if (y > 240) {
      doc.addPage();
      y = 20;
    }

    // Endorsement Sign-off Box
    doc.setFillColor(248, 250, 252);
    doc.rect(14, y, pageWidth - 28, 30, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.rect(14, y, pageWidth - 28, 30, 'D');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    doc.text('EXECUTIVE ENDORSEMENT & METHODOLOGY DEFENSE SIGN-OFF', 18, y + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text('This portfolio represents authenticated human capital value generated through structured operational interventions.', 18, y + 12);

    doc.setDrawColor(148, 163, 184);
    doc.line(20, y + 25, 75, y + 25);
    doc.line(85, y + 25, 140, y + 25);
    doc.line(145, y + 25, 190, y + 25);

    doc.setFontSize(6.5);
    doc.text('CFO / Commercial Finance Sign-off', 20, y + 28);
    doc.text('Business Unit Head / VP Endorsement', 85, y + 28);
    doc.text('HRBP Candidate Signature & Date', 145, y + 28);

    doc.save(`HRBP_Career_Impact_Ledger_${new Date().toISOString().slice(0, 10)}.pdf`);

    setExportNotice('PDF report generated and downloaded!');
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <section
      id="ledger"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
    >
      {/* Section Header Toggle */}
      <div
        onClick={onToggle}
        className="flex items-center justify-between p-5 sm:p-6 cursor-pointer bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-sm shadow-xs">
            7
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>📈</span> SECTION 7: MY IMPACT LEDGER — Your Personal Career P&L
              </h2>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" /> Career Balance Sheet
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Build your unassailable career portfolio: log, calculate, defend, and export verified financial value delivered across all your roles.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-6 sm:p-8 space-y-10">
          {/* Section Intro (200 Words) */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/20 via-slate-900/40 to-indigo-950/20 border border-emerald-500/20 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-4 h-4" />
              <span>The Executive Career Imperative: Activity vs. Financial Yield</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              The greatest failure mode of ambitious HR leaders is working tirelessly for 10 years and leaving with a CV that lists job titles and activity verbs rather than financial yield. If a CFO leaves an enterprise, their CV states: <em>&ldquo;Expanded EBITDA by 340 bps, saved $42M in tax structuring, raised $120M Series C.&rdquo;</em> When an HRBP leaves, their CV too often states: <em>&ldquo;Managed performance management cycle, led diversity committee, improved employee satisfaction.&rdquo;</em> This discrepancy caps HR compensation at a fraction of executive parity.
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              The <strong>Impact Ledger</strong> is your personal, running career balance sheet. Every talent initiative you touch possesses a quantifiable financial equivalent in cost avoided, revenue accelerated, productivity unlocked, or litigation neutralized. By logging, calculating, verifying, and defending these numbers in real time, you build an unassailable career portfolio that transforms promotions, executive headhunter calls, and CPO compensation negotiations from subjective debates into undeniable financial verdicts.
            </p>
          </div>

          {/* Toast Notification */}
          {exportNotice && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4" />
              <span>{exportNotice}</span>
            </div>
          )}

          {/* ========================================================= */}
          {/* 1. CAREER P&L DASHBOARD */}
          {/* ========================================================= */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>📊</span> 1. Career P&L Executive Dashboard
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real-time aggregation of your verified financial attribution across all career initiatives.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportPDF}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Full Ledger (PDF)</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* 4 Hero Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                  <span>Total Value Delivered</span>
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatValue(totalDeliveredValue)}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Across {deliveredEntries.length} completed projects
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                  <span>Current Year (FY26) Value</span>
                  <TrendingUp className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatValue(thisYearValue)}
                </div>
                <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                  {thisYearEntries.length} initiatives delivered in FY26
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                  <span>Finance / BU Co-Signed</span>
                  <ShieldCheck className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {formatValue(verifiedValue)}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {((verifiedValue / (totalDeliveredValue || 1)) * 100).toFixed(0)}% backed by leadership sign-off
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                  <span>Average Value / Initiative</span>
                  <Award className="w-4 h-4 text-purple-500" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatValue(avgValuePerProject)}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Benchmark for senior HRBP impact
                </div>
              </div>
            </div>

            {/* Visual Analytics: Chart + BU Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Category Breakdown Bar Chart */}
              <div className="lg:col-span-2 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Value Attribution by Strategic Category ({isUSD ? '$ Millions' : '₹ Crores'})
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Balance across revenue creation, cost optimization, and risk defense
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Live Ledger Data
                  </span>
                </div>

                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={categoryChartData}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 35, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{ fontSize: 11 }}
                        width={130}
                      />
                      <Tooltip
                        formatter={(val: any) => [
                          isUSD ? `$${val}M USD` : `₹${val} Cr`,
                          'Attributed Value',
                        ]}
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderRadius: '8px',
                          color: '#fff',
                          fontSize: '12px',
                          border: '1px solid #334155',
                        }}
                      />
                      <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* BU Distribution & Compounding Trajectory */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Business Unit Footprint
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
                    Credibility across operational divisions
                  </p>

                  <div className="space-y-2.5">
                    {buBreakdown.map((bu) => (
                      <div key={bu.bu} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                          <Building className="w-3.5 h-3.5 text-slate-400" />
                          <span className="font-medium truncate max-w-[130px]">{bu.bu}</span>
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {bu.display}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700/80">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Compounding Trajectory
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {yearTrajectory.map((y) => (
                      <div key={y.year} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <div className="text-[10px] text-slate-500">{y.year}</div>
                        <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {formatValue(y.cumulative * (isUSD ? 8.4 : 1))}
                        </div>
                        <div className="text-[9px] text-slate-400">Cumulative</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. THE CRUD IMPACT LEDGER */}
          {/* ========================================================= */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>📑</span> 2. Verified Career Balance Sheet
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Add, edit, and defend your itemized career initiatives. Verified badges indicate CFO or VP sign-off.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetSample}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center gap-1 transition-colors"
                  title="Reset sample data"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reset Defaults</span>
                </button>
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Log New Impact Entry</span>
                </button>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search by initiative, business unit, or notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-2.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Cost Savings">Cost Savings</option>
                  <option value="Revenue Acceleration">Revenue Acceleration</option>
                  <option value="Risk Avoidance">Risk Avoidance</option>
                  <option value="Capability Building">Capability Building</option>
                  <option value="Culture & Retention">Culture & Retention</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-2.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Delivered">Delivered</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Pipeline">Pipeline</option>
                </select>

                <select
                  value={verificationFilter}
                  onChange={(e) => setVerificationFilter(e.target.value)}
                  className="px-2.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="All">All Verifications</option>
                  <option value="Verified Only">Verified Only (Gold)</option>
                  <option value="Finance Verified">Finance Verified</option>
                  <option value="BU Leader Verified">BU Leader Verified</option>
                  <option value="Self-Verified">Self-Verified</option>
                </select>
              </div>
            </div>

            {/* Table of Entries */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3.5 pl-4">Initiative &amp; Metric Delta</th>
                      <th className="p-3.5">BU</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Financial Impact</th>
                      <th className="p-3.5">Year</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Verification</th>
                      <th className="p-3.5 pr-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredEntries.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-slate-400">
                          No matching impact entries found. Try clearing filters or add your first entry!
                        </td>
                      </tr>
                    ) : (
                      filteredEntries.map((entry) => {
                        const verifConfig = VERIFICATION_BADGES[entry.verification];
                        return (
                          <tr
                            key={entry.id}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="p-3.5 pl-4 max-w-xs">
                              <div className="font-bold text-slate-900 dark:text-white">
                                {entry.initiative}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                {entry.metricDelta}
                              </div>
                              {entry.notes && (
                                <div className="text-[10px] text-slate-400 dark:text-slate-500 italic mt-0.5 line-clamp-1">
                                  &ldquo;{entry.notes}&rdquo;
                                </div>
                              )}
                            </td>
                            <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              {entry.businessUnit}
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                  CATEGORY_BADGES[entry.category]
                                }`}
                              >
                                {entry.category}
                              </span>
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                                {formatValue(entry.valueINR)}
                              </span>
                            </td>
                            <td className="p-3.5 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                              {entry.year}
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                                  entry.status === 'Delivered'
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                                    : entry.status === 'In Progress'
                                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
                                }`}
                              >
                                {entry.status}
                              </span>
                            </td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] border ${verifConfig.badge}`}
                              >
                                <span>{verifConfig.icon}</span>
                                <span>{entry.verification}</span>
                              </span>
                            </td>
                            <td className="p-3.5 pr-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(entry)}
                                  className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                  title="Edit entry"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteEntry(entry.id)}
                                  className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                                  title="Delete entry"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 3. AUTO-GENERATED EXECUTIVE IMPACT STATEMENT */}
          {/* ========================================================= */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>✍️</span> 3. Board-Ready Executive Impact Statement
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dynamic 3-paragraph executive narrative generated live from your logged portfolio. Ready for your CV, LinkedIn, or executive search profiles.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyStatement}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition-colors shadow-xs"
              >
                {copiedStatement ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Statement</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative p-6 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 font-mono text-xs leading-relaxed space-y-4 shadow-inner">
              <div className="whitespace-pre-line">{generatedImpactStatement}</div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 4. REFERENCE ACCORDIONS: WHAT COUNTS & DEFENDING NUMBERS */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* What Counts as ₹ Value? */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <HelpCircle className="w-4 h-4" />
                <span>What Counts as ₹ Value? (5 Financial Categories)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                A CFO will reject vague claims. Categorize every rupee of impact into one of these 5 accepted financial buckets:
              </p>

              <div className="space-y-2">
                {[
                  {
                    title: '1. Hard Cash Savings (P&L Reduction)',
                    desc: 'Direct, auditable reductions in outgoing cash expenses: renegotiated agency recruiting fees, consolidated benefits vendors, cancelled redundant HR SaaS seats, or lowered third-party contractor spend.',
                  },
                  {
                    title: '2. Cost Avoidance (Future Expense Prevented)',
                    desc: 'Preventing an inevitable future cash outflow: retaining an architect saves 1.5x CTC in recruiting fees and onboarding downtime. Reducing overtime prevents penalty pay. Backfilled positions internally saves headhunter commissions.',
                  },
                  {
                    title: '3. Revenue Acceleration (Top-Line Growth)',
                    desc: 'Directly lifting sales or gross margin: shortening sales onboarding ramp from 7 to 4 months yields 3 extra quota-carrying months. Certified pitch training improves conversion win rates by 4.2%.',
                  },
                  {
                    title: '4. Productivity Unlocked (Capacity Recovery)',
                    desc: 'Recovering high-cost engineering or clinical hours: reducing time-in-hiring-interviews by 40% returns 3,000 engineering hours to code production. Standardizing onboarding gives 4 extra productive days per developer.',
                  },
                  {
                    title: '5. Risk Avoidance & Regulatory Defense',
                    desc: 'Eliminating statutory penalties, union disputes, or litigation settlements: full compliance with India’s 4 Labour Codes, zero-defect POSH inquiries, structured severance agreements that eliminate wrongful termination lawsuits.',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200 dark:border-slate-700/80 rounded-xl overflow-hidden bg-white dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenExplainer(openExplainer === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-3 text-left font-bold text-xs text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <span>{item.title}</span>
                      {openExplainer === idx ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>
                    {openExplainer === idx && (
                      <div className="p-3 pt-0 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                        {item.desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* How to Defend This Number (CFO Scrutiny Rules) */}
            <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <ShieldAlert className="w-4 h-4" />
                <span>How to Defend This Number (The 5 CFO Scrutiny Tests)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Before you present an impact number to the CFO, stress-test it against these five interrogation rules:
              </p>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>1. Baseline Pre-Agreement</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    Never establish the baseline after the project succeeds. Agree with Finance on the starting metric (e.g. 22% attrition) <em>before</em> initiating the intervention.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>2. Isolation of Variable</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    Always acknowledge macro tailwinds. If sales grew 30%, isolate how much was product demand vs. your ramp-time compression program. Claiming 100% destroys credibility.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>3. Conservative Cost Multipliers</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    HBR suggests turnover costs 2x to 3x salary. Always calculate your savings using <strong>1x to 1.5x CTC</strong>. When you use conservative math, the CFO defends your number for you.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>4. Co-Ownership with Business Leader</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    Never walk into the CFO’s office alone. Walk in with the VP of Engineering or Head of Sales saying: <em>&ldquo;HR partnered with us to deliver this ₹15 Cr lift.&rdquo;</em>
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>5. Cash-Flow vs. Capacity Distinction</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    Clearly separate bank balance reductions (hard vendor cuts) from unlocked human hours. A CFO respects you when you explicitly state: <em>&ldquo;₹3 Cr was cash protected; ₹5 Cr was productive capacity unlocked.&rdquo;</em>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* MODAL: ADD / EDIT IMPACT ENTRY */}
          {/* ========================================================= */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="w-full max-w-lg p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {editingEntry ? 'Edit Impact Ledger Entry' : 'Log New Career Impact Entry'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveForm} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Initiative Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sales Ramp Compression Academy"
                      value={formData.initiative}
                      onChange={(e) => setFormData({ ...formData, initiative: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Business Unit
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Engineering, Sales, Ops"
                        value={formData.businessUnit}
                        onChange={(e) => setFormData({ ...formData, businessUnit: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as ImpactCategory })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="Cost Savings">Cost Savings</option>
                        <option value="Revenue Acceleration">Revenue Acceleration</option>
                        <option value="Risk Avoidance">Risk Avoidance</option>
                        <option value="Capability Building">Capability Building</option>
                        <option value="Culture & Retention">Culture & Retention</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Metric Delta (Before → After) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramp-to-quota reduced 7.2 → 4.5 months for 45 reps"
                      value={formData.metricDelta}
                      onChange={(e) => setFormData({ ...formData, metricDelta: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        ₹ Value (Cr) *
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        required
                        value={formData.valueINR}
                        onChange={(e) => setFormData({ ...formData, valueINR: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Year
                      </label>
                      <select
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="FY26">FY26</option>
                        <option value="FY25">FY25</option>
                        <option value="FY24">FY24</option>
                        <option value="FY23">FY23</option>
                        <option value="Historical">Historical</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Status
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as ImpactStatus })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="Delivered">Delivered</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Pipeline">Pipeline</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Verification Level
                    </label>
                    <select
                      value={formData.verification}
                      onChange={(e) => setFormData({ ...formData, verification: e.target.value as VerificationLevel })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Finance Verified">🏆 Finance Verified (Signed off by CFO / Commercial Finance)</option>
                      <option value="BU Leader Verified">🎖️ BU Leader Verified (Signed off by VP / Business Unit Head)</option>
                      <option value="Self-Verified">📝 Self-Verified (Documented with internal formulas)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      CFO Defense Notes &amp; Formula
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Explain how the number was calculated and how you would defend it to the CFO..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors shadow-xs flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingEntry ? 'Update Entry' : 'Save to Ledger'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
