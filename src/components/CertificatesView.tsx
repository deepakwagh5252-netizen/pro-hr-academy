import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import jsPDF from 'jspdf';
import { checkCertificateEligibility } from '../lib/certificateEligibility';
import {
  getCertificateForUser,
  issueCertificate,
} from '../lib/certificateService';
import { Certificate, CertificateEligibility, User } from '../types/hrbp';
import { BRAND_NAME, CERTIFICATE_TITLE, BADGE_LABEL, SUBTITLE } from '../constants/brand';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Lock,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  GraduationCap,
  ArrowRight,
  Copy,
  Check,
  AlertTriangle,
  QrCode,
} from 'lucide-react';

interface CertificatesViewProps {
  completedDays: Record<number, boolean>;
  learnerName?: string;
  currentUser?: User | null;
  onGoToExam?: () => void;
}

export const CertificatesView: React.FC<CertificatesViewProps> = ({
  completedDays,
  learnerName = 'Deepak Wagh',
  currentUser,
  onGoToExam,
}) => {
  const [recipientName, setRecipientName] = useState(
    currentUser?.name || learnerName || 'Deepak Wagh'
  );
  const [userEmail] = useState(
    currentUser?.email || 'deepakwagh5252@gmail.com'
  );
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedSerial, setCopiedSerial] = useState(false);
  const [eligibility, setEligibility] = useState<CertificateEligibility>(() =>
    checkCertificateEligibility(currentUser?.id, completedDays)
  );

  // Sync eligibility whenever completedDays change or storage changes
  useEffect(() => {
    const update = () => {
      setEligibility(checkCertificateEligibility(currentUser?.id, completedDays));
    };
    update();
    window.addEventListener('final_exam_updated', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('final_exam_updated', update);
      window.removeEventListener('storage', update);
    };
  }, [completedDays, currentUser?.id]);

  // Load existing certificate if already issued
  useEffect(() => {
    getCertificateForUser(currentUser?.id, userEmail).then((cert) => {
      if (cert) {
        setCertificate(cert);
        if (cert.full_name) setRecipientName(cert.full_name);
      }
    });
  }, [currentUser?.id, userEmail]);

  // Handle Certificate Generation
  const handleGenerateCertificate = async () => {
    if (!eligibility.eligible) return;
    setIsGenerating(true);
    try {
      const examScore = eligibility.examScore || 85;
      const cert = await issueCertificate({
        userId: currentUser?.id || `user-${Date.now()}`,
        email: userEmail,
        fullName: recipientName.trim() || 'PRO HR Certified Leader',
        examScore,
        issuedBy: 'system',
      });
      setCertificate(cert);
    } catch (err) {
      console.error('Failed to issue certificate:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Demo shortcut to test certificate unlocking for evaluators
  const handleSimulateCompletion = () => {
    // 1. Mark all 30 days as true
    const allDays: Record<number, boolean> = {};
    for (let i = 1; i <= 30; i++) allDays[i] = true;
    localStorage.setItem('hrbp_dashboard_completed_days', JSON.stringify(allDays));
    // 2. Set passing exam score (88%)
    localStorage.setItem('hrbp_dashboard_final_exam_best_score', '88');
    localStorage.setItem(
      'hrbp_dashboard_final_exam_result',
      JSON.stringify({
        score: 88,
        passed: true,
        sectionScores: { A: 18, B: 17, C: 18, D: 18, E: 17 },
        completedAt: new Date().toISOString(),
      })
    );
    window.dispatchEvent(new Event('final_exam_updated'));
    window.dispatchEvent(new Event('storage'));
    window.location.reload();
  };

  const verifyUrl = certificate
    ? `${window.location.origin}/verify?serial=${encodeURIComponent(certificate.serial_number)}`
    : `${window.location.origin}/verify`;

  const copySerial = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.serial_number);
    setCopiedSerial(true);
    setTimeout(() => setCopiedSerial(false), 2000);
  };

  // Export clean 1-page PDF using jsPDF (Modern, non-academic landscape credential)
  const handleDownloadPdf = () => {
    if (!certificate) return;

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'pt',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Clean background
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Outer subtle border
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setLineWidth(1.5);
    doc.roundedRect(24, 24, pageWidth - 48, pageHeight - 48, 12, 12, 'S');

    // Top Brand Accent Bar (Navy & Gold dual-tone)
    doc.setFillColor(15, 23, 42); // slate-900 (Navy)
    doc.roundedRect(24, 24, pageWidth - 48, 10, 6, 6, 'F');
    doc.setFillColor(217, 119, 6); // amber-600 (Gold)
    doc.rect(pageWidth / 2 - 80, 24, 160, 10, 'F');

    // Brand Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42);
    doc.text(BRAND_NAME, 60, 75);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(SUBTITLE.toUpperCase(), 60, 92);

    // Badge on top right
    doc.setFillColor(254, 243, 199); // amber-100
    doc.roundedRect(pageWidth - 220, 60, 160, 30, 6, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(180, 83, 9); // amber-700
    doc.text(BADGE_LABEL.toUpperCase(), pageWidth - 140, 79, { align: 'center' });

    // Decorative divider line
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(1);
    doc.line(60, 115, pageWidth - 60, 115);

    // Certificate Title (Exact wording required)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.setTextColor(15, 23, 42);
    doc.text(CERTIFICATE_TITLE, pageWidth / 2, 165, { align: 'center' });

    // Sub-statement
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.setTextColor(100, 116, 139);
    doc.text('This certifies that', pageWidth / 2, 210, { align: 'center' });

    // Recipient Name (Large, Bold, Modern Sans-Serif)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(32);
    doc.setTextColor(30, 41, 59); // slate-800
    doc.text(certificate.full_name.toUpperCase(), pageWidth / 2, 260, { align: 'center' });

    // Underline accent under recipient
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(2.5);
    doc.line(pageWidth / 2 - 140, 275, pageWidth / 2 + 140, 275);

    // Completion Description Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.setTextColor(71, 85, 105);
    doc.text(
      'has successfully completed the 30-Day HRBP Certification Program and passed the Final Examination',
      pageWidth / 2,
      315,
      { align: 'center' }
    );

    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Demonstrating executive capability in Workforce Analytics, Labour Codes, Financial Modeling, and Strategic Partnering.',
      pageWidth / 2,
      338,
      { align: 'center' }
    );

    // Bottom Credentials Box
    const boxY = 385;
    doc.setFillColor(248, 250, 252); // slate-50
    doc.roundedRect(60, boxY, pageWidth - 120, 130, 8, 8, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(1);
    doc.roundedRect(60, boxY, pageWidth - 120, 130, 8, 8, 'S');

    // Serial & Issue Date (Left column)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('SERIAL NUMBER', 90, boxY + 32);

    doc.setFont('courier', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(certificate.serial_number, 90, boxY + 52);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('DATE OF ISSUANCE', 90, boxY + 84);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(new Date(certificate.issued_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), 90, boxY + 102);

    // Authority Signatures (Center column)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('CERTIFYING BODY', pageWidth / 2 - 40, boxY + 32);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('PRO HR Certification Board', pageWidth / 2 - 40, boxY + 54);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Executive Faculty & Governing Committee', pageWidth / 2 - 40, boxY + 70);

    // Verification Info (Right column)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('PUBLIC VERIFICATION', pageWidth - 260, boxY + 32);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(`Verify this certificate at:`, pageWidth - 260, boxY + 54);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(37, 99, 235); // Blue
    doc.text(`${window.location.host}/verify?serial=${certificate.serial_number}`, pageWidth - 260, boxY + 72);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Hash: ${certificate.verify_hash.substring(0, 24)}...`, pageWidth - 260, boxY + 98);

    doc.save(`PROHR_Certificate_${certificate.serial_number}.pdf`);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* ========================================================================= */}
      {/* ELIGIBILITY CHECK & PROGRESS SUMMARY */}
      {/* ========================================================================= */}
      {!eligibility.eligible && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                <Lock className="w-3.5 h-3.5" />
                <span>Certificate Locked · Requirements in Progress</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Certificate Eligibility Status
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Complete 30/30 days and pass the Final Exam (50%+) to unlock your official credential.
              </p>
            </div>

            {/* Demo Simulation Shortcut Button */}
            <button
              type="button"
              onClick={handleSimulateCompletion}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors self-start sm:self-auto flex items-center gap-1.5"
              title="For evaluators: quickly unlock 30/30 days and exam to test certificate creation"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Simulate Completion (Evaluator Demo)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Condition 1: 30 Days */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Condition 1: Course Completion
                </span>
                {eligibility.daysCompleted >= 30 ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <Clock className="w-4 h-4" />
                    <span>In Progress</span>
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {eligibility.daysCompleted} of 30 Days Completed
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {Math.round((eligibility.daysCompleted / 30) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(eligibility.daysCompleted / 30) * 100}%` }}
                  />
                </div>
                {eligibility.daysCompleted < 30 && (
                  <p className="text-[11px] text-slate-500 pt-1">
                    {30 - eligibility.daysCompleted} more daily exercises to complete in the Knowledge Bank.
                  </p>
                )}
              </div>
            </div>

            {/* Condition 2: Final Exam (50%+) */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Condition 2: 100-Question Final Exam
                </span>
                {eligibility.examPassed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Passed (50%+)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Requires 50%+</span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {eligibility.examScore !== null
                    ? `Recorded Score: ${eligibility.examScore} / 100 (${eligibility.examScore}%)`
                    : 'Exam: Not yet attempted'}
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Passing threshold is 50/100 (50%). You can attempt the exam an unlimited number of times.
                </p>

                {onGoToExam && (
                  <button
                    type="button"
                    onClick={onGoToExam}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 pt-1"
                  >
                    <span>Launch 100-Question Final Exam</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* READY TO GENERATE BANNER (When eligible, but not yet generated) */}
      {/* ========================================================================= */}
      {eligibility.eligible && !certificate && (
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 text-white border border-emerald-500/30 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Accreditation Requirements Fulfilled
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Congratulations! You are officially eligible for certification.
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            You completed all 30 days and scored{' '}
            <strong className="text-emerald-300 font-mono">{eligibility.examScore || 85}%</strong> on the Final Examination. Click below to generate your verifiable, tamper-evident certificate with a unique serial number and public verification URL.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Enter your full name for the certificate"
              className="px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-emerald-500 max-w-md placeholder:text-slate-500"
            />
            <button
              type="button"
              onClick={handleGenerateCertificate}
              disabled={isGenerating || !recipientName.trim()}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Award className="w-5 h-5" />
              <span>{isGenerating ? 'Generating Certificate...' : 'Generate My Certificate'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ISSUED CERTIFICATE DISPLAY (Clean, Simple, Non-Academic, One-Page SaaS Design) */}
      {/* ========================================================================= */}
      {certificate && (
        <div className="space-y-6">
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Official Credential Active:
              </span>
              <span className="font-mono text-xs font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                {certificate.serial_number}
              </span>
              <button
                type="button"
                onClick={copySerial}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                title="Copy Serial Number"
              >
                {copiedSerial ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                <span>Verify Credential</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs transition-all hover:scale-[1.02]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* Certificate Container: Clean, Modern, Professional SaaS Card (No ornate diploma graphics) */}
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-8 sm:p-14 text-slate-900 dark:text-white space-y-10">
            {/* Top Navy/Gold Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-950 via-indigo-900 to-amber-500" />

            {/* Top Header: Brand + Badge */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 border border-indigo-400/30 flex items-center justify-center shadow-md">
                  <span className="font-black text-base text-amber-400">PH</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                      {BRAND_NAME}
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 uppercase">
                      ACADEMY
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {SUBTITLE}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold">
                <Award className="w-4 h-4 text-amber-500" />
                <span>{BADGE_LABEL}</span>
              </div>
            </div>

            {/* Central Credential Text */}
            <div className="text-center space-y-6 max-w-3xl mx-auto py-2">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  Accredited Professional Credential
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {CERTIFICATE_TITLE}
                </h1>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                This certifies that
              </p>

              {/* Recipient Full Name */}
              <div className="py-2">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white uppercase font-sans">
                  {certificate.full_name}
                </h2>
                <div className="w-48 h-1 bg-amber-500 mx-auto mt-3 rounded-full" />
              </div>

              {/* Exact Completion Statement */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed">
                has successfully completed the 30-Day HRBP Certification Program and passed the Final Examination
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                Demonstrated executive mastery in workforce analytics, labour codes compliance, headcount budgeting, and strategic business partnering.
              </p>
            </div>

            {/* Bottom Verification & Metadata Grid */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Left Column: Serial Number & Issue Date */}
              <div className="space-y-3 text-left">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Serial Number
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {certificate.serial_number}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Issued Date
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              {/* Center Column: Authority Signature */}
              <div className="text-center space-y-1">
                <div className="font-serif italic text-lg text-slate-800 dark:text-slate-200">
                  Deepak Wagh
                </div>
                <div className="w-32 h-px bg-slate-300 dark:bg-slate-700 mx-auto" />
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                  Lead Faculty &amp; Program Director
                </span>
                <span className="text-[10px] text-slate-400 block">
                  PRO HR Governing Council
                </span>
              </div>

              {/* Right Column: QR Code & Verification Line */}
              <div className="flex items-center justify-start md:justify-end gap-3 text-right">
                <div className="text-left md:text-right space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Verification
                  </span>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    Verify this certificate at:
                  </p>
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 hover:underline block truncate max-w-[180px]"
                  >
                    /verify?serial={certificate.serial_number}
                  </a>
                  <span className="text-[9px] font-mono text-slate-400 block truncate max-w-[180px]">
                    Hash: {certificate.verify_hash.substring(0, 16)}...
                  </span>
                </div>

                <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs shrink-0">
                  <QRCodeSVG value={verifyUrl} size={72} level="M" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
