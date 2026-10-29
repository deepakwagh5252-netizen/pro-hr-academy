import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Check,
  BookOpen,
  Target,
  Wrench,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Layers,
  Lock,
  Unlock,
  DollarSign,
  Scale,
  RotateCcw,
  Award,
  AlertCircle,
  HelpCircle as QuestionIcon,
} from 'lucide-react';
import { curriculumData } from '../data/curriculumData';
import { academyData } from '../data/academyData';
import { CaseStudyCard } from './CaseStudyCard';

interface DayCardProps {
  dayNumber: number;
  title: string;
  badgeText: string;
  isComplete: boolean;
  isOpen: boolean;
  onToggleComplete: () => void;
  onToggleOpen: () => void;
  children: React.ReactNode;
}

interface StoredQuizRecord {
  score: number;
  passed: boolean;
  answers: Record<number, string>;
  submitted: boolean;
}

const getInitialQuizRecord = (day: number, isInitiallyComplete: boolean): StoredQuizRecord => {
  try {
    const raw = localStorage.getItem('hrbp_dashboard_quiz_scores');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed[day]) {
        return parsed[day];
      }
    }
    // If the day is already marked complete in system state, pre-seed a 5/5 passed record
    if (isInitiallyComplete) {
      const defaultRecord: StoredQuizRecord = {
        score: 5,
        passed: true,
        answers: { 1: 'B', 2: 'B', 3: 'B', 4: 'B', 5: 'B' },
        submitted: true,
      };
      const existing = raw ? JSON.parse(raw) : {};
      existing[day] = defaultRecord;
      localStorage.setItem('hrbp_dashboard_quiz_scores', JSON.stringify(existing));
      return defaultRecord;
    }
  } catch (e) {
    // ignore
  }
  return { score: 0, passed: false, answers: {}, submitted: false };
};

const saveQuizRecord = (day: number, record: StoredQuizRecord) => {
  try {
    const raw = localStorage.getItem('hrbp_dashboard_quiz_scores');
    const existing = raw ? JSON.parse(raw) : {};
    existing[day] = record;
    localStorage.setItem('hrbp_dashboard_quiz_scores', JSON.stringify(existing));
    window.dispatchEvent(new Event('quiz_scores_updated'));
  } catch (e) {
    // ignore
  }
};

