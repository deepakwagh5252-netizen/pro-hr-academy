import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import {
  FIVE_STEP_PROTOCOL,
  DAILY_RHYTHM,
  FIRST_YEAR_ROADMAP,
  RESUME_GUIDE_POINTS,
  SAMPLE_RESUMES,
  LINKEDIN_HEADLINES,
  LINKEDIN_ABOUT_TEMPLATE,
  LINKEDIN_FEATURED_IDEAS,
  LINKEDIN_POST_TEMPLATES,
  INCIDENT_FILES,
  BOOK_BRIEFS,
  ResumeTemplate,
  BookBrief,
} from '../data/successKitData';
import { BRAND_NAME, SUBTITLE } from '../constants/brand';
import {
  BookOpen,
  Calendar,
  FileText,
  Linkedin,
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink,
  Save,
  Search,
  Filter,
  ArrowRight,
  Clock,
  Layers,
  Award,
  ShieldAlert,
  HelpCircle,
  Lightbulb,
  FileCheck,
} from 'lucide-react';

export interface HRBPSuccessKitViewProps {
  onGoToTab?: (tab: string) => void;
  initialSubSection?: SuccessKitSubSection;
  isTestDrive?: boolean;
  onExitTestDrive?: () => void;
}

export type SuccessKitSubSection =
  | 'playbook'
  | 'career_plan'
  | 'resume_toolkit'
  | 'linkedin_builder'
  | 'incident_files'
  | 'reading_list';

export const SUB_SECTIONS = [
  { id: 'playbook' as const, label: '1. 30-Day Playbook', icon: Sparkles, badge: '5-Step & Daily Log' },
  { id: 'career_plan' as const, label: '2. Year-1 Career Plan', icon: Calendar, badge: 'Q1–Q4 Milestones' },
  { id: 'resume_toolkit' as const, label: '3. Resume Toolkit', icon: FileText, badge: 'Resume Vault' },
  { id: 'linkedin_builder' as const, label: '4. Brand Builder', icon: Linkedin, badge: 'LinkedIn Profile Builder' },
  { id: 'incident_files' as const, label: '5. Incident Log', icon: AlertTriangle, badge: '12 Field Scenarios' },
  { id: 'reading_list' as const, label: '6. Literature', icon: Bookmark, badge: '10 Book Briefs' },
];

