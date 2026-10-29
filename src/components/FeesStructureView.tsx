import React, { useState, useEffect } from 'react';
import { useCurrency } from '../lib/currency';
import { getPricingSettings } from '../lib/ordersService';
import { PricingSettings } from '../types/hrbp';
import { COURSE_TITLE } from '../constants/brand';
import { RequestAccessModal } from './RequestAccessModal';
import {
  Flame,
  Check,
  AlertCircle,
  ArrowRight,
  Shield,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Award,
  Zap,
  Clock,
  Sparkles,
} from 'lucide-react';

interface FeesStructureViewProps {
  onAccessGranted?: () => void;
}

export const FeesStructureView: React.FC<FeesStructureViewProps> = () => {
  const { currency, setCurrency } = useCurrency();
  const [pricingSettings, setPricingSettings] = useState<PricingSettings>({
    id: '00000000-0000-0000-0000-000000000001',
    early_bird_seats_total: 200,
    early_bird_seats_used: 34,
    early_bird_price_inr: 1500,
    regular_price_inr: 1700,
    early_bird_price_usd: 25,
    regular_price_usd: 45,
    usd_to_inr_rate: 83.5,
    updated_at: new Date().toISOString(),
  });
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const loadSettings = () => {
    getPricingSettings().then((s) => setPricingSettings(s));
  };

  useEffect(() => {
    loadSettings();
    const handleUpdate = () => {
      loadSettings();
    };
    window.addEventListener('hrbp_pricing_settings_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('hrbp_pricing_settings_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const isEarlyBird =
    pricingSettings.early_bird_seats_used < pricingSettings.early_bird_seats_total;
  const seatsRemaining = Math.max(
    0,
    pricingSettings.early_bird_seats_total - pricingSettings.early_bird_seats_used
  );

  const activePrice =
    currency === 'INR'
      ? isEarlyBird
        ? pricingSettings.early_bird_price_inr
        : pricingSettings.regular_price_inr
      : isEarlyBird
      ? pricingSettings.early_bird_price_usd
      : pricingSettings.regular_price_usd;

  const regularPrice =
    currency === 'INR'
      ? pricingSettings.regular_price_inr
      : pricingSettings.regular_price_usd;

  const faqs = [
    {
      id: 1,
      q: 'How does the admin-verified access workflow operate?',
      a: 'After you submit your Request Access form, our admissions admin reviews your submission and sends an invoice with secure transfer details. Once payment confirmation is received, your account is activated and you can sign in directly with your email.',
    },
    {
      id: 2,
      q: 'Are there any recurring or hidden subscription fees?',
      a: 'Zero. This is a single, one-time payment for lifetime access to all 30 days, 6 weeks of material, Business Impact Lab, Case Simulation Lab, Global Law modules, and the 100-Question Capstone Exam.',
    },
    {
      id: 3,
      q: 'What is the refund policy?',
      a: 'We maintain a strict no-refunds policy. Please review our full curriculum overview, lesson breakdown, and Manifesto before requesting access.',
    },
    {
      id: 4,
      q: 'Can corporate employers reimburse this certification?',
      a: 'Yes. Upon payment confirmation, you will receive a formal tax-compliant GST/corporate invoice suitable for HR Learning & Development reimbursement.',
    },
  ];

  return (
    <div className="space-y-10 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block">
          Transparent Single Investment
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Fees Structure &amp; Seat Allocation
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Enroll in {COURSE_TITLE}. One-time payment. Lifetime access. Admin-verified enrollment.
        </p>

        {/* Currency Selector */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold mt-2">
          <button
            type="button"
            onClick={() => setCurrency('INR')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              currency === 'INR'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-black'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            ₹ INR
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              currency === 'USD'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-black'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            $ USD
          </button>
        </div>
      </div>

      {/* THE PRICING CARD */}
      <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 space-y-7 shadow-2xl border-2 border-amber-400 overflow-hidden">
        {/* Top Tier Badge */}
        {isEarlyBird ? (
          <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[11px] tracking-widest uppercase px-6 py-1.5 rounded-bl-2xl shadow-md">
            🔥 EARLY-BIRD TIER ACTIVE
          </div>
        ) : (
          <div className="absolute top-0 right-0 bg-indigo-600 text-white font-black text-[11px] tracking-widest uppercase px-6 py-1.5 rounded-bl-2xl shadow-md">
            LIFETIME ACCESS TIER
          </div>
        )}

        {/* Card Header */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
            Single Inclusive Enrollment
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            PRO HR — From HR to HRBP, Lifetime Access
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The complete 30-day curriculum with accredited certification, masterclasses, and capstone tools.
          </p>
        </div>

        {/* Live Early-Bird Seat Counter Banner */}
        {isEarlyBird && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-amber-300 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{seatsRemaining} of {pricingSettings.early_bird_seats_total} early-bird seats remaining</span>
              </span>
              <span className="text-slate-400 font-mono">
                {pricingSettings.early_bird_seats_used} claimed
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (pricingSettings.early_bird_seats_used / pricingSettings.early_bird_seats_total) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Price Display */}
        <div className="flex flex-wrap items-baseline gap-3 pt-1">
          <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
            {currency === 'INR' ? `₹${activePrice.toLocaleString('en-IN')}` : `$${activePrice}`}
          </span>
          {isEarlyBird && (
            <span className="text-xl sm:text-2xl font-bold font-mono text-slate-500 line-through">
              {currency === 'INR' ? `₹${regularPrice.toLocaleString('en-IN')}` : `$${regularPrice}`}
            </span>
          )}
          <span className="text-xs text-slate-400 font-medium">
            / one-time investment
          </span>
        </div>

        {/* Feature & Policy Bullets */}
        <ul className="space-y-3 text-xs sm:text-sm text-slate-200 border-t border-slate-800 pt-5">
          <li className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span className="font-semibold text-white">One-time payment</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span className="font-semibold text-white">Lifetime access — no recurring fees</span>
          </li>
          <li className="flex items-start gap-2.5 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/30 text-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span className="font-bold">
              No refunds — please review full curriculum before purchasing
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Certificate on completion</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Admin-verified access — you&apos;ll receive login credentials after payment confirmation</span>
          </li>
          <li className="flex items-start gap-2.5 text-slate-300">
            <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <span>Includes Business Impact Lab, Case Simulation Lab &amp; Global Law modules</span>
          </li>
        </ul>

        {/* Primary CTA */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setIsRequestModalOpen(true)}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm text-center shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Request Access</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-center text-slate-400 mt-2.5">
            Manual approval workflow ensures cohort caliber. Receive payment invoice within 24 hours.
          </p>
        </div>
      </div>

      {/* Enrollment FAQ */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Frequently Asked Questions About Fees &amp; Access</span>
        </h3>

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Request Access Modal */}
      <RequestAccessModal
        isOpen={isRequestModalOpen}
        onClose={() => {
          setIsRequestModalOpen(false);
          loadSettings();
        }}
        pricingSettings={pricingSettings}
        currency={currency}
      />
    </div>
  );
};
