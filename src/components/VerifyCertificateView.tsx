import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getCertificateBySerial } from '../lib/certificateService';
import { Certificate } from '../types/hrbp';
import { BRAND_NAME, CERTIFICATE_TITLE, BADGE_LABEL, SUBTITLE } from '../constants/brand';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  ShieldCheck,
  ArrowRight,
  Copy,
  Check,
  Calendar,
  Lock,
  Award,
} from 'lucide-react';

export const VerifyCertificateView: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSerial = searchParams.get('serial') || '';
  const [inputSerial, setInputSerial] = useState(initialSerial);
  const [searchedSerial, setSearchedSerial] = useState(initialSerial);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'active' | 'revoked' | 'not_found'>('idle');
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [copied, setCopied] = useState(false);

  const performLookup = async (serial: string) => {
    const cleaned = serial.trim().toUpperCase();
    if (!cleaned) {
      setStatus('idle');
      setCertificate(null);
      return;
    }

    setLoading(true);
    setSearchedSerial(cleaned);
    try {
      const res = await getCertificateBySerial(cleaned);
      setStatus(res.status);
      setCertificate(res.certificate);
    } catch (e) {
      setStatus('not_found');
      setCertificate(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialSerial) {
      setInputSerial(initialSerial);
      performLookup(initialSerial);
    }
  }, [initialSerial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputSerial.trim()) {
      setSearchParams({ serial: inputSerial.trim().toUpperCase() });
      performLookup(inputSerial.trim());
    }
  };

  const copySerial = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.serial_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 border border-indigo-400/30 flex items-center justify-center shadow-md group-hover:scale-105 transition-all">
              <span className="font-black text-sm text-amber-400">PH</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
                  {BRAND_NAME}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 uppercase">
                  VERIFICATION
                </span>
              </div>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Official Credential Registry
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1"
          >
            <span>Back to Academy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto shadow-2xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Verify a PRO HR Certificate
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Each credential issued by PRO HR contains an immutable serial number and SHA-256 cryptographic hash to guarantee authenticity and prevent tampering.
          </p>
        </div>

        {/* Search Input Box */}
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={inputSerial}
              onChange={(e) => setInputSerial(e.target.value.toUpperCase())}
              placeholder="e.g. PROHR-2025-0001"
              className="w-full pl-10 pr-4 py-3 text-sm font-mono uppercase bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-indigo-500 shadow-2xs"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !inputSerial.trim()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center gap-2 shrink-0"
          >
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </form>

        {/* Verification Result Cards */}

        {/* 1. VALID & ACTIVE */}
        {status === 'active' && certificate && (
          <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500/80 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6 animate-in fade-in zoom-in-95 duration-200">
            {/* Success Banner */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <p className="font-extrabold text-sm sm:text-base">
                  This certificate is valid.
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Officially issued by the PRO HR Certification Authority.
                </p>
              </div>
            </div>

            {/* Credential Data (Strictly privacy-conscious: no email, no score) */}
            <div className="space-y-4 pt-2">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Certified Professional
                </span>
                <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  {certificate.full_name}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Certificate Program
                  </span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {CERTIFICATE_TITLE}
                  </span>
                  <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    <Award className="w-3 h-3 text-amber-500" />
                    {BADGE_LABEL}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Serial Number
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                      {certificate.serial_number}
                    </span>
                    <button
                      type="button"
                      onClick={copySerial}
                      className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      title="Copy serial"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Date Issued
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active &amp; In Good Standing
                  </span>
                </div>
              </div>

              {/* Cryptographic Verification Hash */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Tamper-Evident SHA-256 Signature
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 break-all select-all">
                  {certificate.verify_hash}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 2. REVOKED */}
        {status === 'revoked' && certificate && (
          <div className="bg-white dark:bg-slate-900 border-2 border-rose-500/80 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300">
              <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
              <div>
                <p className="font-extrabold text-sm sm:text-base">
                  This certificate has been revoked and is no longer valid.
                </p>
                <p className="text-xs text-rose-700 dark:text-rose-400">
                  This serial number was nullified by the program administrator.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wider block">
                  Serial Number
                </span>
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {certificate.serial_number}
                </span>
              </div>

              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wider block">
                  Revocation Date
                </span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {certificate.revoked_at
                    ? new Date(certificate.revoked_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'Recorded by Admin'}
                </span>
              </div>
            </div>

            {certificate.revoked_reason && (
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold">Reason for Revocation:</span> {certificate.revoked_reason}
              </div>
            )}
          </div>
        )}

        {/* 3. NOT FOUND */}
        {status === 'not_found' && (
          <div className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 rounded-2xl p-6 sm:p-8 shadow-md space-y-4 animate-in fade-in zoom-in-95 duration-200 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No certificate found with this serial number.
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Please check the serial number and try again. Serial numbers must match the format{' '}
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">PROHR-YYYY-NNNN</span>.
              </p>
            </div>
            <p className="text-[11px] text-slate-400">
              Searched identifier: <code className="font-mono">{searchedSerial}</code>
            </p>
          </div>
        )}

        {/* Example Serials Helper for Demonstration */}
        <div className="text-center pt-4">
          <p className="text-xs text-slate-400">
            Try demo serial numbers:{' '}
            <button
              type="button"
              onClick={() => {
                setInputSerial('PROHR-2025-0001');
                setSearchParams({ serial: 'PROHR-2025-0001' });
                performLookup('PROHR-2025-0001');
              }}
              className="font-mono text-indigo-600 dark:text-indigo-400 hover:underline mx-1"
            >
              PROHR-2025-0001
            </button>
            ·
            <button
              type="button"
              onClick={() => {
                setInputSerial('PROHR-2025-0003');
                setSearchParams({ serial: 'PROHR-2025-0003' });
                performLookup('PROHR-2025-0003');
              }}
              className="font-mono text-rose-600 dark:text-rose-400 hover:underline mx-1"
            >
              PROHR-2025-0003 (Revoked)
            </button>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>PRO HR Certification Authority · Public Verification Registry</p>
      </footer>
    </div>
  );
};