export const HRBPSuccessKitView: React.FC<HRBPSuccessKitViewProps> = ({
  onGoToTab,
  initialSubSection,
  isTestDrive,
  onExitTestDrive,
}) => {
  const [activeSubSection, setActiveSubSection] = useState<SuccessKitSubSection>(
    initialSubSection || 'playbook'
  );

  useEffect(() => {
    if (initialSubSection) {
      setActiveSubSection(initialSubSection);
    }
  }, [initialSubSection]);

  // -------------------------------------------------------------
  // SUB-SECTION 1: DAILY LEARNING LOG STATE & STORAGE
  // -------------------------------------------------------------
  const [selectedLogDay, setSelectedLogDay] = useState<number>(1);
  const [logEntries, setLogEntries] = useState<Record<number, {
    topic: string;
    concept: string;
    workplaceExample: string;
    kpi: string;
    weeklyAction: string;
    questions: string;
    updatedAt?: string;
  }>>(() => {
    try {
      const saved = localStorage.getItem('prohr_daily_learning_logs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    // Default initial seed for Day 1
    return {
      1: {
        topic: 'Strategic Alignment & Executive Acumen',
        concept: 'Translating Corporate EBITDA Targets into Departmental Talent Capacity Planning.',
        workplaceExample: 'Our engineering leadership struggles with 45-day vacancy gaps that delay SaaS quarterly deliveries.',
        kpi: 'Revenue per Employee & Time-to-Fill for critical Principal Architect roles.',
        weeklyAction: 'Schedule a 30-minute business-only discovery meeting with the VP of Engineering.',
        questions: 'How do we get finance to share real-time department margin and billable utilization tables?',
        updatedAt: new Date().toISOString(),
      },
    };
  });

  const [logForm, setLogForm] = useState({
    topic: '',
    concept: '',
    workplaceExample: '',
    kpi: '',
    weeklyAction: '',
    questions: '',
  });

  const [savedSuccessMsg, setSavedSuccessMsg] = useState(false);

  // Sync log form when selected day changes
  useEffect(() => {
    const current = logEntries[selectedLogDay] || {
      topic: `Day ${selectedLogDay} Curriculum Topic`,
      concept: '',
      workplaceExample: '',
      kpi: '',
      weeklyAction: '',
      questions: '',
    };
    setLogForm({
      topic: current.topic,
      concept: current.concept,
      workplaceExample: current.workplaceExample,
      kpi: current.kpi,
      weeklyAction: current.weeklyAction,
      questions: current.questions,
    });
  }, [selectedLogDay, logEntries]);

  const handleSaveDayLog = () => {
    const updated = {
      ...logEntries,
      [selectedLogDay]: {
        ...logForm,
        updatedAt: new Date().toISOString(),
      },
    };
    setLogEntries(updated);
    try {
      localStorage.setItem('prohr_daily_learning_logs', JSON.stringify(updated));
      setSavedSuccessMsg(true);
      setTimeout(() => setSavedSuccessMsg(false), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  // PDF Export for All Daily Notes
  const handleExportAllNotesPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;
    const contentWidth = pageWidth - margin * 2;
    let y = 50;

    const checkPageBreak = (neededHeight: number) => {
      if (y + neededHeight > doc.internal.pageSize.getHeight() - 50) {
        doc.addPage();
        y = 50;
      }
    };

    // Header
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text(`${BRAND_NAME} — Daily Learning Log Compendium`, margin, 25);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(203, 213, 225);
    doc.text(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), pageWidth - margin - 100, 25);

    y = 65;

    const daysRecorded = Object.keys(logEntries)
      .map(Number)
      .sort((a, b) => a - b);

    if (daysRecorded.length === 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(71, 85, 105);
      doc.text('No learning log entries recorded yet.', margin, y);
      doc.save('PROHR_Daily_Learning_Logs.pdf');
      return;
    }

    daysRecorded.forEach((dayNum) => {
      const entry = logEntries[dayNum];
      checkPageBreak(120);

      // Day Header Box
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(margin, y, contentWidth, 24, 4, 4, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(`DAY ${dayNum}: ${entry.topic || 'Curriculum Reflection'}`, margin + 10, y + 16);
      y += 34;

      const fields = [
        { label: 'Key Concept Learned', val: entry.concept },
        { label: 'Real Workplace Example', val: entry.workplaceExample },
        { label: 'KPI to Track', val: entry.kpi },
        { label: 'Tactical Action for This Week', val: entry.weeklyAction },
        { label: 'Questions Still Open', val: entry.questions },
      ];

      fields.forEach((f) => {
        if (!f.val) return;
        checkPageBreak(40);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(79, 70, 229); // indigo
        doc.text(`• ${f.label}:`, margin + 10, y);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        const splitText = doc.splitTextToSize(f.val, contentWidth - 30);
        doc.text(splitText, margin + 20, y + 12);
        y += 16 + splitText.length * 10;
      });

      y += 12;
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, y, pageWidth - margin, y);
      y += 16;
    });

    doc.save('PROHR_Daily_Learning_Logs.pdf');
  };

  // -------------------------------------------------------------
  // SUB-SECTION 2: YEAR-1 PLAN PDF EXPORT
  // -------------------------------------------------------------
  const handleExportYear1PlanPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;
    const contentWidth = pageWidth - margin * 2;
    let y = 45;

    // Brand Banner
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text(`${BRAND_NAME} — First-Year HRBP Executive Roadmap`, margin, 28);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(245, 158, 11); // Amber
    doc.text('EXECUTIVE PLAYBOOK', pageWidth - margin - 120, 28);

    y = 70;

    FIRST_YEAR_ROADMAP.forEach((qp) => {
      if (y + 160 > doc.internal.pageSize.getHeight() - 40) {
        doc.addPage();
        y = 50;
      }

      // Quarter Header Box
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, 32, 4, 4, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text(`${qp.quarter} (${qp.months}): ${qp.title}`, margin + 12, y + 16);

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(qp.subtitle, margin + 12, y + 27);
      y += 42;

      // Key Initiatives
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(67, 56, 202); // indigo-700
      doc.text('Key Strategic Initiatives:', margin + 12, y);
      y += 12;

      qp.keyInitiatives.forEach((init) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        const split = doc.splitTextToSize(`• ${init}`, contentWidth - 30);
        doc.text(split, margin + 20, y);
        y += split.length * 10 + 3;
      });

      // Metrics & Stakeholder
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`Target Metrics: ${qp.metricsToTrack.join(' | ')}`, margin + 12, y);
      y += 14;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      const splitStk = doc.splitTextToSize(`Stakeholder Cadence: ${qp.stakeholderAction}`, contentWidth - 24);
      doc.text(splitStk, margin + 12, y);
      y += splitStk.length * 10 + 16;
    });

    doc.save('PROHR_First_Year_HRBP_Career_Plan.pdf');
  };

  // -------------------------------------------------------------
  // SUB-SECTION 3: RESUME TOOLKIT PDF EXPORT
  // -------------------------------------------------------------
  const [selectedResumeLevel, setSelectedResumeLevel] = useState<string>('mid-level-hrbp');
  const [copiedResumeId, setCopiedResumeId] = useState<string | null>(null);

  const handleDownloadSingleResumePdf = (resume: ResumeTemplate) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;
    const contentWidth = pageWidth - margin * 2;
    let y = 45;

    // Header Accent
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 5, 'F');

    // Candidate Name / Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(`[CANDIDATE NAME] | ${resume.targetRole.toUpperCase()}`, margin, y);
    y += 18;

    // Headline
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(79, 70, 229);
    const splitHeadline = doc.splitTextToSize(resume.headline, contentWidth);
    doc.text(splitHeadline, margin, y);
    y += splitHeadline.length * 11 + 6;

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;

    // Executive Summary
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text('EXECUTIVE COMMERCIAL SUMMARY', margin, y);
    y += 12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    const splitSummary = doc.splitTextToSize(resume.summary, contentWidth);
    doc.text(splitSummary, margin, y);
    y += splitSummary.length * 10 + 12;

    // Core Competencies
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text('CORE STRATEGIC COMPETENCIES', margin, y);
    y += 12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(resume.competencies.join('  •  '), margin, y);
    y += 16;

    // Experience
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text('PROFESSIONAL HRBP EXPERIENCE', margin, y);
    y += 14;

    resume.experience.forEach((exp) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(exp.role, margin, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`${exp.company}  |  ${exp.duration}`, pageWidth - margin, y, { align: 'right' });
      y += 12;

      exp.bullets.forEach((b) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        const splitB = doc.splitTextToSize(`• ${b}`, contentWidth - 10);
        doc.text(splitB, margin + 10, y);
        y += splitB.length * 10 + 2;
      });
      y += 8;
    });

    // Education & Certifications
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text('ACADEMIC & PROFESSIONAL CREDENTIALS', margin, y);
    y += 12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(`Education: ${resume.education}`, margin, y);
    y += 11;
    doc.text(`Certifications: ${resume.certifications.join('  |  ')}`, margin, y);

    doc.save(`PROHR_Resume_Template_${resume.id}.pdf`);
  };

  const handleDownloadAll3Resumes = () => {
    SAMPLE_RESUMES.forEach((r, idx) => {
      setTimeout(() => {
        handleDownloadSingleResumePdf(r);
      }, idx * 400);
    });
  };

  const handleCopyResumeText = (resume: ResumeTemplate) => {
    let t = `${resume.targetRole.toUpperCase()}\n`;
    t += `${resume.headline}\n\n`;
    t += `EXECUTIVE SUMMARY:\n${resume.summary}\n\n`;
    t += `CORE COMPETENCIES:\n${resume.competencies.join(', ')}\n\n`;
    t += `EXPERIENCE:\n`;
    resume.experience.forEach((e) => {
      t += `${e.role} - ${e.company} (${e.duration})\n`;
      e.bullets.forEach((b) => {
        t += `  • ${b}\n`;
      });
      t += `\n`;
    });
    t += `EDUCATION:\n${resume.education}\n`;
    t += `CERTIFICATIONS:\n${resume.certifications.join(', ')}\n`;

    navigator.clipboard.writeText(t);
    setCopiedResumeId(resume.id);
    setTimeout(() => setCopiedResumeId(null), 2500);
  };

  // -------------------------------------------------------------
  // SUB-SECTION 4: LINKEDIN PROFILE CHECKLIST PDF
  // -------------------------------------------------------------
  const [copiedAboutNarrative, setCopiedAboutNarrative] = useState(false);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const handleDownloadLinkedInChecklistPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;
    const contentWidth = pageWidth - margin * 2;
    let y = 45;

    // Header
    doc.setFillColor(10, 102, 194); // LinkedIn Blue
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text(`${BRAND_NAME} — LinkedIn Executive Profile Checklist for HRBPs`, margin, 28);

    y = 70;

    // Section 1: Headline
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('1. HEADLINE FORMULA (NO GENERIC "HRBP")', margin, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const hFormula =
      'Formula: [Title] | Driving [X]% Attrition Reduction / ₹[X] Cost Savings / [X] Strategic Projects Led';
    doc.text(hFormula, margin + 10, y);
    y += 12;
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text('Example: "HRBP | Reduced Tech Attrition by 14% | ₹1.8 Cr Cost Impact | Talent Strategy & 9-Box Calibration"', margin + 10, y);
    y += 20;

    // Section 2: About Narrative Structure
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('2. 3-PARAGRAPH ABOUT SECTION ARCHITECTURE', margin, y);
    y += 14;

    const aboutRules = [
      'Paragraph 1 (The Hook): State who you help (e.g. Engineering & Product Leaders) and your philosophy (HR as a financial & operational lever, not a policy cop).',
      'Paragraph 2 (The Quantified Impact): 4 bullet points with hard ₹, headcount scale, or % metrics (Retention, Org Design, Calibration, Compliance).',
      'Paragraph 3 (Forward Outlook): What you are currently researching/scaling (e.g. AI-first workforce planning, executive remuneration).',
    ];
    aboutRules.forEach((rule) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      const s = doc.splitTextToSize(`• ${rule}`, contentWidth - 20);
      doc.text(s, margin + 10, y);
      y += s.length * 10 + 4;
    });
    y += 12;

    // Section 3: 5 Pinned Items
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('3. FEATURED SECTION: 5 HIGH-IMPACT ARTIFACTS TO PIN', margin, y);
    y += 14;

    LINKEDIN_FEATURED_IDEAS.forEach((feat, idx) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(10, 102, 194);
      doc.text(`[${idx + 1}] ${feat.title}:`, margin + 10, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const splitDesc = doc.splitTextToSize(feat.description, contentWidth - 160);
      doc.text(splitDesc, margin + 150, y);
      y += splitDesc.length * 9.5 + 4;
    });
    y += 12;

    // Section 4: Post Frameworks
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('4. POST ARCHITECTURE: "PROBLEM → WHAT I DID → RESULT → LESSON"', margin, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    const postGuide = [
      'Hook the reader by busting a common HR myth (e.g. "Employees don\'t quit over salary").',
      'Share the mathematical diagnosis: compa-ratio analysis or departure clustering.',
      'Detail the tactical business intervention: coaching, skip-levels, or policy restructuring.',
      'Conclude with the bottom-line delta: attrition saved, budget preserved, or velocity gained.',
    ];
    postGuide.forEach((pg) => {
      const s = doc.splitTextToSize(`• ${pg}`, contentWidth - 20);
      doc.text(s, margin + 10, y);
      y += s.length * 9.5 + 3;
    });

    doc.save('PROHR_LinkedIn_Profile_Checklist.pdf');
  };

  // -------------------------------------------------------------
  // SUB-SECTION 5: REAL HRBP INCIDENT FILES (SEARCH & FILTER)
  // -------------------------------------------------------------
  const [incidentSearch, setIncidentSearch] = useState('');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>('all');
  const [expandedIncidentId, setExpandedIncidentId] = useState<number | null>(null);

  const filteredIncidents = INCIDENT_FILES.filter((inc) => {
    const matchesSearch =
      incidentSearch === '' ||
      inc.title.toLowerCase().includes(incidentSearch.toLowerCase()) ||
      inc.incident.toLowerCase().includes(incidentSearch.toLowerCase()) ||
      inc.category.toLowerCase().includes(incidentSearch.toLowerCase());
    const matchesRisk =
      selectedRiskFilter === 'all' || inc.riskLevel.toLowerCase() === selectedRiskFilter.toLowerCase();
    return matchesSearch && matchesRisk;
  });

  // -------------------------------------------------------------
  // SUB-SECTION 6: BOOK BRIEFS EXPANSION & FULL COMPENDIUM PDF
  // -------------------------------------------------------------
  const [expandedBookId, setExpandedBookId] = useState<number | null>(null);
  const [bookSearch, setBookSearch] = useState('');

  const filteredBooks = BOOK_BRIEFS.filter((b) => {
    const q = bookSearch.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
  });

  const handleDownloadAll10BookBriefsPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 40;
    const contentWidth = pageWidth - margin * 2;
    let y = 45;

    const checkBreak = (needed: number) => {
      if (y + needed > pageHeight - 40) {
        doc.addPage();
        y = 50;
      }
    };

    // Header Cover Banner
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text(`${BRAND_NAME} — The Executive HRBP Reading Compendium (10 Briefs)`, margin, 28);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(245, 158, 11);
    doc.text('BOARDROOM LITERATURE', pageWidth - margin - 140, 28);

    y = 70;

    BOOK_BRIEFS.forEach((book, bIdx) => {
      checkBreak(160);

      // Book Box Header
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, 34, 4, 4, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(`${bIdx + 1}. "${book.title}" (${book.year})`, margin + 12, y + 16);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`By ${book.author}  |  Category: ${book.category}`, margin + 12, y + 27);
      y += 44;

      // Core Thesis
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(67, 56, 202); // indigo-700
      doc.text('Core Thesis:', margin + 12, y);
      y += 12;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      const splitThesis = doc.splitTextToSize(book.coreThesis, contentWidth - 24);
      doc.text(splitThesis, margin + 12, y);
      y += splitThesis.length * 10 + 6;

      // Key Takeaways
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text('Key Takeaways:', margin + 12, y);
      y += 12;

      book.keyTakeaways.forEach((k) => {
        checkBreak(25);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        const splitK = doc.splitTextToSize(`• ${k}`, contentWidth - 30);
        doc.text(splitK, margin + 20, y);
        y += splitK.length * 9.5 + 3;
      });
      y += 4;

      // How an HRBP Uses This
      checkBreak(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(180, 83, 9); // amber-700
      doc.text('How an HRBP Uses This:', margin + 12, y);
      y += 12;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const splitAction = doc.splitTextToSize(book.howHRBPUsesThis, contentWidth - 24);
      doc.text(splitAction, margin + 12, y);
      y += splitAction.length * 9.5 + 16;

      doc.setDrawColor(241, 245, 249);
      doc.line(margin, y, pageWidth - margin, y);
      y += 12;
    });

    doc.save('PROHR_10_HRBP_Book_Briefs_Compendium.pdf');
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Test Drive Banner if in Evaluator Mode */}
      {isTestDrive && (
        <div className="rounded-xl p-4 bg-gradient-to-r from-amber-500/15 via-indigo-500/15 to-amber-500/15 border border-amber-500/30 dark:border-amber-400/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-amber-500/20 text-amber-500 shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                ⚡ Interactive Evaluator Test-Drive Active
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                You have full interactive access to all 6 toolkits, including <strong>Brand Builder</strong>, <strong>Incident Log</strong>, and <strong>Literature</strong> with live generators and PDF downloads.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {onExitTestDrive && (
              <button
                type="button"
                onClick={onExitTestDrive}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                ← Back to Vault Overview
              </button>
            )}
            {onGoToTab && (
              <button
                type="button"
                onClick={() => onGoToTab('fees')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-xs cursor-pointer"
              >
                Enroll &middot; See Fees
              </button>
            )}
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 shadow-xl overflow-hidden">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Executive Career Accelerant &middot; Premium Toolkit</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              🎁 HRBP Success Kit
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your field-tested operating system to transition from transactional HR tasks to high-influence Business Partnering.
              Includes 6 comprehensive executive toolkits with one-click PDF generators.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs font-mono font-bold text-amber-400">
              6 Integrated Modules Active
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Sub-Navigation Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max pb-2">
          {SUB_SECTIONS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubSection(tab.id as SuccessKitSubSection)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-normal ${
                    isActive ? 'bg-indigo-700/60 text-indigo-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. THE 30-DAY SUCCESS PLAYBOOK */}
      {/* ========================================================================= */}
      {activeSubSection === 'playbook' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>The 30-Day Success Playbook</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                The 5-step problem protocol, your daily learning rhythm, and persistent learning logs.
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportAllNotesPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export All My Notes as PDF</span>
            </button>
          </div>

          {/* 1.1 The 5-Step Protocol */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                <span>How to Tackle Any HRBP Issue &mdash; The 5-Step Protocol</span>
              </h3>
              <span className="text-xs font-semibold text-slate-500">Universal Decision Matrix</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {FIVE_STEP_PROTOCOL.map((step) => (
                <div
                  key={step.stepNumber}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-indigo-400 dark:hover:border-indigo-600 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 font-extrabold text-xs flex items-center justify-center">
                        0{step.stepNumber}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Step {step.stepNumber}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {step.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {step.explanation}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Real-Life Example:
                    </span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800 leading-snug">
                      &ldquo;{step.example}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1.2 Your Daily Rhythm */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>How to Use These 30 Days &mdash; Your Daily Rhythm</span>
              </h3>
              <span className="text-xs text-slate-500">Peak Performance Framework</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {DAILY_RHYTHM.map((slot, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${slot.badgeColor}`}>
                        {slot.duration}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{slot.timeBlock}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{slot.label}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {slot.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-indigo-700 dark:text-indigo-300 font-medium">
                    <strong className="text-slate-800 dark:text-slate-200">Deliverable:</strong> {slot.deliverable}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1.3 Daily Learning Log Template */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-emerald-600" />
                  <span>Daily Learning Log &mdash; Personal Synthesis</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Fill in your daily takeaway, workplace example, and KPI. Data is persisted to your browser and can be exported as a consolidated PDF.
                </p>
              </div>

              {/* Day Selector Pill Chips */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Select Day:</span>
                <select
                  value={selectedLogDay}
                  onChange={(e) => setSelectedLogDay(Number(e.target.value))}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-white"
                >
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      Day {d} {logEntries[d]?.topic ? `· ${logEntries[d].topic.substring(0, 22)}...` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Fillable Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Day {selectedLogDay} Topic / Module Title
                </label>
                <input
                  type="text"
                  value={logForm.topic}
                  onChange={(e) => setLogForm({ ...logForm, topic: e.target.value })}
                  placeholder="e.g. Day 8: Compa-Ratio & Market Salary Band Benchmarking"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Key Concept Learned Today
                </label>
                <textarea
                  rows={3}
                  value={logForm.concept}
                  onChange={(e) => setLogForm({ ...logForm, concept: e.target.value })}
                  placeholder="What is the foundational commercial or human capital framework introduced today?"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Real Example From My Workplace / Industry
                </label>
                <textarea
                  rows={3}
                  value={logForm.workplaceExample}
                  onChange={(e) => setLogForm({ ...logForm, workplaceExample: e.target.value })}
                  placeholder="Where have I seen this issue or opportunity in my assigned unit or prior projects?"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  One KPI I Want to Track
                </label>
                <input
                  type="text"
                  value={logForm.kpi}
                  onChange={(e) => setLogForm({ ...logForm, kpi: e.target.value })}
                  placeholder="e.g. Voluntary Attrition %, Compa-Ratio Parity, Cost-Per-Hire (₹)"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  One Tactical Action I'll Try This Week
                </label>
                <input
                  type="text"
                  value={logForm.weeklyAction}
                  onChange={(e) => setLogForm({ ...logForm, weeklyAction: e.target.value })}
                  placeholder="e.g. Run compa-ratios for the 15 lowest-tenured developers."
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Questions I Still Have &middot; Open Dilemmas
                </label>
                <input
                  type="text"
                  value={logForm.questions}
                  onChange={(e) => setLogForm({ ...logForm, questions: e.target.value })}
                  placeholder="e.g. How to legally manage severance if an employee refuses the revised notice pay terms?"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs text-slate-500">
                {savedSuccessMsg ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Saved Day {selectedLogDay} note successfully to browser storage!</span>
                  </span>
                ) : (
                  <span>
                    Logged days saved: <strong>{Object.keys(logEntries).length} of 30 Days</strong>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveDayLog}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Day {selectedLogDay} Entry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. YOUR FIRST-YEAR HRBP CAREER PLAN */}
      {/* ========================================================================= */}
      {activeSubSection === 'career_plan' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <span>Your First-Year HRBP Career Plan</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                4-quarter operational roadmap from commercial foundation to board-level promotion case.
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportYear1PlanPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download My Year-1 Plan as PDF</span>
            </button>
          </div>

          {/* Timeline Cards */}
          <div className="space-y-6">
            {FIRST_YEAR_ROADMAP.map((qp, idx) => (
              <div
                key={qp.quarter}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xs relative overflow-hidden space-y-5"
              >
                {/* Top Badge & Quarter Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                      {qp.quarter}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                          {qp.title}
                        </h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {qp.months}
                        </span>
                      </div>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                        {qp.subtitle}
                      </p>
                    </div>
                  </div>

                  {qp.courseFeatureLink && (
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                        <Sparkles className="w-3 h-3" />
                        <span>Link: {qp.courseFeatureLink.label}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Key Initiatives List */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Quarterly Action Items &amp; Deliverables:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {qp.keyInitiatives.map((init, iIdx) => (
                      <div
                        key={iIdx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {init}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Metrics & Stakeholder Box */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Metrics to Track:
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                      {qp.metricsToTrack.map((m, mIdx) => (
                        <li key={mIdx} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Stakeholder Cadence:
                    </span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 italic bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40 p-2.5 rounded-lg leading-relaxed">
                      {qp.stakeholderAction}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. PROFESSIONAL RESUME TOOLKIT */}
      {/* ========================================================================= */}
      {activeSubSection === 'resume_toolkit' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <span>Professional Resume Toolkit for HRBPs</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Executive writing formulas, quantified achievement structures, and 3 full one-page sample resumes.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadAll3Resumes}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume Templates (All 3 Levels)</span>
            </button>
          </div>

          {/* Guide Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>How to Build an HRBP Resume &mdash; The High-Impact Framework</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Formulas */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Headline Formula:
                  </span>
                  <p className="font-mono text-xs font-bold text-indigo-950 dark:text-indigo-200">
                    {RESUME_GUIDE_POINTS.headlineFormula}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {RESUME_GUIDE_POINTS.headlineFormulaTips}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Achievement Bullet Formula:
                  </span>
                  <p className="font-mono text-xs font-bold text-amber-950 dark:text-amber-200">
                    {RESUME_GUIDE_POINTS.bulletFormula}
                  </p>
                </div>

                {/* 3 Real Examples */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    3 Real Quantified Bullet Examples:
                  </span>
                  {RESUME_GUIDE_POINTS.bulletExamples.map((ex, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <strong className="text-indigo-600 dark:text-indigo-400">[{ex.verb}]:</strong> {ex.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Competencies & Formatting Rules */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Core HRBP Competencies to Feature:
                  </span>
                  <div className="space-y-2">
                    {RESUME_GUIDE_POINTS.competencies.map((c, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-xs"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">{c.name}: </span>
                        <span className="text-slate-600 dark:text-slate-400">{c.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    Formatting &amp; Governance Rules:
                  </span>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-disc pl-4">
                    {RESUME_GUIDE_POINTS.formattingRules.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Full Sample Resumes (Tabs & Display) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>3 Full Sample Resumes &mdash; Interactive Cards</span>
              </h3>

              {/* Level Selector */}
              <div className="flex items-center gap-1.5">
                {SAMPLE_RESUMES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedResumeLevel(r.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedResumeLevel === r.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {r.level} ({r.experienceRange})
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Resume View */}
            {(() => {
              const res = SAMPLE_RESUMES.find((r) => r.id === selectedResumeLevel) || SAMPLE_RESUMES[0];
              const isCopied = copiedResumeId === res.id;

              return (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
                  {/* Top Header of Resume Card */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          {res.level} &middot; {res.experienceRange}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                        {res.targetRole}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 font-mono">{res.headline}</p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => handleCopyResumeText(res)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'Copied Full Text!' : 'Copy Text'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadSingleResumePdf(res)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download 1-Page PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Executive Summary:
                    </span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {res.summary}
                    </p>
                  </div>

                  {/* Competencies */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Core Competencies:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {res.competencies.map((c, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Professional Experience &amp; Quantified Achievements:
                    </span>
                    <div className="space-y-4">
                      {res.experience.map((exp, eIdx) => (
                        <div
                          key={eIdx}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 space-y-2.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                              {exp.role} &middot; <span className="text-indigo-600 dark:text-indigo-400">{exp.company}</span>
                            </h5>
                            <span className="text-[11px] text-slate-500 font-mono">
                              {exp.duration}
                            </span>
                          </div>

                          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                            {exp.bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Credentials */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                    <div>
                      <strong>Education:</strong> {res.education}
                    </div>
                    <div>
                      <strong>Certifications:</strong> {res.certifications.join(', ')}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. LINKEDIN PROFILE BUILDER FOR HRBPS */}
      {/* ========================================================================= */}
      {activeSubSection === 'linkedin_builder' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Linkedin className="w-5 h-5 text-blue-600" />
                <span>LinkedIn Profile Builder for HRBPs</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Headline formulas, narrative About templates, featured artifacts, and organic post blueprints.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadLinkedInChecklistPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download LinkedIn Profile Checklist (PDF)</span>
            </button>
          </div>

          {/* 4.1 Headline Formulas */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>Headline Formulas by Career Stage</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {LINKEDIN_HEADLINES.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {h.stage}
                    </span>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Formula:</span>
                      <p className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2 rounded border border-slate-100 dark:border-slate-800">
                        {h.formula}
                      </p>
                    </div>

                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sample:</span>
                      <p className="text-xs font-medium text-slate-900 dark:text-white italic">
                        &ldquo;{h.example}&rdquo;
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <strong>Best for:</strong> {h.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4.2 About Section Narrative Template */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  About Section &mdash; 3-Paragraph Narrative Template
                </h3>
                <p className="text-xs text-slate-500">
                  Who I am &middot; What I have achieved with numbers &middot; What I am focused on next.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(LINKEDIN_ABOUT_TEMPLATE.fullExample);
                  setCopiedAboutNarrative(true);
                  setTimeout(() => setCopiedAboutNarrative(false), 2500);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer self-start sm:self-auto"
              >
                {copiedAboutNarrative ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAboutNarrative ? 'Copied Written Sample!' : 'Copy Full Written Sample'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fill-in-the-blank template */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Fill-In-The-Blank Blueprint:
                </span>
                <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                  {LINKEDIN_ABOUT_TEMPLATE.template}
                </pre>
              </div>

              {/* Fully written example */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Fully Written Executive Example:
                </span>
                <div className="text-xs text-slate-700 dark:text-slate-300 bg-emerald-50/30 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200/50 dark:border-emerald-900/40 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                  {LINKEDIN_ABOUT_TEMPLATE.fullExample}
                </div>
              </div>
            </div>
          </div>

          {/* 4.3 Featured Section Ideas */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>Featured Section &mdash; 5 Things an HRBP Should Pin</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {LINKEDIN_FEATURED_IDEAS.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-xs space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      {feat.badge}
                    </span>
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white pt-1">
                      {feat.title}
                    </h5>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4.4 How to Write LinkedIn Posts That Build Your Brand */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>3 Post Blueprints &middot; Problem &rarr; What I Did &rarr; Result &rarr; Lesson</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {LINKEDIN_POST_TEMPLATES.map((post) => {
                const isCopied = copiedPostId === post.id;
                return (
                  <div
                    key={post.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          Template Architecture
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(post.fullSample);
                            setCopiedPostId(post.id);
                            setTimeout(() => setCopiedPostId(null), 2500);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                        </button>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{post.name}</h4>
                      <p className="text-[11px] font-mono text-slate-500 bg-slate-50 dark:bg-slate-800 p-2 rounded">
                        {post.structure}
                      </p>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Written Sample:
                        </span>
                        <pre className="text-[11px] font-sans text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-200 dark:border-slate-800 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                          {post.fullSample}
                        </pre>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. REAL HRBP INCIDENT FILES (12 INCIDENTS) */}
      {/* ========================================================================= */}
      {activeSubSection === 'incident_files' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>Real HRBP Incident Files (12 On-The-Ground Cases)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Field reports from live corporate trenches &mdash; what happened, how the HRBP navigated it, and the golden takeaway.
              </p>
            </div>

            {/* Filter / Search Bar */}
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <div className="relative w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Search 12 incidents..."
                  value={incidentSearch}
                  onChange={(e) => setIncidentSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-indigo-600"
                />
              </div>

              <select
                value={selectedRiskFilter}
                onChange={(e) => setSelectedRiskFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-white"
              >
                <option value="all">All Risk Levels</option>
                <option value="critical">Critical Risk</option>
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
              </select>
            </div>
          </div>

          {/* 12 Incident Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredIncidents.map((inc) => {
              const isExpanded = expandedIncidentId === inc.id;
              const riskBadgeColor =
                inc.riskLevel === 'Critical'
                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                  : inc.riskLevel === 'High'
                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                  : 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800';

              return (
                <div
                  key={inc.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Card Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        Incident #{inc.id}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {inc.category}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${riskBadgeColor}`}>
                          {inc.riskLevel}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {inc.title}
                    </h3>

                    {/* Incident & Resolution */}
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-1">
                        <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1 text-[11px]">
                          <span>🚨 The Incident</span>
                        </span>
                        <p className="text-slate-600 dark:text-slate-300">{inc.incident}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-1">
                        <span className="font-bold text-indigo-950 dark:text-indigo-200 flex items-center gap-1 text-[11px]">
                          <span>🎯 How the HRBP Handled It</span>
                        </span>
                        <p className="text-slate-700 dark:text-slate-300">{inc.howHandled}</p>
                      </div>
                    </div>
                  </div>

                  {/* Golden Lesson Takeaway */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-start gap-2 text-xs">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-slate-800 dark:text-slate-200 font-semibold italic leading-snug">
                      &ldquo;{inc.lesson}&rdquo;
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. THE HRBP READING LIST (10 BOOK BRIEFS) */}
      {/* ========================================================================= */}
      {activeSubSection === 'reading_list' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-indigo-600" />
                <span>The HRBP Reading List (10 Executive Book Briefs)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Original 1–2 page executive briefs: Core Thesis &rarr; Key Takeaways &rarr; How an HRBP Uses This.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadAll10BookBriefsPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Full Reading List (All 10 Briefs) as PDF</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Filter 10 books by title, author, or discipline..."
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-indigo-600"
            />
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredBooks.map((book) => {
              const isExpanded = expandedBookId === book.id;

              return (
                <div
                  key={book.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {book.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400 font-bold">{book.year}</span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        &ldquo;{book.title}&rdquo;
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">By {book.author}</p>
                    </div>

                    {/* Core Thesis Preview */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white block text-[11px] mb-1">
                        Core Thesis:
                      </strong>
                      <p>{book.coreThesis}</p>
                    </div>

                    {/* Expanded Detail */}
                    {isExpanded && (
                      <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800 animate-fadeIn text-xs">
                        {/* Key Takeaways */}
                        <div className="space-y-2">
                          <span className="font-bold text-slate-900 dark:text-white text-xs block">
                            Key Takeaways &amp; Principles:
                          </span>
                          <ul className="space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                            {book.keyTakeaways.map((k, i) => (
                              <li key={i}>{k}</li>
                            ))}
                          </ul>
                        </div>

                        {/* How an HRBP Uses This */}
                        <div className="p-3.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 space-y-1">
                          <span className="font-bold text-amber-950 dark:text-amber-200 text-xs flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            <span>How an HRBP Uses This (Action Blueprint):</span>
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {book.howHRBPUsesThis}
                          </p>
                        </div>

                        {book.quote && (
                          <p className="text-xs italic text-slate-500 text-center pt-1 font-serif">
                            {book.quote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Toggle Button */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setExpandedBookId(isExpanded ? null : book.id)}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Collapse Brief' : 'Expand Full 1-Page Brief'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    <span className="text-[11px] text-slate-400">Brief #{book.id} of 10</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
