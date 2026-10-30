import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getAllCertificates,
  revokeCertificate,
  reactivateCertificate,
  getCertificateAuditLogs,
  batchIssueCertificates,
  issueCertificate,
} from '../lib/certificateService';
import { Certificate, CertificateAuditLog } from '../types/hrbp';
import { BRAND_NAME, CERTIFICATE_TITLE, ADMIN_EMAIL } from '../constants/brand';
import { supabase, isLiveSupabase } from '../lib/supabase';
import { initialUsers } from '../data/initialData';
import { saveAs } from 'file-saver';
import {
  Award,
  Shield,
  Search,
  Filter,
  Download,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  RefreshCw,
  FileSpreadsheet,
  Upload,
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Eye,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

export interface EligibleLearner {
  userId: string;
  email: string;
  fullName: string;
  daysCompleted: number;
  examScore: number | null;
  examPassed: boolean;
  isEligible: boolean;
  hasCertificate: boolean;
  certificate?: Certificate;
}

export const AdminCertificatesPanel: React.FC = () => {
  const navigate = useNavigate();

  // Admin authorization state
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const email = data?.session?.user?.email?.toLowerCase().trim();
      setIsAdmin(Boolean(email && email === ADMIN_EMAIL.toLowerCase()));
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email?.toLowerCase().trim();
      setIsAdmin(Boolean(email && email === ADMIN_EMAIL.toLowerCase()));
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // View Mode: 'eligible' (DB verified eligible learners) or 'registry' (issued certificates)
  const [viewTab, setViewTab] = useState<'eligible' | 'registry'>('eligible');
  const [eligibleFilter, setEligibleFilter] = useState<'pending' | 'eligible' | 'all'>('pending');
  const [eligibleLearners, setEligibleLearners] = useState<EligibleLearner[]>([]);
  const [loadingEligible, setLoadingEligible] = useState(false);
  const [isIssuingEmail, setIsIssuingEmail] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [auditLogs, setAuditLogs] = useState<Record<string, CertificateAuditLog[]>>({});
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'revoked'>('all');
  const [loading, setLoading] = useState(false);

  // Revocation modal state
  const [revokingCert, setRevokingCert] = useState<Certificate | null>(null);
  const [revokeReason, setRevokeReason] = useState('');
  const [isSubmittingRevoke, setIsSubmittingRevoke] = useState(false);

  // Batch issuance modal state
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [batchCsvText, setBatchCsvText] = useState(
    'email,full_name,exam_score\nananya.patel@hcl.com,Ananya Patel,92\nrohit.sen@wipro.com,Rohit Sen,86'
  );
  const [batchResults, setBatchResults] = useState<{ issued: number; errors: number; details: string[] } | null>(null);
  const [isBatchProcessing, setIsBatchProcessing] = useState(false);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load certificates
  const loadData = async () => {
    setLoading(true);
    try {
      const list = await getAllCertificates();
      setCertificates(list);
      return list;
    } catch (e) {
      console.error(e);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Load Eligible Learners by querying users, user_progress, and final_exam_results
  const loadEligibleLearners = async (currentCerts?: Certificate[]) => {
    setLoadingEligible(true);
    try {
      const certsToUse = currentCerts || certificates;

      // 1. Fetch active approved users
      let usersList: Array<{ id: string; email: string; name: string; is_active: boolean }> = [];
      if (isLiveSupabase) {
        const { data: usersData } = await supabase
          .from('users')
          .select('id, email, name, is_active')
          .eq('is_active', true);
        if (usersData && usersData.length > 0) {
          usersList = usersData;
        }
      }
      if (usersList.length === 0) {
        usersList = initialUsers
          .filter((u) => u.is_active)
          .map((u) => ({
            id: u.id,
            email: u.email,
            name: u.name,
            is_active: u.is_active,
          }));
      }

      // 2. Query user_progress for completed days (1 to 30)
      const completedDaysByUser: Record<string, Set<number>> = {};
      if (isLiveSupabase) {
        const { data: progressData } = await supabase
          .from('user_progress')
          .select('user_email, day_number, completed')
          .eq('completed', true);
        if (progressData) {
          progressData.forEach((row) => {
            const email = row.user_email?.toLowerCase().trim();
            if (!email) return;
            if (!completedDaysByUser[email]) completedDaysByUser[email] = new Set();
            if (row.day_number >= 1 && row.day_number <= 30) {
              completedDaysByUser[email].add(row.day_number);
            }
          });
        }
      }

      // 3. Query final_exam_results for all users
      const examResultsByUser: Record<string, { score: number; passed: boolean }> = {};
      if (isLiveSupabase) {
        const { data: examData } = await supabase
          .from('final_exam_results')
          .select('user_email, score, passed');
        if (examData) {
          examData.forEach((row) => {
            const email = row.user_email?.toLowerCase().trim();
            if (!email) return;
            examResultsByUser[email] = {
              score: row.score,
              passed: Boolean(row.passed && row.score >= 50),
            };
          });
        }
      }

      // Local storage fallback for local development or preview testing
      try {
        const localDaysRaw = localStorage.getItem('hrbp_dashboard_completed_days');
        if (localDaysRaw) {
          const parsed = JSON.parse(localDaysRaw);
          const adminKey = ADMIN_EMAIL.toLowerCase();
          if (!completedDaysByUser[adminKey]) completedDaysByUser[adminKey] = new Set();
          for (let d = 1; d <= 30; d++) {
            if (parsed[d] === true) completedDaysByUser[adminKey].add(d);
          }
        }
        const localExamRaw = localStorage.getItem('hrbp_dashboard_final_exam_best_score');
        if (localExamRaw) {
          const score = parseInt(localExamRaw, 10);
          if (!isNaN(score)) {
            const adminKey = ADMIN_EMAIL.toLowerCase();
            if (!examResultsByUser[adminKey]) {
              examResultsByUser[adminKey] = { score, passed: score >= 50 };
            }
          }
        }
      } catch {}

      // Map against certificates
      const certsMap: Record<string, Certificate> = {};
      certsToUse.forEach((c) => {
        if (c.status === 'active') {
          certsMap[c.email.toLowerCase().trim()] = c;
        }
      });

      const evaluated: EligibleLearner[] = usersList.map((u) => {
        const email = u.email.toLowerCase().trim();
        const completedSet = completedDaysByUser[email] || new Set();
        const daysCount = completedSet.size;
        const exam = examResultsByUser[email];
        const examScore = exam ? exam.score : null;
        const examPassed = exam ? exam.passed : false;
        const isEligible = daysCount >= 30 && examPassed;
        const cert = certsMap[email];

        return {
          userId: u.id,
          email: u.email,
          fullName: u.name || email.split('@')[0],
          daysCompleted: daysCount,
          examScore,
          examPassed,
          isEligible,
          hasCertificate: Boolean(cert),
          certificate: cert,
        };
      });

      setEligibleLearners(evaluated);
    } catch (err) {
      console.error('Error loading eligible learners:', err);
    } finally {
      setLoadingEligible(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadData().then((certs) => {
        loadEligibleLearners(certs);
      });
    }
  }, [isAdmin]);

  // One-click issue certificate for verified eligible learner
  const handleIssueForLearner = async (learner: EligibleLearner) => {
    setIsIssuingEmail(learner.email);
    try {
      const examScore = learner.examScore || 85;
      const cert = await issueCertificate({
        userId: learner.userId || `usr-${Date.now()}`,
        email: learner.email,
        fullName: learner.fullName,
        examScore,
        issuedBy: ADMIN_EMAIL,
      });

      setSuccessNotice(`Official certificate ${cert.serial_number} successfully issued to ${learner.fullName}!`);
      setTimeout(() => setSuccessNotice(null), 5000);

      // Refresh both certificates and eligible learners list
      const updatedCerts = await getAllCertificates();
      setCertificates(updatedCerts);
      await loadEligibleLearners(updatedCerts);
    } catch (err: any) {
      console.error('Failed to issue certificate:', err);
      alert(`Failed to issue certificate: ${err?.message || 'Check database permissions.'}`);
    } finally {
      setIsIssuingEmail(null);
    }
  };

  // Load audit logs when expanding a row
  const handleToggleExpand = async (certId: string) => {
    if (expandedCertId === certId) {
      setExpandedCertId(null);
      return;
    }
    setExpandedCertId(certId);
    if (!auditLogs[certId]) {
      const logs = await getCertificateAuditLogs(certId);
      setAuditLogs((prev) => ({ ...prev, [certId]: logs }));
    }
  };

  // Revoke action
  const handleConfirmRevoke = async () => {
    if (!revokingCert) return;
    setIsSubmittingRevoke(true);
    try {
      await revokeCertificate(
        revokingCert.id,
        revokeReason.trim() || 'Revoked by program administrator',
        'deepakwagh5252@gmail.com'
      );
      setRevokingCert(null);
      setRevokeReason('');
      await loadData();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmittingRevoke(false);
    }
  };

  // Reactivate action
  const handleReactivate = async (certId: string) => {
    try {
      await reactivateCertificate(certId, 'deepakwagh5252@gmail.com');
      await loadData();
    } catch (e) {
      console.error(e);
    }
  };

  // Process Batch CSV
  const handleProcessBatch = async () => {
    setIsBatchProcessing(true);
    setBatchResults(null);
    try {
      const lines = batchCsvText.trim().split('\n');
      const rows: Array<{ email: string; full_name: string; exam_score?: number }> = [];

      lines.forEach((line, idx) => {
        if (!line.trim()) return;
        const parts = line.split(',').map((p) => p.trim());
        // Skip header row
        if (idx === 0 && (parts[0].toLowerCase().includes('email') || parts[1]?.toLowerCase().includes('name'))) {
          return;
        }
        if (parts.length >= 2) {
          const email = parts[0];
          const full_name = parts[1];
          const score = parts[2] ? parseInt(parts[2], 10) : 80;
          rows.push({ email, full_name, exam_score: isNaN(score) ? 80 : score });
        }
      });

      const res = await batchIssueCertificates(rows, 'deepakwagh5252@gmail.com');
      setBatchResults(res);
      await loadData();
    } catch (err: any) {
      setBatchResults({ issued: 0, errors: 1, details: [err?.message || 'Failed to process CSV'] });
    } finally {
      setIsBatchProcessing(false);
    }
  };

  // Export to CSV
  const handleExportCsv = () => {
    if (certificates.length === 0) return;
    const headers = [
      'ID',
      'User ID',
      'Email',
      'Full Name',
      'Serial Number',
      'Verify Hash',
      'Issued At',
      'Exam Score',
      'Status',
      'Revoked At',
      'Revoked Reason',
    ];

    const rows = certificates.map((c) => [
      c.id,
      c.user_id,
      `"${c.email}"`,
      `"${c.full_name}"`,
      c.serial_number,
      c.verify_hash,
      c.issued_at,
      c.exam_score,
      c.status,
      c.revoked_at || '',
      `"${c.revoked_reason || ''}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `PROHR_Certificates_Registry_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // Filtered certificates
  const filteredCertificates = useMemo(() => {
    return certificates.filter((c) => {
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.full_name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.serial_number.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [certificates, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = certificates.length;
    const active = certificates.filter((c) => c.status === 'active').length;
    const revoked = certificates.filter((c) => c.status === 'revoked').length;
    const avgScore =
      total > 0
        ? Math.round(certificates.reduce((acc, c) => acc + (c.exam_score || 0), 0) / total)
        : 0;
    return { total, active, revoked, avgScore };
  }, [certificates]);

  const filteredEligibleLearners = useMemo(() => {
    return eligibleLearners.filter((l) => {
      if (eligibleFilter === 'pending') {
        if (!l.isEligible || l.hasCertificate) return false;
      } else if (eligibleFilter === 'eligible') {
        if (!l.isEligible) return false;
      }

      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return (
        l.fullName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    });
  }, [eligibleLearners, eligibleFilter, searchQuery]);

  const pendingCount = useMemo(() => {
    return eligibleLearners.filter((l) => l.isEligible && !l.hasCertificate).length;
  }, [eligibleLearners]);

  const allEligibleCount = useMemo(() => {
    return eligibleLearners.filter((l) => l.isEligible).length;
  }, [eligibleLearners]);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <span>Verifying administrator authorization...</span>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center px-4 py-12">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-xl space-y-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 mb-2">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Unauthorized: Admin Access Only
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Certificate Authority is restricted to verified administrators ({ADMIN_EMAIL}). Please sign in with your authorized admin email.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/login"
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:opacity-90 rounded-lg shadow-sm transition-colors text-center"
            >
              Sign in with Admin Email
            </Link>
            <Link to="/" className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white pt-1">
              ← Return to Academy
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Admin Navigation */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Back to Admin Panel"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-slate-900 dark:text-white">
                {BRAND_NAME}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-black bg-red-600/10 text-red-600 dark:text-red-400 border border-red-500/20">
                ADMIN
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Link
              to="/admin"
              className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/admin/orders"
              className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
            >
              Orders &amp; Pricing
            </Link>
            <span className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-800">
              Certificates Authority
            </span>
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white font-medium ml-2"
            >
              View Academy
            </Link>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header Title & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <span>Certificate Authority &amp; Issuance Registry</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Verify, issue, revoke, and audit tamper-evident credentials for {CERTIFICATE_TITLE}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBatchModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 shadow-2xs transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Batch Issue (CSV)</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => {
                loadData().then((c) => loadEligibleLearners(c));
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              title="Refresh Registry and Eligibility"
            >
              <RefreshCw className={`w-4 h-4 ${loading || loadingEligible ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successNotice && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center justify-between text-xs font-semibold shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{successNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessNotice(null)}
              className="text-emerald-600 hover:text-emerald-800 dark:hover:text-emerald-100"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => {
              setViewTab('eligible');
              setEligibleFilter('pending');
            }}
            className={`p-4 rounded-xl border shadow-2xs space-y-1 cursor-pointer transition-all ${
              viewTab === 'eligible' && eligibleFilter === 'pending'
                ? 'bg-amber-500/10 border-amber-500/40 ring-2 ring-amber-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500/30'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center justify-between">
              <span>Pending Issuance</span>
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
              {pendingCount}
            </div>
            <span className="text-[11px] text-slate-400">30/30 Days + Exam ≥ 50%</span>
          </div>

          <div
            onClick={() => {
              setViewTab('registry');
              setStatusFilter('active');
            }}
            className={`p-4 rounded-xl border shadow-2xs space-y-1 cursor-pointer transition-all ${
              viewTab === 'registry' && statusFilter === 'active'
                ? 'bg-emerald-500/10 border-emerald-500/40 ring-2 ring-emerald-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500/30'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center justify-between">
              <span>Active Credentials</span>
              <ShieldCheck className="w-3.5 h-3.5" />
            </span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {stats.active}
            </div>
            <span className="text-[11px] text-slate-400">Verifiable in good standing</span>
          </div>

          <div
            onClick={() => {
              setViewTab('registry');
              setStatusFilter('all');
            }}
            className={`p-4 rounded-xl border shadow-2xs space-y-1 cursor-pointer transition-all ${
              viewTab === 'registry' && statusFilter === 'all'
                ? 'bg-indigo-500/10 border-indigo-500/40 ring-2 ring-indigo-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500/30'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
              <span>Total Issued</span>
              <Award className="w-3.5 h-3.5" />
            </span>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {stats.total}
            </div>
            <span className="text-[11px] text-slate-400">All registered credentials</span>
          </div>

          <div
            onClick={() => {
              setViewTab('registry');
              setStatusFilter('revoked');
            }}
            className={`p-4 rounded-xl border shadow-2xs space-y-1 cursor-pointer transition-all ${
              viewTab === 'registry' && statusFilter === 'revoked'
                ? 'bg-rose-500/10 border-rose-500/40 ring-2 ring-rose-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-rose-500/30'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center justify-between">
              <span>Revoked</span>
              <ShieldAlert className="w-3.5 h-3.5" />
            </span>
            <div className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
              {stats.revoked}
            </div>
            <span className="text-[11px] text-slate-400">Nullified credentials</span>
          </div>
        </div>

        {/* Main View Mode Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 pt-2">
          <button
            type="button"
            onClick={() => setViewTab('eligible')}
            className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
              viewTab === 'eligible'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Eligible for Certificate</span>
            {pendingCount > 0 ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 animate-pulse">
                {pendingCount} Pending
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500">
                {allEligibleCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setViewTab('registry')}
            className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
              viewTab === 'registry'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Issued Registry</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500">
              {certificates.length}
            </span>
          </button>
        </div>

        {/* View Mode 1: ELIGIBLE FOR CERTIFICATE */}
        {viewTab === 'eligible' && (
          <div className="space-y-4">
            {/* Search & Sub-Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xs">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by learner name or email..."
                  className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <select
                  value={eligibleFilter}
                  onChange={(e) => setEligibleFilter(e.target.value as any)}
                  className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-indigo-500 font-semibold"
                >
                  <option value="pending">Pending Issuance Only ({pendingCount})</option>
                  <option value="eligible">All Eligible Learners ({allEligibleCount})</option>
                  <option value="all">All Approved Learners ({eligibleLearners.length})</option>
                </select>
              </div>
            </div>

            {/* Eligible Learners Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                    <tr>
                      <th className="px-4 py-3.5">Learner &amp; Email</th>
                      <th className="px-4 py-3.5">30-Day Completion</th>
                      <th className="px-4 py-3.5 text-center">Final Exam Result</th>
                      <th className="px-4 py-3.5 text-center">Verification Status</th>
                      <th className="px-4 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {loadingEligible ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-12 text-center text-slate-400">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                            <span>Verifying learner progress &amp; exam scores from database...</span>
                          </div>
                        </td>
                      </tr>
                    ) : filteredEligibleLearners.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-12 text-center text-slate-400 space-y-1">
                          <div className="font-semibold text-slate-600 dark:text-slate-300">
                            No learners match this filter.
                          </div>
                          <p className="text-[11px]">
                            {eligibleFilter === 'pending'
                              ? 'No learners are currently waiting for certificate issuance.'
                              : 'Try adjusting your search or filter selection.'}
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredEligibleLearners.map((learner) => {
                        return (
                          <tr
                            key={learner.email}
                            className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="px-4 py-3.5">
                              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <span>{learner.fullName}</span>
                                {learner.isEligible && !learner.hasCertificate && (
                                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400">{learner.email}</div>
                            </td>

                            <td className="px-4 py-3.5">
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                                    {learner.daysCompleted >= 30 ? (
                                      <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3" />
                                        30 / 30 Days (100%)
                                      </span>
                                    ) : (
                                      <span>{learner.daysCompleted} / 30 Days Completed</span>
                                    )}
                                  </span>
                                  <span className="text-slate-400 font-mono text-[10px]">
                                    {Math.round((learner.daysCompleted / 30) * 100)}%
                                  </span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                      learner.daysCompleted >= 30
                                        ? 'bg-emerald-500'
                                        : 'bg-indigo-600 dark:bg-indigo-400'
                                    }`}
                                    style={{
                                      width: `${Math.min(100, Math.round((learner.daysCompleted / 30) * 100))}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            </td>

                            <td className="px-4 py-3.5 text-center whitespace-nowrap">
                              {learner.examScore !== null ? (
                                <div className="inline-flex items-center gap-1 font-mono">
                                  <span
                                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                      learner.examPassed
                                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                        : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                    }`}
                                  >
                                    {learner.examScore}%
                                  </span>
                                  {learner.examPassed ? (
                                    <span className="text-[10px] text-emerald-600 font-bold uppercase">
                                      Pass
                                    </span>
                                  ) : (
                                    <span className="text-[10px] text-rose-600 font-bold uppercase">
                                      Fail
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-[11px] text-slate-400 italic">
                                  Not Attempted
                                </span>
                              )}
                            </td>

                            <td className="px-4 py-3.5 text-center whitespace-nowrap">
                              {learner.hasCertificate ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                  <ShieldCheck className="w-3 h-3 text-indigo-500" />
                                  ISSUED
                                </span>
                              ) : learner.isEligible ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                  <Sparkles className="w-3 h-3 text-amber-500" />
                                  READY TO ISSUE
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500">
                                  REQUIREMENTS PENDING
                                </span>
                              )}
                            </td>

                            <td className="px-4 py-3.5 text-right whitespace-nowrap">
                              {learner.isEligible && !learner.hasCertificate ? (
                                <button
                                  type="button"
                                  onClick={() => handleIssueForLearner(learner)}
                                  disabled={isIssuingEmail === learner.email}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                                >
                                  {isIssuingEmail === learner.email ? (
                                    <>
                                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                      <span>Issuing...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Award className="w-3.5 h-3.5" />
                                      <span>Issue Certificate</span>
                                    </>
                                  )}
                                </button>
                              ) : learner.hasCertificate ? (
                                <div className="flex items-center justify-end gap-1.5">
                                  <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                                    {learner.certificate?.serial_number}
                                  </span>
                                  <a
                                    href={`/verify?serial=${learner.certificate?.serial_number}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                                    title="Open Public Verification Link"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              ) : (
                                <span className="text-[11px] text-slate-400 italic">
                                  {!learner.examPassed && learner.daysCompleted < 30
                                    ? `${30 - learner.daysCompleted} days & exam needed`
                                    : learner.daysCompleted < 30
                                    ? `${30 - learner.daysCompleted} days needed`
                                    : 'Final exam required (≥50%)'}
                                </span>
                              )}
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
        )}

        {/* View Mode 2: ISSUED CERTIFICATES REGISTRY */}
        {viewTab === 'registry' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xs">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by learner name, email, or serial number (e.g. PROHR-2025)..."
                  className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-indigo-500 font-semibold"
                >
                  <option value="all">All Statuses ({certificates.length})</option>
                  <option value="active">Active Only ({stats.active})</option>
                  <option value="revoked">Revoked Only ({stats.revoked})</option>
                </select>
              </div>
            </div>

            {/* Certificates Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                    <tr>
                      <th className="px-4 py-3.5">Learner &amp; Email</th>
                      <th className="px-4 py-3.5">Serial Number</th>
                      <th className="px-4 py-3.5">Issued Date</th>
                      <th className="px-4 py-3.5 text-center">Exam Score</th>
                      <th className="px-4 py-3.5 text-center">Status</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredCertificates.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                          No certificates found matching your criteria.
                        </td>
                      </tr>
                    ) : (
                  filteredCertificates.map((cert) => {
                    const isExpanded = expandedCertId === cert.id;
                    const certLogs = auditLogs[cert.id] || [];

                    return (
                      <React.Fragment key={cert.id}>
                        <tr className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                          <td className="px-4 py-3.5">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {cert.full_name}
                            </div>
                            <div className="text-[11px] text-slate-400">{cert.email}</div>
                          </td>

                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-1.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                              <span>{cert.serial_number}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(cert.serial_number);
                                  setCopiedId(cert.id);
                                  setTimeout(() => setCopiedId(null), 1500);
                                }}
                                className="text-slate-400 hover:text-slate-600"
                                title="Copy serial"
                              >
                                {copiedId === cert.id ? (
                                  <Check className="w-3 h-3 text-emerald-500" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                            <a
                              href={`/verify?serial=${cert.serial_number}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] text-slate-400 hover:underline flex items-center gap-0.5"
                            >
                              <span>Public Link</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </td>

                          <td className="px-4 py-3.5 whitespace-nowrap text-slate-500">
                            {new Date(cert.issued_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </td>

                          <td className="px-4 py-3.5 text-center font-mono font-bold">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] ${
                                cert.exam_score >= 50
                                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                              }`}
                            >
                              {cert.exam_score}%
                            </span>
                          </td>

                          <td className="px-4 py-3.5 text-center">
                            {cert.status === 'active' ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                ACTIVE
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                REVOKED
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              {cert.status === 'active' ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRevokingCert(cert);
                                    setRevokeReason('');
                                  }}
                                  className="px-2.5 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-900 rounded-lg transition-colors cursor-pointer"
                                >
                                  Revoke
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleReactivate(cert.id)}
                                  className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-900 rounded-lg transition-colors cursor-pointer"
                                >
                                  Re-activate
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => handleToggleExpand(cert.id)}
                                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700"
                                title="View Audit Trail"
                              >
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>

                        {/* Expandable Audit Log Row */}
                        {isExpanded && (
                          <tr className="bg-slate-50/80 dark:bg-slate-850/80">
                            <td colSpan={6} className="px-6 py-4 space-y-3">
                              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                                <span className="flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5 text-indigo-500" />
                                  <span>Audit Trail &amp; Verification History</span>
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  Hash: {cert.verify_hash}
                                </span>
                              </div>

                              {cert.revoked_reason && (
                                <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
                                  <strong>Revocation Reason:</strong> {cert.revoked_reason} (at{' '}
                                  {cert.revoked_at ? new Date(cert.revoked_at).toLocaleString() : 'N/A'})
                                </div>
                              )}

                              <div className="space-y-1.5">
                                {certLogs.length === 0 ? (
                                  <p className="text-[11px] text-slate-400 italic">
                                    Loading audit records...
                                  </p>
                                ) : (
                                  certLogs.map((log) => (
                                    <div
                                      key={log.id}
                                      className="flex items-start justify-between text-[11px] py-1 border-b border-slate-200/50 dark:border-slate-700/50 last:border-none"
                                    >
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`px-1.5 py-0.2 rounded font-mono font-bold uppercase text-[9px] ${
                                            log.action === 'issued'
                                              ? 'bg-emerald-100 text-emerald-800'
                                              : log.action === 'revoked'
                                              ? 'bg-rose-100 text-rose-800'
                                              : 'bg-blue-100 text-blue-800'
                                          }`}
                                        >
                                          {log.action}
                                        </span>
                                        <span className="text-slate-600 dark:text-slate-300">
                                          {log.details || 'Action performed'}
                                        </span>
                                      </div>
                                      <div className="text-slate-400 font-mono text-[10px] shrink-0">
                                        {new Date(log.performed_at).toLocaleString()} · By{' '}
                                        {log.performed_by || 'system'}
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )}
  </main>

      {/* Revocation Modal */}
      {revokingCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Revoke Certificate: {revokingCert.serial_number}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Revoking will immediately mark this certificate as invalid on the public verification portal (/verify).
            </p>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">
                Reason for Revocation:
              </label>
              <textarea
                rows={3}
                value={revokeReason}
                onChange={(e) => setRevokeReason(e.target.value)}
                placeholder="e.g. Academic integrity violation, Plagiarism detected, or Administrative error"
                className="w-full p-3 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-rose-500 text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRevokingCert(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRevoke}
                disabled={isSubmittingRevoke}
                className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-lg shadow-sm disabled:opacity-50"
              >
                {isSubmittingRevoke ? 'Revoking...' : 'Confirm Revocation'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Batch CSV Issuance Modal */}
      {isBatchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Batch Certificate Issuance (CSV)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsBatchModalOpen(false);
                  setBatchResults(null);
                }}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Paste CSV records below. Format: <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">email,full_name,exam_score</code>.
            </p>

            <textarea
              rows={6}
              value={batchCsvText}
              onChange={(e) => setBatchCsvText(e.target.value)}
              className="w-full p-3 font-mono text-xs bg-slate-50 dark:bg-slate-850 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-indigo-500 text-slate-900 dark:text-white"
            />

            {batchResults && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-emerald-600">✓ {batchResults.issued} Issued</span>
                  {batchResults.errors > 0 && (
                    <span className="text-rose-600">⚠ {batchResults.errors} Errors</span>
                  )}
                </div>
                <ul className="text-[11px] text-slate-500 space-y-1 max-h-24 overflow-y-auto">
                  {batchResults.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsBatchModalOpen(false);
                  setBatchResults(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleProcessBatch}
                disabled={isBatchProcessing || !batchCsvText.trim()}
                className="px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm disabled:opacity-50"
              >
                {isBatchProcessing ? 'Processing Batch...' : 'Issue Batch Certificates'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
