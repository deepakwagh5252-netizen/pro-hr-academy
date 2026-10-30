import { CertificateEligibility } from '../types/hrbp';
import { supabase, isLiveSupabase } from './supabase';

const STORAGE_PREFIX = 'hrbp_dashboard_';
const PASSING_THRESHOLD = 50; // 50% or higher out of 100 to pass

/**
 * Server/DB-verified certificate eligibility check directly querying Supabase:
 * Requirements:
 * 1. ALL 30 day rows exist in public.user_progress with completed = true.
 * 2. Final exam result in public.final_exam_results has passed = true and score >= 50.
 */
export async function checkCertificateEligibilityFromDB(
  userEmail: string
): Promise<CertificateEligibility> {
  const normalized = userEmail.trim().toLowerCase();
  if (!normalized) {
    return {
      eligible: false,
      daysCompleted: 0,
      totalDays: 30,
      examPassed: false,
      examScore: null,
    };
  }

  let daysCompleted = 0;
  let examPassed = false;
  let examScore: number | null = null;

  if (isLiveSupabase) {
    try {
      // 1. Query user_progress for completed days (1 to 30)
      const { data: progressData, error: progressError } = await supabase
        .from('user_progress')
        .select('day_number, completed')
        .eq('user_email', normalized)
        .eq('completed', true);

      if (!progressError && Array.isArray(progressData)) {
        const completedDaySet = new Set(
          progressData
            .filter((row) => row.day_number >= 1 && row.day_number <= 30 && row.completed === true)
            .map((row) => row.day_number)
        );
        daysCompleted = completedDaySet.size;
      }

      // 2. Query final_exam_results for passing exam record
      const { data: examData, error: examError } = await supabase
        .from('final_exam_results')
        .select('score, passed')
        .eq('user_email', normalized)
        .maybeSingle();

      if (!examError && examData) {
        examScore = examData.score;
        examPassed = Boolean(examData.passed && examData.score >= PASSING_THRESHOLD);
      }
    } catch (err) {
      console.warn('DB eligibility verification check failed, attempting local fallback:', err);
    }
  }

  // If Supabase was not connected, check local cache for development preview
  if (!isLiveSupabase) {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}completed_days`);
      if (raw) {
        const parsed = JSON.parse(raw);
        let count = 0;
        for (let d = 1; d <= 30; d++) {
          if (parsed[d] === true) count++;
        }
        daysCompleted = count;
      }

      const rawBest = localStorage.getItem(`${STORAGE_PREFIX}final_exam_best_score`);
      if (rawBest) {
        const s = parseInt(rawBest, 10);
        if (!isNaN(s)) {
          examScore = s;
          examPassed = s >= PASSING_THRESHOLD;
        }
      }
    } catch {}
  }

  const eligible = daysCompleted >= 30 && examPassed;

  return {
    eligible,
    daysCompleted,
    totalDays: 30,
    examPassed,
    examScore,
  };
}

/**
 * Synchronous client check for rapid initial UI render
 */
export function checkCertificateEligibility(
  _userId?: string,
  completedDaysOverride?: Record<number, boolean>
): CertificateEligibility {
  let completedDays: Record<number, boolean> = {};
  if (completedDaysOverride) {
    completedDays = completedDaysOverride;
  } else {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}completed_days`);
      if (raw) completedDays = JSON.parse(raw);
    } catch {
      completedDays = {};
    }
  }

  let daysCompleted = 0;
  for (let day = 1; day <= 30; day++) {
    if (completedDays[day] === true) {
      daysCompleted++;
    }
  }

  let examScore: number | null = null;
  let examPassed = false;

  try {
    const rawBest = localStorage.getItem(`${STORAGE_PREFIX}final_exam_best_score`);
    if (rawBest !== null && rawBest !== '') {
      const parsedBest = parseInt(rawBest, 10);
      if (!isNaN(parsedBest)) {
        examScore = parsedBest;
      }
    }

    if (examScore === null) {
      const rawResult = localStorage.getItem(`${STORAGE_PREFIX}final_exam_result`);
      if (rawResult) {
        const parsedResult = JSON.parse(rawResult);
        if (typeof parsedResult?.score === 'number') {
          examScore = parsedResult.score;
        }
      }
    }

    if (examScore !== null && examScore >= PASSING_THRESHOLD) {
      examPassed = true;
    }
  } catch {
    examScore = null;
    examPassed = false;
  }

  const eligible = daysCompleted >= 30 && examPassed;

  return {
    eligible,
    daysCompleted,
    totalDays: 30,
    examPassed,
    examScore,
  };
}
