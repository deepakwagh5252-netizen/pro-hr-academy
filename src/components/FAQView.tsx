import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Search,
  Mail,
  MessageCircle,
  Bug,
  LifeBuoy,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: 'General' | 'Access & Account' | 'Features & Tools' | 'Accreditation';
}

const FAQS: FaqItem[] = [
  {
    id: 1,
    question: 'What is the HRBP Capability Program?',
    answer:
      'The HRBP Capability Program is an intensive 4-week, 20-day practical operational curriculum designed for HR professionals. It transforms generalist knowledge into executive-level strategic capability across organizational design, workforce planning, talent acquisition ROI, performance calibration, compensation benchmarking, employee relations, and C-suite business partnering.',
    category: 'General',
  },
  {
    id: 2,
    question: 'Who is this program for?',
    answer:
      'This program is specifically tailored for HR Generalists, Talent Partners, aspiring Strategic HRBPs, HR Managers, and forward-thinking People Operations leaders who want to master data-driven business advisory skills and speak the language of CEOs and CFOs.',
    category: 'General',
  },
  {
    id: 3,
    question: 'How long do I have access?',
    answer:
      'You receive full lifetime access once enrolled. You can revisit all 20 daily operational modules, calculators, templates, and reference materials anytime as your career evolves.',
    category: 'Access & Account',
  },
  {
    id: 4,
    question: 'Can I download the templates?',
    answer:
      'Yes, all templates are available in the Resources tab. You can download and customize spreadsheets and PDFs for OKRs, workforce planning, 9-box succession, compa-ratio calculations, DEI audits, and employee relations investigations.',
    category: 'Features & Tools',
  },
  {
    id: 5,
    question: 'How do I get my certificate?',
    answer:
      'Complete all 20 curriculum days by checking off each module on the dashboard. Once all 20 days are marked complete, navigate to the Certificates tab to instantly generate and download your personalized, high-resolution PDF Certificate of Completion and share your achievement on LinkedIn.',
    category: 'Accreditation',
  },
  {
    id: 6,
    question: 'Can I switch between INR and USD?',
    answer:
      'Yes. Use the pill currency toggle in the top header or in your Profile tab to switch between ₹ INR (formatted in the Indian numbering system, e.g. ₹12,50,000) and $ USD (with automatic dynamic conversion at standard 83.5 parity).',
    category: 'Features & Tools',
  },
  {
    id: 7,
    question: 'Is my data saved?',
    answer:
      'Yes! All your edits, formula inputs, table updates, and daily completion checkboxes are saved automatically in your browser’s local persistent storage and synchronized seamlessly with Supabase backend services when connected.',
    category: 'Features & Tools',
  },
  {
    id: 8,
    question: 'Can I access from mobile?',
    answer:
      'Yes, the HRBP platform is fully responsive and optimized for desktops, tablets, and smartphones. On mobile devices, the navigation tabs scroll horizontally and tables remain touch-friendly.',
    category: 'General',
  },
  {
    id: 9,
    question: 'How do I request access for my team?',
    answer:
      'To enroll multi-seat cohorts or company teams, contact the program administrator directly via email at deepakwagh5252@gmail.com with your organization name and requested headcount for corporate volume access.',
    category: 'Access & Account',
  },
  {
    id: 10,
    question: 'What if I forget my login?',
    answer:
      'PRO HR uses passwordless email magic link authentication. Enter your registered work email on the sign-in page to receive a secure, one-time login link in your inbox. For assistance or email changes, contact deepakwagh5252@gmail.com.',
    category: 'Access & Account',
  },
];

export const FAQView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({
    1: true,
    5: true,
  });

  const toggleAccordion = (id: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = (expand: boolean) => {
    const updated: Record<number, boolean> = {};
    FAQS.forEach((f) => {
      updated[f.id] = expand;
    });
    setOpenItems(updated);
  };

  const filteredFaqs = FAQS.filter((f) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 rounded-xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30 text-xs font-semibold">
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Learner Support &amp; Knowledge Base</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Frequently Asked Questions &amp; Help Desk
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Find immediate answers regarding program structure, certification requirements,
            financial models, and technical account management.
          </p>
        </div>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search FAQs by question or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 dark:text-white focus:outline-blue-600 text-slate-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleExpandAll(true)}
            className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 rounded transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={() => handleExpandAll(false)}
            className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 rounded transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
            No FAQ entries found matching &ldquo;{searchQuery}&rdquo;. Try another search term or contact support below.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = !!openItems[faq.id];
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all shadow-2xs hover:border-slate-300 dark:hover:border-slate-700"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-blue-200 dark:border-blue-900">
                      {faq.id}
                    </span>
                    <div className="space-y-1">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug block">
                        {faq.question}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">
                        Category: {faq.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-1 text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 animate-fadeIn pl-13">
                    <p className="bg-slate-50/70 dark:bg-slate-850/50 p-3.5 rounded-lg border border-slate-200/60 dark:border-slate-800/60">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION: STILL NEED HELP? */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <span>Still need help?</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Our program faculty and engineering support team are available to assist with enterprise enrollments,
            custom LMS integrations, or platform feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Email Support */}
          <a
            href="mailto:deepakwagh5252@gmail.com?subject=HRBP%20Capability%20Program%20Support"
            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xs transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="space-y-1">
              <div className="w-8 h-8 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                Email Program Admin
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Direct inquiry to administration for enrollment or credentials.
              </p>
            </div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              deepakwagh5252@gmail.com →
            </span>
          </a>

          {/* WhatsApp Support Placeholder */}
          <a
            href="https://wa.me/?text=Hello%20HRBP%20Capability%20Support"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-xs transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="space-y-1">
              <div className="w-8 h-8 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                WhatsApp Hotline
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Instant messaging support for active cohort members.
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Message on WhatsApp →
            </span>
          </a>

          {/* Report a Bug */}
          <a
            href={`mailto:deepakwagh5252@gmail.com?subject=HRBP%20Dashboard%20Bug%20Report&body=Description%20of%20issue:%0A%0ASteps%20to%20reproduce:%0A%0AUser:%20deepakwagh5252@gmail.com`}
            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-rose-500 dark:hover:border-rose-500 hover:shadow-xs transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="space-y-1">
              <div className="w-8 h-8 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <Bug className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">
                Report a Bug
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Encountered calculation or display issues? Notify our team.
              </p>
            </div>
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              Send Bug Report →
            </span>
          </a>
        </div>
      </section>
    </div>
  );
};