export const DayCard: React.FC<DayCardProps> = ({
  dayNumber,
  title,
  badgeText,
  isComplete,
  isOpen,
  onToggleComplete,
  onToggleOpen,
  children,
}) => {
  const curriculum = curriculumData[dayNumber];
  const academy = academyData[dayNumber];

  const [showReflectionNotes, setShowReflectionNotes] = useState<boolean>(false);

  // Quiz state
  const [quizRecord, setQuizRecord] = useState<StoredQuizRecord>(() =>
    getInitialQuizRecord(dayNumber, isComplete)
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(
    () => quizRecord.answers || {}
  );
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(quizRecord.submitted);
  const [quizScore, setQuizScore] = useState<number>(quizRecord.score);
  const [quizPassed, setQuizPassed] = useState<boolean>(quizRecord.passed);

  // Scenario Simulation state
  const [selectedScenarioOption, setSelectedScenarioOption] = useState<'A' | 'B' | 'C' | null>(null);

  // Sync quiz record changes
  useEffect(() => {
    const current = getInitialQuizRecord(dayNumber, isComplete);
    setQuizRecord(current);
    setSelectedAnswers(current.answers || {});
    setQuizSubmitted(current.submitted);
    setQuizScore(current.score);
    setQuizPassed(current.passed);
  }, [dayNumber, isComplete]);

  // Handle Quiz answer select
  const handleSelectQuizAnswer = (questionId: number, optionKey: string) => {
    if (quizSubmitted) return; // locked once submitted until retake
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  // Handle Quiz submit
  const handleSubmitQuiz = () => {
    if (!academy) return;
    const questions = academy.quizQuestions;
    let score = 0;

    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const passed = score >= 4; // Passing threshold: min 4/5 (80%)
    const newRecord: StoredQuizRecord = {
      score,
      passed,
      answers: selectedAnswers,
      submitted: true,
    };

    setQuizScore(score);
    setQuizPassed(passed);
    setQuizSubmitted(true);
    setQuizRecord(newRecord);
    saveQuizRecord(dayNumber, newRecord);
  };

  // Handle Quiz Retake
  const handleRetakeQuiz = () => {
    setQuizSubmitted(false);
  };

  return (
    <article
      className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-200 overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.005] ${
        isOpen
          ? 'border-indigo-400 dark:border-indigo-600 ring-2 ring-indigo-500/10'
          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
      } ${isComplete ? 'bg-slate-50/30 dark:bg-slate-900/40' : ''}`}
    >
      {/* Header Banner */}
      <header className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 sm:py-4 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3.5">
          <span className="text-xs font-bold tracking-wider uppercase text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-md shrink-0 w-fit">
            Day {dayNumber}
          </span>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {title}
            </h3>
            <span className="text-xs font-medium text-blue-800 dark:text-blue-300 bg-blue-100/70 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 px-2.5 py-0.5 rounded-full whitespace-nowrap">
              {badgeText}
            </span>
          </div>
        </div>

        {/* Completion Controls with Quiz Gating */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 flex-wrap">
          {quizPassed ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-2.5 py-1 rounded-full shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Quiz Passed ({quizScore}/5)</span>
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 px-2.5 py-1 rounded-full shadow-2xs"
              title="Pass the Knowledge Check Quiz (min 4/5) to mark this day complete"
            >
              <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              <span>Quiz Required (≥4/5)</span>
            </span>
          )}

          <label
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium select-none ${
              quizPassed
                ? 'cursor-pointer text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                : 'cursor-not-allowed text-slate-400 dark:text-slate-500'
            }`}
            title={
              !quizPassed
                ? 'Pass the Knowledge Check Quiz (min 4/5) to mark this day complete'
                : undefined
            }
          >
            <input
              type="checkbox"
              checked={isComplete}
              disabled={!quizPassed}
              onChange={() => {
                if (quizPassed) {
                  onToggleComplete();
                }
              }}
              className={`w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 accent-blue-600 ${
                !quizPassed ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
              }`}
            />
            <span className={isComplete ? 'font-semibold text-emerald-700 dark:text-emerald-400' : ''}>
              {isComplete ? 'Day Completed' : 'Mark Complete'}
            </span>
          </label>

          <button
            type="button"
            onClick={onToggleOpen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg shadow-2xs transition-colors cursor-pointer"
            aria-expanded={isOpen}
          >
            <span>{isOpen ? 'Close Lesson' : 'Open Lesson'}</span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Expanded Content: 5 Core Sections + 4 New Academy Sections */}
      {isOpen && (
        <div className="p-4 sm:p-6 lg:p-8 bg-slate-50/60 dark:bg-slate-950/40 space-y-8 divide-y divide-slate-200 dark:divide-slate-800">
          {curriculum ? (
            <>
              {/* =========================================================================
                  SECTION 1: 📖 LESSON (Main Content)
                  ========================================================================= */}
              <section className="space-y-6">
                <div className="flex items-center justify-between gap-3 border-b border-blue-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg">
                      <BookOpen className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        Section 1
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        📖 Lesson: Core Educational Framework
                      </h4>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 rounded-full">
                    Executive Masterclass (300-500 words)
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-900 p-5 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                  <p className="text-base sm:text-[17px] text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                    {curriculum.lesson.overview}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      Key Foundational Concepts &amp; Definitions
                    </h5>
                    <ul className="space-y-2.5">
                      {curriculum.lesson.coreConcepts.map((concept, idx) => (
                        <li
                          key={idx}
                          className="text-base text-slate-700 dark:text-slate-300 leading-relaxed pl-4 border-l-2 border-blue-500 dark:border-blue-400"
                        >
                          {concept}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {curriculum.lesson.deepDiveParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}

                  {/* 🇮🇳 REAL INDIAN COMPANY EXAMPLES */}
                  <div className="pt-4 space-y-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🇮🇳</span>
                      <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Real Indian Corporate Case Studies
                      </h5>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {curriculum.lesson.indianExamples.map((ex, idx) => (
                        <CaseStudyCard key={idx} example={ex} index={idx + 1} />
                      ))}
                    </div>
                  </div>

                  {/* Step-by-Step Workplace Process */}
                  <div className="pt-4 space-y-3.5">
                    <div>
                      <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        {curriculum.lesson.stepByStepProcess.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {curriculum.lesson.stepByStepProcess.intro}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {curriculum.lesson.stepByStepProcess.steps.map((st) => (
                        <div
                          key={st.stepNumber}
                          className="flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60"
                        >
                          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-xs shrink-0 shadow-xs">
                            {st.stepNumber}
                          </span>
                          <div className="space-y-1">
                            <h6 className="text-sm font-bold text-slate-900 dark:text-white">
                              {st.title}
                            </h6>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {st.action}
                            </p>
                            {st.proTip && (
                              <p className="text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded border border-blue-200/70 dark:border-blue-900/60 mt-1 inline-block">
                                💡 Pro-Tip: {st.proTip}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Common Mistakes */}
                  <div className="pt-4 space-y-3">
                    <h5 className="text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      Common Mistakes HRBPs Make (And How to Avoid Them)
                    </h5>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {curriculum.lesson.commonMistakes.map((mis, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-2"
                        >
                          <h6 className="text-xs font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                            {mis.mistake}
                          </h6>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            <strong className="text-slate-800 dark:text-slate-200">Why it fails:</strong>{' '}
                            {mis.whyItFails}
                          </p>
                          <div className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/40 p-2 rounded border border-emerald-200/80 dark:border-emerald-900/40 leading-relaxed font-medium">
                            <strong>Strategic Fix:</strong> {mis.strategicFix}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* =========================================================================
                  SECTION 2: 🎯 KEY TAKEAWAYS
                  ========================================================================= */}
              <section className="pt-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-lg">
                    <Target className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Section 2
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      🎯 Key Takeaways: Action Principles
                    </h4>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-50/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 p-4 sm:p-6 rounded-xl border border-emerald-200 dark:border-emerald-900/40 shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {curriculum.keyTakeaways.map((takeaway, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200 font-medium"
                      >
                        <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* =========================================================================
                  SECTION 3: 🛠️ PRACTICE TOOL
                  ========================================================================= */}
              <section className="pt-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg">
                    <Wrench className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      Section 3
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      🛠️ Practice Tool: Interactive Workplace Worksheet
                    </h4>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-blue-950 dark:text-blue-200 text-sm font-medium flex items-center gap-2.5 shadow-2xs">
                  <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>
                    Now apply what you learned. Fill in this template using your own company’s data or the sample data provided below.
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-900 p-3 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  {children}
                </div>
              </section>

              {/* =========================================================================
                  SECTION 4: ✅ QUICK CHECK
                  ========================================================================= */}
              <section className="pt-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg">
                      <HelpCircle className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                        Section 4
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        ✅ Quick Check: Workplace Reflection
                      </h4>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReflectionNotes(!showReflectionNotes)}
                    className="text-xs font-semibold text-purple-700 dark:text-purple-300 hover:underline cursor-pointer"
                  >
                    {showReflectionNotes ? 'Hide Guide' : 'Reflection Guide'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {curriculum.quickCheck.map((question, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 space-y-2 flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-600 text-white text-[11px] font-bold shrink-0 mt-0.5">
                          Q{idx + 1}
                        </span>
                        <p className="text-sm sm:text-base font-semibold text-purple-950 dark:text-purple-200 leading-snug">
                          {question}
                        </p>
                      </div>

                      {showReflectionNotes && (
                        <div className="mt-2 pt-2 border-t border-purple-200/60 dark:border-purple-900/40 text-xs text-purple-800 dark:text-purple-300 italic">
                          💡 Reflect on this with your actual business unit’s trailing 12-month metrics before your next executive 1:1.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* =========================================================================
                  SECTION 5: 📚 FURTHER READING
                  ========================================================================= */}
              <section className="pt-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Section 5
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      📚 Further Reading &amp; Strategic References
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {curriculum.furtherReading.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-sm font-bold text-blue-900 dark:text-blue-300">
                          {item.title}
                        </h5>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                      </div>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        Author / Publisher: {item.source}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-500 italic">
                        {item.chapterOrNote}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-blue-950 dark:text-blue-200 text-sm font-medium">
                Now apply what you learned. Fill in this template using your own company’s data or the sample data provided below.
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                {children}
              </div>
            </div>
          )}

          {/* =========================================================================
              NEW SECTION A: 💰 FINANCIAL IMPACT BOX (Added to EVERY Day)
              ========================================================================= */}
          {academy && (
            <section className="pt-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-lg">
                    <DollarSign className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      Executive Section A
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>💰 Financial Impact &amp; P&amp;L Alignment</span>
                    </h4>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-amber-100/80 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 rounded-full">
                  P&amp;L Executive Lens
                </span>
              </div>

              <div className="bg-gradient-to-br from-amber-50/90 via-amber-100/30 to-yellow-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-yellow-950/20 border-2 border-amber-300/80 dark:border-amber-800/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
                <div>
                  <h5 className="text-sm font-bold text-amber-950 dark:text-amber-200 tracking-tight">
                    {academy.financialImpact.title}
                  </h5>
                  <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                    {academy.financialImpact.metricExample}
                  </p>
                </div>

                {/* Practical Formula Block */}
                <div className="p-3.5 bg-slate-900 text-amber-300 dark:bg-black dark:text-amber-300 rounded-lg font-mono text-xs sm:text-sm font-semibold flex flex-col sm:flex-row sm:items-center gap-2 shadow-inner border border-amber-500/20">
                  <span className="text-slate-400 font-sans text-xs uppercase tracking-wider shrink-0">
                    📐 Formula:
                  </span>
                  <span className="break-words">{academy.financialImpact.formula}</span>
                </div>

                {/* Talk to Your CFO Tip */}
                <div className="p-4 bg-white/90 dark:bg-slate-850 rounded-lg border border-amber-200/90 dark:border-amber-900/60 text-xs sm:text-sm text-slate-800 dark:text-slate-200 shadow-2xs">
                  <strong className="text-amber-900 dark:text-amber-300 block font-bold mb-1 text-xs uppercase tracking-wider">
                    💼 How to Frame This to Your CFO:
                  </strong>
                  <p className="italic leading-relaxed">"{academy.financialImpact.cfoTip}"</p>
                </div>
              </div>
            </section>
          )}

          {/* =========================================================================
              NEW SECTION B: ⚖️ INDIAN LEGAL & COMPLIANCE BOX (Added to EVERY Day)
              ========================================================================= */}
          {academy && (
            <section className="pt-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg">
                    <Scale className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      Executive Section B
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>⚖️ Indian Legal &amp; Statutory Compliance</span>
                    </h4>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800">
                  <span>⚖️</span>
                  <span>Indian Law</span>
                </span>
              </div>

              <div className="bg-gradient-to-br from-blue-50/90 via-indigo-50/30 to-slate-50 dark:from-blue-950/30 dark:via-slate-900 dark:to-indigo-950/20 border-2 border-blue-300/80 dark:border-blue-800/80 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
                <div className="border-b border-blue-200/70 dark:border-slate-800 pb-3">
                  <h5 className="text-sm font-bold text-blue-950 dark:text-blue-200">
                    {academy.legalCompliance.actTitle}
                  </h5>
                  <p className="text-xs text-blue-800 dark:text-blue-300 font-mono font-medium mt-0.5">
                    Statutory Provisions: {academy.legalCompliance.sections}
                  </p>
                </div>

                {/* Key Rule */}
                <div className="space-y-1">
                  <h6 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Mandatory Statutory Requirement:
                  </h6>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {academy.legalCompliance.keyRule}
                  </p>
                </div>

                {/* Compliance Check / Audit Risk Alert */}
                <div className="p-3.5 bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-lg text-xs sm:text-sm text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <strong className="block font-bold text-rose-950 dark:text-rose-200">
                      Audit Risk &amp; Enforcement Alert:
                    </strong>
                    <p className="leading-relaxed">{academy.legalCompliance.complianceCheck}</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* =========================================================================
              NEW SECTION C: 🎭 SCENARIO SIMULATION (Interactive Dilemma)
              ========================================================================= */}
          {academy && (
            <section className="pt-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg">
                    <QuestionIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                      Executive Section C
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      🎭 Workplace Dilemma: What Would You Do?
                    </h4>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-purple-100/80 dark:bg-purple-950/70 text-purple-900 dark:text-purple-300 border border-purple-300 dark:border-purple-800 rounded-full">
                  Interactive Decision Simulation
                </span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800/60 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
                {/* Dilemma Scenario */}
                <div className="p-4 rounded-lg bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-900/50 text-sm text-purple-950 dark:text-purple-200 leading-relaxed font-medium">
                  <strong className="block text-xs uppercase tracking-wider text-purple-800 dark:text-purple-300 mb-1 font-bold">
                    The Business Context &amp; Dilemma:
                  </strong>
                  {academy.scenarioSimulation.dilemma}
                </div>

                {/* 3 Options (A, B, C) */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Select your recommended strategic action:
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {academy.scenarioSimulation.options.map((opt) => {
                      const isSelected = selectedScenarioOption === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSelectedScenarioOption(opt.key)}
                          className={`w-full text-left p-3.5 rounded-lg border text-sm transition-all flex items-start gap-3 cursor-pointer ${
                            isSelected
                              ? 'border-purple-600 dark:border-purple-400 bg-purple-50/80 dark:bg-purple-950/50 shadow-xs'
                              : 'border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 bg-white dark:bg-slate-800/50'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-purple-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-slate-900 dark:text-slate-100 leading-snug">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Immediate Rationale Feedback Box */}
                {selectedScenarioOption && (() => {
                  const chosen = academy.scenarioSimulation.options.find(
                    (o) => o.key === selectedScenarioOption
                  );
                  if (!chosen) return null;

                  return (
                    <div
                      className={`p-4 rounded-xl border animate-fadeIn space-y-2 ${
                        chosen.isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {chosen.isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-md">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>🌟 Strategic Recommendation (Best Approach)</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/60 px-2.5 py-1 rounded-md">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                            <span>⚠️ Suboptimal / Compliance Risk</span>
                          </span>
                        )}
                        <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto font-medium">
                          Option {chosen.key} Rationale
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed">{chosen.feedback}</p>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1">
                        💡 Tip: You can click the other options above to inspect contrasting approaches and trade-offs.
                      </p>
                    </div>
                  );
                })()}
              </div>
            </section>
          )}

          {/* =========================================================================
              NEW SECTION D: 📝 KNOWLEDGE CHECK QUIZ (5 MCQs per Day)
              ========================================================================= */}
          {academy && (
            <section className="pt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-lg">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                      Executive Section D
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      📝 Knowledge Check Quiz (5 MCQs)
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-full">
                    Passing Threshold: 4/5 (80%)
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800/60 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
                {/* Intro notice */}
                <div className="p-3.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/50 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
                  <p>
                    Answer all 5 questions testing your executive comprehension of Day {dayNumber}. A minimum
                    score of <strong>4/5 (80%)</strong> is mandatory to unlock the official completion checkmark
                    and qualify for your accredited graduation certificate.
                  </p>
                </div>

                {/* 5 Questions */}
                <div className="space-y-6">
                  {academy.quizQuestions.map((q, qIndex) => {
                    const userSelected = selectedAnswers[q.id];
                    const isQuestionCorrect = userSelected === q.correctAnswer;

                    return (
                      <div
                        key={q.id}
                        className={`p-4 sm:p-5 rounded-xl border transition-all ${
                          quizSubmitted
                            ? isQuestionCorrect
                              ? 'border-emerald-300 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/20'
                              : 'border-rose-300 bg-rose-50/30 dark:border-rose-800 dark:bg-rose-950/20'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/40'
                        }`}
                      >
                        {/* Question Header */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-start gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                              {qIndex + 1}
                            </span>
                            <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                              {q.question}
                            </h5>
                          </div>

                          {quizSubmitted && (
                            <span
                              className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                                isQuestionCorrect
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border border-rose-300'
                              }`}
                            >
                              {isQuestionCorrect ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Correct</span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                                  <span>Incorrect</span>
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        {/* Options */}
                        <div className="space-y-2 pt-1 pl-8">
                          {q.options.map((opt) => {
                            const isSelected = userSelected === opt.key;
                            const isCorrectAnswer = opt.key === q.correctAnswer;

                            let optionStyles =
                              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-300 dark:hover:border-indigo-700';

                            if (quizSubmitted) {
                              if (isCorrectAnswer) {
                                optionStyles =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-medium ring-1 ring-emerald-500/30';
                              } else if (isSelected && !isCorrectAnswer) {
                                optionStyles =
                                  'border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 font-medium line-through';
                              } else {
                                optionStyles =
                                  'border-slate-200 dark:border-slate-800 opacity-60 bg-white dark:bg-slate-800';
                              }
                            } else if (isSelected) {
                              optionStyles =
                                'border-indigo-600 dark:border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-950 dark:text-indigo-100 font-semibold ring-1 ring-indigo-500/20';
                            }

                            return (
                              <label
                                key={opt.key}
                                className={`flex items-start gap-3 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer transition-all ${optionStyles}`}
                              >
                                <input
                                  type="radio"
                                  name={`quiz-q-${q.id}`}
                                  value={opt.key}
                                  checked={isSelected}
                                  disabled={quizSubmitted}
                                  onChange={() => handleSelectQuizAnswer(q.id, opt.key)}
                                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 mt-0.5 accent-indigo-600 cursor-pointer"
                                />
                                <span className="font-bold text-slate-500 dark:text-slate-400 shrink-0">
                                  {opt.key}.
                                </span>
                                <span className="flex-1 leading-snug">{opt.text}</span>
                                {quizSubmitted && isCorrectAnswer && (
                                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.5 rounded ml-auto shrink-0">
                                    Correct Answer
                                  </span>
                                )}
                              </label>
                            );
                          })}
                        </div>

                        {/* Explanation (shown after submission) */}
                        {quizSubmitted && (
                          <div className="mt-3.5 pt-3 border-t border-slate-200 dark:border-slate-800 pl-8 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                            <strong className="text-slate-900 dark:text-white block font-semibold">
                              💡 Strategic Explanation:
                            </strong>
                            <p className="leading-relaxed">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Quiz Controls & Results */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  {!quizSubmitted ? (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {Object.keys(selectedAnswers).length} of 5 questions answered
                      </div>

                      <button
                        type="button"
                        onClick={handleSubmitQuiz}
                        disabled={Object.keys(selectedAnswers).length < 5}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer ${
                          Object.keys(selectedAnswers).length === 5
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Award className="w-4 h-4" />
                        <span>Submit Knowledge Check Quiz</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Score Banner */}
                      <div
                        className={`p-5 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${
                          quizPassed
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700'
                            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-800'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {quizPassed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                            )}
                            <h5
                              className={`text-base font-extrabold ${
                                quizPassed
                                  ? 'text-emerald-950 dark:text-emerald-200'
                                  : 'text-rose-950 dark:text-rose-200'
                              }`}
                            >
                              {quizPassed
                                ? `🎉 Masterclass Quiz Passed! Score: ${quizScore}/5 (${quizScore * 20}%)`
                                : `⚠️ Score: ${quizScore}/5 (${quizScore * 20}%) - Minimum 4/5 Required`}
                            </h5>
                          </div>

                          <p
                            className={`text-xs sm:text-sm ${
                              quizPassed
                                ? 'text-emerald-900/80 dark:text-emerald-300/80'
                                : 'text-rose-900/80 dark:text-rose-300/80'
                            }`}
                          >
                            {quizPassed
                              ? `Congratulations! You have demonstrated executive mastery. You can now mark Day ${dayNumber} complete.`
                              : `You need at least 4 out of 5 (80%) to unlock the completion checkbox. Review the explanations above and retake the quiz.`}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={handleRetakeQuiz}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg shadow-2xs transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Retake Quiz</span>
                          </button>

                          {quizPassed && !isComplete && (
                            <button
                              type="button"
                              onClick={onToggleComplete}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mark Day {dayNumber} Complete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </article>
  );
};
