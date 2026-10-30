import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Flag,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  BarChart,
  GraduationCap,
} from 'lucide-react';
import { finalExamQuestions, ExamQuestion } from '../data/finalExamQuestions';
import { TabType } from '../types/hrbp';
import { supabase } from '../lib/supabase';
import { saveFinalExamResult } from '../lib/progressService';

interface FinalExamViewProps {
  onNavigateTab?: (tab: TabType) => void;
}

interface StoredExamResult {
  score: number;
  passed: boolean;
  sectionScores: Record<string, number>;
  completedAt: string;
}

const STORAGE_KEY_BEST = 'hrbp_dashboard_final_exam_best_score';
const STORAGE_KEY_RESULT = 'hrbp_dashboard_final_exam_result';

export const FinalExamView: React.FC<FinalExamViewProps> = ({ onNavigateTab }) => {
  // Exam State: 'intro' | 'active' | 'results'
  const [examStatus, setExamStatus] = useState<'intro' | 'active' | 'results'>('intro');

  // Answers: questionId -> selected key ('A'|'B'|'C'|'D')
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  // Flagged questions
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  // Current active question index (0 to 99)
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Active section filter in question drawer
  const [activeSectionFilter, setActiveSectionFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'D' | 'E'>('ALL');

  // 90 Minutes Timer (90 * 60 = 5400 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(5400);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Best score and latest result
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BEST);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [examResult, setExamResult] = useState<StoredExamResult | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RESULT);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Timer countdown effect
  useEffect(() => {
    if (examStatus === 'active') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examStatus]);

  // Format seconds to HH:MM:SS
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const handleStartExam = () => {
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIndex(0);
    setTimeLeft(5400); // 90 minutes
    setExamStatus('active');
  };

  const handleAutoSubmit = () => {
    evaluateExam();
  };

  // Load persistent exam result on mount if available
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const email = data?.session?.user?.email;
      if (email) {
        supabase
          .from('final_exam_results')
          .select('*')
          .eq('user_email', email.toLowerCase().trim())
          .maybeSingle()
          .then(({ data: examRow }) => {
            if (examRow) {
              setBestScore((prev) => Math.max(prev, examRow.score));
              setExamResult({
                score: examRow.score,
                passed: examRow.passed,
                sectionScores: {},
                completedAt: examRow.submitted_at,
              });
            }
          });
      }
    });
  }, []);

  const evaluateExam = () => {
    let score = 0;
    const sectionScores: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

    finalExamQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        score++;
        sectionScores[q.section] = (sectionScores[q.section] || 0) + 1;
      }
    });

    const passed = score >= 50; // 50/100 threshold (50% to pass)
    const result: StoredExamResult = {
      score,
      passed,
      sectionScores,
      completedAt: new Date().toISOString(),
    };

    setExamResult(result);
    setExamStatus('results');

    // Update best score
    if (score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(STORAGE_KEY_BEST, score.toString());
      } catch {}
    }

    try {
      localStorage.setItem(STORAGE_KEY_RESULT, JSON.stringify(result));
      window.dispatchEvent(new Event('final_exam_updated'));
    } catch {}

    // Persist to Supabase final_exam_results
    supabase.auth.getSession().then(({ data }) => {
      const email = data?.session?.user?.email;
      if (email) {
        saveFinalExamResult(email, score, passed);
      }
    });
  };

  const handleToggleFlag = (id: number) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAnswer = (questionId: number, key: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: key,
    }));
  };

  const currentQ: ExamQuestion = finalExamQuestions[currentIndex] || finalExamQuestions[0];
  const answeredCount = Object.keys(userAnswers).length;

  const filteredQuestions =
    activeSectionFilter === 'ALL'
      ? finalExamQuestions
      : finalExamQuestions.filter((q) => q.section === activeSectionFilter);

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto pb-12">
      {/* ========================================================================= */}
      {/* INTRO SCREEN */}
      {/* ========================================================================= */}
      {examStatus === 'intro' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-400/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>Capstone Accreditation Milestone</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                HRBP Capability Final Examination
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                The comprehensive 100-question capstone assessment testing mastery across Foundations,
                Talent Acquisition, Calibration, Indian Labour Codes, Financial Modeling, and Strategic Consulting.
              </p>
            </div>
          </div>

          {/* Exam Structure & Rules Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Examination Specifications &amp; Requirements</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-1">
                <span className="text-xs text-slate-500 font-medium">Total Questions:</span>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">100 MCQs</div>
                <span className="text-[11px] text-slate-500">20 Questions per Section</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-1">
                <span className="text-xs text-slate-500 font-medium">Time Limit:</span>
                <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono">90 Minutes</div>
                <span className="text-[11px] text-slate-500">Auto-submits at 00:00:00</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-1">
                <span className="text-xs text-slate-500 font-medium">Passing Threshold:</span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">50 / 100 (50%)</div>
                <span className="text-[11px] text-slate-500">50% to pass (Accreditation requirement)</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-1">
                <span className="text-xs text-slate-500 font-medium">Attempts:</span>
                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">Unlimited</div>
                <span className="text-[11px] text-slate-500">Highest score recorded</span>
              </div>
            </div>

            {/* 5 Sections Overview */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Curriculum Breakdown (5 Core Sections):
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 space-y-1">
                  <span className="font-bold text-blue-900 dark:text-blue-300 block">Section A (Q1-20)</span>
                  <span className="text-slate-600 dark:text-slate-400">Foundations, Ulrich Model, OKRs &amp; Org Design</span>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 space-y-1">
                  <span className="font-bold text-indigo-900 dark:text-indigo-300 block">Section B (Q21-40)</span>
                  <span className="text-slate-600 dark:text-slate-400">Sourcing ROI, Calibration, Compa-Ratio &amp; 9-Box</span>
                </div>
                <div className="p-3 rounded-lg bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900 space-y-1">
                  <span className="font-bold text-purple-900 dark:text-purple-300 block">Section C (Q41-60)</span>
                  <span className="text-slate-600 dark:text-slate-400">POSH Act, Domestic Inquiry, DEI, Culture &amp; EVP</span>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 space-y-1">
                  <span className="font-bold text-emerald-900 dark:text-emerald-300 block">Section D (Q61-80)</span>
                  <span className="text-slate-600 dark:text-slate-400">P&amp;L Statements, EBITDA, AOP, CapEx/OpEx &amp; NPV</span>
                </div>
                <div className="p-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 space-y-1">
                  <span className="font-bold text-amber-900 dark:text-amber-300 block">Section E (Q81-100)</span>
                  <span className="text-slate-600 dark:text-slate-400">India’s 4 Labour Codes (Wages, IR, SS, OSH)</span>
                </div>
              </div>
            </div>

            {/* Best Score Callout if attempted previously */}
            {bestScore > 0 && (
              <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <span className="text-slate-500">Your Current Recorded Best:</span>
                  <strong className="text-base font-extrabold text-indigo-700 dark:text-indigo-400 ml-2 font-mono">
                    {bestScore} / 100 ({bestScore}%)
                  </strong>
                  <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800">
                    {bestScore >= 50 ? '✅ Passed & Accredited (50%+)' : '⚠️ Retake for Passing Certificate (50% to pass)'}
                  </span>
                </div>
              </div>
            )}

            {/* Start Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleStartExam}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Launch 90-Minute Final Examination</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ACTIVE EXAM INTERFACE */}
      {/* ========================================================================= */}
      {examStatus === 'active' && (
        <div className="space-y-6">
          {/* Top Sticky Timer & Progress Banner */}
          <div className="sticky top-16 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                Q{currentIndex + 1}
              </span>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
                  {currentQ.sectionTitle} (Section {currentQ.section})
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Question {currentIndex + 1} of 100
                </span>
              </div>
            </div>

            {/* Answered progress */}
            <div className="flex items-center gap-4">
              <div className="text-xs text-slate-500 hidden sm:block">
                Answered: <strong className="text-slate-900 dark:text-white font-mono">{answeredCount}</strong> / 100
              </div>

              {/* Timer */}
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono font-bold text-sm border shadow-xs ${
                timeLeft < 600
                  ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                  : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
              }`}>
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Submit Early Button */}
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Submit examination now? You have answered ${answeredCount} of 100 questions.`)) {
                    evaluateExam();
                  }
                }}
                className="px-3.5 py-1.5 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Submit Exam
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Question Card */}
            <div className="lg:col-span-2 space-y-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                  {currentIndex + 1}. {currentQ.question}
                </h3>
                <button
                  type="button"
                  onClick={() => handleToggleFlag(currentQ.id)}
                  className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                    flaggedQuestions[currentQ.id]
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                  }`}
                  title="Flag for review"
                >
                  <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[currentQ.id] ? 'fill-amber-600 text-amber-600' : ''}`} />
                  <span className="hidden sm:inline">{flaggedQuestions[currentQ.id] ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt) => {
                  const isSelected = userAnswers[currentQ.id] === opt.key;
                  return (
                    <label
                      key={opt.key}
                      onClick={() => handleSelectAnswer(currentQ.id, opt.key)}
                      className={`flex items-start gap-3.5 p-4 rounded-xl border text-sm cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-50/80 dark:bg-indigo-950/60 border-indigo-600 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 font-semibold ring-1 ring-indigo-500/20'
                          : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${currentQ.id}`}
                        checked={isSelected}
                        onChange={() => {}}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 mt-0.5 accent-indigo-600 pointer-events-none"
                      />
                      <span className="font-bold text-slate-500 dark:text-slate-400">{opt.key}.</span>
                      <span className="flex-1 leading-snug">{opt.text}</span>
                    </label>
                  );
                })}
              </div>

              {/* Navigation Footer */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed bg-slate-50 dark:bg-slate-800"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <span className="text-xs text-slate-400 font-mono">
                  {currentIndex + 1} of 100
                </span>

                <button
                  type="button"
                  disabled={currentIndex === 99}
                  onClick={() => setCurrentIndex((prev) => Math.min(99, prev + 1))}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 1 Col: Question Navigation Grid Drawer */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Question Navigation Grid
                </h4>
                <span className="text-[11px] font-mono font-bold text-indigo-600">
                  {answeredCount}/100
                </span>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1 text-[10px] font-bold">
                {(['ALL', 'A', 'B', 'C', 'D', 'E'] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setActiveSectionFilter(sec)}
                    className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                      activeSectionFilter === sec
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {sec === 'ALL' ? 'All (100)' : `Sec ${sec}`}
                  </button>
                ))}
              </div>

              {/* 100-Button Grid */}
              <div className="max-h-96 overflow-y-auto pr-1 grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 pt-1">
                {filteredQuestions.map((q) => {
                  const isCurrent = currentIndex === q.id - 1;
                  const isAnswered = !!userAnswers[q.id];
                  const isFlagged = !!flaggedQuestions[q.id];

                  let btnStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                  if (isAnswered) {
                    btnStyle = 'bg-emerald-600 text-white border-emerald-600 font-bold';
                  }
                  if (isFlagged) {
                    btnStyle = 'bg-amber-500 text-white border-amber-500 font-bold';
                  }
                  if (isCurrent) {
                    btnStyle += ' ring-2 ring-indigo-500 ring-offset-1';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(q.id - 1)}
                      className={`h-8 text-[11px] font-mono rounded border flex items-center justify-center transition-all cursor-pointer ${btnStyle}`}
                      title={`Q${q.id}: ${q.sectionTitle}`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-1 text-[10px] text-slate-500 text-center">
                <span className="flex items-center gap-1 justify-center">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-600" /> Answered
                </span>
                <span className="flex items-center gap-1 justify-center">
                  <span className="w-2.5 h-2.5 rounded bg-amber-500" /> Flagged
                </span>
                <span className="flex items-center gap-1 justify-center">
                  <span className="w-2.5 h-2.5 rounded bg-slate-200 dark:bg-slate-700" /> Pending
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* RESULTS SCREEN */}
      {/* ========================================================================= */}
      {examStatus === 'results' && examResult && (
        <div className="space-y-6">
          <div
            className={`p-6 sm:p-10 rounded-2xl border-2 text-white shadow-xl space-y-4 ${
              examResult.passed
                ? 'bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 border-emerald-400'
                : 'bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 border-rose-400'
            }`}
          >
            <div className="flex items-center gap-2">
              {examResult.passed ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-7 h-7 text-rose-400" />
              )}
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Official Examination Outcome
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              {examResult.passed
                ? '🎉 Congratulations! You have passed the HRBP Capability Examination.'
                : 'Examination Unsuccessful: Additional Preparation Recommended'}
            </h2>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              {examResult.passed
                ? 'You have demonstrated executive competence across all 5 curriculum disciplines. Your accredited Certificate of Completion is now unlocked.'
                : `You scored ${examResult.score}/100. A minimum passing score of 50/100 (50% to pass) is mandatory for accredited certification. Review the weak sections below and retake when ready.`}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {examResult.passed && onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('certificates')}
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs rounded-xl shadow transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  <span>Go to Certificates &amp; Download PDF</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleStartExam}
                className="px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake 100-Question Examination</span>
              </button>
            </div>
          </div>

          {/* Section-Wise Diagnostic Breakdown */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Section-Wise Performance Breakdown (20 Questions Each)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { sec: 'A', title: 'Foundations & Strategy', score: examResult.sectionScores['A'] || 0 },
                { sec: 'B', title: 'Talent & Performance', score: examResult.sectionScores['B'] || 0 },
                { sec: 'C', title: 'ER, POSH & Culture', score: examResult.sectionScores['C'] || 0 },
                { sec: 'D', title: 'Analytics & Finance', score: examResult.sectionScores['D'] || 0 },
                { sec: 'E', title: 'Labour Codes Compliance', score: examResult.sectionScores['E'] || 0 },
              ].map((item) => {
                const secPct = Math.round((item.score / 20) * 100);
                const isSecPassed = item.score >= 14; // 70% threshold

                return (
                  <div
                    key={item.sec}
                    className={`p-4 rounded-xl border space-y-2 ${
                      isSecPassed
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-500 uppercase">Section {item.sec}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isSecPassed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300'
                        }`}
                      >
                        {secPct}%
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {item.title}
                    </h4>

                    <div className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                      {item.score} <span className="text-xs font-normal text-slate-400">/ 20</span>
                    </div>

                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${isSecPassed ? 'bg-emerald-500' : 'bg-rose-500'}`}
                        style={{ width: `${secPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
